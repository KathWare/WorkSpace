// KWComment WS:MODULO rev32 — Reproduce respuestas sin SQL, errores de transporte y actualización revisada de una regla sintética.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const {randomUUID}=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
const pause=ms=>new Promise(r=>setTimeout(r,ms)),plain=v=>JSON.parse(JSON.stringify(v));
// KWComment WS:FUNCION until — Espera un estado de interfaz sin acceder a servicios reales.
async function until(fn){for(let i=0;i<300;i++){if(await fn())return;await pause(10)}throw Error('Tiempo agotado en SQL de registros');}
// KWComment WS:FUNCION load — Carga el motor con IndexedDB y proveedores enteramente ficticios.
async function load(){
 const net={calls:[],answer:null,raw:null,result:null},errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
 const dom=new JSDOM(html,{url:'https://record-sql.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
  Object.assign(w,{indexedDB:new IDBFactory(),IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});w.crypto.randomUUID=randomUUID;
  w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
  w.URL.createObjectURL=()=> 'blob:fixture';w.URL.revokeObjectURL=()=>{};w.HTMLAnchorElement.prototype.click=function(){};
  w.fetch=async(url,options)=>{assert.ok(url.includes('generateContent')||url.endsWith('/responses'));net.calls.push(url);const b=JSON.parse(options.body);net.prompt=b.input||b.contents[0].parts[0].text;if(net.raw!==null)return new Response(net.raw);const result=net.result??JSON.stringify(net.answer);return new Response(JSON.stringify(url.includes('generateContent')?{candidates:[{finishReason:'STOP',content:{parts:[{text:result}]}}]}:{status:'completed',output:[{type:'message',content:[{type:'output_text',text:result}]}]}));};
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
// KWComment WS:MODULO recordSqlTests — Reproduce la regla de URL con nombres visibles y la edición SQL uniforme de los siete tipos con datos ficticios.
(async()=>{
 const app=await load(),w=app.w;
 try{
  await w.eval(`(async()=>{const next=wsClone(appConfig),pkg=definitionPackage(next);pkg.records.push({uid:'template-jira-demo',type:'template',title:'Jira de ejemplo',description:'Estructura ficticia',data:{templateId:'jira-demo',fields:[{key:'title',label:'Título',type:'text',required:true},{key:'jiraUrl',label:'URL de Jira',type:'url'},{key:'workItemId',label:'WorkItemID',type:'number'}],services:[]}});wsSyncFieldCatalog(next);syncDefinitionAdapters(next);await wsTransaction([],next);appConfig=next;syncConfigGlobals();refreshAdminOptions();syncTemplateControls(true);await wsTransaction([{id:'issue-demo',uid:'issue-demo',type:'element',templateId:'jira-demo',title:'Título original',jiraUrl:'',workItemId:1234,parentId:null,related:[]}]);await render()})()`);
  const code=`ON EVENTS ('create', 'update', 'manual');
FOR TEMPLATES ('Jira de ejemplo');
PARAMETERS ("jiraBase" = 'https://example.org/browse/DEMO-');
WHEN TRUE;
DO BEGIN
 SET "URL de Jira" = CASE WHEN ("WorkItemID" IS EMPTY) THEN '' ELSE CONCAT(:"jiraBase", "WorkItemID") END;
END;`;
  w.testRuleCode=code;
  const parsed=plain(w.eval("wsSqlParse(window.testRuleCode,{enabled:true,templates:['jira-demo'],triggers:[],order:100},wsFields('jira-demo'))"));assert.deepEqual(parsed.templates,['jira-demo']);assert.equal(parsed.actions[0].field,'jiraUrl');
  w.testRuleData=parsed;
  for(const [number,expected] of [[1234,'https://example.org/browse/DEMO-1234'],[0,'https://example.org/browse/DEMO-0'],[null,'']]){
   w.testNumber=number;
   const result=plain(w.eval("Declarative.run({uid:'rule-jira-demo',type:'rule',title:'Regla de ejemplo',data:window.testRuleData},{id:'sample',uid:'sample',templateId:'jira-demo',title:'No se cambia',workItemId:window.testNumber},null,wsContext([]),{},definitionPackage())"));
   assert.equal(result.record.jiraUrl,expected);assert.equal(result.record.title,'No se cambia');
  }
  assert.match(w.wsRuleChangeNotice([{type:'rule',after:{data:{enabled:false}}}]),/desactivadas/);
  console.log('PASS nombres visibles y parámetros: URL numérica, cero y vacío; el título conserva su valor porque no hay SET de título');
  await w.eval("(async()=>{const next=wsClone(appConfig);definitionPackage(next).records.push({uid:'rule-jira-demo',type:'rule',title:'Regla de ejemplo',description:'Revisar activación',data:window.testRuleData});syncDefinitionAdapters(next);await wsTransaction([],next);appConfig=next;syncConfigGlobals();refreshAdminOptions();await render()})()");
  const interfaceMode=w.document.getElementById('wsInterfaceMode');interfaceMode.value='developer';interfaceMode.dispatchEvent(new w.Event('change'));await until(()=>w.eval('appConfig.developerMode'));
  const types=['element','template','field','classification','rule','fieldType','recordType'];
  for(const type of types){
   const record=plain(await w.eval(type==='element'?"getAll().then(rs=>rs.find(r=>r.id==='issue-demo'))":`Promise.resolve(definitionPackage().records.find(r=>r.type==='${type}'))`));assert.ok(record,type);
   const sql=w.wsRecordSql.statement(type,record);assert.ok(sql.includes(record.recordCode||record.uid));assert.ok(!sql.includes('UPDATE SETTINGS'));
   const savedBefore=plain(await w.eval('getAll()'));const result=await w.wsDatabase.prepare(sql);if(type!=='element')assert.equal(result.changes.length,0,type+' unchanged definition');else assert.equal(result.changes[0].after.jiraUrl,'https://example.org/browse/DEMO-1234');assert.deepEqual(plain(await w.eval('getAll()')),savedBefore,'Preparation must not write records');
   await w.wsOpenRecordSql(type,record.uid||record.id);assert.equal(w.document.getElementById('wsDatabaseSql').value,sql);assert.ok(w.document.getElementById('wsDatabaseRecordInfo').textContent.includes(record.title));
   const selector=[...w.document.querySelectorAll('#wsDatabaseDialog label')].find(l=>l.textContent.startsWith('Tipo de registro para SQL')).querySelector('select');assert.equal(selector.value,type);
  }
  console.log('PASS SQL de los siete tipos: mismo editor, códigos reales, propiedades tipadas y definiciones sin cambios, UPDATE sujeto a reglas y preparación sin escrituras ni nueva base');
  const before=plain(w.eval("definitionPackage().records.find(r=>r.uid==='template-jira-demo')"));
  const patch={definitions:{format:'kathware-definitions',schemaVersion:1,records:[{uid:before.recordCode,type:'template',title:'Sección revisada',data:before.data}]}};
  const sql=w.wsAiSql.format(patch),area=w.document.getElementById('wsDatabaseSql');area.value=sql;area.dispatchEvent(new w.Event('input'));
  const dbButton=text=>{const b=[...w.document.querySelectorAll('#wsDatabaseDialog button')].find(x=>x.textContent===text);assert.ok(b,text);return b};
  const approval=w.document.querySelector('#wsDatabaseDialog input[type=checkbox]');assert.equal(dbButton('Aplicar cambios').disabled,true);await dbButton('Consultar o validar SQL').onclick();assert.equal(dbButton('Aplicar cambios').disabled,true);approval.checked=true;approval.dispatchEvent(new w.Event('change'));await dbButton('Aplicar cambios').onclick();
  const after=plain(w.eval("definitionPackage().records.find(r=>r.uid==='template-jira-demo')"));assert.equal(after.title,'Sección revisada');assert.equal(after.uid,before.uid);assert.equal(after.recordCode,before.recordCode);assert.deepEqual(after.data,before.data);
  patch.definitions.records[0].data={...before.data,templateId:'forbidden'};await assert.rejects(w.wsDatabase.prepare(w.wsAiSql.format(patch)),/No se puede cambiar el ID/);
  await w.eval("(async()=>{$('workspaceSpaceSelect').value='jira-demo';applyWorkspaceSpace(false);wsKind=$('wsRecordType').value='element';await render()})()");assert.ok(w.document.querySelector('#taskList button[aria-label="Ver y editar SQL de Título original"]'));
  const rule=plain(w.eval("definitionPackage().records.find(r=>r.uid==='rule-jira-demo')"));
  const manual=await w.wsDatabase.prepare(w.wsRecordSql.manual(rule));assert.equal(manual.changes.filter(c=>c.type==='element').length,1);await w.wsDatabase.apply(manual);assert.equal(await w.eval("getAll().then(rs=>rs.find(r=>r.id==='issue-demo').jiraUrl)"),'https://example.org/browse/DEMO-1234');
  const proposal={definitions:{format:'kathware-definitions',schemaVersion:1,records:[{uid:rule.recordCode,type:'rule',data:{actions:[{type:'setField',field:'jiraUrl',value:'https://example.org/changed'}]}}]}};
  const ruleResult=await w.wsDatabase.prepare(w.wsAiSql.format(proposal));assert.match(w.wsRuleChangeNotice(ruleResult.changes),/desactivadas/);await w.wsDatabase.apply(ruleResult);assert.equal(w.eval("definitionPackage().records.find(r=>r.uid==='rule-jira-demo').data.enabled"),false);
  const activation=await w.wsDatabase.prepare(w.wsRecordSql.activation(rule,true));await w.wsDatabase.apply(activation);assert.equal(w.eval("definitionPackage().records.find(r=>r.uid==='rule-jira-demo').data.enabled"),true);assert.equal(await w.eval("getAll().then(rs=>rs.find(r=>r.id==='issue-demo').jiraUrl)"),'https://example.org/browse/DEMO-1234','Habilitar no ejecuta retroactivamente la lógica modificada');
  assert.deepEqual(app.errors,[]);console.log('PASS validar/aprobar edición de sección conserva estructura e identidad; protección de claves; acceso desde fila y aviso de regla desactivada');
 }finally{app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
