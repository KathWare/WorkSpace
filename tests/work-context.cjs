// KWComment WS:MODULO rev32 — Reproduce respuestas sin SQL, errores de transporte y actualización revisada de una regla sintética.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const {randomUUID}=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
const pause=ms=>new Promise(r=>setTimeout(r,ms)),plain=v=>JSON.parse(JSON.stringify(v));
// KWComment WS:FUNCION until — Espera un estado de interfaz sin acceder a servicios reales.
async function until(fn){for(let i=0;i<300;i++){if(await fn())return;await pause(10)}throw Error('Tiempo agotado en contexto de trabajo');}
// KWComment WS:FUNCION load — Carga el motor con IndexedDB y proveedores enteramente ficticios.
async function load(){
 const net={calls:[],answer:null,raw:null,result:null,metadataStatus:503},errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
 const dom=new JSDOM(html,{url:'https://work-context.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
  Object.assign(w,{indexedDB:new IDBFactory(),IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});w.crypto.randomUUID=randomUUID;
  w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
  w.URL.createObjectURL=()=> 'blob:fixture';w.URL.revokeObjectURL=()=>{};w.HTMLAnchorElement.prototype.click=function(){};
  w.fetch=async(url,options)=>{net.calls.push(url);if(options.method==='GET'&&url.endsWith('/fixture-model'))return new Response(JSON.stringify({error:{message:'No disponible'}}),{status:net.metadataStatus});assert.ok(url.includes('generateContent')||url.endsWith('/responses'));const b=JSON.parse(options.body);net.prompt=b.input||b.contents[0].parts[0].text;if(net.raw!==null)return new Response(net.raw);const result=net.result??JSON.stringify(net.answer);return new Response(JSON.stringify(url.includes('generateContent')?{candidates:[{finishReason:'STOP',content:{parts:[{text:result}]}}]}:{status:'completed',output:[{type:'message',content:[{type:'output_text',text:result}]}]}));};
 }});
 const w=dom.window;await until(()=>w.workspaceReady);await w.wsLocalBackup.ready;await require('./fixture.cjs')(w);
 return {w,net,errors,close(){w.eval('db.close()');w.close()}};
}
const button=(w,text)=>{const b=[...w.document.querySelectorAll('#wsAiDialog button')].find(b=>b.textContent===text);assert.ok(b,text);return b};
const control=(w,text,tag)=>{const l=[...w.document.querySelectorAll('#wsAiDialog label, #wsConnectionsSettings label')].find(l=>l.textContent.startsWith(text));assert.ok(l,text);return l.querySelector(tag)};
// KWComment WS:FUNCION open — Autoriza una solicitud de prueba con el catálogo de definiciones, sin archivos adjuntos.
async function open(app,provider='gemini'){
 const w=app.w;await w.wsOpenChat('Actualizá la regla del enlace de incidencias',null,w.document.getElementById('wsCommandText'));
 await until(()=>w.document.getElementById('wsAiSqlContext').value.includes('TEMPLATE'));
 const p=control(w,'Proveedor','select');p.value=provider;await p.onchange();const m=control(w,'Modelo','select');m.value='custom';m.dispatchEvent(new w.Event('change'));
 control(w,'Identificador personalizado','input').value='fixture-model';control(w,'Clave de API propia','input').value='fixture-secret';control(w,'Revisé el objetivo','input').checked=true;
}
// KWComment WS:MODULO workContext — Comprueba el contexto completo sin límite de cien filas, selección explícita y diagnóstico sin servicios reales.
(async()=>{
 const app=await load(),w=app.w;
 try{
  await w.eval(`(async()=>{const next=wsClone(appConfig),pkg=definitionPackage(next);
   for(const id of ['issues-test','private-test'])pkg.records.push({uid:'template-'+id,type:'template',title:id,data:{templateId:id,fields:[{key:'title',label:'Título',type:'text',required:true},{key:'notes',label:'Notas',type:'textarea'},{key:'description',label:'Descripción',type:'text'}],services:[]}});
   for(const id of ['issues-test','private-test'])pkg.records.push({uid:'rule-'+id,type:'rule',title:'Regla '+id,data:{enabled:false,templates:[id],triggers:['manual'],order:100,parameters:{},condition:true,actions:[{type:'setField',field:'description',value:'https://example.org/'+id+'/'}],dependencies:[]}});
   syncDefinitionAdapters(next);wsSyncFieldCatalog(next);await wsTransaction([],next);appConfig=next;syncConfigGlobals();refreshAdminOptions();syncTemplateControls(true);
   const rows=Array.from({length:137},(_,i)=>({id:'issue-'+i,uid:'issue-'+i,type:'element',templateId:'issues-test',title:'Incidencia '+i+' (Copia)',notes:i===0?'N'.repeat(5000):'Conservar',historicUnmapped:i===0?'Valor histórico completo':undefined,archivedAt:i===136?'2026-01-01T00:00:00.000Z':null,parentId:null,related:[]}));
   rows.push({id:'private',uid:'private',type:'element',templateId:'private-test',title:'Elemento privado ficticio',notes:'PRIVATE-FIXTURE-MARKER',parentId:null,related:[]});await wsTransaction(rows);$('workspaceSpaceSelect').value='issues-test';applyWorkspaceSpace(false);await render();})()`);
  await open(app);
  const choice=control(w,'Contexto a compartir','select');choice.value='template';await choice.onchange();
  let ctx=JSON.parse(control(w,'Contexto JSON','textarea').value);
  assert.equal(ctx.records.length,137);assert.equal(ctx.records.find(r=>r.title==='Incidencia 0 (Copia)').notes.length,5000);
  assert.ok(ctx.workspaceRulesSql.some(r=>r.title==='Regla issues-test'));assert.ok(!ctx.workspaceRulesSql.some(r=>r.title==='Regla private-test'));
  assert.ok(!JSON.stringify(ctx).includes('PRIVATE-FIXTURE-MARKER'));assert.ok(!ctx.catalog.templates.some(t=>t.id==='private-test'));
  assert.match(w.document.getElementById('wsAiContextOverview').textContent,/137 elementos autorizados/);
  assert.equal(app.net.calls.length,0);
  choice.value='selected';await choice.onchange();const kind=control(w,'Tipo de registro','select');kind.value='element';kind.onchange();
  const search=control(w,'Texto a buscar','input');search.value='Incidencia';search.oninput();button(w,'Seleccionar todos los resultados').click();
  await until(()=>JSON.parse(control(w,'Contexto JSON','textarea').value).records?.length===137);
  ctx=JSON.parse(control(w,'Contexto JSON','textarea').value);assert.equal(ctx.selection.elementIds.length,137);
  const before=plain(await w.eval("getAll().then(rs=>rs.filter(r=>r.templateId==='issues-test'))"));
  app.net.answer={summary:'Quitar solo el sufijo final.',sql:'BULK UPDATE SELECTED SET ("title" = REMOVE_SUFFIX("title", \' (Copia)\', FALSE));'};
  control(w,'Revisé el objetivo','input').checked=true;await button(w,'Enviar solicitud a la IA').onclick();
  const approval=control(w,'Revisé los cambios','input');assert.equal(approval.disabled,false,w.document.getElementById('wsAiDialog').textContent.slice(-1200));
  approval.checked=true;approval.dispatchEvent(new w.Event('change'));await button(w,'Aplicar cambios revisados').onclick();
  const after=plain(await w.eval("getAll().then(rs=>rs.filter(r=>r.templateId==='issues-test'))"));
  for(const row of before){const n=after.find(x=>x.uid===row.uid);assert.equal(n.title,row.title.slice(0,-8));assert.equal(n.recordCode,row.recordCode);assert.equal(n.notes,row.notes);}
  console.log('PASS 137 elementos, archivados y notas completas; reglas y estructura de su sección; selección y aplicación del sufijo sin cambiar identidades');
  choice.value='none';await choice.onchange();ctx=JSON.parse(control(w,'Contexto JSON','textarea').value);assert.ok(!ctx.records&&!ctx.workspaceRulesSql&&!ctx.catalog);assert.equal(control(w,'Revisé el objetivo','input').checked,false);
  choice.value='workspace';await choice.onchange();ctx=JSON.parse(control(w,'Contexto JSON','textarea').value);assert.ok(ctx.records.some(r=>r.notes==='PRIVATE-FIXTURE-MARKER'));assert.equal(ctx.records.find(r=>r.title==='Incidencia 0').historicUnmapped,'Valor histórico completo');assert.ok(ctx.records.find(r=>r.title==='Incidencia 136').archivedAt);assert.ok(ctx.fullDefinitions.some(r=>r.type==='rule'));assert.match(w.wsSqlContext.render(ctx),/Valor histórico completo/);assert.match(w.wsSqlContext.render(ctx),/Definición completa/);
  const count=app.net.calls.length;await w.eval("(async()=>{const r=(await getAll()).find(r=>r.id==='issue-0');await wsTransaction([{...r,notes:'X'.repeat(1000100)}]);})()");
  choice.value='template';await choice.onchange();assert.match(w.document.getElementById('wsAiContextSize').textContent,/tokens/);assert.equal(JSON.parse(control(w,'Contexto JSON','textarea').value).records.find(r=>r.title==='Incidencia 0').notes.length,1000100);
  assert.equal(app.net.calls.length,count,'Preparar un contexto grande no llama al proveedor');assert.equal(control(w,'Revisé el objetivo','input').checked,false);
  button(w,'Cerrar asistente').click();await open(app);app.net.raw=JSON.stringify({candidates:[{finishReason:'MAX_TOKENS',content:{parts:[]}}]});
  const preserved=plain(await w.eval("getAll().then(rs=>rs.filter(r=>r.templateId==='issues-test'||r.templateId==='private-test'))"));const callsBeforeRecovery=app.net.calls.length;await button(w,'Enviar solicitud a la IA').onclick();const last=plain(await w.eval("getAll().then(rs=>rs.filter(r=>r.templateId==='ai-learning').sort((a,b)=>b.consultedAt.localeCompare(a.consultedAt))[0])"));
  assert.match(last.failureReason,/No se pudieron consultar los límites de Gemini/);assert.equal(last.failureStage,'Fragmentación automática');assert.equal(app.net.calls.length,callsBeforeRecovery+2);assert.match(app.net.calls.at(-1),/fixture-model$/);assert.deepEqual(plain(await w.eval("getAll().then(rs=>rs.filter(r=>r.templateId==='issues-test'||r.templateId==='private-test'))")),preserved);assert.equal(control(w,'Revisé los cambios','input').disabled,true);assert.ok(!last.notes.includes('fixture-secret'));assert.ok(!last.appliedSql);
  assert.deepEqual(app.errors,[]);console.log('PASS contexto vacío o global explícitos, bloqueo por tamaño sin recorte ni llamada, error de proveedor guardado sin clave');
 }finally{app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
