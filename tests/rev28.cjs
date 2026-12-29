const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom');
const {IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const {randomUUID}=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
const pause=ms=>new Promise(r=>setTimeout(r,ms));
const plain=x=>JSON.parse(JSON.stringify(x));
async function load(indexedDB=new IDBFactory()){
  const errors=[],network={},vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
  const dom=new JSDOM(html,{url:'https://revision28.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
    Object.assign(w,{indexedDB,IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});
    w.crypto.randomUUID=randomUUID;
    w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};
    w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};
    w.fetch=async(url,options={})=>{
      assert.ok(url.includes('generateContent'),'Solo se permite el proveedor simulado');
      network.prompt=JSON.parse(options.body).contents[0].parts[0].text;
      return new Response(JSON.stringify({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify(network.answer?.plan?{summary:network.answer.summary,sql:w.wsAiSql.format(network.answer.plan)}:network.answer)}]}}]}),{status:200});
    };
  }});
  const w=dom.window;
  for(let i=0;i<200&&!w.workspaceReady;i++)await pause(10);
  assert.ok(w.workspaceReady,errors.join(';'));
  return {w,network,errors,indexedDB,close(){w.eval('db.close()');w.close()}};
}
function control(w,text,selector){const l=[...w.document.querySelectorAll('#wsAiDialog label, #wsConnectionsSettings label')].find(n=>n.textContent.startsWith(text));assert.ok(l,text);return l.querySelector(selector)}
function button(w,text,host=w.document){const b=[...host.querySelectorAll('button')].find(n=>n.textContent===text);assert.ok(b,text);return b}
async function openSelection(app,ids){
  const w=app.w;w.fixtureIds=ids;
  await w.eval("(async()=>{wsKind=kindSelect.value='template';await render();selectedTaskIds.clear();window.fixtureIds.forEach(id=>selectedTaskIds.add(id));})()");
  button(w,'Pedir una acción con IA sobre la selección').click();
  for(let i=0;i<200;i++){const t=control(w,'Contexto JSON','textarea').value;if(t.includes('workspaceView'))break;await pause(10)}
  const mode=control(w,'Modelo','select');mode.value='custom';mode.dispatchEvent(new w.Event('change'));
  control(w,'Identificador personalizado','input').value='fixture-model';control(w,'Clave de API propia','input').value='fixture-key';
}
async function send(app,plan){
  const w=app.w;app.network.answer={summary:'Quitar el sufijo de las secciones seleccionadas.',plan};
  w.document.getElementById('wsCommandText').value='Sacales el sufijo " (Copia)" a los nombres de las secciones seleccionadas';
  control(w,'Revisé el objetivo','input').checked=true;
  await button(w,'Enviar solicitud a la IA').onclick();
  return control(w,'Revisé los cambios','input');
}
(async()=>{
  let app=await load(),w=app.w;
  try{
    await require('./fixture.cjs')(w);
    await w.eval(`(async()=>{
      const next=wsClone(appConfig),defs=next.engine.definitions.records;
      for(let i=0;i<124;i++)defs.push({uid:'section-'+i,type:'template',title:i===122?'Archivo (Copia) interno':'Sección '+i+(i===1?' (copia)':' (Copia)'),description:'Conservar descripción',related:[],data:{templateId:'space-'+i,fields:[{key:'title',label:'Título',type:'text',required:true},{key:'notes',label:'Notas',type:'textarea'}]}});
      syncDefinitionAdapters(next);await wsTransaction([{id:'protected-item',uid:'protected-item',type:'element',templateId:'space-0',title:'Registro (Copia)',notes:'Conservar contenido'}],next);
      appConfig=next;syncConfigGlobals();refreshAdminOptions();await render();
    })()`);
    const before=plain(w.eval('definitionPackage().records'));
    const selected=Array.from({length:123},(_,i)=>'section-'+i);
    await openSelection(app,selected);
    const ctx=JSON.parse(control(w,'Contexto JSON','textarea').value);
    assert.equal(ctx.selection?.definitionIds?.length,123,'La selección debe conservar solo las 123 secciones elegidas');
    assert.equal(ctx.selection.elementIds.length,0);
    assert.equal(ctx.catalog.templates.find(t=>t.id==='space-0').uid,before.find(d=>d.uid==='section-0').recordCode);
    const approval=await send(app,{operations:[{action:'update',scope:'selected',values:{title:{op:'removeSuffix',args:[{field:'title'},' (Copia)',false]}}}]});
    assert.equal(approval.disabled,false,w.document.getElementById('wsAiDialog').textContent.slice(-2500));
    assert.ok(!app.network.prompt.includes('Registro (Copia)'));
    assert.ok(!app.network.prompt.includes('referenceSprint":1'));
    const review=[...w.document.querySelectorAll('#wsAiDialog h3')].find(n=>n.textContent==='Resultado de la validación').parentElement;
    assert.match(review.textContent,/122 registros; 1 tipos/);
    button(w,'Mostrar registros y campos modificados',review).click();
    assert.ok(review.textContent.includes('Sección 1'));
    const settings=plain(w.eval('({sprint:appConfig.sprint,appearance:appConfig.appearance,notifications:appConfig.notifications})'));
    approval.checked=true;approval.dispatchEvent(new w.Event('change'));
    assert.equal(button(w,'Aplicar cambios revisados').disabled,false);
    await button(w,'Aplicar cambios revisados').onclick();
    const after=plain(w.eval('definitionPackage().records'));
    for(const old of before){
      const now=after.find(d=>d.uid===old.uid);assert.ok(now,old.uid);
      assert.deepEqual(now.data,old.data);assert.equal(now.recordCode,old.recordCode);assert.equal(now.description,old.description);
      assert.equal(now.title,selected.includes(old.uid)&&old.uid!=='section-122'?old.title.slice(0,-8):old.title);
    }
    assert.deepEqual(plain(w.eval('({sprint:appConfig.sprint,appearance:appConfig.appearance,notifications:appConfig.notifications})')),settings);
    const item=plain(await w.eval("getAll().then(rs=>rs.find(r=>r.id==='protected-item'))"));
    assert.equal(item.title,'Registro (Copia)');assert.equal(item.notes,'Conservar contenido');
    button(w,'Cerrar asistente').click();
    console.log('PASS selección de 123 secciones → proveedor simulado → validar → detalle → aprobar → aplicar; solo títulos, sin alterar contenido ni configuración');
    // Partial definitions may identify an existing section by its templateId.
    await openSelection(app,['section-0']);
    const compact=control(w,'Contexto resumido','input');compact.checked=false;await compact.onchange();
    assert.equal(JSON.parse(control(w,'Contexto JSON','textarea').value).definitions.records.length,1);
    const partial=await send(app,{definitions:{format:'kathware-definitions',schemaVersion:1,records:[{uid:'space-0',type:'template',title:'Nombre revisado',data:{title:'Nombre revisado'}}]}});
    assert.equal(partial.disabled,false,w.document.getElementById('wsAiDialog').textContent.slice(-1800));
    partial.checked=true;partial.dispatchEvent(new w.Event('change'));await button(w,'Aplicar cambios revisados').onclick();
    assert.deepEqual(plain(w.eval("definitionPackage().records.find(r=>r.uid==='section-0').data")),before.find(r=>r.uid==='section-0').data);
    assert.equal(w.eval("definitionPackage().records.find(r=>r.uid==='section-0').title"),'Nombre revisado');
    button(w,'Cerrar asistente').click();
    w.fixturePatch={format:'kathware-definitions',schemaVersion:1,records:[{uid:'section-0',type:'template',title:'Otro nombre'}]};
    const patchResult=plain(w.eval('wsPrepareDefinitions(window.fixturePatch)'));
    assert.deepEqual(patchResult.changes[0].after.data,before.find(d=>d.uid==='section-0').data);
    w.fixturePatch.records[0]={uid:'unknown-section',type:'template',title:'Incompleta'};
    assert.throws(()=>w.eval('wsPrepareDefinitions(window.fixturePatch)'),/datos completos/);
    w.fixturePatch.records[0]={uid:'section-0',type:'template',title:'Otro nombre',data:{templateId:'different-id'}};
    assert.throws(()=>w.eval('wsPrepareDefinitions(window.fixturePatch)'),/No se puede cambiar el ID/);
    w.fixturePatch.records=[{uid:'section-0',type:'template',title:'Otro nombre'},{uid:'space-0',type:'template',title:'Duplicada'}];
    assert.throws(()=>w.eval('wsPrepareDefinitions(window.fixturePatch)'),/UID repetido/);
    for(const [text,suffix,caseSensitive,expected] of [
      ['A (Copia)',' (Copia)',true,'A'],['A (copia)',' (Copia)',true,'A (copia)'],
      ['A (copia)',' (Copia)',false,'A'],['A (Copia) interno',' (Copia)',false,'A (Copia) interno'],
      ['A (Copia) (Copia)',' (Copia)',false,'A (Copia)'],['A','',false,'A']
    ]){
      w.fixtureExpr={op:'removeSuffix',args:[text,suffix,caseSensitive]};
      assert.equal(w.eval('Declarative.evaluate(window.fixtureExpr,{record:{},context:{}})'),expected);
    }
    w.fixtureExpr={op:'removeSuffix',args:['A','A','false']};
    assert.throws(()=>w.eval('Declarative.evaluate(window.fixtureExpr,{record:{},context:{}})'),/booleano/);
    console.log('PASS parches sin data, identidades protegidas, alias duplicados y operación de sufijo con casos positivos y negativos');
    // An explicit reference outside the selection must not pass approval.
    await openSelection(app,['section-0']);
    const blocked=await send(app,{operations:[{action:'update',id:'section-123',values:{title:'Fuera de alcance'}}]});
    assert.equal(blocked.disabled,true);assert.match(w.document.getElementById('wsAiDialog').textContent,/fuera de la selección/);
    const blockedPatch=await send(app,{definitions:{format:'kathware-definitions',schemaVersion:1,records:[{uid:'section-123',type:'template',title:'Fuera de alcance'}]}});
    assert.equal(blockedPatch.disabled,true);assert.match(w.document.getElementById('wsAiDialog').textContent,/fuera de la selección/);
    button(w,'Cerrar asistente').click();
    // A suffix absent from all selected titles is not a write to approve.
    await openSelection(app,['section-0']);
    const noChange=await send(app,{bulkOperations:[{action:'update',scope:'definitions',recordType:'template',values:{title:{op:'removeSuffix',args:[{field:'title'},' (Copia)',false]}}}]});
    assert.equal(noChange.disabled,true);assert.match(w.document.getElementById('wsAiDialog').textContent,/no contiene cambios/);
    button(w,'Cerrar asistente').click();
    // Full local SQL remains supported and uses the same suffix function.
    await pause(100); // El cierre registra la decisión en el diario antes del SQL.
    const sql=await w.wsDatabase.prepare(`BULK UPDATE FROM TYPE 'template' SET ("title" = REMOVE_SUFFIX("title", ' (Copia)', FALSE));`);
    assert.equal(sql.changes.filter(c=>c.type==='template').length,1);await w.wsDatabase.apply(sql);
    for(const type of ['field','classification','rule']){
      w.fixtureDefinition=plain(w.eval(`definitionPackage().records.find(r=>r.type==='${type}')`));
      const changed=plain(w.eval(`(()=>{const r=window.fixtureDefinition,ctx={selection:{definitionIds:[r.uid],elementIds:[]}};
        const plan=wsAiPlan.repairProposal({operations:[{action:'update',scope:'selected',values:{title:'Nombre sintético revisado'}}]},ctx);
        return wsPrepareDefinitions(wsAiPlan.compileSql(wsExpandDefinitionBatches(plan,ctx)));})()`));
      assert.equal(changed.changes.length,1);assert.equal(changed.changes[0].type,type);
      assert.deepEqual(changed.changes[0].after.data,w.fixtureDefinition.data);
    }
    const db=app.indexedDB;app.close();app=await load(db);w=app.w;
    assert.equal(w.eval("definitionPackage().records.find(r=>r.uid==='section-0').title"),'Nombre revisado');
    assert.equal(w.eval("definitionPackage().records.find(r=>r.uid==='section-123').title"),'Sección 123');
    assert.deepEqual(app.errors,[]);
    console.log('PASS definiciones parciales conservan esquema e identidad; selección rechaza cambios ajenos; sin cambios no habilita aplicar; SQL y persistencia al reabrir');
  }finally{app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
