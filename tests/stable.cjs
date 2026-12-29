// KWComment WS:MODULO stable — Verifica navegación de Configuración, claves sin contraseña adicional y actualización de las preferencias conservadas.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb'),{webcrypto}=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8'),plain=v=>JSON.parse(JSON.stringify(v)),pause=ms=>new Promise(r=>setTimeout(r,ms));
// KWComment WS:FUNCION until — Espera preferencias recuperadas o acciones de interfaz sin contactar servicios externos.
async function until(fn){for(let i=0;i<500;i++){if(await fn())return;await pause(10)}throw Error('Tiempo agotado en primera estable');}
// KWComment WS:FUNCION load — Recupera el mismo perfil ficticio y simula el almacenamiento seguro de Android cuando corresponde.
async function load({indexedDB=new IDBFactory(),vault=new Map([['gemini','fixture-existing-key'],['dropbox',JSON.stringify({key:'fixture-client',refresh:'fixture-refresh',account:'fixture-account'})]]),native=true}={}){
 const errors=[],calls=[],files=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
 const dom=new JSDOM(html,{url:'https://stable.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
  Object.assign(w,{indexedDB,IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});Object.defineProperty(w,'crypto',{value:webcrypto});
  w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};w.URL.createObjectURL=()=> 'blob:fixture';w.URL.revokeObjectURL=()=>{};
  if(native)w.Capacitor={Plugins:{WorkspaceSecureStore:{publicConfig:async()=>({dropboxAppKey:'fixture-client'}),load:async({slot})=>({value:vault.get(slot)||null}),save:async({slot,value})=>vault.set(slot,value),remove:async({slot})=>vault.delete(slot),saveDocument:async value=>{files.push(value);return {cancelled:false}},openExternal:async()=>{}}}};
  w.fetch=async(url,options)=>{calls.push({url,options});if(url.includes('oauth2/token'))return new Response(JSON.stringify({access_token:'fixture-access',expires_in:3600}));throw Error('Servicio no simulado: '+url)};
 }});
 const w=dom.window;await until(()=>w.workspaceReady);await w.wsSynchronization.ready;await pause(50);return {w,indexedDB,vault,errors,calls,files,close(){w.eval('db.close()');w.close()}};
}
const field=(w,text,tag)=>{const l=[...w.document.querySelectorAll('#wsConnectionsSettings label')].find(l=>l.textContent.startsWith(text));assert.ok(l,text);return l.querySelector(tag)};
(async()=>{
 let app=await load(),w=app.w;
 try{
  w.document.getElementById('openConfig').click();await until(()=>field(w,'Clave de API propia','input').value==='fixture-existing-key');
  assert.equal(w.eval('WORKSPACE_VERSION'),'1.5.1-work.1');assert.equal(w.eval('WORKSPACE_BUILD'),37);assert.ok(!/RC|rev\d/.test(w.document.title));
  const groups=[...w.document.querySelectorAll('#configPanel>[data-settings-group]')];assert.deepEqual(groups.map(s=>s.querySelector('h3').textContent),['General','Sincronización','Accesibilidad y apariencia','Notificaciones y avisos','APIs de IA','Editor SQL','Modo desarrollador','Backup JSON e intercambio']);
  assert.equal(w.document.querySelectorAll('#saveConfig').length,1);assert.equal(w.document.querySelectorAll('#configPanel>nav a').length,8);assert.equal(w.document.getElementById('configPanel').lastElementChild.querySelector('#saveConfig').id,'saveConfig');
  for(const label of w.document.querySelectorAll('#configPanel label'))assert.ok(!/contraseña|bóveda/i.test(label.textContent),label.textContent);
  const contains=(group,id)=>assert.ok(w.document.getElementById(group).contains(w.document.getElementById(id)),group+' / '+id);
  for(const id of ['wsStorageMode','wsAutoSync','wsDropboxSettings','wsSyncOptions'])contains('wsSyncSettings',id);
  for(const id of ['wsSaveLocalBackup','wsLocalBackupOptions','workspaceExchange'])contains('wsSettingsBackup',id);
  for(const id of ['uiContrast','uiTextSize','uiTheme','uiDensity'])contains('wsSettingsAccessibility',id);
  contains('wsSettingsDevelopment','wsInterfaceMode');contains('wsSettingsSql','wsOpenDatabase');contains('wsSettingsGeneral','wsUsageProfile');assert.ok(!w.document.getElementById('mainActionsMenu').contains(w.document.getElementById('wsOpenDatabase')));
  w.document.querySelector('#configPanel>nav a[href="#wsSettingsBackupTitle"]').click();assert.equal(w.document.activeElement.id,'wsSettingsBackupTitle');
  console.log('PASS ocho apartados identificados, navegación por encabezados, acciones en su apartado y un Guardar configuración; sin controles de contraseña adicional');
  await require('./fixture.cjs')(w);await w.eval("wsTransaction([{id:'keep',uid:'keep',type:'element',templateId:'tasks',title:'Registro preservado'}])");const rows=plain(await w.eval('getAll()'));
  const profile=w.document.getElementById('wsUsageProfile'),mode=w.document.getElementById('wsInterfaceMode');profile.value='enterprise';profile.dispatchEvent(new w.Event('change'));await until(()=>w.wsExperience.profile()==='enterprise');assert.equal(w.document.getElementById('wsManageSettings').hidden,false);
  mode.value='developer';mode.dispatchEvent(new w.Event('change'));await until(()=>w.eval('appConfig.developerMode'));assert.equal(w.document.getElementById('wsDropboxAppSettings').hidden,false);assert.equal(w.document.getElementById('wsOpenDatabase').closest('li').hidden,false);assert.deepEqual(plain(await w.eval('getAll()')),rows);
  await w.document.getElementById('wsOpenDatabase').onclick();assert.equal(w.document.getElementById('wsDatabaseDialog').open,true);w.document.getElementById('wsDatabaseDialog').close();
  console.log('PASS perfil y herramientas siguen independientes; SQL se abre desde Configuración y cambiar el perfil conserva registros');
  const provider=field(w,'Proveedor','select'),key=field(w,'Clave de API propia','input');key.value='fixture-new-gemini';key.dispatchEvent(new w.Event('input'));provider.value='openai';provider.dispatchEvent(new w.Event('change'));key.value='fixture-openai';key.dispatchEvent(new w.Event('input'));const net=app.calls.length;await w.document.getElementById('saveConfig').onclick();assert.equal(app.vault.get('gemini'),'fixture-new-gemini');assert.equal(app.vault.get('openai'),'fixture-openai');assert.equal(app.calls.length,net);
  await w.document.getElementById('wsSaveLocalBackup').onclick();assert.ok(app.files.length);assert.ok(!app.files.at(-1).content.includes('fixture-openai'));assert.ok(!app.files.at(-1).content.includes('fixture-refresh'));
  const db=app.indexedDB,vault=app.vault;app.close();app=await load({indexedDB:db,vault});w=app.w;w.document.getElementById('openConfig').click();assert.deepEqual(plain(await w.eval('getAll()')),rows);assert.equal(w.wsExperience.profile(),'enterprise');assert.equal(w.eval('appConfig.developerMode'),true);await until(()=>field(w,'Clave de API propia','input').value==='fixture-openai');assert.equal(w.wsCloudSync.connected,true);assert.deepEqual(app.errors,[]);
  console.log('PASS claves de ambos proveedores y conexión Dropbox se conservan sin otra contraseña, no se exportan y sobreviven al reabrir el mismo perfil');
  app.close();app=await load({native:false,vault:new Map()});w=app.w;w.document.getElementById('openConfig').click();const browserKey=field(w,'Clave de API propia','input');browserKey.value='fixture-browser-key';browserKey.dispatchEvent(new w.Event('input'));await w.document.getElementById('saveConfig').onclick();const browserDB=app.indexedDB;app.close();app=await load({native:false,indexedDB:browserDB,vault:new Map()});w=app.w;w.document.getElementById('openConfig').click();await until(()=>field(w,'Clave de API propia','input').value==='fixture-browser-key');assert.deepEqual(app.errors,[]);assert.equal(app.calls.length,0);
  console.log('PASS navegador recuerda y recupera la clave con su cifrado local automático, sin contraseña ni llamadas al proveedor');
 }finally{app.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
