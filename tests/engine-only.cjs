const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const { JSDOM, VirtualConsole } = require('jsdom');
const { IDBFactory, IDBKeyRange } = require('fake-indexeddb');
const html = fs.readFileSync(path.resolve(__dirname, '../WorkSpace.html'), 'utf8');
const pause = ms => new Promise(r=>setTimeout(r,ms));
async function load(indexedDB = new IDBFactory()) {
  const errors = [], vc = new VirtualConsole();
  vc.on('jsdomError', e=>errors.push(e.message));
  const dom = new JSDOM(html, {url:'https://engine-only.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,
    beforeParse(w){
      Object.assign(w,{indexedDB,IDBKeyRange,structuredClone,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});
      w.crypto.randomUUID=require('node:crypto').randomUUID;
      w.URL.createObjectURL=()=> 'blob:test';w.URL.revokeObjectURL=()=>{};
    }});
  const w=dom.window;
  for(let i=0;i<200&&!w.workspaceReady;i++)await pause(10);
  assert.ok(w.workspaceReady,errors.join('; '));
  return {w,dom,errors,close(){w.eval('db.close()');dom.window.close()}};
}
const asJSON=x=>JSON.parse(JSON.stringify(x));
function empty(w){
  assert.deepEqual(asJSON(w.eval("definitionPackage().records.filter(r=>['template','rule','classification','field'].includes(r.type))")),[]);
  assert.deepEqual([...w.document.querySelectorAll('#workspaceSpaceSelect option')].map(o=>o.value),['']);
}
async function merge(w,pkg){
  w.testPackage=structuredClone(pkg);
  await w.eval('showWorkspaceImport(window.testPackage)');
  await w.eval("[...importControls.querySelectorAll('button')].find(b=>b.textContent==='Confirmar importación').onclick()");
}
(async()=> {
  const db=new IDBFactory();
  let app=await load(db), w=app.w;
  try {
    empty(w);
    w.document.getElementById('openConfig').click();
    assert.equal(w.document.getElementById('workspaceLegacy').classList.contains('hidden'),false);
    assert.equal(w.document.getElementById('configPanel').classList.contains('hidden'),false);
    w.document.getElementById('openReadme').click();
    assert.equal(w.document.getElementById('readmePanel').classList.contains('hidden'),false);
    assert.ok(w.document.querySelector('.wsReadmeSqlPlayground button'));
    app.close();app=await load(db);w=app.w;empty(w);
    // Create structure deliberately. No business configuration seeded.
    const model={format:'kathware-definitions',schemaVersion:1,records:[
      {uid:'template-example',type:'template',title:'Colección',data:{templateId:'example',services:[],fields:[
        {key:'title',type:'text',label:'Título',required:true},{key:'description',type:'textarea',label:'Descripción'}
      ]}}]};
    await merge(w,model);
    const rules={format:'kathware-workspace-rules',schemaVersion:1,rules:[
      {uid:'query-example',type:'rule',title:'Texto',data:{enabled:true,templates:['example'],triggers:['query'],order:1,parameters:{},condition:true,actions:[],dependencies:[],output:'resultado'}},
      {uid:'action-example',type:'rule',title:'Asignar texto',data:{enabled:true,templates:['example'],triggers:['manual'],order:2,parameters:{},condition:true,actions:[{type:'setField',field:'description',value:{rule:'query-example'}}],dependencies:['query-example']}}
    ]};
    await w.eval("wsTransaction([{id:'private-test-row',uid:'private-test-row',type:'element',templateId:'example',title:'Dato que debe permanecer privado',description:'Original'}])");
    const rows=await w.eval('getAll().then(JSON.stringify)');
    const structure=w.eval("JSON.stringify(definitionPackage().records.filter(r=>r.type!=='rule'))");
    await merge(w,rules);
    assert.equal(await w.eval('getAll().then(JSON.stringify)'),rows);
    assert.equal(w.eval("JSON.stringify(definitionPackage().records.filter(r=>r.type!=='rule'))"),structure);
    const pkg=asJSON(w.eval("(()=>{wsKind=kindSelect.value='rule';selectedTaskIds.add('action-example');return wsRuleExport(true)})()"));
    assert.equal(pkg.format,'kathware-workspace-rules');
    assert.deepEqual(pkg.rules.map(r=>r.uid).sort(),['action-example','query-example']);
    assert.ok(!('config' in pkg)&&!('records' in pkg)&&!('definitions' in pkg));
    assert.ok(!JSON.stringify(pkg).includes('Dato que debe permanecer privado'));
    // Reimport rules into same workspace with no duplicate identities or data changes.
    await merge(w,pkg);assert.equal(w.eval("definitionPackage().records.filter(r=>r.type==='rule').length"),2);
    assert.equal(await w.eval('getAll().then(JSON.stringify)'),rows);
    assert.equal(w.eval("JSON.stringify(definitionPackage().records.filter(r=>r.type!=='rule'))"),structure);
    assert.equal(await w.eval("(async()=>Declarative.run(definitionPackage().records.find(r=>r.uid==='action-example'),(await getAll())[0],null,wsContext()).record.description)()"),'resultado');
    // Missing template is rejected before any write.
    const fresh=await load();
    try {empty(fresh.w);fresh.w.testPackage=pkg;await assert.rejects(fresh.w.eval('showWorkspaceImport(window.testPackage)'),/Falta la (plantilla|sección)/);empty(fresh.w);}
    finally {fresh.close();}
    app.close();app=await load(db);w=app.w;
    assert.equal(w.eval("definitionPackage().records.filter(r=>r.type==='rule').length"),2);
    assert.equal(await w.eval('getAll().then(JSON.stringify)'),rows);
    assert.deepEqual(app.errors,[]);
    console.log('PASS motor vacío, selección de reglas con dependencias, reimportación, validación, persistencia y privacidad de elementos');
  } finally {app.close();}
})().catch(error=>{console.error(error);process.exitCode=1});
