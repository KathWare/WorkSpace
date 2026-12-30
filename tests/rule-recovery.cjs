// KWComment WS:MODULO ruleRecoveryTests — Verifica SQL de reglas y correcciones de IA sin servicios externos.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const {randomUUID}=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
const pause=ms=>new Promise(r=>setTimeout(r,ms)),plain=x=>JSON.parse(JSON.stringify(x));
async function until(f){for(let i=0;i<400;i++){if(f())return;await pause(10)}throw Error('Tiempo agotado')}
const button=(w,t)=>{const b=[...w.document.querySelectorAll('#wsAiDialog button')].find(x=>x.textContent===t);assert.ok(b,t);return b};
const control=(w,t,tag)=>{const l=[...w.document.querySelectorAll('#wsAiDialog label, #wsConnectionsSettings label')].find(x=>x.textContent.startsWith(t));assert.ok(l,t);return l.querySelector(tag)};
(async()=>{
 const replies=[],calls=[],errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
 const dom=new JSDOM(html,{url:'https://rule-recovery.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
  Object.assign(w,{indexedDB:new IDBFactory(),IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});
  w.crypto.randomUUID=randomUUID;w.URL.createObjectURL=()=> 'blob:fixture';w.URL.revokeObjectURL=()=>{};
  w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};
  w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
  w.fetch=async(url,opts)=>{
   assert.ok(url.includes('generateContent'));assert.ok(replies.length,'No se permiten llamadas adicionales');
   calls.push(JSON.parse(opts.body).contents[0].parts[0].text);
   const text=JSON.stringify({summary:'Propuesta sintética',sql:replies.shift()});
   return new Response(JSON.stringify({candidates:[{finishReason:'STOP',content:{parts:[{text}]}}],usageMetadata:{promptTokenCount:10,candidatesTokenCount:5}}));
  };
 }});
 const w=dom.window;
 try{
  await until(()=>w.workspaceReady);await w.wsLocalBackup.ready;await require('./fixture.cjs')(w);
  await w.eval("(async()=>{const next=wsClone(appConfig),pkg=definitionPackage(next);"+
   "pkg.records.push({uid:'template-jira-test',recordCode:'PL-000003',type:'template',title:'Jira sintético',data:{templateId:'jira-test',fields:[{key:'title',label:'Título',type:'text',required:true},{key:'workItemID',label:'WorkItemID',type:'number'},{key:'jiraUrl',label:'URL de Jira',type:'url'}],services:[]}});"+
   "pkg.records.push({uid:'rule-jira-test',recordCode:'RE-000017',type:'rule',title:'Regla Jira',data:{enabled:false,templates:['jira-test'],triggers:['create','update','manual'],order:100,parameters:{jiraBase:'https://example.test/CMPA-'},condition:true,actions:[],dependencies:[]}});"+
   "syncDefinitionAdapters(next);wsSyncFieldCatalog(next);await wsTransaction([],next);appConfig=next;syncConfigGlobals();refreshAdminOptions();syncTemplateControls(true);await render();})()");
  const body="ON EVENTS ('create', 'update', 'manual'); FOR TEMPLATES ('jira-test'); PARAMETERS (\"jiraBase\" = 'https://example.test/CMPA-'); WHEN TRUE; DO BEGIN SET \"jiraUrl\" = CONCAT(PARAM('jiraBase'), \"workItemID\"); END;";
  const alter="ALTER RULE 'RE-000017' AS BEGIN RULE "+body+" END RULE;";
  const compile=sql=>w.wsAiPlan.compileSql(w.eval("wsCodeTransform")(w.wsAiSql.parse(sql),true));
  const original=JSON.stringify(w.eval('appConfig'));
  let rule=plain(compile(alter)).records.find(r=>r.uid==='rule-jira-test');
  assert.deepEqual(rule.data.actions[0].value.args[0],{parameter:'jiraBase'});
  assert.equal(JSON.stringify(w.eval('appConfig')),original,'Compilar no cambia datos');
  assert.deepEqual(plain(compile(alter.replace('ALTER RULE','ALTER')).records.at(-1).data.actions),rule.data.actions);
  assert.deepEqual(plain(compile(alter.replace(/ END RULE;$/,'')).records.at(-1).data.actions),rule.data.actions);
  const create="CREATE RULE 'RE-000017' TITLE 'Regla Jira' IN TEMPLATE 'PL-000003' AS BEGIN RULE "+body+" END RULE;";
  assert.equal(compile(create).records.at(-1).uid,'rule-jira-test');
  assert.throws(()=>compile(create.replace('Regla Jira','Otra regla')),/otro título o sección/);
  assert.deepEqual(plain(compile(alter.replace("PARAM('jiraBase')",'xref:"jiraBase"')).records.at(-1).data.actions),rule.data.actions);
  assert.throws(()=>compile(alter.replace("PARAM('jiraBase')",'xref:"desconocido"')),/no declarado/);
  assert.throws(()=>compile(alter.replace(', "workItemID"',', ("workItemID"')),/esperaba|cerrar|válida/i);
  assert.throws(()=>compile("CREATE FIELD 'jiraBase';"),/INSERT INTO TYPE/);
  const withField="INSERT INTO TYPE 'field' SET (\"title\" = 'jiraBase', \"key\" = 'jiraBase', \"valueType\" = 'text', \"templateIds\" = ARRAY['jira-test']); "+
   alter.replace("PARAM('jiraBase')",'"jiraBase"');
  const combined=plain(compile(withField));
  assert.ok(combined.records.some(r=>r.type==='field'&&r.title==='jiraBase'));
  assert.equal(combined.records.find(r=>r.uid==='rule-jira-test').data.actions[0].value.args[0].field,'jiraBase');
  assert.equal(JSON.stringify(w.eval('appConfig')),original,'El campo provisional tampoco se guarda');
  console.log('PASS reglas existentes, cierres, parámetros y campo creado en el mismo SQL');
  await w.wsOpenChat('Actualizar regla sintética',null,w.document.getElementById('wsCommandText'));
  await until(()=>w.document.getElementById('wsAiSqlContext').value.includes('TEMPLATE'));
  const provider=control(w,'Proveedor','select');provider.value='gemini';await provider.onchange();
  const model=control(w,'Modelo','select');model.value='custom';model.dispatchEvent(new w.Event('change'));
  control(w,'Identificador personalizado','input').value='fixture-model';control(w,'Clave de API propia','input').value='fixture-secret';
  replies.push("CREATE FIELD 'jiraBase';",alter);
  control(w,'Revisé el objetivo','input').checked=true;await button(w,'Enviar solicitud a la IA').onclick();
  assert.equal(calls.length,2);assert.ok(calls[1].includes('Error local:'));assert.ok(calls[1].includes("CREATE FIELD 'jiraBase';"));
  assert.ok(!calls[1].includes('fixture-secret'));
  replies.push(...Array(6).fill("CREATE FIELD 'jiraBase';"));
  control(w,'Revisé el objetivo','input').checked=true;await button(w,'Enviar solicitud a la IA').onclick();
  assert.equal(calls.length,8,'Un intento inicial y cinco correcciones');
  const sql=control(w,'Propuesta en SQL de Workspace','textarea');
  assert.equal(sql.value,"CREATE FIELD 'jiraBase';");assert.ok(!sql.closest('label').classList.contains('wsDeveloperOnly'));
  assert.ok(w.document.getElementById('wsAiDialog').textContent.includes('No se prepararon cambios'));
  assert.deepEqual(errors,[]);assert.equal(replies.length,0);
  console.log('PASS recuperación con proveedor simulado, límite de cinco correcciones y SQL fallido editable');
 }finally{w.eval('db.close()');dom.window.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
