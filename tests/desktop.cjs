const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const {randomUUID,webcrypto}=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
const bridge=fs.readFileSync(path.resolve(__dirname,'../desktop-project/bridge.js'),'utf8').replace('"__WORKSPACE_DROPBOX_APP_KEY__"','"fixture-desktop-app"');
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn){for(let i=0;i<200;i++){if(await fn())return;await pause(10)}throw Error('Tiempo agotado en Windows simulado');}
async function load(indexedDB=new IDBFactory()){
  const net={invocations:[],toasts:[],cancel:false,granted:true,requests:[]},errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
  const dom=new JSDOM(html,{url:'https://tauri.localhost/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
    Object.assign(w,{indexedDB,IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});
    w.crypto.randomUUID=randomUUID;Object.defineProperty(w.crypto,'subtle',{value:webcrypto.subtle});
    w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
    w.__TAURI__={core:{invoke:async(name,args)=>{net.invocations.push({name,args});return name==='ws_save_document'?{cancelled:net.cancel}:undefined}},notification:{isPermissionGranted:async()=>net.granted,requestPermission:async()=>{net.granted=true;return 'granted'},sendNotification:notice=>net.toasts.push(notice)}};
    w.fetch=async url=>{net.requests.push(url);throw Error('La prueba Windows no usa servicios reales')};
    w.URL.createObjectURL=()=>{throw Error('Windows debe guardar mediante el selector nativo')};w.URL.revokeObjectURL=()=>{};
    w.eval(bridge);
  }});
  const w=dom.window;await until(()=>w.workspaceReady);await pause(750);
  return {w,net,errors,indexedDB,close(){w.eval('db.close()');w.close()}};
}
(async()=>{
  let app=await load(),w=app.w;
  try{
    assert.ok(!w.Capacitor);assert.equal(w.wsDesktop.platform,'windows');assert.equal(w.wsCloudSync.mode,'local');
    assert.ok([...w.document.querySelectorAll('h3,h4')].some(h=>h.textContent==='Avisos de fechas en Windows'));
    await require('./fixture.cjs')(w);
    await w.eval("wsTransaction([{id:'desktop-one',uid:'desktop-one',type:'element',templateId:'tasks',title:'Registro de prueba Windows'}])");
    await w.document.getElementById('wsSaveLocalBackup').onclick();
    const save=app.net.invocations.find(c=>c.name==='ws_save_document');assert.ok(save);assert.equal(save.args.mime,'application/json');
    assert.ok(JSON.parse(save.args.content).records.some(r=>r.id==='desktop-one'));assert.deepEqual(app.net.requests,[]);
    app.net.cancel=true;await w.document.getElementById('wsSaveLocalBackup').onclick();assert.match(w.document.getElementById('wsLocalBackupInfo').textContent,/cancelado/);
    await w.wsSaveText('{"example":true}\n','workspace-aprendizaje.jsonl','application/x-ndjson');assert.equal(app.net.invocations.at(-1).args.mime,'application/x-ndjson');
    // KWComment El puente transmite bytes PDF en base64 y conserva la cancelación del selector Windows.
    app.net.cancel=false;const pdfBytes=Uint8Array.from([37,80,68,70,45,49,46,55]);await w.wsDocuments.saveBytes(pdfBytes,'sintetico.pdf');
    const pdfSave=app.net.invocations.at(-1);assert.equal(pdfSave.args.encoding,'base64');assert.equal(pdfSave.args.mime,'application/pdf');assert.deepEqual(Buffer.from(pdfSave.args.content,'base64'),Buffer.from(pdfBytes));
    const connect=[...w.document.querySelectorAll('#wsDropboxSettings button')].find(b=>b.textContent==='Conectar cuenta de Dropbox');await connect.onclick();
    const oauth=app.net.invocations.find(c=>c.name==='ws_open_external');assert.ok(oauth);assert.ok(oauth.args.url.startsWith('https://www.dropbox.com/oauth2/authorize?'));assert.equal(w.location.origin,'https://tauri.localhost');
    await assert.rejects(w.wsDesktop.openExternal({url:'file:///C:/private.txt'}),/HTTP/);
    console.log('PASS Windows: mismo HTML, backup nativo JSON/JSONL, cancelación y Dropbox en navegador externo sin red real');
    const notices=w.wsDesktop.notifications;
    await notices.schedule({notifications:[{id:101,title:'Aviso inicial',body:'Sintético',schedule:{at:new Date(Date.now()+40)}}]});
    await notices.schedule({notifications:[{id:101,title:'Aviso actualizado',body:'Sintético',schedule:{at:new Date(Date.now()+40)}}]});
    await pause(90);assert.equal(app.net.toasts.length,1);assert.equal(app.net.toasts[0].title,'Aviso actualizado');
    await notices.schedule({notifications:[{id:102,title:'Cancelado',body:'Sintético',schedule:{at:new Date(Date.now()+40)}}]});await notices.cancel({notifications:[{id:102}]});await pause(70);assert.equal(app.net.toasts.length,1);
    await notices.schedule({notifications:[{id:103,title:'Futuro lejano',body:'Sintético',schedule:{at:new Date(Date.now()+2147489999)}}]});await pause(20);assert.equal(app.net.toasts.length,1);assert.equal((await notices.getPending()).notifications.length,1);await notices.cancel({notifications:[{id:103}]});
    app.net.granted=false;await assert.rejects(notices.schedule({notifications:[{id:104,schedule:{at:new Date(Date.now()+20)}}]}),/avisos/);
    assert.equal((await notices.requestPermissions()).display,'granted');
    console.log('PASS Windows: avisos instalados simulados, reemplazo sin duplicados, cancelación, fechas lejanas y permiso');
    const db=app.indexedDB;app.close();app=await load(db);w=app.w;
    const record=await w.eval("getAll().then(rs=>rs.find(r=>r.id==='desktop-one'))");assert.ok(record);assert.match(record.recordCode,/^EL-/);assert.deepEqual(app.errors,[]);
    console.log('PASS Windows: IndexedDB persiste al reabrir el mismo origen e identidad');
  }finally{app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
