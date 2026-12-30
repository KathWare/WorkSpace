// KWComment WS:MODULO publicSqlTests — Prueba que campos, contexto y tablas usen nombres y KathWare ID; las claves técnicas no se publican ni se pierden al editar.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
(async()=>{
 const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
 const dom=new JSDOM(html,{url:'https://public-sql.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){Object.assign(w,{indexedDB:new IDBFactory(),IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});w.crypto.randomUUID=require('node:crypto').randomUUID;w.URL.createObjectURL=()=> 'blob:fixture';w.URL.revokeObjectURL=()=>{};w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};w.fetch=async()=>{throw Error('La prueba de referencias no usa servicios externos')};}});
 const w=dom.window;
 try{
  for(let i=0;i<400&&!w.workspaceReady;i++)await new Promise(resolve=>setTimeout(resolve,10));assert.ok(w.workspaceReady,errors.join('; '));await require('./fixture.cjs')(w);
  w.eval("wsKind=kindSelect.value='field';$('workspaceSpaceSelect').value='';openWsElement(null)");
  const type=w.document.querySelector('#wsElementInputs [data-ws-field=valueType]');assert.equal(type.value,'text');assert.equal(type.selectedOptions[0].textContent,'Texto');assert.ok(![...type.options].some(o=>o.value===''));
  w.document.querySelector('#wsElementInputs [data-ws-field=title]').value='Base de ejemplo';await w.document.getElementById('wsElementForm').onsubmit({preventDefault(){},submitter:null});
  const field=w.eval("definitionPackage().records.find(r=>r.type==='field'&&r.title==='Base de ejemplo')"),uid=field.uid,key=field.data.key;
  let sql=w.wsRecordSql.statement('field',field);assert.ok(sql.includes(field.recordCode));for(const forbidden of ['definition','catalogUid',key,uid])assert.ok(!sql.includes(forbidden),forbidden);
  const template=w.eval("wsTemplate('tasks')");const result=await w.wsDatabase.prepare(`UPDATE RECORD '${field.recordCode}' SET ("title" = 'Base revisada', "templateIds" = ARRAY['${template.recordCode}']);`);await w.wsDatabase.apply(result);
  const updated=w.eval(`definitionPackage().records.find(r=>r.uid==='${uid}')`);assert.equal(updated.data.key,key);assert.equal(updated.uid,uid);assert.equal(updated.data.templateIds[0],'tasks');assert.ok(w.eval(`wsTemplate('tasks').data.fields.some(f=>f.catalogUid==='${uid}'&&f.key==='${key}')`));
  sql=w.wsRecordSql.statement('field',updated);assert.ok(sql.includes(template.recordCode));assert.ok(!sql.includes(uid));assert.ok(!sql.includes(key));
  const create=await w.wsDatabase.prepare("INSERT INTO TEMPLATE 'tasks' SET (\"title\" = 'Elemento público');");await w.wsDatabase.apply(create);const row=(await w.eval('getAll()')).find(r=>r.title==='Elemento público');
  await w.wsDatabase.apply(await w.wsDatabase.prepare(`UPDATE RECORD '${row.recordCode}' SET ("${field.recordCode}" = 'Valor público');`));
  const saved=(await w.eval('getAll()')).find(r=>r.uid===row.uid);assert.equal(saved[key],'Valor público');const generated=w.wsRecordSql.statement('element',saved);assert.ok(generated.includes(field.recordCode));assert.ok(!generated.includes(key));await w.wsDatabase.prepare(generated);
  await w.wsDatabase.apply(await w.wsDatabase.prepare(`UPDATE RECORD '${row.recordCode}' SET ("description" = '${field.recordCode}');`));assert.equal((await w.eval('getAll()')).find(r=>r.uid===row.uid).description,field.recordCode,'Un código escrito como texto no se transforma en UID');
  const context=w.wsSqlContext.render(w.eval('wsCodeTransform(wsAiPlan.compactContext({definitions:definitionPackage(),records:[]}))'));for(const forbidden of [uid,key,'catalogUid'])assert.ok(!context.includes(forbidden),'Contexto: '+forbidden);
  const host=w.document.createElement('div');w.wsResultTable(host,{rows:[updated]});assert.ok(host.textContent.includes('Base revisada'));assert.ok(!host.textContent.includes(uid));assert.ok(!host.textContent.includes(key));assert.ok(!host.textContent.includes('catalogUid'));
  await w.wsPackages.configure({format:'workspace',encrypted:false,rememberKey:false});assert.equal(w.document.getElementById('wsSaveLocalBackup').textContent,'Guardar backup WorkSpace');await w.wsPackages.configure({format:'json',encrypted:false,rememberKey:false});assert.equal(w.document.getElementById('wsSaveLocalBackup').textContent,'Guardar backup JSON');
  assert.deepEqual(errors,[]);console.log('PASS Texto predeterminado sin opción vacía; SQL, contexto y tablas sin UID/clave/catálogo interno; CA/PL resuelven valores y asociaciones conservando la identidad; etiquetas de backup coherentes');
 }finally{w.eval('db.close()');dom.window.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
