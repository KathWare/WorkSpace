// KWComment WS:MODULO learningAccessibilityTests — Prueba la vista accesible con SQL extenso sin servicios externos.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const {randomUUID}=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn){for(let i=0;i<400;i++){if(fn())return;await pause(10)}throw Error('Tiempo agotado')}
(async()=>{
 const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
 const dom=new JSDOM(html,{url:'https://learning-accessibility.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
  Object.assign(w,{indexedDB:new IDBFactory(),IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});
  w.crypto.randomUUID=randomUUID;w.URL.createObjectURL=()=> 'blob:fixture';w.URL.revokeObjectURL=()=>{};
  w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};
  w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
  w.fetch=async()=>{throw Error('La prueba no usa red')};
 }});
 const w=dom.window,doc=w.document;
 try{
  await until(()=>w.workspaceReady);await w.wsLocalBackup.ready;

  await require('./fixture.cjs')(w);
  const sample='Descripción completa '+ 'dato sintético '.repeat(53);
  w.testLong=sample; const row=w.eval('wsNormalizeHeadings({id:"r",uid:"r",templateId:"tasks",title:"Título",description:window.testLong,notes:"Notas existentes",notesFormat:"markdown"},allWsFields("tasks"))');
  assert.equal(row.id,'r');assert.ok(row.description.length<=320);assert.ok(row.notes.includes(sample));assert.ok(row.notes.endsWith("Notas existentes"));
  const unchanged=w.eval('wsNormalizeHeadings({title:"Título",description:window.testLong,notes:"columna,valor",notesFormat:"csv"},allWsFields("tasks"))');assert.equal(unchanged.description,sample);
  await w.wsLearning.create(sample);const learned=await w.eval("getAll().then(rs=>rs.find(r=>r.templateId==='ai-learning'))");assert.equal(learned.requestText,sample);assert.ok(learned.title.length<=65);assert.equal(w.wsRequestText(learned),sample);
  const imported=w.wsMergeImportedElements([{...learned,description:'Resumen',requestText:sample}],[learned]);assert.equal(imported[0].requestText,sample);
  await w.eval("wsTransaction([{id:'autosave',uid:'autosave',type:'element',templateId:'tasks',title:'Notas',notes:'Anterior',notesFormat:'markdown',related:[],parentId:null}])");
  w.eval("$('workspaceSpaceSelect').value='tasks';wsKind='element';applyWorkspaceSpace(false)");
  const record=await w.eval("getAll().then(rs=>rs.find(r=>r.id==='autosave'))");w.testRecord=record;w.eval("openWsElement(window.testRecord)");
  const note=doc.querySelector('#wsElementInputs [data-ws-field=notes]');assert.ok(note);note.value='# Guardado automático';note.dispatchEvent(new w.Event('input',{bubbles:true}));
  await pause(800);const saved=await w.eval("getAll().then(rs=>rs.find(r=>r.id==='autosave'))");assert.equal(saved.notes,'# Guardado automático');assert.equal(saved.uid,'autosave');assert.ok(doc.getElementById('wsEditorPreview').textContent.includes('Guardado automático'));
  await w.wsExperience.setExperience('learning');assert.equal(w.wsExperience.current(),'learning');assert.equal(doc.documentElement.dataset.wsMode,'learning');assert.equal(doc.getElementById('wsSectionHelp').hidden,false);
  await w.wsExperience.setExperience('basic');assert.equal(doc.getElementById('wsSectionHelp').hidden,true);
  await w.wsExperience.setExperience('developer');assert.equal(doc.documentElement.dataset.wsMode,'developer');assert.match(doc.getElementById('wsSectionHelp').textContent,/SELECT/);
  assert.equal(doc.getElementById('wsAiUseRequestHistory').checked,false);const sql=w.wsSqlContext.render({aiHistory:{warning:'Historial no confiable',templates:[{title:'Solicitudes',records:[{request:'texto sintético'}]}]}});assert.match(sql,/Historial no confiable/);assert.match(sql,/texto sintético/);
  assert.deepEqual(errors,[]);console.log('PASS notas Markdown guardadas y preview, tres modos, normalización sin pérdida, requestText y contexto explícito');
 }finally{w.eval('db.close()');dom.window.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
