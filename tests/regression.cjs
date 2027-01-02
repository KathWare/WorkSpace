const fs = require("fs"),
  assert = require("node:assert/strict");
const { JSDOM, VirtualConsole } = require("jsdom");
const { indexedDB, IDBKeyRange } = require("fake-indexeddb");
const html = fs.readFileSync(
    require("node:path").resolve(__dirname, "../WorkSpace.html"),
    "utf8",
  ),
  delay = (ms) => new Promise((r) => setTimeout(r, ms));
const eq = (a, b, msg) =>
  assert.equal(JSON.stringify(a), JSON.stringify(b), msg);
const results = [];
async function env() {
  const errors = [],
    vc = new VirtualConsole();
  vc.on("jsdomError", (e) => errors.push(e.message));
  const d = new JSDOM(html, {
    url: "https://regression.test/WorkSpace.html",
    runScripts: "dangerously",
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(w) {
      Object.assign(w, {
        indexedDB,
        IDBKeyRange,
        structuredClone,
        confirm: () => true,
        alert: () => {},
        matchMedia: () => ({ matches: false }),
      });
      w.crypto.randomUUID = require("crypto").randomUUID;
      w.URL.createObjectURL = () => "blob:test";
      w.URL.revokeObjectURL = () => {};
      w.navigator.clipboard = { writeText: async () => {} };
    },
  });
  for (let i = 0; i < 100 && !d.window.workspaceReady; i++) await delay(10);
  assert.equal(
    d.window.workspaceReady,
    true,
    errors.join(";") +
      " " +
      d.window.document.getElementById("statusMessage").textContent,
  );
  await require("./fixture.cjs")(d.window);
  return { d, w: d.window, errors };
}
(async () => {
  let { d, w, errors } = await env();
  const ev = (s) => w.eval(s);
  try {
    await ev(
      `(async()=>{const rows=Array.from({length:104},(_,i)=>({id:'old-'+i,templateId:i%13===0?'tickets':'tasks',title:'Registro '+i,description:'',status:i%2?'Pendiente':'Closed',priority:'Personalizada',sprint:'FY27 Sprint 3',sprintMode:i%2?'fixed':'none',startDate:'2026-09-21',dueDate:'2026-10-02',notes:'# Notas\\n[Enlace](https://example.com)',notesFormat:'markdown',changeHistory:[{at:'2026-09-22T10:00:00Z',field:'title',from:'Anterior',to:'Registro '+i,source:'user'}],reviewHistory:[{at:'2026-09-22T10:00:00Z',newDueDate:'2026-10-02'}],opaque:{retain:[1,2,3]}}));await wsTransaction(rows,null,[{id:'session-1',taskId:'old-1',method:'flowtime',events:[{type:'start',at:'2026-09-21T10:00:00Z'},{type:'pause',at:'2026-09-21T10:30:00Z'},{type:'resume',at:'2026-09-21T10:40:00Z'},{type:'stop',at:'2026-09-21T11:00:00Z'}]}]);})()`,
    );
    const before = await ev("getAll().then(JSON.stringify)"),
      times = await ev("getAllSessions().then(JSON.stringify)");
    ev("db.close()");
    d.window.close();
    ({ d, w, errors } = await env());
    assert.equal(await ev("getAll().then(JSON.stringify)"), before);
    assert.equal(await ev("getAllSessions().then(JSON.stringify)"), times);
    results.push(
      "104 registros históricos y sesiones sin reescritura al reiniciar",
    );
    const duration = await ev(
      "getAllSessions().then(s=>sessionDurations(s[0]))",
    );
    assert.equal(duration.work, 50 * 60000);
    assert.equal(duration.pause, 10 * 60000);
    results.push("Flowtime conserva trabajo, pausa y total históricos");
    await ev(
      `(async()=>{const p=definitionPackage();p.records.push({uid:'tpl-books',type:'template',title:'Biblioteca',data:{templateId:'books',services:['timer'],fields:[{key:'title',label:'Nombre del libro',type:'text',required:true},{key:'description',label:'Resumen',type:'textarea'},{key:'score',label:'Puntaje',type:'number'},{key:'done',label:'Leído',type:'checkbox'},{key:'genre',label:'Géneros',type:'multiselect',options:['Policial','Fantasía']},{key:'choice',label:'Recomendación',type:'classification',options:['Sí','No']},{key:'result',label:'Resultado',type:'text'},{key:'hidden',label:'Oculto',type:'text',hidden:true}]}});p.records.push({uid:'rule-books',type:'rule',title:'Evaluar lectura',data:{enabled:true,templates:['books'],triggers:['create','update'],order:1,parameters:{},condition:{op:'and',args:[{op:'greaterThan',args:[{field:'score'},7]},{op:'or',args:[{op:'contains',args:[{field:'genre'},'Policial']},{op:'contains',args:[{field:'genre'},'Fantasía']}]},{op:'not',args:[{field:'done'}]}]},actions:[{type:'setField',field:'result',value:'Pendiente de lectura'}]}});Declarative.validate(p);syncDefinitionAdapters();await persistConfig();refreshAdminOptions();$('workspaceSpaceSelect').value='books';wsKind=kindSelect.value='element';applyWorkspaceSpace(false);openWsElement(null)})()`,
    );
    ev(
      `$('wsElementInputs').querySelector('[data-ws-field=title]').value='Un libro';$('wsElementInputs').querySelector('[data-ws-field=score]').value='9';$('wsElementInputs').querySelector('[data-ws-field=genre] input[value=Policial]').checked=true;$('wsElementInputs').querySelector('[data-ws-field=choice]').value='Sí';$('wsElementForm').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}))`,
    );
    await delay(70);
    let book = await ev("getAll().then(r=>r.find(x=>x.title==='Un libro'))");
    assert.ok(book, w.document.getElementById("wsEditorStatus").textContent);
    assert.equal(book.score, 9);
    eq(book.genre, ["Policial"]);
    assert.equal(book.done, false);
    assert.equal(book.result, "Pendiente de lectura");
    assert.equal(book.description, "");
    results.push(
      "Formulario: tipos, nombres cambiados, descripción opcional y regla Y/O/NO",
    );
    await ev(
      `(async()=>{const r=(await getAll()).find(x=>x.title==='Un libro');r.hidden='Conservar secreto';await wsTransaction([r]);await applyQuickEdit(r,'choice','No')})()`,
    );
    book = await ev("getAll().then(r=>r.find(x=>x.title==='Un libro'))");
    assert.equal(book.hidden, "Conservar secreto");
    assert.ok(book.changeHistory.some((e) => e.field === "choice"));
    results.push(
      "Edición rápida usa reglas e historial y preserva campos ocultos",
    );
    ev(
      `selectedTaskIds.clear();selectedTaskIds.add('${book.id}');syncTemplateControls(true);$('wsBulkPicker').value='done';$('wsBulkPicker').dispatchEvent(new Event('change'));const box=$('extraBulk').querySelector('[data-bulk-field=done]');box.querySelector('[data-ws-field=done]').value='true';box.querySelector('[data-ws-field=done]').dispatchEvent(new Event('change',{bubbles:true}))`,
    );
    await ev("$('applyBulk').onclick()");
    book = await ev("getAll().then(r=>r.find(x=>x.title==='Un libro'))");
    assert.equal(book.done, true);
    assert.equal(book.hidden, "Conservar secreto");
    assert.ok(book.changeHistory.some((e) => e.field === "done"));
    results.push("Lotes tipados e historial sin perder campos no editados");
    ev(`wsFilterDraft.score={op:'greaterThanOrEqual',value:'10'};render()`);
    await delay(30);
    assert.equal(
      w.document.querySelectorAll("#taskList tr[data-id]").length,
      0,
    );
    ev(`wsFilterDraft.score.value='8';render()`);
    await delay(30);
    assert.equal(
      w.document.querySelectorAll("#taskList tr[data-id]").length,
      1,
    );
    results.push("Filtros universales numéricos");
    await ev("$('clearFilters').onclick()");
    ev("$('search').value='Un libro';sortField='score';sortDirection='desc'");
    await ev("$('saveDefaultView').onclick()");
    ev("db.close()");
    d.window.close();
    ({ d, w, errors } = await env());
    assert.equal(
      w.document.getElementById("workspaceSpaceSelect").value,
      "books",
    );
    assert.equal(w.document.getElementById("search").value, "Un libro");
    assert.equal(ev("sortField"), "score");
    results.push(
      "Vista por plantilla y orden por campo personalizado restaurados",
    );
    const snapshot = await ev("buildBackupData()");
    assert.equal(snapshot.tasks.length, 105);
    assert.ok(snapshot.config.startupView);
    assert.ok(snapshot.config.engine.definitions);
    eq(snapshot.timeSessions[0].events, [
      { type: "start", at: "2026-09-21T10:00:00Z" },
      { type: "pause", at: "2026-09-21T10:30:00Z" },
      { type: "resume", at: "2026-09-21T10:40:00Z" },
      { type: "stop", at: "2026-09-21T11:00:00Z" },
    ]);
    results.push(
      "Backup completo incluye datos, sesiones, configuración e historiales",
    );
    const pub = await ev("wsExport('definitions')");
    assert.equal(pub.records, undefined);
    assert.equal(pub.timeSessions, undefined);
    assert.ok(pub.definitions.records.some((x) => x.uid === "tpl-books"));
    results.push("Exportación compartible excluye datos y sesiones");
    ev("exportData.checked=true");
    const pkg = await ev("wsExport('template')");
    assert.equal(pkg.records.length, 1);
    assert.equal(pkg.records[0].uid, "item-1");
    assert.notEqual(pkg.records[0].id, book.id);
    results.push("Exportación de plantilla con identidades locales");
    w.packageFixture = JSON.parse(JSON.stringify(pkg));
    await ev("showWorkspaceImport(window.packageFixture)");
    ev("importControls.querySelector('select').value='clone'");
    await ev(
      "[...importControls.querySelectorAll('button')].find(b=>b.textContent==='Confirmar importación').onclick()",
    );
    const books = await ev(
      "getAll().then(rows=>rows.filter(r=>r.title==='Un libro'))",
    );
    assert.equal(books.length, 2);
    assert.notEqual(books[0].templateId, books[1].templateId);
    eq(books[1].opaque, book.opaque);
    results.push("Importación como copia con nueva plantilla e identidades");
    w.restoreFixture = JSON.parse(JSON.stringify(snapshot));
    await ev("showWorkspaceImport(window.restoreFixture)");
    ev("importControls.querySelector('select').value='restore'");
    await ev(
      "[...importControls.querySelectorAll('button')].find(b=>b.textContent==='Confirmar importación').onclick()",
    );
    eq(await ev("getAll()"), snapshot.tasks);
    eq(await ev("getAllSessions()"), snapshot.timeSessions);
    results.push("Restauración atómica de backup y comparación completa");
    const treeErrors = await ev(
      `(()=>{const rows=[{id:'a',uid:'a',parentId:'b'},{id:'b',uid:'b',parentId:null}];let n=0;for(const item of [{id:'b',uid:'b',parentId:'a',related:[]},{id:'c',uid:'c',parentId:null,related:['c']}])try{wsValidateRelations(item,rows)}catch{n++}return n})()`,
    );
    assert.equal(treeErrors, 2);
    results.push("Relaciones: rechaza autorreferencias y ciclos de padres");
    assert.equal(errors.length, 0, errors.join(";"));
    console.log(results.map((x, i) => `PASS ${i + 1}. ${x}`).join("\n"));
  } finally {
    w.eval("db.close()");
    d.window.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
