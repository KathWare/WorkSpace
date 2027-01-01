// KWComment Prueba el recorrido de agenda real con datos y fechas sintéticos.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom');
const {indexedDB,IDBKeyRange}=require('fake-indexeddb');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
 const dom=new JSDOM(fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8'),{
  url:'https://schedule.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,
  beforeParse(w){Object.assign(w,{indexedDB,IDBKeyRange,structuredClone,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});
   w.crypto.randomUUID=require('node:crypto').randomUUID;w.URL.createObjectURL=()=>'blob:test';w.URL.revokeObjectURL=()=>{};
  }
 });
 const w=dom.window,ev=s=>w.eval(s),doc=w.document;
 const button=label=>[...doc.querySelectorAll('button')].find(b=>b.textContent===label);
 try{
  for(let i=0;i<250&&!doc.getElementById('wsAssistantSchedule');i++)await delay(20);
  assert.ok(doc.getElementById('wsAssistantSchedule'),errors.join(';'));
  await require('./fixture.cjs')(w);
  await ev(`(async()=>{let pkg=definitionPackage();pkg.records.push({uid:'schedule-rule',type:'rule',title:'Regla ficticia',data:{enabled:true,templates:['tasks'],triggers:['manual'],inputs:[],parameters:{},condition:true,actions:[{type:'setField',field:'title',value:{literal:'Modificado'}}],order:100,dependencies:[]}});Declarative.validate(pkg);syncDefinitionAdapters();await persistConfig();await wsTransaction([{id:'schedule-record',uid:'schedule-record',type:'element',templateId:'tasks',title:'Original',sprintMode:'none',changeHistory:[]}]);refreshAdminOptions();})()`);
  await button('Agenda y actividad').onclick();
  const panel=doc.getElementById('wsAssistantSchedule');
  const [title,at]=panel.querySelectorAll('input');
  const [frequency,rule,section]=panel.querySelectorAll('select');
  const d=new Date(Date.now()+3600000);d.setSeconds(0,0);
  at.value=new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
  title.value='Revisión ficticia';rule.value='schedule-rule';rule.onchange();section.value='tasks';frequency.value='daily';
  await button('Agregar a la agenda').onclick();
  let state=await w.wsAssistantSchedule.snapshot();assert.equal(state.tasks.length,1);assert.equal(state.tasks[0].ruleUid,'schedule-rule');
  const before=await ev('getAll().then(JSON.stringify)');
  let due=await w.wsAssistantSchedule.tick(d.getTime()+1000);assert.equal(due.length,1);
  assert.equal((await w.wsAssistantSchedule.tick(d.getTime()+2000)).length,0);
  assert.equal(await ev('getAll().then(JSON.stringify)'),before);
  state=await w.wsAssistantSchedule.snapshot();assert.equal(state.history.length,1);assert.equal(state.history[0].status,'pending');
  assert.equal(new Date(state.tasks[0].nextAt).getHours(),d.getHours());
  assert.equal(new Date(state.tasks[0].nextAt).getMinutes(),d.getMinutes());
  await button('Revisar regla: Revisión ficticia').onclick();
  assert.equal(ev('ruleAction.value'),'schedule-rule');assert.equal(ev('useAll.checked'),false);
  assert.equal(await ev('getAll().then(JSON.stringify)'),before);
  await button('Marcar revisado: Revisión ficticia').onclick();
  assert.equal((await w.wsAssistantSchedule.snapshot()).history[0].status,'reviewed');
  await w.wsAssistantSchedule.add({title:'Una vez',at:Date.now()+100000});
  due=await w.wsAssistantSchedule.tick(Date.now()+200000);assert.equal(due.length,1);
  assert.equal((await w.wsAssistantSchedule.snapshot()).tasks.find(t=>t.title==='Una vez').enabled,false);
  await assert.rejects(w.wsAssistantSchedule.add({title:'Ya pasó',at:Date.now()-1000}),/futuras/);
  // KWComment Simula varios días con la app cerrada: solo se crea una revisión recuperada.
  due=await w.wsAssistantSchedule.tick(d.getTime()+8*86400000);assert.equal(due.length,1);
  assert.ok((await w.wsAssistantSchedule.snapshot()).tasks[0].nextAt>d.getTime()+8*86400000);
  assert.deepEqual(errors,[]);
  console.log('PASS agenda UI: alta, periodicidad, deduplicación, revisión sin cambios, aviso único y recuperación');
 }finally{ev('db.close()');dom.window.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
