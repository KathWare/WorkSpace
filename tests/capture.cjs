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

  await until(()=>w.wsComposeAttachment);
  const before=await w.eval("getAll().then(r=>r.length)");
  const text="Mensaje sintético <script>throw Error('NO')</script>";
  w.wsCapture.open(text,"Captura sintética");
  assert.equal(w.wsComposeAttachment.current.name,"Captura sintética.txt");
  assert.equal(w.wsComposeAttachment.current.size,new TextEncoder().encode(text).length);
  assert.equal(doc.getElementById("wsCapturePanel"),null);
  assert.equal(doc.getElementById("wsOpenCapture"),null);
  assert.equal(await w.eval("getAll().then(r=>r.length)"),before);
  assert.equal(doc.querySelector("dialog[open]"),null);
  assert.throws(()=>w.wsCapture.open("Segundo","Siguiente"),/Ya hay un adjunto/);
  assert.equal(w.wsComposeAttachment.current.name,"Captura sintética.txt");
  w.wsComposeAttachment.set(null);assert.equal(w.wsComposeAttachment.current,null);
  assert.deepEqual(errors,[]);console.log("PASS captura compartida usa Adjuntar, no ejecuta HTML ni crea registros y conserva el adjunto previo");
 }finally{w.eval('db.close()');dom.window.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
