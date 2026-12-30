const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom');
const {IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const {randomUUID,webcrypto}=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const json=x=>JSON.parse(JSON.stringify(x));
async function load(indexedDB=new IDBFactory(),network={online:false,uploads:[],conflict:false}){
  const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
  let confirmations=0;
  const dom=new JSDOM(html,{url:'https://revision27.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
    Object.assign(w,{indexedDB,IDBKeyRange,structuredClone,TextEncoder,TextDecoder,
      confirm:()=>{confirmations++;return true},alert:()=>{},matchMedia:()=>({matches:false})});
    w.crypto.randomUUID=randomUUID;Object.defineProperty(w.crypto,'subtle',{value:webcrypto.subtle});
    Object.defineProperty(w.navigator,'onLine',{get:()=>network.online});
    w.URL.createObjectURL=()=>{throw Error('Android no debe descargar un Blob al sincronizar')};w.URL.revokeObjectURL=()=>{};
    w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};
    w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
    const secret=JSON.stringify({key:'fixture-public-key',refresh:'fixture-refresh',account:'fixture-account'});
    w.Capacitor={Plugins:{WorkspaceSecureStore:{
      publicConfig:async()=>({dropboxAppKey:'fixture-public-key'}),
      load:async({slot})=>({value:slot==='dropbox'?secret:slot==='gemini'?'fixture-ai-key':null}),save:async()=>{},remove:async()=>{}
    }}};
    w.fetch=async(url,options={})=>{
      if(url.includes('oauth2/token'))return new Response(JSON.stringify({access_token:'fixture-access',expires_in:3600}),{status:200});
      if(url.includes('files/upload')){
        if(network.conflict)return new Response('{}',{status:409});
        network.uploads.push({arg:JSON.parse(options.headers['Dropbox-API-Arg']),data:JSON.parse(options.body)});
        return new Response(JSON.stringify({rev:'fixture-rev-'+network.uploads.length}),{status:200});
      }
      if(url.includes('generateContent')){
        network.prompt=JSON.parse(options.body).contents[0].parts[0].text;
        return new Response(JSON.stringify({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify(network.answer?.plan?{summary:network.answer.summary,sql:w.wsAiSql.format(network.answer.plan)}:network.answer||{answerMarkdown:'Respuesta de prueba.'})}]}}]}),{status:200});
      }
      throw Error('Red inesperada en fixture: '+url);
    };
  }});
  const w=dom.window;
  for(let i=0;i<200&&!w.workspaceReady;i++)await pause(10);
  assert.ok(w.workspaceReady,errors.join(';'));
  return {w,dom,errors,network,indexedDB,get confirmations(){return confirmations},close(){w.eval('db.close()');w.close()}};
}
function labelControl(w,text,selector){const label=[...w.document.querySelectorAll('#wsAiDialog label, #wsConnectionsSettings label')].find(l=>l.textContent.startsWith(text));assert.ok(label,text);return label.querySelector(selector)}
function button(w,text,host=w.document){const b=[...host.querySelectorAll('button')].find(b=>b.textContent===text);assert.ok(b,text);return b}
(async()=>{
  let app=await load(),w=app.w;
  try{
    await require('./fixture.cjs')(w);
    await w.eval(`(async()=>{
      $('workspaceSpaceSelect').value='tasks';applyWorkspaceSpace(false);
      const rows=Array.from({length:120},(_,i)=>({id:'item-'+i,uid:'uid-'+i,type:'element',templateId:'tasks',title:'Registro '+i,description:'Anterior',status:'Pendiente',notes:'Conservar',parentId:null,related:[]}));
      await wsTransaction(rows);await render();
    })()`);
    assert.ok(![...w.document.querySelectorAll('#taskTable th')].some(n=>/^(Código|KathWare ID)$/.test(n.textContent)));
    assert.equal(w.document.getElementById('wsDropboxSettings').open,false);
    assert.equal(w.document.getElementById('saveBackup').textContent,'Sincronizar');
    const field=w.document.getElementById('wsCommandText');
    field.value='Borrador sintético';await w.document.getElementById('wsSaveCommand').onclick();
    assert.equal(field.value,'Borrador sintético');assert.equal(await w.eval("getAll().then(rs=>rs.find(r=>r.workspaceDraftText==='Borrador sintético')?.templateId)"),'tasks');
    field.value='Solicitud pendiente';await button(w,'Guardar solicitud').onclick();assert.equal(field.value,'Solicitud pendiente');
    assert.equal(await w.eval("getAll().then(rs=>rs.find(r=>r.description==='Solicitud pendiente')?.requestStatus)"),'Pendiente');
    const count=await w.eval('getAll().then(rs=>rs.length)');field.value='Registro 1';
    await w.document.getElementById('wsCommandForm').onsubmit({preventDefault(){}});
    assert.equal(field.value,'Registro 1');assert.equal(await w.eval('getAll().then(rs=>rs.length)'),count);
    console.log('PASS borradores en sección, solicitudes pendientes, búsqueda sin persistencia y texto conservado');
    // Identidad estable, colisión de id legado y códigos distintos en importación.
    const before=json(await w.eval('getAll()'))[0];
    w.testIncoming=[{...before,id:'otro-id',recordCode:'EL-999999',description:'Importado'}];
    w.testExisting=[before];
    const update=json(w.eval('wsMergeImportedElements(window.testIncoming,window.testExisting)'));
    assert.equal(update[0].id,before.id);assert.equal(update[0].recordCode,before.recordCode);
    w.testIncoming=[{...before,uid:'independiente',title:'Otro registro',recordCode:before.recordCode}];
    const independent=json(w.eval('wsMergeImportedElements(window.testIncoming,window.testExisting)'));
    assert.notEqual(independent[0].id,before.id);assert.equal(independent[0].uid,'independiente');assert.ok(!independent[0].recordCode);
    console.log('PASS importar conserva KathWare ID y UID, y separa colisiones de identificadores legados');
    const local=await w.wsDatabase.prepare("BULK UPDATE FROM TEMPLATE 'tasks' SET (\"description\" = 'Actualizado en lote') WHERE (STARTS_WITH(\"title\", 'Registro '));");
    assert.equal(local.changes.filter(c=>c.type==='element').length,120);
    await w.wsDatabase.apply(local);
    const q=await w.wsDatabase.prepare("SELECT * FROM TEMPLATE 'tasks' WHERE (\"description\" = 'Actualizado en lote') LIMIT 500;");
    assert.equal(q.results[0].total,120);
    const defs=await w.wsDatabase.prepare("BULK UPDATE FROM TYPE 'template' SET (\"title\" = CONCAT(\"title\", ' prueba'));");
    assert.ok(defs.changes.some(c=>c.type==='template'));await w.wsDatabase.apply(defs);
    const read=await w.wsDatabase.prepare("SELECT * FROM TYPE 'template' LIMIT 500;");assert.ok(read.results[0].rows.every(r=>r.title.endsWith(' prueba')));
    const stale=await w.wsDatabase.prepare("BULK UPDATE FROM TEMPLATE 'tasks' SET (\"description\" = 'No aplicar');");
    await w.eval("wsTransaction([{id:'newer',uid:'newer',type:'element',templateId:'tasks',title:'Edición posterior'}])");
    await assert.rejects(w.wsDatabase.apply(stale),/base cambió/);
    console.log('PASS SQL local: lote de 120 sin nombres, consultas por sección y tipo, definiciones y revisión obsoleta');
    // KWComment Un pedido se registra una sola vez y conserva el texto para reintentar.
    field.value='Consulta sintética';await w.wsOpenChat(field.value,null,field);
    for(let i=0;i<100;i++){if(labelControl(w,'Contexto JSON','textarea').value.includes('catalog'))break;await pause(10)}
    const mode=labelControl(w,'Modelo','select');mode.value='custom';mode.dispatchEvent(new w.Event('change'));
    labelControl(w,'Identificador personalizado','input').value='fixture-model';labelControl(w,'Clave de API propia','input').value='fixture-ai-key';
    labelControl(w,'Revisé el objetivo','input').checked=true;
    await button(w,'Enviar solicitud a la IA').onclick();
    assert.equal(field.value,'Consulta sintética');
    assert.equal(await w.eval("getAll().then(rs=>rs.filter(r=>r.templateId==='ai-requests'&&r.description==='Consulta sintética'&&r.requestStatus==='Enviada').length)"),1);
    const confirmBefore=app.confirmations;button(w,'Cerrar asistente').click();assert.equal(app.confirmations,confirmBefore);assert.equal(field.value,'Consulta sintética');
    assert.ok(!app.network.prompt.includes('Registro 119'));assert.match(app.network.prompt,/No pidas nombres ni IDs individuales/);
    app.network.answer={summary:'Actualizar descripciones de la sección con un lote local.',plan:{bulkOperations:[{action:'update',scope:'template',sourceTemplateId:'tasks',where:{op:'startsWith',args:[{field:'title'},'Registro ']},values:{description:'Propuesta simulada'}}]}};
    field.value='Actualizá la descripción de todos los registros de la sección';await w.wsOpenChat(field.value,null,field);
    await pause(30);labelControl(w,'Revisé el objetivo','input').checked=true;
    await button(w,'Enviar solicitud a la IA').onclick();
    const review=[...w.document.querySelectorAll('#wsAiDialog h3')].find(n=>n.textContent==='Resultado de la validación')?.parentElement;
    assert.ok(review, w.document.getElementById('wsAiDialog').textContent.slice(-2000));
    assert.match(review.textContent,/120 registros/);assert.ok(!review.textContent.includes('Registro 119'));
    assert.ok(button(w,'Mostrar registros y campos modificados',review));
    button(w,'Cerrar asistente').click();assert.equal(app.confirmations,confirmBefore);assert.equal(field.value,'Actualizá la descripción de todos los registros de la sección');
    console.log('PASS envío simulado: estado Enviada, contexto de estructura, respuesta guardada y cierre sin falso borrador');
    // Tabla de clasificaciones usa nombres de sección y campos.
    await w.eval("wsKind=kindSelect.value='classification';$('workspaceSpaceSelect').value='tasks';await render()".replace('await render()','render()'));
    assert.ok(w.document.getElementById('taskList').textContent.includes('Mis Tareas prueba'));
    // Configuración retorna a la vista anterior después de guardar.
    w.eval("switchMainView('tasks')");w.document.getElementById('openConfig').click();await w.document.getElementById('saveConfig').onclick();
    assert.ok(w.document.getElementById('configPanel').classList.contains('hidden'));
    console.log('PASS relaciones legibles y configuración cerrada al guardar');
    // Sincronización usa Dropbox, conserva los cambios offline y recupera el modo automático.
    await pause(750);assert.equal(w.wsCloudSync.connected,true);await w.wsCloudSync.setMode('auto');assert.equal(w.document.getElementById('wsAutoSync').checked,true);
    app.network.online=true;await w.wsCloudSync.sync();assert.ok(app.network.uploads.length);
    assert.ok(!JSON.stringify(app.network.uploads.at(-1).data).includes('fixture-refresh'));
    const synchronized=app.network.uploads.length;app.network.online=false;
    await w.eval("wsTransaction([{id:'offline',uid:'offline',type:'element',templateId:'tasks',title:'Cambio sin red'}])");
    assert.equal(w.wsCloudSync.pending,true);
    const db=app.indexedDB,network=app.network;app.close();network.online=true;app=await load(db,network);w=app.w;
    for(let i=0;i<100&&network.uploads.length===synchronized;i++)await pause(50);
    assert.ok(network.uploads.length>synchronized);assert.ok(network.uploads.at(-1).data.records.some(r=>r.id==='offline'));
    network.conflict=true;await w.eval("wsTransaction([{id:'conflict',uid:'conflict',type:'element',templateId:'tasks',title:'Conservar en conflicto'}])");
    await assert.rejects(w.wsCloudSync.sync(),/revisión de Dropbox/);assert.equal(w.wsCloudSync.pending,true);
    assert.ok((await w.eval('getAll()')).some(r=>r.id==='conflict'));
    assert.deepEqual(app.errors,[]);
    console.log('PASS Dropbox: sin Blob ni permisos de archivos, backup sin secretos, auto al reabrir, cola offline y conflicto sin pérdida');
  }finally{app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
