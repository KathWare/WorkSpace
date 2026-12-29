// KWComment WS:MODULO sqlCoreTests — Reproduce el error visual de campos y recorre crear, consultar, editar, archivar, restaurar y eliminar con SQL, sin datos personales.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms)),plain=v=>JSON.parse(JSON.stringify(v));
// KWComment WS:FUNCION start — Carga el motor real con almacenamiento sintético y bloquea cualquier petición externa.
async function start(indexedDB=new IDBFactory()){
 const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
 const dom=new JSDOM(html,{url:'https://sql-core.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
  Object.assign(w,{indexedDB,IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});
  w.crypto.randomUUID=require('node:crypto').randomUUID;w.URL.createObjectURL=()=> 'blob:synthetic';w.URL.revokeObjectURL=()=>{};
  w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
  w.fetch=async()=>{throw Error('Esta prueba no permite llamadas de red')};
 }});
 const w=dom.window;for(let i=0;i<300&&!w.workspaceReady;i++)await pause(10);assert.ok(w.workspaceReady,errors.join('; '));
 return {w,errors,close(){w.eval('db.close()');dom.window.close()}};
}
// KWComment WS:FUNCION apply — Comprueba que validar no escriba y confirma exactamente el resultado revisado.
async function apply(w,sql){
 const before=await w.eval('getAll().then(rows=>JSON.stringify([appConfig,rows]))');
 const prepared=await w.wsDatabase.prepare(sql);
 assert.equal(await w.eval('getAll().then(rows=>JSON.stringify([appConfig,rows]))'),before,'Validar no escribe');
 await w.wsDatabase.apply(prepared);return prepared;
}
(async()=>{
 const indexedDB=new IDBFactory();let app=await start(indexedDB),w=app.w;
 try{
  await require('./fixture.cjs')(w);
  w.eval("wsKind=kindSelect.value='field';$('workspaceSpaceSelect').value='tasks';openWsElement(null)");
  const input=key=>w.document.querySelector('#wsElementInputs [data-ws-field="'+key+'"]');
  input('title').value='Campo visual sintético';input('description').value='Conservar esta descripción';input('valueType').value='number';
  await w.document.getElementById('wsElementForm').onsubmit({preventDefault(){},submitter:w.document.querySelector('#wsElementForm button[type=submit]')});
  let field=plain(w.eval("definitionPackage().records.find(r=>r.type==='field'&&r.title==='Campo visual sintético')"));
  assert.ok(field,'El formulario crea el campo');assert.equal(field.data.definition.type,'number');assert.ok(field.recordCode);assert.deepEqual(field.data.templateIds,['tasks']);
  w.testField=field;w.eval('openWsElement(window.testField)');input('title').value='Campo visual renombrado';
  await w.document.getElementById('wsElementForm').onsubmit({preventDefault(){},submitter:null});
  let edited=plain(w.eval('definitionPackage().records.find(r=>r.uid===window.testField.uid)'));
  assert.equal(edited.title,'Campo visual renombrado');assert.equal(edited.uid,field.uid);assert.equal(edited.recordCode,field.recordCode);assert.equal(edited.data.key,field.data.key);assert.equal(edited.data.definition.type,'number');
  assert.ok(w.eval('wsTemplate("tasks").data.fields.some(f=>f.catalogUid===window.testField.uid&&f.type==="number")'));
  console.log('PASS regresión element is not defined: crear y editar campo visual conserva tipo, clave, código y asociación');
  await apply(w,`INSERT INTO TYPE 'template' SET ("title" = 'Colección SQL', "templateId" = 'sql-demo');
INSERT INTO TYPE 'field' SET ("title" = 'Cantidad', "key" = 'quantity', "valueType" = 'number', "templateIds" = ARRAY['sql-demo']);
INSERT INTO TYPE 'classification' SET ("title" = 'Estados de ejemplo', "templateId" = 'sql-demo', "field" = 'description', "values" = ARRAY['Pendiente','Hecho']);
INSERT INTO TYPE 'rule' SET ("title" = 'Regla SQL', "templates" = ARRAY['sql-demo'], "triggers" = ARRAY['create','update','manual'], "actions" = ARRAY[JSON_OBJECT('type','setField','field','quantity','value',7)]);
INSERT INTO TYPE 'fieldType' SET ("title" = 'Texto de ejemplo', "valueType" = 'text');
INSERT INTO TYPE 'recordType' SET ("title" = 'Etiqueta de elemento', "valueType" = 'element');
INSERT INTO TYPE 'element' IN TEMPLATE 'sql-demo' SET ("title" = 'Elemento SQL', "quantity" = 2, "description" = 'Pendiente');`);
  const types=['element','template','field','classification','rule','fieldType','recordType'];
  for(const type of types){const result=await w.wsDatabase.prepare(`SELECT * FROM TYPE '${type}' LIMIT 500;`);assert.ok(result.results[0].rows.length,type);assert.equal(result.changes.length,0);}
  console.log('PASS INSERT y SELECT en siete tipos, con estructura y elemento nuevos en una sola revisión atómica');
  const element=plain(await w.eval("getAll().then(rows=>rows.find(r=>r.templateId==='sql-demo'))"));
  await apply(w,`UPDATE RECORD '${element.recordCode}' SET ("title" = UPPER("title"), "quantity" = ADD("quantity",3));`);
  assert.equal(await w.eval("getAll().then(rows=>rows.find(r=>r.templateId==='sql-demo').quantity)"),5);
  const rule=plain(w.eval("definitionPackage().records.find(r=>r.type==='rule'&&r.title==='Regla SQL')"));
  await apply(w,`ALTER RULE '${rule.recordCode}' AS BEGIN RULE
ON EVENTS ('create','update','manual'); FOR TEMPLATES ('sql-demo'); WHEN TRUE; DO BEGIN SET "quantity" = 7; END;
END RULE;`);
  assert.equal(w.eval("definitionPackage().records.find(r=>r.title==='Regla SQL').data.enabled"),false);
  await apply(w,w.wsRecordSql.manual(rule));assert.equal(await w.eval("getAll().then(rows=>rows.find(r=>r.templateId==='sql-demo').quantity)"),7);
  for(const action of ['ARCHIVE','RESTORE'])await apply(w,`${action} RECORD '${element.recordCode}';`);
  assert.equal(await w.eval("getAll().then(rows=>Boolean(rows.find(r=>r.templateId==='sql-demo').archivedAt))"),false);
  for(const type of types.filter(t=>t!=='element')){
   const record=plain(w.eval(`definitionPackage().records.find(r=>r.type==='${type}'&&(${JSON.stringify(type)}==='template'?r.data.templateId==='sql-demo':r.title===${JSON.stringify({field:'Cantidad',classification:'Estados de ejemplo',rule:'Regla SQL',fieldType:'Texto de ejemplo',recordType:'Etiqueta de elemento'}[type])}))`));
   const prepared=await w.wsDatabase.prepare(w.wsRecordSql.statement(type,record));assert.equal(prepared.changes.length,0,'El SQL de '+type+' representa el registro actual sin alterar sus datos');
   await apply(w,`UPDATE RECORD '${record.recordCode}' SET ("title" = CONCAT("title", ' revisado'));`);
   const after=plain(w.eval(`definitionPackage().records.find(r=>r.recordCode==='${record.recordCode}')`));assert.equal(after.uid,record.uid);assert.equal(after.recordCode,record.recordCode);
  }
  console.log('PASS UPDATE RECORD con expresiones; ALTER RULE legible, ejecución manual separada y edición de metadatos por tipo');
  for(const sql of [`UPDATE RECORD '${element.recordCode}' SET ("uid" = 'cambio');`,`UPDATE RECORD '${element.recordCode}' SET ("quantity" = 'texto inválido');`,`INSERT INTO TYPE 'unknown' SET ("title" = 'No');`,`SELECT * FROM TYPE 'unknown';`,`INSERT INTO TYPE 'field' SET ("title" = "title");`,`DELETE RECORD 'no-existe';`]){
   const before=await w.eval('getAll().then(rows=>JSON.stringify([appConfig,rows]))');await assert.rejects(w.wsDatabase.prepare(sql));assert.equal(await w.eval('getAll().then(rows=>JSON.stringify([appConfig,rows]))'),before);
  }
  await assert.rejects(w.wsDatabase.prepare("DELETE RECORD '"+w.eval("wsTemplate('sql-demo').recordCode")+"';"),/elementos|referencias|registros/i);
  const prepared=await w.wsDatabase.prepare(`UPDATE RECORD '${element.recordCode}' SET ("title" = 'No debe aplicarse');`);
  await apply(w,`UPDATE RECORD '${element.recordCode}' SET ("title" = 'Edición posterior');`);await assert.rejects(w.wsDatabase.apply(prepared),/cambi|valid/i);
  console.log('PASS identidades, tipos, dependencias, referencias inexistentes y planes obsoletos se rechazan sin escrituras parciales');
  const guarded=await w.wsDatabase.prepare(`UPDATE RECORD '${element.recordCode}' SET ("title" = 'Reemplazo perdido');`);
  const unchanged=w.wsAiPlan.unchanged;w.wsAiPlan.unchanged=async snapshot=>{const ok=await unchanged(snapshot);await w.eval("getAll().then(rows=>wsTransaction([{...rows.find(r=>r.templateId==='sql-demo'),title:'Edición intercalada'}]))");return ok;};
  await assert.rejects(w.wsDatabase.apply(guarded),/cambi|valid/i);w.wsAiPlan.unchanged=unchanged;
  assert.equal(await w.eval("getAll().then(rows=>rows.find(r=>r.templateId==='sql-demo').title)"),'Edición intercalada');
  console.log('PASS comparación y escritura atómicas rechazan una edición intercalada entre validar y guardar');
  for(const [type,title] of [['fieldType','Texto de ejemplo revisado'],['recordType','Etiqueta de elemento revisado']]){
   const custom=plain(w.eval(`definitionPackage().records.find(r=>r.type==='${type}'&&r.title==='${title}')`));
   await apply(w,`DELETE RECORD '${custom.recordCode}';`);assert.equal(w.eval(`definitionPackage().records.some(r=>r.uid==='${custom.uid}')`),false);
  }
  await assert.rejects(w.wsDatabase.prepare("DELETE RECORD 'field-text';"),/integrado/);
  await w.eval("wsTransaction(Array.from({length:601},(_,i)=>({id:'bulk-sql-'+i,uid:'bulk-sql-'+i,type:'element',templateId:'sql-demo',title:'Prueba '+i,description:'Pendiente',quantity:0})))");
  const large=await apply(w,"BULK UPDATE FROM TYPE 'element' SET (\"quantity\" = ADD(\"quantity\",1)) WHERE (STARTS_WITH(\"title\",'Prueba '));");
  assert.equal(large.updated.length,601);assert.equal((await w.wsDatabase.prepare("SELECT * FROM TEMPLATE 'sql-demo' LIMIT 500;")).results[0].total,602);
  console.log('PASS tipos propios eliminables, tipos integrados protegidos y lote real de 601 elementos sin el tope residual de 500');
  const before=await w.eval('getAll().then(rows=>JSON.stringify([appConfig,rows]))');app.close();app=await start(indexedDB);w=app.w;
  assert.equal(await w.eval('getAll().then(rows=>JSON.stringify([appConfig,rows]))'),before);assert.deepEqual(app.errors,[]);
  console.log('PASS persistencia al reabrir y cero errores de ejecución');
 }finally{app.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
