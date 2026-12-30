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
  await w.wsLearning.create('Consulta sintética');
  await w.eval("(async()=>{const rows=Array.from({length:30},(_,i)=>({id:'test-'+i,uid:'test-'+i,type:'element',templateId:'ai-learning',title:'Consulta '+String(i).padStart(2,'0'),description:'Pregunta',notes:'Respuesta',userAction:'Revisar',providerName:'Prueba',contextSql:'A'.repeat(3999)+'😀'+'B'.repeat(200000)+'tail-unique-'+i,changeDetails:{sample:i},related:[],parentId:null}));await wsTransaction(rows);wsKind='element';$('workspaceSpaceSelect').value='ai-learning';applyWorkspaceSpace(false);await render();})()");
  const table=doc.getElementById('taskTable'),controls=doc.getElementById('wsLearningTableControls');
  assert.equal(controls.hidden,false);
  assert.equal(table.tBodies[0].rows.length,25);
  assert.equal(table.tHead.rows[0].cells.length,8,'Seis columnas y dos controles');
  assert.ok(table.textContent.length<10000,'La tabla no contiene SQL completo');
  doc.getElementById('wsLearningNext').click();
  await until(()=>doc.getElementById('wsLearningPage').textContent==='Página 2 de 2'&&table.tBodies[0].rows.length===6);
  doc.getElementById('wsLearningAllColumns').checked=true;doc.getElementById('wsLearningAllColumns').onchange();
  await until(()=>table.tHead.rows[0].cells.length>10);
  assert.ok(table.textContent.length<20000,'Todas las columnas siguen teniendo una vista breve');
  await w.eval("($('search').value='tail-unique-29',render())");
  assert.equal(table.tBodies[0].rows.length,1,'La búsqueda encuentra texto al final del campo');
  const row=await w.eval("getAll().then(rs=>rs.find(r=>r.id==='test-29'))");
  const detail=w.wsDetail(row,w.eval("wsRecordFields('detail')"),row.id);
  assert.ok(detail.textContent.length<20000,'El detalle tampoco vuelca el SQL completo');
  const reader=[...detail.querySelectorAll('details')].find(d=>d.querySelector('summary')?.textContent==='Leer completo: Contexto SQL autorizado');
  assert.ok(reader);reader.open=true;reader.ontoggle();assert.ok(reader.querySelector('pre').textContent.length<=4000);
  const next=[...reader.querySelectorAll('button')].find(b=>b.textContent==='Parte siguiente');next.click();await pause(0);
  assert.match(reader.querySelector('[role=status]').textContent,/Parte 2/);
  const f={key:'contextSql',label:'Contexto SQL autorizado',type:'textarea'};
  const editor=w.wsControl(f,row.contextSql,'ai-learning'),marker=editor.querySelector('[data-ws-field]');
  assert.equal(w.wsReadControl(marker,f),row.contextSql,'Sin cambios se conserva el texto exacto');
  const fold=editor.querySelector('details');fold.open=true;fold.ontoggle();
  const area=fold.querySelector('textarea');assert.ok(area.value.length<=4000);
  area.value='X'+area.value.slice(1);area.dispatchEvent(new w.Event('input',{bubbles:true}));
  const page2=[...fold.querySelectorAll('button')].find(b=>b.textContent==='Parte siguiente');page2.click();
  const expected='X'+row.contextSql.slice(1);
  assert.equal(w.wsReadControl(marker,f),expected,'Editar una parte conserva el resto y los pares Unicode');
  w.testRow=row;w.eval('openWsElement(window.testRow)');
  const form=doc.getElementById('wsElementForm');
  const title=form.querySelector('[data-ws-field=title]');title.value='Título actualizado';
  await form.onsubmit({preventDefault(){},submitter:null});
  const saved=await w.eval("getAll().then(rs=>rs.find(r=>r.id==='test-29'))");
  assert.equal(saved.contextSql,row.contextSql,'Guardar otro campo conserva SQL completo');
  assert.deepEqual(JSON.parse(JSON.stringify(saved.changeDetails)),{sample:29});
  assert.equal(saved.title,'Título actualizado');
  assert.deepEqual(errors,[]);
  console.log('PASS 30 registros y 6 MB de SQL, páginas, columnas, búsqueda completa, lectura y edición por partes sin pérdida');
 }finally{w.eval('db.close()');dom.window.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
