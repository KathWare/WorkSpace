// KWComment WS:MODULO captureTests — Prueba captura de texto y guardado en editor visual sin servicios externos.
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

  await until(()=>doc.getElementById("wsOpenCapture"));
  w.eval("$('workspaceSpaceSelect').value='tasks';wsKind='element';applyWorkspaceSpace(false)");
  const before=await w.eval("getAll().then(r=>r.length)");w.wsCapture.open("Mensaje sintético <script>throw Error('NO')</script>","Captura sintética");
  const panel=doc.getElementById("wsCapturePanel");
  assert.equal(panel.querySelector("textarea").value,"Mensaje sintético <script>throw Error('NO')</script>");
  assert.equal(await w.eval("getAll().then(r=>r.length)"),before);
  [...panel.querySelectorAll("button")].find(b=>b.textContent==="Preparar nuevo registro").click();
  assert.equal(doc.querySelector('#wsElementInputs [data-ws-field="notes"]').value,"Mensaje sintético <script>throw Error('NO')</script>");
  assert.equal(await w.eval("getAll().then(r=>r.length)"),before);
  await doc.getElementById("wsElementForm").onsubmit(new w.Event("submit",{bubbles:true,cancelable:true}));await pause(500);
  await until(()=>doc.getElementById("wsElementEditor").classList.contains("hidden"));
  const captured=await w.eval("getAll().then(rs=>rs.find(r=>r.title==='Captura sintética'))");assert.ok(captured);assert.match(captured.notes,/Mensaje sintético/);
  assert.deepEqual(errors,[]);console.log("PASS captura local de texto no ejecuta HTML, no guarda antes de la aprobación del editor");
 }finally{w.eval('db.close()');dom.window.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
