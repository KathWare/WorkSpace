// KWComment WS:MODULO rev35 — Comprueba respuestas Dropbox de texto/JSON, permisos y conservación del backup sin usar una cuenta real.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb'),{randomUUID,webcrypto}=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8'),plain=v=>JSON.parse(JSON.stringify(v)),pause=ms=>new Promise(r=>setTimeout(r,ms));
// KWComment WS:FUNCION until — Espera un resultado observable del motor, sin pausas largas ni llamadas a Dropbox.
async function until(fn){for(let i=0;i<500;i++){if(await fn())return;await pause(10)}throw Error('Tiempo agotado en revisión 35');}
// KWComment WS:FUNCION load — Simula los dos servidores Dropbox y conserva revisiones condicionales como lo exige el servicio.
async function load(){
 const net={calls:[],file:null,rev:'r1',accepted:0,conflict:false,direct:null,temporary:null,temporaryOffline:false,grant:'files.content.read files.content.write'},vault=new Map([['dropbox',JSON.stringify({key:'fixture-client',refresh:'fixture-refresh',account:'fixture-account'})]]),errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
 const dom=new JSDOM(html,{url:'https://sync35.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
  Object.assign(w,{indexedDB:new IDBFactory(),IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});w.crypto.randomUUID=randomUUID;Object.defineProperty(w.crypto,'subtle',{value:webcrypto.subtle});
  w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};w.URL.createObjectURL=()=> 'blob:fixture';w.URL.revokeObjectURL=()=>{};
  w.Capacitor={Plugins:{WorkspaceSecureStore:{publicConfig:async()=>({dropboxAppKey:'fixture-client'}),load:async({slot})=>({value:vault.get(slot)||null}),save:async({slot,value})=>vault.set(slot,value),remove:async({slot})=>vault.delete(slot),openExternal:async({url})=>{net.authorization=url}}}};
  w.fetch=async(url,options={})=>{
   net.calls.push({url,options});
   if(url.includes('oauth2/token')){const code=options.body.get('grant_type')==='authorization_code';return new Response(JSON.stringify({access_token:'fixture-access',expires_in:3600,...(code?{refresh_token:'fixture-new-refresh',account_id:'fixture-account',scope:net.grant}:{})}));}
   if(url.includes('files/upload')){const args=JSON.parse(options.headers['Dropbox-API-Arg']);if(net.conflict||net.file&&(args.mode['.tag']==='add'||args.mode.update!==net.rev))return new Response(JSON.stringify({error_summary:'path/conflict/file/..'}),{status:409});net.file=JSON.parse(options.body);net.rev='r'+(Number(net.rev.slice(1))+1);net.accepted++;return new Response(JSON.stringify({rev:net.rev}));}
   if(url.includes('files/download')){if(net.direct)return new Response(net.direct.body,{status:net.direct.status,headers:{'X-Dropbox-Request-Id':'fixture-direct'}});return new Response(JSON.stringify(net.file),{headers:{'Dropbox-API-Result':JSON.stringify({rev:net.rev})}});}
   if(url.includes('files/get_temporary_link')){if(net.temporaryOffline)throw new TypeError('fixture-private-network-detail');if(net.temporary)return new Response(net.temporary.body,{status:net.temporary.status,headers:{'X-Dropbox-Request-Id':'fixture-temporary'}});return new Response(JSON.stringify({metadata:{rev:net.rev},link:'https://dl.dropboxusercontent.com/fixture-backup'}));}
   if(url==='https://dl.dropboxusercontent.com/fixture-backup'){assert.equal(options.headers,undefined);return new Response(JSON.stringify(net.file));}
   throw Error('Red no simulada: '+url);
  };
 }});
 const w=dom.window;await until(()=>w.workspaceReady);await w.wsSynchronization.ready;await until(()=>w.wsCloudSync.connected);return {w,net,vault,errors,close(){w.eval('db.close()');w.close()}};
}
const button=(w,text)=>{const b=[...w.document.querySelectorAll('button')].find(b=>b.textContent===text);assert.ok(b,text);return b};
(async()=>{
 const app=await load(),{w,net,vault}=app;
 try{
  await require('./fixture.cjs')(w);await w.eval("wsTransaction([{id:'keep',uid:'keep',type:'element',templateId:'tasks',title:'Conservar',description:'Edición local'}])");await w.wsCloudSync.setDestination('dropbox');await w.wsCloudSync.sync();const at=w.wsCloudSync.lastSyncAt,before=plain(await w.eval('getAll()')),accepted=net.accepted;net.conflict=true;
  const scopeError='Error in call to API function "files/download": Your app is not permitted to access this endpoint because it does not have the required scope \'files.content.read\'. The owner of the app can enable the scope for the app using the Permissions tab on the App Console.';
  net.direct={status:400,body:scopeError};let start=net.calls.length;await w.document.getElementById('saveBackup').onclick();let status=w.document.getElementById('lastBackupInfo').textContent;assert.match(status,/files\.content\.read/);assert.match(status,/no permite leer/);assert.match(status,/fixture-direct/);assert.ok(!status.includes('rechazó el formato'));assert.equal(net.calls.slice(start).some(c=>c.url.includes('get_temporary_link')),false);assert.equal(w.wsCloudSync.lastSyncAt,at);assert.equal(net.accepted,accepted);assert.deepEqual(plain(await w.eval('getAll()')),before);
  console.log('PASS HTTP 400 de texto reconoce permiso de lectura, no atribuye un formato incorrecto ni reintenta otra vía con el mismo permiso; conserva copias y fecha');
  net.direct={status:401,body:JSON.stringify({error:{'.tag':'missing_scope',required_scope:'files.content.read'},error_summary:'missing_scope/'})};await assert.rejects(w.wsCloudSync.review(),/files\.content\.read/);
  net.direct={status:400,body:'Error no reconocido fixture-private-content fixture-access'};net.temporary={status:400,body:scopeError};await assert.rejects(w.wsCloudSync.review(),error=>{assert.match(error.message,/no permite leer/);assert.match(error.message,/fixture-temporary/);assert.ok(!error.message.includes('fixture-private-content'));return true});assert.equal(w.wsCloudSync.lastSyncAt,at);
  net.temporary=null;net.temporaryOffline=true;await assert.rejects(w.wsCloudSync.review(),error=>{assert.match(error.message,/Descarga directa:/);assert.match(error.message,/Alternativa temporal:/);assert.match(error.message,/No se pudo contactar/);assert.ok(!error.message.includes('fixture-private-network-detail'));assert.ok(!error.message.includes('fixture-access'));return true});
  console.log('PASS permisos en JSON y en alternativa temporal; una segunda falla conserva su causa y no expone texto privado ni credenciales');
  net.temporaryOffline=false;net.direct={status:400,body:'Bad HTTP "Content-Type" header'};net.conflict=false;net.rev='r10';await w.eval("(async()=>{const row=(await getAll()).find(r=>r.id==='keep');await wsTransaction([{...row,description:'Edición mientras faltaba permiso'}])})()");const recovered=plain(await w.eval('getAll()'));await w.wsCloudSync.sync();assert.equal(w.wsCloudSync.conflict,false);assert.ok(net.accepted>accepted);assert.deepEqual(plain(await w.eval('getAll()')),recovered);
  console.log('PASS un rechazo real de transporte puede recuperarse por la alternativa oficial con revisión condicional');
  const remembered=vault.get('dropbox');await button(w,'Conectar cuenta de Dropbox').onclick();assert.equal(new URL(net.authorization).searchParams.get('scope'),'files.content.read files.content.write');const code=[...w.document.querySelectorAll('#wsDropboxSettings label')].find(l=>l.textContent.startsWith('Código de autorización')).querySelector('input');code.value='fixture-code';net.grant='files.content.write';await w.document.getElementById('saveConfig').onclick();assert.equal(vault.get('dropbox'),remembered);assert.equal(w.wsCloudSync.connected,true);
  await button(w,'Conectar cuenta de Dropbox').onclick();code.value='fixture-new-code';net.grant='files.content.read files.content.write';await w.document.getElementById('saveConfig').onclick();assert.equal(JSON.parse(vault.get('dropbox')).refresh,'fixture-new-refresh');assert.deepEqual(app.errors,[]);
  const count=net.calls.length;
  await assert.rejects(w.wsCloudSync.readText("/workspace-backup.json"),/Revisar backup/);
  await assert.rejects(w.wsCloudSync.readText("/../documento.md"),/ruta completa/);
  assert.equal(net.calls.length,count);
  net.direct=null;net.file={fixture:"contenido no ejecutado"};
  const docItem=await w.wsCloudSync.readText("/documento.json");assert.equal(docItem.name,"documento.json");assert.equal(JSON.parse(docItem.text).fixture,"contenido no ejecutado");
  console.log("PASS lectura explícita Dropbox sin ejecutar ni tratar como backup");
  console.log('PASS OAuth solicita lectura/escritura; una respuesta con permisos incompletos conserva la conexión anterior y una autorización completa se recuerda');
 }finally{app.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
