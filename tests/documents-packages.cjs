// KWComment WS:MODULO documentsPackagesTests — Verifica paquetes portables y conversiones reales de PDF con dependencias fijadas, sin cuentas ni documentos personales.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const {randomUUID,webcrypto}=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8'),plain=v=>JSON.parse(JSON.stringify(v)),pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
// KWComment WS:FUNCION until — Espera los estados observables sin temporizadores largos.
async function until(test){for(let i=0;i<500;i++){if(await test())return;await pause(10)}throw Error('Tiempo agotado en documentos/paquetes');}
// KWComment WS:FUNCION load — Modela Dropbox por archivo/revisión y el selector nativo conservando exactamente sus cuerpos y bytes.
async function load({indexedDB=new IDBFactory(),vault=new Map([['dropbox',JSON.stringify({key:'fixture-client',refresh:'fixture-refresh',account:'fixture-account'})]]),net={calls:[],files:new Map(),saves:[],cancel:false}}={}){
 const errors=[],vc=new VirtualConsole();vc.on('jsdomError',error=>errors.push(error.message));let w;
 const dom=new JSDOM(html,{url:'https://documents-packages.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(win){w=win;
  Object.assign(w,{indexedDB,IDBKeyRange,structuredClone,TextEncoder,TextDecoder,Blob,CompressionStream,DecompressionStream,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});
  w.crypto.randomUUID=randomUUID;Object.defineProperty(w.crypto,'subtle',{value:webcrypto.subtle});w.URL.createObjectURL=()=> 'blob:fixture';w.URL.revokeObjectURL=()=>{};w.HTMLAnchorElement.prototype.click=function(){};
  w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
  w.Capacitor={Plugins:{WorkspaceSecureStore:{publicConfig:async()=>({dropboxAppKey:'fixture-client'}),load:async({slot})=>({value:vault.get(slot)||null}),save:async({slot,value})=>vault.set(slot,value),remove:async({slot})=>vault.delete(slot),saveDocument:async args=>{if(!net.cancel)net.saves.push(args);return {cancelled:net.cancel};}}}};
  w.fetch=async(url,options={})=>{net.calls.push({url,options});
   if(url.includes('oauth2/token'))return new Response(JSON.stringify({access_token:'fixture-access',refresh_token:'fixture-refresh',expires_in:3600,account_id:'fixture-account'}));
   if(url.includes('files/upload')){const args=JSON.parse(options.headers['Dropbox-API-Arg']),old=net.files.get(args.path);if(old&&(args.mode['.tag']==='add'||args.mode.update!==old.rev))return new Response(JSON.stringify({error_summary:'path/conflict/file/..'}),{status:409});const rev='r'+((old?.number||0)+1);net.files.set(args.path,{body:options.body,rev,number:(old?.number||0)+1});return new Response(JSON.stringify({rev}));}
   if(url.includes('files/download')){const args=JSON.parse(options.headers['Dropbox-API-Arg']),file=net.files.get(args.path);assert.ok(file);return new Response(file.body,{headers:{'Dropbox-API-Result':JSON.stringify({rev:file.rev})}});}
   throw Error('Red no autorizada por la prueba: '+url);
  };
 }});
 await until(()=>w.workspaceReady);await w.wsSynchronization.ready;await w.wsPackages.ready;await until(()=>w.wsCloudSync.connected);
 return {w,indexedDB,vault,net,errors,close(){w.eval('db.close()');w.close()}};
}
// KWComment WS:FUNCION packageTests — Comprueba compatibilidad, cifrado, portabilidad, sincronización y rechazo de datos dañados mediante las APIs públicas de la app.
async function packageTests(){
 let app=await load(),w=app.w;
 try{
  await require('./fixture.cjs')(w);await w.eval("wsTransaction([{id:'package-record',uid:'package-record',type:'element',templateId:'tasks',title:'Paquete sintético',description:'Árbol, niña y café'}])");
  const backup=plain(await w.eval('buildBackupData()'));
  assert.deepEqual(plain(await w.wsPackages.decode(await w.wsPackages.encode(backup))),backup);
  const packed=await w.wsPackages.encode(backup,{format:'workspace'});assert.match(packed,/^KWSPACE\/1\|backup\|gzip\|none\|\n/);assert.deepEqual(plain(await w.wsPackages.decode(packed)),backup);
  const key=w.wsPackages.generateKey();assert.equal(key.length,43);await w.wsPackages.configure({format:'workspace',encrypted:true,rememberKey:true},key);assert.equal(app.vault.get('backup'),key);
  const encrypted=await w.wsPackages.encode(backup),second=await w.wsPackages.encode(backup);assert.notEqual(encrypted,second);assert.match(encrypted,/\|aes-gcm\|/);assert.ok(!encrypted.includes('Paquete sintético'));assert.deepEqual(plain(await w.wsPackages.decode(encrypted)),backup);
  await assert.rejects(w.wsPackages.decode(encrypted,{key:w.wsPackages.generateKey()}),/clave|dañad/);await assert.rejects(w.wsPackages.decode(encrypted.replace('KWSPACE/1','KWSPACE/2')),/Versión/);
  const lines=encrypted.split('\n');lines[1]=(lines[1][0]==='A'?'B':'A')+lines[1].slice(1);await assert.rejects(w.wsPackages.decode(lines.join('\n')),/clave|dañad/);
  const foreign=w.wsPackages.generateKey();w.wsPackages.useKey(foreign);assert.equal(w.wsPackages.recoveryKey(),key);assert.deepEqual(plain(await w.wsPackages.decode(await w.wsPackages.encode(backup),{key})),backup);
  assert.ok(!JSON.stringify(w.wsPackages.options).includes(key));assert.ok(!JSON.stringify(await w.eval('buildBackupData()')).includes(key));
  await w.wsCloudSync.setDestination('dropbox');await w.wsCloudSync.sync();const remote=app.net.files.get('/workspace-backup.kwbackup');assert.ok(remote);assert.equal(app.net.files.has('/workspace-backup.json'),false);assert.ok(w.wsSyncMerge.equal(await w.wsPackages.decode(remote.body,{key}),await w.eval('buildBackupData()')));
  const received=plain(await w.wsPackages.decode(remote.body,{key}));received.records.find(r=>r.id==='package-record').description='Cambio remoto';app.net.files.set('/workspace-backup.kwbackup',{body:await w.wsPackages.encode(received),rev:'r10',number:10});
  await w.eval("getAll().then(rows=>wsTransaction([{...rows.find(r=>r.id==='package-record'),title:'Cambio local'}]))");await w.wsCloudSync.sync();
  const row=plain(await w.eval("getAll().then(rows=>rows.find(r=>r.id==='package-record'))"));assert.equal(row.title,'Cambio local');assert.equal(row.description,'Cambio remoto');assert.equal(w.wsCloudSync.conflict,false);
  await w.wsLocalBackup.save();assert.match(app.net.saves.at(-1).name,/\.kwbackup$/);assert.equal(app.net.saves.at(-1).mime,'application/octet-stream');assert.ok(w.wsSyncMerge.equal(await w.wsPackages.decode(app.net.saves.at(-1).content,{key}),await w.eval('buildBackupData()')));
  const saved=plain(w.wsLocalBackup.lastSaved);app.net.cancel=true;assert.equal(await w.wsLocalBackup.save(),false);assert.deepEqual(plain(w.wsLocalBackup.lastSaved),saved);app.net.cancel=false;
  const rules=plain(w.eval('wsRuleExport(false)')),rulesText=await w.wsPackages.encode(rules,{format:'workspace',kind:'rules'});assert.deepEqual(plain(await w.wsPackages.decode(rulesText,{key})),rules);
  const db=app.indexedDB,vault=app.vault,net=app.net;app.close();app=await load({indexedDB:db,vault,net});w=app.w;assert.equal(w.wsPackages.options.format,'workspace');assert.equal(w.wsPackages.recoveryKey(),key);await w.wsCloudSync.sync();assert.deepEqual(app.errors,[]);
  await w.wsPackages.configure({format:'json',encrypted:false,rememberKey:false});assert.equal(app.vault.has('backup'),false);await w.wsCloudSync.sync();assert.ok(app.net.files.has('/workspace-backup.json'));assert.ok(app.net.files.has('/workspace-backup.kwbackup'),'El formato anterior no se borra');
  const foreignDevice=await load({vault:new Map([['dropbox',JSON.stringify({key:'fixture-client',refresh:'fixture-refresh',account:'fixture-account'})]])});try{await assert.rejects(foreignDevice.w.wsPackages.decode(encrypted),/clave/);assert.deepEqual(plain(await foreignDevice.w.wsPackages.decode(encrypted,{key})),backup);assert.deepEqual(plain(await foreignDevice.w.eval('getAll()')),[]);}finally{foreignDevice.close()}
  console.log('PASS paquetes JSON/WorkSpace/gzip y reglas: cifrado Web Crypto, clave portátil, nonce distinto, errores sin importación y secretos fuera del backup');
  console.log('PASS Dropbox .kwbackup con revisión/mezcla, clave de apertura separada, persistencia del dispositivo, selector nativo y cancelación; volver a JSON conserva ambos archivos');
 }finally{app.close()}
}
// KWComment WS:FUNCION documentTests — Genera un PDF real con jsPDF y vuelve a leer sus páginas con PDF.js; no simula la conversión.
async function documentTests(){
 const app=await load(),w=app.w;
 try{
  assert.ok(w.document.getElementById('kdBody'),'kdBody al iniciar documentos: '+app.errors.join('; '));const {jsPDF}=require('jspdf'),pdf=await import('pdfjs-dist/legacy/build/pdf.mjs');
  const font=Uint8Array.from(Buffer.from(w.document.getElementById('wsPdfFont').textContent.trim(),'base64'));
  const markdown='# Informe sintético de WorkSpace\n\nTexto seleccionable: Árbol, niña, café, acción y Ω.\n\n- Primer punto\n- Segundo punto\n\n| Fecha | Estado |\n| --- | --- |\n'+Array.from({length:100},(_,i)=>'| Día '+i+' | Registro sintético completo '+i+' |').join('\n')+'\n\n## Cierre\n\nFIN-DE-PRUEBA con información íntegra.';
  const result=await w.wsDocuments.toPdf(markdown,{library:jsPDF,font,title:'Informe sintético'});assert.ok(result.pages>2);assert.equal(Buffer.from(result.bytes).subarray(0,5).toString(),'%PDF-');
  assert.ok(w.document.getElementById('kdBody'),'kdBody tras exportar');const library={getDocument:options=>pdf.getDocument({...options,data:Uint8Array.from(options.data)})};
  const back=await w.wsDocuments.fromPdf(result.bytes,{library,title:'Informe sintético'});assert.equal(back.pages,result.pages);for(const term of ['Árbol','niña','café','acción','Ω','Día 99','FIN-DE-PRUEBA'])assert.ok(back.markdown.includes(term),term);assert.equal(back.pagesWithoutText,0);
  const blank=new jsPDF();await assert.rejects(w.wsDocuments.fromPdf(new Uint8Array(blank.output('arraybuffer')),{library}),/OCR/);await assert.rejects(w.wsDocuments.fromPdf(new Uint8Array([1,2,3]),{library}),/PDF válido/);
  const passwordLibrary={getDocument:()=>({promise:Promise.reject(Object.assign(Error('password'),{name:'PasswordException'})),destroy:async()=>{}})};await assert.rejects(w.wsDocuments.fromPdf(result.bytes,{library:passwordLibrary}),/contraseña/);
  assert.equal(await w.wsDocuments.saveBytes(result.bytes,'informe.pdf'),true);const saved=app.net.saves.at(-1);assert.equal(saved.encoding,'base64');assert.equal(saved.mime,'application/pdf');assert.deepEqual(Buffer.from(saved.content,'base64'),Buffer.from(result.bytes));
  // KWComment La importación visual crea otro borrador y conserva el texto que estaba abierto.
  w.document.getElementById('kdTitle').value='Borrador previo';w.document.getElementById('kdBody').value='Conservar mi borrador previo';w.wsDraftComposer.persist(true);const previous=w.wsDraftComposer.id();
  const fromPdf=w.wsDocuments.fromPdf;w.wsDocuments.fromPdf=(bytes,options)=>fromPdf(bytes,{...options,library});
  const input=w.document.getElementById('wsPdfSource');Object.defineProperty(input,'files',{value:[{name:'Informe-sintetico.pdf',arrayBuffer:async()=>Uint8Array.from(result.bytes).buffer}]});await input.onchange();
  assert.notEqual(w.wsDraftComposer.id(),previous);assert.ok(w.document.getElementById('kdBody').value.includes('FIN-DE-PRUEBA'));assert.ok(w.localStorage.getItem(previous).includes('Conservar mi borrador previo'));assert.match(w.document.getElementById('wsDocumentStatus').textContent,/no se convierten en registros/);
  app.net.cancel=true;assert.equal(await w.wsDocuments.saveBytes(result.bytes,'cancelado.pdf'),false);assert.deepEqual(app.errors,[]);
  const destination=process.env.WORKSPACE_DOCUMENT_TEST_OUTPUT;if(destination)fs.writeFileSync(destination,Buffer.from(result.bytes));
  console.log('PASS PDF real de '+result.pages+' páginas ↔ Markdown, acentos/Unicode, tablas completas, texto seleccionable, errores de OCR/contraseña y bytes nativos exactos');
 }finally{app.close()}
}
(async()=>{await packageTests();await documentTests()})().catch(error=>{console.error(error);process.exitCode=1});
