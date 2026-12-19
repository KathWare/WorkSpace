const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { JSDOM, VirtualConsole } = require('jsdom');
const { indexedDB, IDBKeyRange } = require('fake-indexeddb');
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
const html = fs.readFileSync(path.resolve(__dirname, '../WorkSpace.html'), 'utf8');

(async () => {
  const errors = [], console = new VirtualConsole();
  console.on('jsdomError', error => errors.push(error.message));
  const dom = new JSDOM(html, {
    url: 'https://manual-rules.test/', runScripts: 'dangerously', pretendToBeVisual: true,
    virtualConsole: console,
    beforeParse(w) {
      Object.assign(w, { indexedDB, IDBKeyRange, structuredClone, confirm: () => true,
        alert: () => {}, matchMedia: () => ({ matches: false }) });
      w.crypto.randomUUID = require('node:crypto').randomUUID;
      w.URL.createObjectURL = () => 'blob:test';
      w.URL.revokeObjectURL = () => {};
    },
  });
  const w = dom.window, ev = source => w.eval(source);
  const button = label => [...w.document.querySelectorAll('button')].find(b => b.textContent === label);
  try {
    for (let i = 0; i < 200 && !w.workspaceReady; i++) await delay(10);
    assert.equal(w.workspaceReady, true, errors.join('; '));
    await require('./fixture.cjs')(w);
    await ev(`(async () => {
      const pkg = definitionPackage();
      pkg.records.push({uid:'test-jira-template',type:'template',title:'Registro de prueba',data:{templateId:'test-jira',fields:[
        {key:'title',label:'Título',type:'text',required:true},
        {key:'number',label:'Número',type:'number'},
        {key:'url',label:'URL',type:'text'}]}});
      syncDefinitionAdapters();
      const sql = "ON EVENTS ('manual'); FOR TEMPLATES ('Mis Tareas'); INPUTS (\\\"number\\\" NUMBER LABEL 'Número' REQUIRED); WHEN TRUE; DO BEGIN ENSURE RELATED RECORD IN 'Registro de prueba' MATCHING \\\"number\\\" = :number SET \\\"title\\\" = CONCAT('Work item ', :number), \\\"number\\\" = :number, \\\"url\\\" = CONCAT('https://example.test/', :number); END;";
      const data = wsSqlParse(sql, {enabled:true,parameters:{},actions:[],condition:true,templates:['tasks'],triggers:['manual'],order:100,dependencies:[]}, allWsFields('tasks'));
      pkg.records.push({uid:'test-related-rule',type:'rule',title:'Relacionar work item',data});
      pkg.records.push({uid:'test-date-rule',type:'rule',title:'Fecha manual',data:{enabled:true,templates:['tasks'],triggers:['manual'],inputs:[{key:'date',label:'Fecha',type:'date',required:true}],parameters:{},condition:true,actions:[{type:'setField',field:'dueDate',value:{parameter:'date'}}],order:100,dependencies:[]}});
      Declarative.validate(pkg); syncDefinitionAdapters(); await persistConfig();
      await wsTransaction([1,2].map(n => ({id:'manual-'+n,uid:'manual-'+n,type:'element',templateId:'tasks',title:'Origen '+n,sprintMode:'none',changeHistory:[]})));
      refreshAdminOptions(); $('workspaceSpaceSelect').value='tasks'; applyWorkspaceSpace(false);
      selectedTaskIds.add('manual-1'); selectedTaskIds.add('manual-2'); refreshManualRules(); ruleAction.value='test-related-rule';
    })()`);
    const before = await ev('getAll().then(JSON.stringify)');
    w.prompt = () => '42';
    await button('Ver qué cambiaría').onclick();
    assert.equal(await ev('getAll().then(JSON.stringify)'), before, 'Preview must not write');
    assert.ok(button('Confirmar estos cambios'), ev("JSON.stringify({result:actionResult.textContent,status:$('statusMessage').textContent,rule:definitionPackage().records.find(r=>r.uid===ruleAction.value),selected:[...selectedTaskIds]})"));
    await button('Confirmar estos cambios').onclick();
    let rows = await ev('getAll()');
    let related = rows.filter(row => row.templateId === 'test-jira');
    assert.equal(related.length, 1, 'A shared input must create one related record');
    assert.equal(related[0].number, 42);
    for (const row of rows.filter(row => row.templateId === 'tasks'))
      assert.equal(row.related.filter(uid => uid === related[0].uid).length, 1);
    global.console.log('PASS manual SQL: preview, atomic confirmation and one shared related record');

    ev("selectedTaskIds.add('manual-1');selectedTaskIds.add('manual-2');refreshManualRules();ruleAction.value='test-related-rule'");
    await button('Ver qué cambiaría').onclick();
    if (button('Confirmar estos cambios')) await button('Confirmar estos cambios').onclick();
    rows = await ev('getAll()');
    assert.equal(rows.filter(row => row.templateId === 'test-jira').length, 1);
    global.console.log('PASS rerunning the rule reuses its related record');

    ev("selectedTaskIds.add('manual-1');refreshManualRules();ruleAction.value='test-date-rule'");
    for (const invalid of ['2026-02-30', '2026-12-11T10:00:00Z', '11/12/2026']) {
      const saved = await ev('getAll().then(JSON.stringify)');
      w.prompt = () => invalid;
      await button('Ver qué cambiaría').onclick();
      assert.equal(await ev('getAll().then(JSON.stringify)'), saved);
      assert.match(w.document.getElementById('statusMessage').textContent, /fecha real/);
    }
    w.prompt = () => null;
    await button('Ver qué cambiaría').onclick();
    assert.match(w.document.getElementById('statusMessage').textContent, /cancelada/);
    w.prompt = () => '2026-12-15';
    await button('Ver qué cambiaría').onclick();
    assert.ok(button('Confirmar estos cambios'), ev('actionResult.textContent'));
    await button('Confirmar estos cambios').onclick();
    assert.equal((await ev('getAll()')).find(row => row.id === 'manual-1').dueDate, '2026-12-15');
    global.console.log('PASS manual dates reject impossible dates and timestamps; cancel writes nothing');
    ev("selectedTaskIds.add('manual-1');refreshManualRules();ruleAction.value='test-date-rule'");
    w.prompt = () => '2026-12-16';
    await button('Ver qué cambiaría').onclick();
    await ev("(async()=>{const r=(await getAll()).find(r=>r.id==='manual-1');r.notes='Cambio posterior a la revisión';await wsTransaction([r])})()");
    await button('Confirmar estos cambios').onclick();
    const fresh = (await ev('getAll()')).find(row => row.id === 'manual-1');
    assert.equal(fresh.dueDate, '2026-12-15');
    assert.equal(fresh.notes, 'Cambio posterior a la revisión');
    assert.match(w.document.getElementById('statusMessage').textContent, /cambiaron desde la revisión/);
    global.console.log('PASS stale manual confirmations preserve newer edits');
    assert.equal(errors.length, 0, errors.join('; '));
  } finally {
    ev('db.close()'); dom.window.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
