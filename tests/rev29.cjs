const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const {randomUUID}=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
const pause=ms=>new Promise(r=>setTimeout(r,ms)),plain=v=>JSON.parse(JSON.stringify(v));
async function until(fn){for(let i=0;i<200;i++){if(await fn())return;await pause(10)}throw Error('Tiempo agotado en fixture');}
async function load(indexedDB=new IDBFactory(),net={calls:[],files:[],cancel:false,answer:{}}){
  const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
  const dom=new JSDOM(html,{url:'https://rev29.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
    Object.assign(w,{indexedDB,IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});
    w.crypto.randomUUID=randomUUID;
    w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};
    w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
    w.Capacitor={Plugins:{WorkspaceSecureStore:{publicConfig:async()=>({dropboxAppKey:'fixture-app-key'}),load:async({slot})=>({value:slot==='dropbox'?JSON.stringify({key:'fixture-app-key',refresh:'fixture-refresh',account:'fixture-account'}):null}),save:async()=>{},remove:async()=>{},saveDocument:async data=>{net.files.push(data);return {cancelled:net.cancel}}}}};
    w.fetch=async(url,options={})=>{
      net.calls.push(url);
      if(url.includes('oauth2/token'))return new Response(JSON.stringify({access_token:'fixture-access',expires_in:3600}));
      if(url.includes('files/upload')){net.upload=JSON.parse(options.body);return new Response(JSON.stringify({rev:'fixture-rev'}))}
      if(url.includes('generateContent')){net.prompt=JSON.parse(options.body).contents[0].parts[0].text;return new Response(JSON.stringify({usageMetadata:{promptTokenCount:230, candidatesTokenCount:40},candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify(net.answer)}]}}]}))}
      if(url.endsWith('/responses')){net.prompt=JSON.parse(options.body).input;return new Response(JSON.stringify({status:'completed',usage:{input_tokens:190,output_tokens:30},output:[{type:'message',content:[{type:'output_text',text:JSON.stringify(net.answer)}]}]}))}
      throw Error('Red no simulada: '+url);
    };
    w.URL.createObjectURL=()=>{throw Error('El backup nativo debe usar el selector de documentos')};w.URL.revokeObjectURL=()=>{};
  }});
  const w=dom.window;await until(()=>w.workspaceReady);await pause(750);
  return {w,net,errors,indexedDB,close(){w.eval('db.close()');w.close()}};
}
const button=(w,text,host=w.document)=>{const b=[...host.querySelectorAll('button')].find(b=>b.textContent===text);assert.ok(b,text);return b};
const control=(w,text,selector)=>{const l=[...w.document.querySelectorAll('#wsAiDialog label, #wsConnectionsSettings label')].find(n=>n.textContent.startsWith(text));assert.ok(l,text);return l.querySelector(selector)};
async function open(app,text,ids=null,provider='gemini'){
  const w=app.w;
  if(ids){w.ids=ids;await w.eval("(async()=>{wsKind=kindSelect.value='element';selectedTaskIds.clear();window.ids.forEach(id=>selectedTaskIds.add(id));await render();})()");button(w,'Pedir una acción con IA sobre la selección').click();w.document.getElementById('wsCommandText').value=text;}
  else {const field=w.document.getElementById('wsCommandText');field.value=text;await w.wsOpenChat(text,null,field);}
  await until(()=>w.document.getElementById('wsAiSqlContext').value.includes('TEMPLATE'));
  const p=control(w,'Proveedor','select');p.value=provider;await p.onchange();
  const m=control(w,'Modelo','select');m.value='custom';m.dispatchEvent(new w.Event('change'));
  control(w,'Identificador personalizado','input').value='fixture-model';control(w,'Clave de API propia','input').value='fixture-key';
  control(w,'Revisé el objetivo','input').checked=true;
}
(async()=>{
  let app=await load(),w=app.w;
  try{
    assert.equal(w.wsExperience.current(),'user');assert.equal(w.wsCloudSync.mode,'local');assert.deepEqual(app.net.calls,[]);
    assert.equal(w.document.getElementById('wsSectionHeading').tagName,'H2');
    assert.ok(w.document.getElementById('workspaceSpaceSelect').closest('section[aria-labelledby="wsSectionHeading"]'));
    // KWComment La revisión 33 conserva un único botón Sincronizar también en modo local.
    assert.equal(w.document.getElementById('saveBackup').hidden,false);
    w.document.getElementById('wsSkipRecords').click();assert.equal(w.document.activeElement.id,'workspaceEmptyTitle');
    await assert.rejects(w.wsCloudSync.sync(),/modo local/);
    assert.equal(w.document.getElementById('wsExportHeading').tagName,'H4');assert.equal(w.document.getElementById('wsImportHeading').tagName,'H4');
    assert.ok(w.document.getElementById('workspaceImport').getAttribute('aria-label'));
    assert.ok(!w.document.getElementById('workspaceImport').closest('label').hidden);
    assert.ok(w.document.getElementById('universalImportFile').getAttribute('aria-label'));
    await require('./fixture.cjs')(w);
    await w.eval("(async()=>{$('workspaceSpaceSelect').value='tasks';applyWorkspaceSpace(false);await wsTransaction([{id:'one',uid:'one',type:'element',templateId:'tasks',title:'Uno',description:'Anterior'},{id:'two',uid:'two',type:'element',templateId:'tasks',title:'Dos',description:'Conservar'}]);await render()})()");
    const before=plain(await w.eval('getAll()'));
    for(const mode of ['complete','developer','user','developer']){const s=w.document.getElementById('wsExperienceMode');s.value=mode;await s.onchange();assert.equal(w.wsExperience.current(),mode==="complete"?"developer":mode);}
    assert.deepEqual(plain(await w.eval('getAll()')),before);
    await w.document.getElementById('wsOpenDatabase').onclick();
    assert.ok(w.document.querySelector('#wsDatabaseDialog table').textContent.includes('Tipos de registro'));
    assert.ok(button(w,'Consultar Mis Tareas',w.document.getElementById('wsDatabaseDialog')));
    w.document.getElementById('wsSkipRecords').click();assert.equal(w.document.activeElement.id,'tasksTitle');
    await w.document.getElementById('wsSaveLocalBackup').onclick();
    assert.equal(app.net.files.at(-1).name,'workspace-backup.json');assert.equal(app.net.files.at(-1).mime,'application/json');const backup=JSON.parse(app.net.files.at(-1).content);
    assert.equal(backup.records.length,2);assert.ok(!app.net.files.at(-1).content.includes('fixture-refresh'));assert.deepEqual(app.net.calls,[]);
    const nativeSavedAt=w.wsLocalBackup.lastSaved.at;assert.ok(nativeSavedAt);assert.match(w.document.getElementById('wsLocalBackupLastSaved').textContent,/Último guardado local:/);
    app.net.cancel=true;await w.document.getElementById('wsSaveLocalBackup').onclick();assert.match(w.document.getElementById('wsLocalBackupInfo').textContent,/cancelado/);assert.equal(w.wsLocalBackup.lastSaved.at,nativeSavedAt);app.net.cancel=false;
    const nativeSave=w.Capacitor.Plugins.WorkspaceSecureStore.saveDocument;delete w.Capacitor.Plugins.WorkspaceSecureStore.saveDocument;
    let webName='',webContent='',webClosed=false;
    w.showSaveFilePicker=async options=>{webName=options.suggestedName;return {createWritable:async()=>({write:async content=>{webContent=content},close:async()=>{webClosed=true}})}};
    await w.document.getElementById('wsSaveLocalBackup').onclick();assert.equal(webName,'workspace-backup.json');assert.ok(webClosed);assert.equal(JSON.parse(webContent).records.length,2);assert.deepEqual(app.net.calls,[]);
    delete w.showSaveFilePicker;w.Capacitor.Plugins.WorkspaceSecureStore.saveDocument=nativeSave;
    console.log('PASS encabezados y controles de importación; salto a registros; modos conservan datos; backup nativo independiente de Dropbox y cancelación sin falso éxito');
    const defs=plain(w.eval('definitionPackage().records'));
    const schemaSql=w.wsSqlContext.render(w.eval('wsCodeTransform(wsAiPlan.compactContext({definitions:definitionPackage(),records:[]}))'));
    for(const type of ['field','fieldType','recordType'])for(const record of defs.filter(r=>r.type===type))assert.ok(schemaSql.includes(record.recordCode),type+': '+record.recordCode);
    for(const type of ['template','field','classification','rule','fieldType','recordType']){
      const r=defs.find(r=>r.type===type);assert.ok(r,type);
      const result=await w.wsDatabase.prepare(`BULK UPDATE FROM TYPE '${type}' SET ("description" = 'Descripción sintética') WHERE ("recordCode" = '${r.recordCode}');`);
      assert.equal(result.changes.length,1,type);await w.wsDatabase.apply(result);
      const now=plain(w.eval('definitionPackage().records')).find(d=>d.uid===r.uid);assert.equal(now.recordCode,r.recordCode);assert.equal(now.description,'Descripción sintética');assert.deepEqual(now.data,r.data);
    }
    await open(app,'Revisá la descripción de Uno',['one']);app.net.answer={summary:'Cambiar solo Uno.',sql:`UPDATE ELEMENT '${before[0].recordCode}' SET ("description" = 'Revisada');`};
    const preview=w.document.getElementById('wsAiSqlContext').value;
    assert.ok(preview.includes('Uno'));assert.ok(!preview.includes('Conservar'));assert.ok(!preview.includes('"definitions":'));
    await button(w,'Enviar solicitud a la IA').onclick();
    assert.ok(app.net.prompt.includes(preview));assert.ok(!app.net.prompt.includes('fixture-key'));assert.ok(!app.net.prompt.includes('Contexto JSON:'));
    const approve=control(w,'Revisé los cambios','input');assert.equal(approve.disabled,false,w.document.getElementById('wsAiDialog').textContent.slice(-1500));
    approve.checked=true;approve.dispatchEvent(new w.Event('change'));await button(w,'Aplicar cambios revisados').onclick();
    const log=plain(await w.eval("getAll().then(rs=>rs.find(r=>r.templateId==='ai-learning'))"));
    assert.equal(log.providerName,'gemini');assert.equal(log.inputTokens,230);assert.equal(log.outputTokens,40);assert.ok(log.appliedSql);assert.equal(log.changeDetails.length,1);assert.equal(log.changeDetails[0].recordCode,before[0].recordCode);
    assert.equal(plain(await w.eval("getAll().then(rs=>rs.find(r=>r.id==='two'))")).description,'Conservar');
    button(w,'Cerrar asistente').click();
    const examples=plain(await w.wsLearning.examples('Revisá la descripción','tasks'));assert.equal(examples.length,1);assert.equal(examples[0].recordCode,log.recordCode);
    const dataset=(await w.wsLearning.dataset()).trim().split('\n').map(JSON.parse);assert.equal(dataset.length,1);assert.equal(dataset[0].metadata.recordCode,log.recordCode);assert.ok(!JSON.stringify(dataset).includes('fixture-key'));
    console.log('PASS SQL de IA por KathWare ID y todos los tipos; contexto de selección sin backup; proveedor simulado, revisión, aplicación, tokens, historial y ejemplos aprobados');
    await open(app,'Revisá los nombres de las secciones',null,'openai');app.net.answer={summary:'No hay cambios necesarios.',sql:''};await button(w,'Enviar solicitud a la IA').onclick();button(w,'Cerrar asistente').click();
    assert.ok(app.net.calls.some(u=>u.endsWith('/responses')));assert.equal((await w.wsLearning.dataset()).trim().split('\n').length,1);
    const report={source:{sha:'fixture-source',label:'Módulo de ejemplo'},summary:'Sugerencia',findings:[{title:'Simplificar navegación',category:'Accesibilidad',priority:'Media',status:'sugerencia',evidence:'Evidencia ficticia',proposal:'Agrupar controles',test:'Probar por teclado'}]};
    assert.equal(await w.wsLearning.suggestions(report),1);
    const suggestion=plain(await w.eval("getAll().then(rs=>rs.find(r=>r.templateId==='ai-improvements'))"));assert.match(suggestion.recordCode,/^EL-/);assert.equal(suggestion.status,'Pendiente de revisión');
    await w.wsCloudSync.setMode('manual');await w.wsCloudSync.sync();assert.ok(app.net.upload.records.some(r=>r.templateId==='ai-learning'));assert.ok(!JSON.stringify(app.net.upload).includes('fixture-refresh'));
    await w.wsCloudSync.setMode('local');const uploads=app.net.calls.filter(u=>u.includes('files/upload')).length;
    await w.eval("wsTransaction([{id:'three',uid:'three',type:'element',templateId:'tasks',title:'Tres'}])");await pause(1900);
    assert.equal(app.net.calls.filter(u=>u.includes('files/upload')).length,uploads);
    const db=app.indexedDB,net=app.net;app.close();app=await load(db,net);w=app.w;
    assert.equal(w.wsCloudSync.mode,'local');assert.equal(w.wsExperience.current(),'developer');assert.ok((await w.wsLearning.dataset()).includes(log.recordCode));
    assert.deepEqual(app.errors,[]);
    console.log('PASS OpenAI simulado, dataset sin propuestas no aplicadas, sugerencias como registros, sincronización manual, modo local sin subidas y persistencia al reabrir');
  }finally{app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
