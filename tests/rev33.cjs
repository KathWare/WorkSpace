// KWComment WS:MODULO rev33 — Simula destinos, errores Dropbox, conflictos y avisos sin una cuenta ni archivos reales.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const {randomUUID}=require('node:crypto');const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
const pause=ms=>new Promise(r=>setTimeout(r,ms)),plain=v=>JSON.parse(JSON.stringify(v));
// KWComment WS:FUNCION until — Espera los cambios de estado de una prueba sin bloquear la aplicación.
async function until(fn){for(let i=0;i<400;i++){if(await fn())return;await pause(10)}throw Error('Tiempo agotado en sincronización 33');}
// KWComment WS:FUNCION load — Instancia el HTML con persistencia y servicios nativos/HTTP ficticios.
async function load({indexedDB=new IDBFactory(),net={calls:[],files:[],rev:'remote-1',download:null,conflict:false,cancel:false},native=true}={}){
 const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
 const dom=new JSDOM(html,{url:'https://sync33.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
  Object.assign(w,{indexedDB,IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});w.crypto.randomUUID=randomUUID;
  w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
  if(native)w.Capacitor={Plugins:{WorkspaceSecureStore:{publicConfig:async()=>({dropboxAppKey:'fixture-public'}),load:async()=>({value:JSON.stringify({key:'fixture-public',refresh:'fixture-refresh',account:'fixture-account'})}),save:async()=>{},remove:async()=>{},saveDocument:async d=>{net.files.push(d);return {cancelled:net.cancel}}}}};
  w.URL.createObjectURL=()=>{throw Error('No debe generar descargas en el modo Dropbox')};w.URL.revokeObjectURL=()=>{};
  w.fetch=async(url,options={})=>{net.calls.push({url,options});if(url.includes('oauth2/token'))return new Response(JSON.stringify({access_token:'fixture-access',expires_in:3600}));
   if(url.includes('files/upload')){const arg=JSON.parse(options.headers['Dropbox-API-Arg']);net.lastUpload={arg,data:JSON.parse(options.body)};if(net.conflict||arg.mode.update&&arg.mode.update!==net.rev)return new Response(JSON.stringify({error_summary:'path/conflict/file/..'}),{status:409});net.rev='remote-'+(Number(net.rev.split('-')[1])+1);return new Response(JSON.stringify({rev:net.rev}));}
   if(url.includes('files/download')){assert.equal(options.method,'GET','Evitar POST vacío rechazado por algunos clientes');assert.equal(options.body,undefined);assert.equal(options.headers['Content-Type'],undefined);assert.equal(options.cache,'no-store');if(net.badRequest)return new Response('Bad HTTP Content-Type',{status:400,headers:{'X-Dropbox-Request-Id':'fixture-request'}});assert.ok(net.download);return new Response(JSON.stringify(net.download),{headers:{'Dropbox-API-Result':JSON.stringify({rev:net.rev})}});}
   throw Error('Red no simulada: '+url);
  };
 }});
 const w=dom.window;await until(()=>w.workspaceReady);await w.wsSynchronization.ready;if(native)await until(()=>w.wsCloudSync.connected);
 return {w,net,errors,indexedDB,close(){w.eval('db.close()');w.close()}};
}
const node=(w,id)=>w.document.getElementById(id),button=(w,text)=>{const b=[...w.document.querySelectorAll('button')].find(b=>b.textContent===text);assert.ok(b,text);return b};
// KWComment WS:FUNCION put — Guarda una preferencia ficticia conservando las mismas APIs de IndexedDB que usa la app.
async function put(w,key,value){w.fixturePref={key,value};await w.eval('new Promise((resolve,reject)=>{const tx=db.transaction("config","readwrite");tx.objectStore("config").put(window.fixturePref);tx.oncomplete=resolve;tx.onabort=tx.onerror=()=>reject(tx.error)})');}
(async()=>{
 let app=await load(),w=app.w;
 try{
  await require('./fixture.cjs')(w);await w.eval("wsTransaction([{id:'sync-record',uid:'sync-record',type:'element',templateId:'tasks',title:'Registro conservado',description:'Original'}])");
  for(const id of ['wsAutoSync','wsSyncOptions','wsDropboxSettings','wsLocalBackupOptions','wsSaveLocalBackup'])assert.ok(node(w,id).closest('#configPanel'),id);
  assert.equal(node(w,'saveBackup').hidden,false);assert.equal(node(w,'lastBackupInfo').getAttribute('role'),'status');assert.equal(node(w,'lastBackupInfo').getAttribute('aria-atomic'),'true');
  assert.deepEqual([...node(w,'wsStorageMode').options].map(o=>o.value),['local','dropbox','both']);
  const requests=app.net.calls.length;await node(w,'saveBackup').onclick();assert.equal(app.net.calls.length,requests);assert.equal(app.net.files.length,1);assert.equal(w.wsSynchronization.pending.local,false);assert.match(node(w,'lastBackupInfo').textContent,/Último guardado local/);
  await w.wsCloudSync.setDestination('dropbox');await node(w,'saveBackup').onclick();assert.equal(app.net.files.length,1);assert.ok(app.net.lastUpload);assert.ok(!JSON.stringify(app.net.lastUpload.data).includes('fixture-refresh'));assert.match(node(w,'lastBackupInfo').textContent,/Último guardado Dropbox/);
  const at=w.wsCloudSync.lastSyncAt;assert.ok(at);await w.wsCloudSync.setDestination('both');app.net.cancel=true;await node(w,'saveBackup').onclick();assert.match(node(w,'lastBackupInfo').textContent,/local cancelado/);assert.match(node(w,'lastBackupInfo').textContent,/guardado en Dropbox/);app.net.cancel=false;
  await w.wsCloudSync.setAutomatic(true);const db=app.indexedDB,net=app.net;app.close();app=await load({indexedDB:db,net});w=app.w;assert.equal(w.wsCloudSync.destination,'both');assert.equal(w.wsCloudSync.automatic,true);assert.ok(w.wsCloudSync.lastSyncAt);assert.ok(node(w,'lastBackupInfo').textContent.includes('Último guardado Dropbox'));await w.wsCloudSync.setAutomatic(false);
  console.log('PASS un botón y opciones en Configuración; Local/Dropbox/Ambos, ausencia de archivo local en Dropbox, resultados parciales y preferencias/fechas al reabrir');

  app.net.conflict=true;await w.eval("wsTransaction([{id:'sync-record',uid:'sync-record',type:'element',templateId:'tasks',title:'Registro conservado',description:'Cambio local'}])");await node(w,'saveBackup').onclick();assert.equal(w.wsCloudSync.conflict,true);assert.match(node(w,'lastBackupInfo').textContent,/revisión de Dropbox/);const oldAt=w.wsCloudSync.lastSyncAt;const conflictDB=app.indexedDB,conflictNet=app.net;app.close();app=await load({indexedDB:conflictDB,net:conflictNet});w=app.w;assert.equal(w.wsCloudSync.conflict,true);assert.equal(w.wsCloudSync.lastSyncAt,oldAt);assert.ok((await w.eval('getAll()')).some(r=>r.description==='Cambio local'));
  app.net.badRequest=true;await assert.rejects(w.wsCloudSync.review(),/HTTP 400/);assert.match(node(w,'lastBackupInfo').textContent,/fixture-request/);assert.equal(w.wsCloudSync.lastSyncAt,oldAt);app.net.badRequest=false;
  app.net.download=plain(await w.eval('buildBackupData()'));app.net.download.records.find(r=>r.id==='sync-record').description='Cambio remoto';app.net.download.tasks=app.net.download.records;
  const reviewedRevision=app.net.rev;await w.wsCloudSync.review();assert.equal(w.wsCloudSync.conflict,true);const replace=button(w,'Reemplazar esta revisión con mi copia local');assert.equal(replace.disabled,true);
  const approve=[...w.document.querySelectorAll('label')].find(l=>l.textContent.startsWith('Revisé el archivo y quiero')).querySelector('input');approve.checked=true;approve.dispatchEvent(new w.Event('change'));app.net.conflict=false;app.net.rev='remote-99';app.net.download.records.find(r=>r.id==='sync-record').description='Otra edición remota';await replace.onclick();assert.equal(w.wsCloudSync.conflict,true);assert.equal(app.net.lastUpload.arg.mode.update,reviewedRevision);assert.ok((await w.eval('getAll()')).some(r=>r.description==='Cambio local'));
  console.log('PASS descarga GET sin cuerpo, error 400 con referencia, conflicto sin pérdida y reemplazo rechazado si Dropbox cambia desde la revisión');
  await w.wsCloudSync.review();await button(w,'Confirmar importación').onclick();assert.equal(w.wsCloudSync.conflict,false);assert.ok((await w.eval('getAll()')).some(r=>r.description==='Otra edición remota'));await node(w,'saveBackup').onclick();assert.equal(app.net.lastUpload.arg.mode.update,'remote-99');assert.match(node(w,'lastBackupInfo').textContent,/guardado en Dropbox/);
  console.log('PASS importar confirma la revisión automáticamente y permite el siguiente guardado con control de versión');
  assert.deepEqual(app.errors,[]);
  app.close();app=await load({native:false});w=app.w;await require('./fixture.cjs')(w);
  let picks=0,requestsPermission=0,writes=0,content='';const handle={name:'destino.json',queryPermission:async()=> 'granted',requestPermission:async()=>{requestsPermission++;return 'granted'},createWritable:async()=>({write:async value=>{content=value;writes++},close:async()=>{}})};
  w.showSaveFilePicker=async()=>{picks++;return handle};
  await w.wsCloudSync.setDestination('local');await node(w,'saveBackup').onclick();assert.equal(picks,1);await w.wsCloudSync.setAutomatic(true);await w.eval("wsTransaction([{id:'auto-local',uid:'auto-local',type:'element',templateId:'tasks',title:'Automático local'}])");await until(()=>writes>1);assert.equal(picks,1);assert.equal(requestsPermission,0);assert.equal(app.net.calls.length,0);assert.ok(JSON.parse(content).records.some(r=>r.id==='auto-local'));
  console.log('PASS automático local reutiliza el archivo autorizado sin selector, permisos nuevos ni red');
 }finally{app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
