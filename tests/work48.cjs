// KWComment WS:MODULO workspace48Tests — Prueba captura de texto y guardado en editor visual sin servicios externos.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const {randomUUID}=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn){for(let i=0;i<400;i++){if(fn())return;await pause(10)}throw Error('Tiempo agotado')}
(async()=>{
 const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
 const dom=new JSDOM(html,{url:'https://learning-accessibility.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
  Object.assign(w,{indexedDB:new IDBFactory(),IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});
  w.crypto.randomUUID=randomUUID;w.URL.createObjectURL=()=> 'blob:fixture';w.URL.revokeObjectURL=()=>{};
  w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};
  w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
  w.fetch=async()=>{throw Error('La prueba no usa red')};
 }});
 const w=dom.window,doc=w.document;
 try{
  await until(()=>w.workspaceReady);await w.wsLocalBackup.ready;

  await require('./fixture.cjs')(w);

  assert.equal(w.eval('wsKind'),'template');
  assert.equal(doc.getElementById('workspaceSpaceSelect').options[0].textContent,'Todas las secciones');
  assert.equal(doc.getElementById('wsRecordType').hidden,false);
  for(const form of doc.querySelectorAll('form'))assert.ok(doc.getElementById(form.getAttribute('aria-labelledby')),'Formulario con encabezado accesible');
  const before=await w.eval('getAll()');
  const insert=await w.KSQL.prepare("INSERT INTO TYPE 'template' SET (\"title\" = 'Origen 48', \"templateId\" = 'ui48-source'); INSERT INTO TYPE 'template' SET (\"title\" = 'Destino 48', \"templateId\" = 'ui48-target');");
  assert.equal(Object.isFrozen(insert),true);assert.equal(Object.isFrozen(insert.changes),true);
  assert.equal(w.eval("!!wsTemplate('ui48-source')"),false);
  await assert.rejects(w.KSQL.apply(insert),/aprob/);
  await w.KSQL.apply(insert,{approved:true});
  await assert.rejects(w.KSQL.apply(insert,{approved:true}),/disponible/);
  assert.equal(w.KSQL.schema().dialect,'KSQL');assert.equal(w.KSQL.schema().types.length,7);
  const add=await w.KSQL.prepare("INSERT INTO TEMPLATE 'ui48-source' SET (\"title\" = 'Registro que se unifica');");
  await w.KSQL.apply(add,{approved:true});
  const original=await w.eval("getAll().then(rs=>rs.find(r=>r.templateId==='ui48-source'))");
  const source=await w.eval("wsTemplate('ui48-source')");
  await assert.rejects(w.KSQL.prepare("DELETE RECORD '"+source.recordCode+"';"),/contiene elementos/);
  const move=await w.KSQL.prepare("BULK MOVE FROM TEMPLATE 'ui48-source' TO TEMPLATE 'ui48-target';");
  await w.KSQL.apply(move,{approved:true});
  const moved=await w.eval("getAll().then(rs=>rs.find(r=>r.uid==='"+original.uid+"'))");
  assert.equal(moved.recordCode,original.recordCode);assert.equal(moved.templateId,'ui48-target');
  w.eval("$('workspaceSpaceSelect').value='';wsKind=kindSelect.value='template';selectedTaskIds.clear();selectedTaskIds.add(wsTemplate('ui48-source').uid)");
  await doc.getElementById('deleteBulk').onclick();
  assert.equal(w.eval("!!wsTemplate('ui48-source')"),false,'La sección vacía se elimina desde la misma tabla');
  await w.eval("render()");
  const target=await w.eval("wsTemplate('ui48-target')");
  const tableRow=doc.querySelector('#taskList tr[data-id="'+target.uid+'"]');
  assert.ok(tableRow);assert.deepEqual([...tableRow.cells].slice(3,7).map(cell=>Number(cell.textContent)),[w.eval("definitionPackage().records.filter(r=>r.type==='rule'&&!r.data.templates?.length).length"),0,2,1]);
  assert.equal(w.eval("wsSectionCounts.get('ui48-target').elements"),1);
  const query=await w.KSQL.query("SELECT * FROM TEMPLATE 'ui48-target' LIMIT 100;");assert.equal(query[0].rows.length,1);
  await assert.rejects(w.KSQL.query("DELETE RECORD '"+moved.recordCode+"';"),/lectura/);
  const stale=await w.KSQL.prepare("UPDATE RECORD '"+moved.recordCode+"' SET (\"description\" = 'No aplicar');");
  await w.eval("getAll().then(rs=>{const r=rs.find(r=>r.templateId==='ui48-target');return wsTransaction([{...r,description:'Otra edición'}])})");
  await assert.rejects(w.KSQL.apply(stale,{approved:true}),/cambi/);
  assert.equal(await w.eval("getAll().then(rs=>rs.find(r=>r.templateId==='ui48-target').description)"),'Otra edición');
  console.log('PASS KSQL: preparación sin escritura, aprobación, un solo uso, consulta de lectura y concurrencia; mover conserva identidad y eliminar sección vacía usa el mismo motor');
  doc.getElementById('workspaceSpaceSelect').value='tasks';doc.getElementById('workspaceSpaceSelect').dispatchEvent(new w.Event('change'));await w.eval('render()');
  assert.equal(w.eval('wsKind'),'element');
  assert.equal(doc.querySelectorAll('#extraBulk [data-bulk-field]').length,0);
  assert.equal(doc.querySelectorAll('#extraFilters [data-filter-field]').length,0);
  const picker=doc.getElementById('wsFilterPicker');picker.value='priority';picker.dispatchEvent(new w.Event('change'));
  assert.equal(doc.querySelectorAll('#extraFilters [data-filter-field]').length,1);
  const bulk=doc.getElementById('wsBulkPicker');bulk.value='priority';bulk.dispatchEvent(new w.Event('change'));
  assert.equal(doc.querySelectorAll('#extraBulk [data-bulk-field]').length,1);
  [...doc.querySelectorAll('#extraFilters button')].find(b=>b.textContent.startsWith('Quitar filtro')).click();
  assert.equal(doc.querySelectorAll('#extraFilters [data-filter-field]').length,0);
  for(const type of ['template','classification','field','fieldType','rule','recordType','element']){
   const selector=doc.getElementById('wsRecordType');selector.value=type;selector.dispatchEvent(new w.Event('change'));await w.eval('render()');assert.equal(w.eval('wsKind'),type);assert.equal(selector.hidden,false);
   if(type!=='element'){
    w.eval('openWsElement(null)');
    assert.ok(!doc.getElementById('wsElementTitle').textContent.includes('undefined'));
    const unnamed=[...doc.querySelectorAll('#wsElementInputs input:not([type=hidden]),#wsElementInputs select,#wsElementInputs textarea')].filter(e=>!e.closest('[hidden],.hidden')&&!e.labels?.length&&!e.getAttribute('aria-label')&&!e.getAttribute('aria-labelledby'));
    assert.equal(unnamed.length,0,'Controles del editor '+type+' etiquetados: '+unnamed.map(e=>e.outerHTML.slice(0,250)).join('; '));
    doc.getElementById('wsElementCancel').click();
   }
  }
  await w.wsExperience.setExperience('basic');assert.equal(doc.getElementById('wsRecordType').hidden,false);
  assert.equal(doc.getElementById('wsSaveCommand'),null);
  assert.equal([...doc.querySelectorAll('button')].some(b=>['Guardar borrador','Guardar solicitud'].includes(b.textContent)),false);
  assert.equal(doc.querySelectorAll('#wsCommandForm > button').length,1);
  const text=doc.getElementById('wsCommandText');text.value='Primera edición';text.dispatchEvent(new w.Event('input',{bubbles:true}));await pause(300);
  const id=w.wsCommandDraft.draftId;assert.equal(JSON.parse(w.localStorage.getItem(id)).text,'Primera edición');
  text.value='Segunda edición';text.dispatchEvent(new w.Event('input',{bubbles:true}));await pause(300);assert.equal(w.wsCommandDraft.draftId,id);assert.equal(JSON.parse(w.localStorage.getItem(id)).text,'Segunda edición');
  const file=new File(['# Texto sintético\n\nContenido para revisar.'],'Documento.md',{type:'text/markdown'});
  w.wsComposeAttachment.set(file);assert.equal(w.wsComposeAttachment.current,file);
  assert.throws(()=>w.wsComposeAttachment.set(new File(['no'],'programa.exe')),/Adjuntá/);assert.equal(w.wsComposeAttachment.current,file);
  const count=await w.eval('getAll().then(rs=>rs.length)');
  text.value='Organizá el documento en la sección que corresponda';
  await doc.getElementById('wsCommandForm').onsubmit({preventDefault(){}});
  assert.equal(doc.getElementById('wsAiDialog').open,true);assert.equal(await w.eval('getAll().then(rs=>rs.length)'),count);
  assert.match(doc.getElementById('wsAiDialog').textContent,/Archivo analizado localmente/);
  [...doc.querySelectorAll('button')].find(b=>b.textContent==='Cerrar asistente').click();
  assert.equal(text.value,'Organizá el documento en la sección que corresponda');
  w.wsComposeAttachment.set(null);
  doc.getElementById('workspaceSpaceSelect').value='';doc.getElementById('workspaceSpaceSelect').dispatchEvent(new w.Event('change'));await w.eval('render()');assert.equal(w.eval('wsKind'),'template');
  assert.deepEqual((await w.eval('getAll()')).filter(r=>before.some(b=>b.uid===r.uid)).map(r=>r.uid),before.map(r=>r.uid));
  console.log('PASS catálogo y siete tipos en Standard, campos bajo demanda, un solo Enviar, autoguardado sin duplicar y adjunto local antes del consentimiento');
  assert.deepEqual(errors,[]);console.log("PASS cero errores de JavaScript y ninguna solicitud de red");
 }finally{w.eval('db.close()');dom.window.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
