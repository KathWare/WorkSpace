const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const { JSDOM, VirtualConsole } = require('jsdom');
const { IDBFactory, IDBKeyRange } = require('fake-indexeddb');
const html = fs.readFileSync(path.resolve(__dirname, '../WorkSpace.html'), 'utf8');
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function until(test, message) {
  for (let i = 0; i < 150; i++) { if (await test()) return; await pause(10); }
  throw Error(message);
}
async function load(indexedDB) {
  const errors = [], vc = new VirtualConsole();
  vc.on('jsdomError', (e) => errors.push(e.message));
  const dom = new JSDOM(html, {
    url: 'https://ui-regression.test/WorkSpace.html',
    runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      Object.assign(w, { indexedDB, IDBKeyRange, structuredClone, confirm: () => true, alert: () => {} });
      w.crypto.randomUUID = require('node:crypto').randomUUID;
      w.URL.createObjectURL = () => 'blob:test'; w.URL.revokeObjectURL = () => {};
      w.navigator.clipboard = { writeText: async (value) => { w.copiedText = value; } };
    },
  });
  await until(() => dom.window.workspaceReady, 'No inició: ' + errors.join('; '));
  await require('./fixture.cjs')(dom.window);
  return { dom, w: dom.window, errors };
}
(async () => {
  const indexedDB = new IDBFactory();
  let app = await load(indexedDB), w = app.w;
  const ev = (code) => w.eval(code);
  const close = () => { ev('db.close()'); app.dom.window.close(); };
  try {
    w.configFixture = ev('structuredClone(appConfig)');
    w.configFixture.engine.fieldOverrides = { tasks: {
      notes: { label: 'Mis notas', hidden: true, type: 'textarea' }, sprint: { label: 'Sprint', hidden: true },
    } };
    delete w.configFixture.engine.uiCompatibilityVersion;
    w.configFixture.templateViews = { tasks: { templateId: 'tasks', search: '', archive: 'active',
      filters: { filterStatus: ['Pendiente'], filterPriority: [], filterCategory: [], filterSprint: [] },
      sortField: 'title', sortDirection: 'asc' } };
    const base = { type: 'element', templateId: 'tasks', status: 'Pendiente', related: [], parentId: null };
    w.fixtures = [
      { ...base, id: 'alpha', uid: 'alpha-uid', title: '[Alpha](https://example.com)', description: 'Descripción uno',
        sprintMode: 'fixed', sprint: 'FY27 Sprint 7', related: ['missing-uid'], parentId: 'missing-parent',
        notes: '# Objetivo\n**Texto importante** y [enlace](https://example.com/a_(b))\n\n- Buscar solo en contenido\n\n| A | B |\n|---|---|\n| 1 | 2 |',
        notesFormat: 'markdown', changeHistory: [], opaque: { keep: true } },
      { ...base, id: 'beta', uid: 'beta-uid', title: 'Beta', description: 'Descripción buscable',
        status: 'Completada', notes: 'Contenido único de Beta', notesFormat: 'markdown' },
      { ...base, id: 'csv', uid: 'csv-uid', title: 'CSV', notes: 'Nombre,Valor\nPrueba,42', notesFormat: 'csv' },
      { ...base, id: 'json', uid: 'json-uid', title: 'JSON', notes: '{"answer":42}', notesFormat: 'json' },
    ];
    await ev('wsTransaction(window.fixtures, window.configFixture)');
    const original = await ev('getAll().then(JSON.stringify)');
    close(); app = await load(indexedDB); w = app.w;
    assert.equal(await ev('getAll().then(JSON.stringify)'), original);
    ev("$('workspaceSpaceSelect').value='tasks';applyWorkspaceSpace(false)");
    await ev('render()');
    assert.deepEqual(JSON.parse(ev('JSON.stringify(wsFilterDraft.status.values)')), ['Pendiente']);
    assert.equal(w.document.querySelectorAll('#taskList tr[data-id]').length, 3);
    console.log('PASS filtros anteriores y registros íntegros al reabrir');
    for(const key of ['priority','category','sprint']){const picker=w.document.getElementById('wsFilterPicker');picker.value=key;picker.dispatchEvent(new w.Event('change'));}
    const headings = [...w.document.querySelectorAll('#extraFilters h3')].map((x) => x.textContent);
    for (const title of ['Estado', 'Prioridad', 'Categoría', 'Sprint']) assert.ok(headings.includes(title), title);
    for (const label of w.document.querySelectorAll('#extraFilters label'))
      if (label.textContent.startsWith('Operador')) assert.ok(label.closest('details:not([open])'));
    assert.equal(w.document.querySelectorAll('[data-filter-field=sprint] input[type=checkbox]').length, 4);
    ev("wsFilterDraft.sprint={groups:['none']}");
    assert.equal(ev("wsMatchesFilters({status:'Pendiente',sprintMode:'fixed',sprint:'FY27 Sprint 7'})"), false);
    assert.equal(ev("wsMatchesFilters({status:'Pendiente',sprintMode:'none',sprint:''})"), true);
    ev("wsFilterDraft.sprint={groups:['current']}");
    assert.equal(ev("wsMatchesFilters({status:'Pendiente',sprintMode:'auto',sprint:queryRule('builtin-cycle-label',{})})"), true);
    ev("wsFilterDraft.sprint={groups:['previous']}");
    assert.equal(ev("wsMatchesFilters({status:'Pendiente',sprintMode:'auto',sprint:'FY20 Sprint 1'})"), true);
    ev('delete wsFilterDraft.sprint');
    console.log('PASS encabezados, filtros simples y grupos de sprint declarativos');
    ev("expandedTasks.clear();expandedTasks.add('alpha')"); await ev('render()');
    const detail = w.document.querySelector('tr[data-detail-for=alpha]');
    assert.ok(detail.querySelector('[data-preview-field=notes] strong'));
    assert.ok(detail.querySelector('[data-preview-field=notes] a[href="https://example.com/a_(b)"]'));
    assert.ok(detail.querySelector('[data-preview-field=notes] table th[scope=col]'));
    assert.ok([...detail.querySelectorAll('button')].some((b) => b.textContent === 'Copiar Descripción'));
    for (const title of ['Mis notas', 'Control de tiempo', 'Historial'])
      assert.ok([...detail.querySelectorAll('h3')].some((h) => h.textContent === title), title);
    assert.equal(w.document.querySelector('#taskTable thead').textContent.includes('Mis notas'), false);
    ev("$('search').value='Buscar solo en contenido'"); await ev('render()');
    assert.equal(w.document.querySelectorAll('#taskList tr[data-id]').length, 1);
    await ev("$('clearFilters').onclick()");
    ev("expandedTasks.clear();expandedTasks.add('csv')"); await ev('render()');
    assert.ok(w.document.querySelector('tr[data-detail-for=csv] [data-preview-field=notes] table'));
    ev("expandedTasks.clear();expandedTasks.add('json')"); await ev('render()');
    assert.ok(w.document.querySelector('tr[data-detail-for=json] [data-preview-field=notes] pre'));
    console.log('PASS notas Markdown, enlaces, tablas, CSV y JSON fuera de las columnas');
    await ev("getAll().then(rows=>openWsElement(rows.find(r=>r.id==='alpha')))");
    await until(() => w.document.querySelector('#wsRelationsPanel').textContent.includes('Registro no disponible'), 'Relaciones históricas');
    assert.equal(w.document.querySelector('#wsRelationsPanel').open, false);
    assert.equal(w.document.querySelectorAll('#wsRelationsPanel input[type=checkbox]').length, 0);
    assert.equal(w.document.querySelectorAll('#wsRelationChoices button').length, 0);
    for (const uid of ['missing-uid', 'missing-parent']) assert.equal(w.document.querySelector('#wsRelationsPanel').textContent.includes(uid), false);
    const search = w.document.getElementById('wsRelationSearch');
    search.value = 'Descripción buscable'; search.dispatchEvent(new w.Event('input'));
    await until(() => w.document.querySelectorAll('#wsRelationChoices button').length === 1, 'Búsqueda por descripción');
    assert.ok(w.document.querySelector('#wsRelationChoices button').textContent.includes('Beta'));
    search.value = 'Contenido único'; search.dispatchEvent(new w.Event('input'));
    await until(() => w.document.querySelectorAll('#wsRelationChoices button').length === 1, 'Búsqueda por notas');
    await w.document.querySelector('#wsRelationChoices button').onclick();
    assert.deepEqual(JSON.parse(ev('JSON.stringify(wsRelations.related)')), ['missing-uid', 'beta-uid']);
    search.value = ''; search.dispatchEvent(new w.Event('input'));
    await until(() => !w.document.querySelector('#wsRelationChoices button'), 'Búsqueda vacía');
    console.log('PASS relaciones contraídas, búsqueda por contenido, selección sin casillas ni UID');
    const notes = w.document.querySelector('#wsElementInputs [data-ws-field=notes]');
    assert.ok(notes, 'Notas editables aunque no sean columna');
    assert.ok(w.document.querySelector('#wsElementInputs [data-ws-field=notesFormat]'));
    w.document.getElementById('wsTogglePreview').click();
    assert.ok(w.document.querySelector('#wsEditorPreview [data-preview-field=notes] strong'));
    notes.value = '# Cambio de borrador'; notes.dispatchEvent(new w.Event('input', { bubbles: true }));
    assert.ok(w.document.getElementById('wsEditorPreview').textContent.includes('Cambio de borrador'));
    w.document.getElementById('wsElementCancel').click();
    assert.equal(await ev('getAll().then(JSON.stringify)'), original);
    console.log('PASS vista previa del editor y cancelar sin escritura');
    const config = ev('structuredClone(appConfig)');
    assert.equal(config.engine.fieldOverrides.tasks.notes.hidden, true);
    assert.equal(config.engine.fieldOverrides.tasks.sprint.hidden, true);
    w.legacyFixture = {
      schemaVersion: 3, config: {
        ...ev('structuredClone(DEFAULT_CONFIG)'), priorities: ['Urgente', 'Después'],
        categories: ['Equipo', 'Personal'], engine: { rules: [], classifications: [], fieldOverrides: {
          tasks: { notes: { label: 'Notas propias', hidden: true }, sprint: { label: 'Sprint', hidden: true } },
          tickets: { category: { label: 'Release' } },
        } },
      },
      tasks: [{ id: 'old-source', uid: 'old-source-uid', type: 'element', templateId: 'tasks',
        title: 'Registro legado', description: '', priority: 'Urgente', category: 'Equipo',
        notes: '# Notas preservadas', link: 'https://example.com/legacy', related: [], parentId: null }],
      timeSessions: [],
    };
    // El importador único convierte el respaldo legado antes de mostrar la revisión.
    await ev(`(async()=>{
      const data=window.legacyFixture;
      const config={...wsClone(DEFAULT_CONFIG),...wsClone(data.config||{})};
      prepareLegacyImportedConfig(config,data.tasks);
      await showWorkspaceImport({...data,format:"kathware-workspace",config,
        definitions:wsClone(definitionPackage(config)),records:wsClone(data.tasks)});
    })()`);
    ev("importControls.querySelector('select').value='restore'");
    await ev("[...importControls.querySelectorAll('button')].find(b=>b.textContent==='Confirmar importación').onclick()");
    const restored=JSON.parse(await ev('getAll().then(JSON.stringify)'));
    assert.equal(restored.length,1);
    for(const [key,value] of Object.entries(w.legacyFixture.tasks[0]))
      assert.deepEqual(restored[0][key],value);
    const snapshot = JSON.parse(JSON.stringify(await ev('buildBackupData()')));
    assert.deepEqual(snapshot.config.priorities, ['Urgente', 'Después']);
    assert.deepEqual(snapshot.config.categories, ['Equipo', 'Personal']);
    assert.equal(snapshot.config.engine.fieldOverrides.tasks.notes.hidden, true);
    assert.ok(ev("allWsFields('tickets').some(f=>f.key==='category'&&f.label==='Release')"));
    ev("wsKind='element';$('workspaceSpaceSelect').value='tasks'");
    assert.ok(ev("wsDetail(window.legacyFixture.tasks[0],wsRecordFields('detail'),'old-source').querySelector('a[href=\"https://example.com/legacy\"]')"));
    w.oldDefinitions = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'fixtures/legacy-synthetic.json'), 'utf8'));
    delete w.oldDefinitions.definitions.records.find((r) => r.uid === 'template-tasks').data.fields.find((f) => f.key === 'notes').visibility;
    await ev('showWorkspaceImport(window.oldDefinitions)');
    await ev("[...importControls.querySelectorAll('button')].find(b=>b.textContent==='Confirmar importación').onclick()");
    assert.ok(ev("wsRecordFields('detail').some(f=>f.key==='notes')"));
    assert.ok(ev("wsTemplate('tickets').data.fields.some(f=>f.key==='category')"));
    console.log('PASS importar backups legados: prioridades, categorías, campos propios y actualización aditiva');
    assert.equal(app.errors.length, 0, app.errors.join('; '));
    console.log('PASS visibilidad histórica conservada sin modificar datos');
  } finally { close(); }
})().catch((error) => { console.error(error); process.exitCode = 1; });
