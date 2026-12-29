const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const {randomUUID}=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
const pause=ms=>new Promise(r=>setTimeout(r,ms)),plain=v=>JSON.parse(JSON.stringify(v));
async function until(fn){for(let i=0;i<300;i++){if(await fn())return;await pause(10)}throw Error('Tiempo agotado en backup local');}
// IndexedDB clones native handles. This fixture models that behavior, retaining
// file identity while giving every retrieval a separate handle object.
const files=new Map(),clone=globalThis.structuredClone;
class FileHandle {
  constructor(id,state){this.id=id;if(state)files.set(id,{permission:'granted',requestResult:'granted',requests:0,queries:0,writes:0,closes:0,aborts:0,content:null,...state});}
  get name(){return files.get(this.id).name;}
  get kind(){return 'file';}
  async queryPermission(options){assert.equal(options.mode,'readwrite');const s=files.get(this.id);s.queries++;return s.permission;}
  async requestPermission(options){assert.equal(options.mode,'readwrite');const s=files.get(this.id);s.requests++;return s.permission=s.requestResult;}
  async createWritable(){
    const s=files.get(this.id);if(s.fail==='create')throw Error('Fallo sintético al abrir');let staged;
    return {
      async write(content){s.writes++;if(s.fail==='write')throw Error('Fallo sintético al escribir');staged=String(content)},
      async close(){if(s.closeGate)await s.closeGate;if(s.fail==='close')throw Error('Fallo sintético al cerrar');s.content=staged;s.closes++},
      async abort(){s.aborts++}
    };
  }
}
globalThis.structuredClone=function(value,...args){
  if(['backupFileHandle','workspacePackageFileHandle'].includes(value?.key)&&value.value instanceof FileHandle)return {...clone({...value,value:null},...args),value:new FileHandle(value.value.id)};
  return clone(value,...args);
};
async function load({indexedDB=new IDBFactory(),storage={},picker=true}={}){
  const net={calls:[],downloads:[],picks:[],next:null,cancel:false},errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
  const dom=new JSDOM(html,{url:'https://rev30.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
    Object.assign(w,{indexedDB,IDBKeyRange,structuredClone:globalThis.structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});
    w.crypto.randomUUID=randomUUID;for(const [k,v] of Object.entries(storage))w.localStorage.setItem(k,v);
    w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};
    w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
    w.fetch=async url=>{net.calls.push(url);throw Error('El guardado local no debe usar la red')};
    w.URL.createObjectURL=blob=>{net.downloads.push(blob);return 'blob:fixture'};w.URL.revokeObjectURL=()=>{};w.HTMLAnchorElement.prototype.click=function(){};
    if(picker)w.showSaveFilePicker=async options=>{net.picks.push(options);if(net.cancel)throw new w.DOMException('Cancelado','AbortError');assert.ok(net.next,'Debe configurarse un destino sintético');return net.next};
  }});
  const w=dom.window;await until(()=>w.workspaceReady);await w.wsLocalBackup.ready;
  return {w,net,errors,indexedDB,snapshot(){return Object.fromEntries(Object.keys(w.localStorage).map(k=>[k,w.localStorage.getItem(k)]))},close(){w.eval('db.close()');w.close()}};
}
const button=(app,id)=>app.w.document.getElementById(id);
const saved=app=>plain(app.w.wsLocalBackup.lastSaved);
const save=app=>button(app,'wsSaveLocalBackup').onclick();
const pref=(app,key)=>{app.w.fixturePrefKey=key;return app.w.eval('new Promise((resolve,reject)=>{const r=configStore().get(window.fixturePrefKey);r.onsuccess=()=>resolve(r.result?.value);r.onerror=()=>reject(r.error)})')};
const put=async(app,key,value)=>{app.w.fixturePref={key,value};await app.w.eval('new Promise((resolve,reject)=>{const tx=db.transaction("config","readwrite");tx.objectStore("config").put(window.fixturePref);tx.oncomplete=resolve;tx.onabort=tx.onerror=()=>reject(tx.error)})')};
(async()=>{
  let app=await load();
  try{
    const first=new FileHandle('path-A',{name:'Mi archivo personal.json'}),second=new FileHandle('path-B',{name:'Otro destino.json'});
    const a=files.get(first.id),b=files.get(second.id);app.net.next=first;
    assert.equal(app.w.wsLocalBackup.lastSaved,null);assert.equal(button(app,'wsSaveLocalBackup').disabled,false);
    await require('./fixture.cjs')(app.w);
    await app.w.eval("wsTransaction([{id:'backup-one',uid:'backup-one',type:'element',templateId:'tasks',title:'Registro sintético',description:'Conservar',changeHistory:[{at:'2026-12-20T00:00:00Z',action:'test'}]}])");
    assert.equal(await save(app),true);assert.equal(app.net.picks.length,1);assert.equal(a.closes,1);
    let data=JSON.parse(a.content);assert.ok(data.records.some(r=>r.id==='backup-one'));assert.ok(data.records[0].changeHistory.length);assert.ok(data.definitions.records.length);assert.ok(data.config);assert.ok(Array.isArray(data.timeSessions));
    assert.ok(!a.content.includes('path-A'));assert.ok(!a.content.includes('workspaceLocalBackupState'));
    assert.match(button(app,'wsLocalBackupTarget').textContent,/Mi archivo personal\.json/);assert.match(button(app,'wsLocalBackupLastSaved').textContent,/Último guardado local:/);
    assert.equal(button(app,'wsSaveLocalBackup').getAttribute('aria-describedby'),'wsLocalBackupTarget wsLocalBackupLastSaved');assert.equal(button(app,'wsLocalBackupInfo').getAttribute('role'),'status');
    assert.equal((await pref(app,'backupFileHandle')).id,first.id);assert.equal((await pref(app,'workspaceLocalBackupState')).lastSaved.at,saved(app).at);
    assert.equal(app.w.localStorage.getItem('mis-tareas-last-backup-at'),saved(app).at);
    await app.w.eval("(async()=>{await wsTransaction([{...(await getAll())[0],title:'Registro actualizado'}])})()");await save(app);
    assert.equal(app.net.picks.length,1);assert.equal(a.closes,2);assert.equal(JSON.parse(a.content).records[0].title,'Registro actualizado');assert.deepEqual(app.net.calls,[]);
    let indexedDB=app.indexedDB,storage=app.snapshot(),last=saved(app);app.close();app=await load({indexedDB,storage});
    assert.equal(app.w.wsLocalBackup.fileName,first.name);assert.deepEqual(saved(app),last);assert.equal(a.requests,0);assert.equal(a.queries,2);
    await save(app);assert.equal(app.net.picks.length,0);assert.equal(a.closes,3);
    // IndexedDB alone preserves the date when localStorage was not restored.
    indexedDB=app.indexedDB;last=saved(app);app.close();app=await load({indexedDB});assert.deepEqual(saved(app),last);
    console.log('PASS backup local: mismo archivo y ubicación, contenido actualizado, destino y fecha persistentes al reabrir sin red');

    a.permission='prompt';a.requestResult='granted';await save(app);assert.equal(a.requests,1);assert.equal(app.net.picks.length,0);
    last=saved(app);const writes=a.writes;a.permission='denied';a.requestResult='denied';
    assert.equal(await save(app),false);assert.equal(a.writes,writes);assert.deepEqual(saved(app),last);assert.equal(app.w.wsLocalBackup.fileName,first.name);assert.match(button(app,'wsLocalBackupInfo').textContent,/permiso/);
    a.permission='granted';app.net.cancel=true;
    await button(app,'wsChangeLocalBackup').onclick();assert.deepEqual(saved(app),last);assert.equal(app.w.wsLocalBackup.fileName,first.name);assert.match(button(app,'wsLocalBackupInfo').textContent,/cancelado/);
    app.net.cancel=false;app.net.next=second;
    for(const failure of ['create','write','close']){
      b.fail=failure;const aborted=b.aborts;await button(app,'wsChangeLocalBackup').onclick();
      assert.deepEqual(saved(app),last);assert.equal(app.w.wsLocalBackup.fileName,first.name);assert.equal((await pref(app,'backupFileHandle')).id,first.id);
      assert.equal(b.content,null);assert.equal(b.aborts,aborted+(failure==='create'?0:1));assert.match(button(app,'wsLocalBackupInfo').textContent,/No se pudo guardar/);
    }
    b.fail=null;let release;b.closeGate=new Promise(resolve=>{release=resolve});
    const pending=button(app,'wsChangeLocalBackup').onclick();await until(()=>b.writes===3);
    assert.deepEqual(saved(app),last);assert.equal(button(app,'wsSaveLocalBackup').disabled,true);assert.equal((await pref(app,'backupFileHandle')).id,first.id);
    release();await pending;b.closeGate=null;
    assert.equal(app.w.wsLocalBackup.fileName,second.name);assert.equal((await pref(app,'backupFileHandle')).id,second.id);assert.equal(app.net.picks.at(-1).startIn.id,first.id);
    assert.equal(app.net.picks.at(-1).suggestedName,first.name);assert.equal(app.net.picks.at(-1).id,'workspace-backup');assert.equal(saved(app).name,second.name);
    console.log('PASS backup local: permisos, cancelación y errores conservan destino/fecha; cambiar archivo confirma solo después de cerrar la escritura');

    last=saved(app);const jsonl=[];app.w.showSaveFilePicker=async options=>{jsonl.push(options);return {createWritable:async()=>({write:async()=>{},close:async()=>{}})}};
    assert.equal(await app.w.wsSaveText('{"prompt":"sintético"}\n','ejemplos.jsonl','application/x-ndjson'),true);
    assert.equal(jsonl[0].suggestedName,'ejemplos.jsonl');assert.equal(app.w.wsLocalBackup.fileName,second.name);assert.deepEqual(saved(app),last);
    await app.w.eval('downloadBackup()');assert.deepEqual(saved(app),last);assert.equal(app.w.localStorage.getItem('mis-tareas-last-backup-at'),last.at);
    const before=b.content;await button(app,'wsForgetLocalBackup').onclick();assert.equal(app.w.wsLocalBackup.fileName,null);assert.equal(await pref(app,'backupFileHandle'),undefined);assert.equal(b.content,before);assert.deepEqual(saved(app),last);
    indexedDB=app.indexedDB;app.close();app=await load({indexedDB});assert.equal(app.w.wsLocalBackup.fileName,null);assert.deepEqual(saved(app),last);assert.deepEqual(app.errors,[]);
    console.log('PASS backup local: JSONL y descarga previa a importar no cambian el destino ni la fecha; olvidar conserva el archivo y la fecha');

    app.close();app=await load();
    const oldDate='2026-12-23T17:26:30.000Z';await put(app,'backupFileHandle',first);
    indexedDB=app.indexedDB;app.close();app=await load({indexedDB,storage:{'mis-tareas-last-backup-at':oldDate}});
    assert.equal(app.w.wsLocalBackup.fileName,first.name);assert.equal(saved(app).at,oldDate);assert.match(button(app,'wsLocalBackupLastSaved').textContent,/23\/12\/2026/);
    await save(app);assert.equal(app.net.picks.length,0);assert.equal(saved(app).name,first.name);
    console.log('PASS backup local: recupera archivo recordado y fecha de las versiones anteriores');

    // KWComment Cada formato recuerda su propio archivo; alternar y reabrir no sobrescribe el JSON ni pierde fecha o ubicación.
    const originalJson=files.get(first.id).content,packageHandle=new FileHandle('path-package',{name:'Mi base.kwbackup'});
    await app.w.wsPackages.configure({format:'workspace',encrypted:false,rememberKey:false});assert.equal(app.w.wsLocalBackup.fileName,null);app.net.next=packageHandle;
    assert.equal(await save(app),true);assert.match(files.get(packageHandle.id).content,/^KWSPACE\/1\|backup\|/);assert.equal(files.get(first.id).content,originalJson);
    const packageDate=saved(app);indexedDB=app.indexedDB;app.close();app=await load({indexedDB});assert.equal(app.w.wsLocalBackup.fileName,packageHandle.name);assert.deepEqual(saved(app),packageDate);assert.equal(app.net.picks.length,0);
    await save(app);assert.equal(app.net.picks.length,0);await app.w.wsPackages.configure({format:'json',encrypted:false,rememberKey:false});assert.equal(app.w.wsLocalBackup.fileName,first.name);assert.equal(files.get(first.id).content,originalJson);
    console.log('PASS backup local: .kwbackup y JSON conservan archivos y ubicaciones separados; destino y fecha persisten al reabrir');

    app.close();app=await load({picker:false});assert.equal(await save(app),true);assert.equal(app.net.downloads.length,1);assert.equal(app.w.wsLocalBackup.lastSaved,null);
    assert.equal(app.w.localStorage.getItem('mis-tareas-last-backup-at'),null);assert.ok((await pref(app,'workspaceLocalBackupState')).lastDownloadAt);
    assert.match(button(app,'wsLocalBackupInfo').textContent,/Descarga.*preparada/);assert.match(button(app,'wsLocalBackupLastSaved').textContent,/sin registro/);
    assert.equal(button(app,'wsChangeLocalBackup').hidden,true);assert.deepEqual(app.net.calls,[]);assert.deepEqual(app.errors,[]);
    console.log('PASS backup local: navegador sin selector prepara descarga sin afirmar un guardado confirmado');
  }finally{app.close();globalThis.structuredClone=clone;}
})().catch(e=>{console.error(e);process.exitCode=1});
