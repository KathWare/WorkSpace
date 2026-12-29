const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const {randomUUID}=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
const plain=v=>JSON.parse(JSON.stringify(v)),pause=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn){for(let i=0;i<300;i++){if(await fn())return;await pause(10)}throw Error('Tiempo agotado en revisión 31');}
async function load(indexedDB=new IDBFactory()){
 const errors=[],net={calls:[],answer:null},vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
 const dom=new JSDOM(html,{url:'https://rev31.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
  Object.assign(w,{indexedDB,IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});w.crypto.randomUUID=randomUUID;
  w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
  w.URL.createObjectURL=()=> 'blob:fixture';w.URL.revokeObjectURL=()=>{};w.HTMLAnchorElement.prototype.click=function(){};
  w.fetch=async(url,options={})=>{net.calls.push(url);assert.ok(url.includes('generateContent'),'Solo proveedor ficticio');net.prompt=JSON.parse(options.body).contents[0].parts[0].text;return new Response(JSON.stringify({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify(net.answer)}]}}]}));};
 }});
 const w=dom.window;await until(()=>w.workspaceReady);await w.wsLocalBackup.ready;w.wsExperience.refresh();
 return {w,net,errors,indexedDB,close(){w.eval('db.close()');w.close()}};
}
const button=(w,text,host=w.document)=>{const b=[...host.querySelectorAll('button')].find(x=>x.textContent===text);assert.ok(b,text);return b};
const control=(w,text,selector)=>{const l=[...w.document.querySelectorAll('#wsAiDialog label, #wsConnectionsSettings label')].find(x=>x.textContent.startsWith(text));assert.ok(l,text);return l.querySelector(selector)};
async function openSelection(app){const w=app.w;await w.eval("(async()=>{wsKind=kindSelect.value='element';selectedTaskIds.clear();selectedTaskIds.add('visual-one');await render()})()");button(w,'Pedir una acción con IA sobre la selección').click();await until(()=>w.document.getElementById('wsAiSqlContext').value.includes('Registro visual'));
 const model=control(w,'Modelo','select');model.value='custom';model.dispatchEvent(new w.Event('change'));control(w,'Identificador personalizado','input').value='fixture-model';control(w,'Clave de API propia','input').value='fixture-secret';w.document.getElementById('wsCommandText').value='Actualizá la descripción del registro seleccionado';control(w,'Revisé el objetivo','input').checked=true;
}
(async()=>{
 let app=await load(),w=app.w;
 try{
  assert.equal(w.wsExperience.profile(),'basic');assert.equal(w.wsExperience.current(),'user');
  await require('./fixture.cjs')(w);
  await w.eval("(async()=>{const next=wsClone(appConfig);next.engine.definitions.records.find(r=>r.type==='template'&&r.data.templateId==='tasks').data.fields.push({key:'metadata',label:'Datos adicionales',type:'json'});syncDefinitionAdapters(next);await wsTransaction([{id:'visual-one',uid:'visual-one',type:'element',templateId:'tasks',title:'Registro visual',description:'Inicial',metadata:{activo:false,cantidad:0,lista:['uno',true,null]}},{id:'protected',uid:'protected',type:'element',templateId:'tasks',title:'Registro privado no seleccionado',description:'Conservar'}],next);appConfig=next;syncConfigGlobals();refreshAdminOptions();$('workspaceSpaceSelect').value='tasks';applyWorkspaceSpace(false);await render()})()");
  const original=plain(await w.eval('getAll()')),initialMetadata=original.find(r=>r.id==='visual-one').metadata;
  for(const [profile,developer] of [['enterprise',false],['basic',true],['enterprise',true],['basic',false]]){
   await w.wsExperience.setExperience(profile,developer);assert.equal(w.wsExperience.profile(),developer?"developer":"basic");assert.equal(w.eval('appConfig.developerMode'),developer);assert.deepEqual(plain(await w.eval('getAll()')),original);
   assert.equal(w.document.getElementById('wsOpenDatabase').closest('li').hidden,!developer);
  }
  assert.equal(w.document.getElementById('wsUsageProfile').value,'basic');assert.equal(w.document.getElementById('wsInterfaceMode').value,'visual');
  console.log('PASS modos Básico/Desarrollador y migración de preferencias anteriores, sin reescritura de registros');

  const host=w.document.createElement('div');w.document.body.append(host);w.wsStructuredEditor(host,{texto:'Original',numero:0,activo:false,lista:[1,null,{detalle:'Sí'}]},()=>{},'Datos');
  assert.equal(host.querySelectorAll('textarea').length,0);assert.deepEqual(plain(host.wsGetValue()),{texto:'Original',numero:0,activo:false,lista:[1,null,{detalle:'Sí'}]});
  const number=host.querySelector('input[aria-label="Datos · numero"]');number.value='14.5';assert.equal(host.wsGetValue().numero,14.5);number.value='';assert.throws(()=>host.wsGetValue(),/número válido/);number.value='14.5';
  const key=host.querySelector('input[aria-label="Nombre de la propiedad de Datos"]');key.value='__proto__';assert.throws(()=>host.wsGetValue(),/válido y único/);key.value='texto';
  host.wsSetValue(Array.from({length:501},(_,i)=>i));assert.equal(host.wsGetValue().length,501);assert.match(host.textContent,/conserva sin cambios/);host.remove();
  const code=original.find(r=>r.id==='visual-one').recordCode;
  w.structuredRoundtrip={'Nombre con espacios':{'año':2026},'lista con datos':[false,0,null]};
  const expression=w.eval('wsSqlFormatExpr({literal:structuredRoundtrip},[])');
  const literalPlan=w.wsAiSql.parse(`UPDATE ELEMENT '${code}' SET ("metadata" = ${expression});`);
  assert.deepEqual(plain(literalPlan.operations[0].values.metadata),plain(w.structuredRoundtrip));
  assert.throws(()=>w.wsAiSql.parse(`UPDATE ELEMENT '${code}' SET ("metadata" = JSON_OBJECT('__proto__',1));`),/no permitida/);
  assert.throws(()=>w.wsAiSql.parse(`UPDATE ELEMENT '${code}' SET ("metadata" = JSON_OBJECT('duplicado',1,'duplicado',2));`),/repetida/);
  await w.eval("(async()=>{openWsElement((await getAll()).find(r=>r.id==='visual-one'))})()");
  const form=w.document.getElementById('wsElementForm'),metadata=form.querySelector('[data-ws-field="metadata"]');assert.ok(metadata.wsGetValue);assert.equal(metadata.querySelectorAll('textarea').length,0);
  form.querySelector('[data-ws-field="description"]').value='Editado visualmente';await form.onsubmit({preventDefault(){},submitter:null});
  let item=plain(await w.eval("getAll().then(rs=>rs.find(r=>r.id==='visual-one'))"));assert.equal(item.description,'Editado visualmente');assert.equal(item.recordCode,code);assert.deepEqual(item.metadata,initialMetadata);
  const sql=await w.wsDatabase.prepare(`UPDATE ELEMENT '${code}' SET ("description" = 'Editado con SQL');`);await w.wsDatabase.apply(sql);
  item=plain(await w.eval("getAll().then(rs=>rs.find(r=>r.id==='visual-one'))"));assert.equal(item.description,'Editado con SQL');assert.deepEqual(item.metadata,initialMetadata);assert.equal(item.uid,'visual-one');
  console.log('PASS editor visual de datos estructurados, límites sin pérdida, validación de claves/números y edición visual/SQL sobre la misma identidad');

  await openSelection(app);assert.equal(w.document.getElementById('wsAiContextState').readOnly,true);assert.ok(w.document.getElementById('wsAiContextState').closest('[hidden]'));
  assert.match(w.document.getElementById('wsAiContextOverview').textContent,/Registro visual/);assert.ok(!w.document.getElementById('wsAiContextOverview').textContent.includes('Registro privado no seleccionado'));
  assert.equal(w.document.getElementById('wsAiSqlContext').closest('label').hidden,true);
  assert.ok(![...w.document.querySelectorAll('#wsAiDialog button')].some(b=>b.textContent==='Descargar plan JSON'));
  app.net.answer={summary:'Plan anterior',plan:{operations:[{action:'update',id:code,values:{description:'No permitido'}}]}};await button(w,'Enviar solicitud a la IA').onclick();
  assert.equal(control(w,'Revisé los cambios','input').disabled,true);assert.equal((await w.eval("getAll().then(rs=>rs.find(r=>r.id==='visual-one'))")).description,'Editado con SQL');
  assert.ok(w.document.getElementById('wsAiDialog').textContent.includes('propuesta SQL de WorkSpace'));button(w,'Cerrar asistente').click();
  await openSelection(app);app.net.answer={summary:'Cambiar la descripción seleccionada',sql:`UPDATE ELEMENT '${code}' SET ("description" = 'Editado por IA SQL');`};await button(w,'Enviar solicitud a la IA').onclick();
  assert.ok(app.net.prompt.includes('Trabajá exclusivamente con el SQL interno'));assert.ok(!app.net.prompt.includes('"definitions":'));assert.ok(!app.net.prompt.includes('fixture-secret'));assert.ok(!app.net.prompt.includes('Registro privado no seleccionado'));
  const approval=control(w,'Revisé los cambios','input');assert.equal(approval.disabled,false);assert.ok(app.net.prompt.includes("Perfil de uso: 'basic'"));
  await w.wsExperience.setExperience('developer');await until(()=>w.document.getElementById('wsAiSqlContext').value.includes("Perfil de uso: 'developer'"));
  assert.equal(approval.disabled,true);assert.equal(control(w,'Revisé el objetivo','input').checked,false);control(w,'Revisé el objetivo','input').checked=true;
  w.document.getElementById('wsCommandText').value='Actualizá la descripción del registro seleccionado';
  await button(w,'Enviar solicitud a la IA').onclick();assert.ok(app.net.prompt.includes("Perfil de uso: 'developer'"));assert.equal(approval.disabled,false);
  approval.checked=true;approval.dispatchEvent(new w.Event('change'));await button(w,'Aplicar cambios revisados').onclick();
  item=plain(await w.eval("getAll().then(rs=>rs.find(r=>r.id==='visual-one'))"));assert.equal(item.description,'Editado por IA SQL');assert.equal(item.recordCode,code);assert.deepEqual(item.metadata,initialMetadata);
  assert.equal((await w.eval("getAll().then(rs=>rs.find(r=>r.id==='protected'))")).description,'Conservar');
  assert.ok((await w.eval('getAll()')).some(r=>r.templateId==='ai-learning'&&r.appliedSql?.includes(code)));
  button(w,'Cerrar asistente').click();await w.wsExperience.setExperience('enterprise',true);const db=app.indexedDB;app.close();app=await load(db);w=app.w;
  assert.equal(w.wsExperience.profile(),'developer');assert.equal(w.wsExperience.current(),'developer');assert.equal((await w.eval("getAll().then(rs=>rs.find(r=>r.id==='visual-one'))")).description,'Editado por IA SQL');assert.deepEqual(app.errors,[]);
  console.log('PASS IA con SQL obligatorio, contexto visual/SQL por perfil, rechazo del plan JSON, revisión/aplicación e historial; persistencia al reabrir');
  const providerFetch=w.fetch;const sha='a'.repeat(40);w.fetch=async url=>{if(url.endsWith('/git/ref/heads/main'))return new Response(JSON.stringify({object:{sha}}));assert.ok(url.includes('/'+sha+'/WorkSpace.html'));return new Response(html);};
  const audit=await w.wsAudit.load();w.fetch=providerFetch;assert.equal(audit.sha,sha);
  for(const id of ['rules','storage','rule-sql','plan','sql','import','assistant','integrations','learning','database','experience'])assert.ok(audit.chunks.some(c=>c.id.startsWith(id+':')),id);
  assert.ok(audit.chunks.some(c=>c.code.includes('KWComment WS:FUNCION')));assert.ok(html.includes('<!-- KWComment WS:INDICE'));assert.ok(html.includes('/* KWComment WS:ESTILO'));
  console.log('PASS KWComment en comentarios y lectura de todos los módulos de auditoría con el prefijo nuevo');
 }finally{app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
