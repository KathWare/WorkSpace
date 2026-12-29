// KWComment WS:MODULO rev32 — Reproduce respuestas sin SQL, errores de transporte y actualización revisada de una regla sintética.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const {randomUUID}=require('node:crypto');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
const pause=ms=>new Promise(r=>setTimeout(r,ms)),plain=v=>JSON.parse(JSON.stringify(v));
// KWComment WS:FUNCION until — Espera un estado de interfaz sin acceder a servicios reales.
async function until(fn){for(let i=0;i<300;i++){if(await fn())return;await pause(10)}throw Error('Tiempo agotado en revisión 32');}
// KWComment WS:FUNCION load — Carga el motor con IndexedDB y proveedores enteramente ficticios.
async function load(){
 const net={calls:[],answer:null,raw:null,result:null},errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
 const dom=new JSDOM(html,{url:'https://rev32.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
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
(async()=>{
 const app=await load(),w=app.w;
 try{
  await w.eval("(async()=>{const next=wsClone(appConfig);const p=definitionPackage(next);p.records.push({uid:'rule-link-fixture',type:'rule',title:'Enlace de incidencias de prueba',data:{enabled:true,templates:['tasks'],triggers:['create','update'],order:100,parameters:{},condition:true,actions:[{type:'setField',field:'description',value:'Enlace anterior'}],dependencies:[]}});Declarative.validate(p);syncDefinitionAdapters(next);await wsTransaction([],next);appConfig=next;syncConfigGlobals();refreshAdminOptions();await render()})()");
  const initial=plain(w.eval("definitionPackage().records.find(r=>r.uid==='rule-link-fixture')"));
  for(const [provider,response] of [['gemini',{answerMarkdown:'Para cumplir el pedido podemos actualizar la regla mediante un parche de definición.'}],['openai',{answerMarkdown:'Necesito confirmar el formato del enlace.',sql:''}],['gemini',{summary:'Explicación sin cambios'}]]){
   await open(app,provider);assert.equal(button(w,'Validar y ver cambios').disabled,true);app.net.answer=response;await button(w,'Enviar solicitud a la IA').onclick();
   assert.equal(button(w,'Validar y ver cambios').disabled,true);assert.equal(control(w,'Revisé los cambios','input').disabled,true);assert.match(w.document.getElementById('wsAiDialog').textContent,/sin propuesta SQL/);
   await button(w,'Validar y ver cambios').onclick();assert.match(w.document.getElementById('wsAiDialog').textContent,/No hay una propuesta SQL para validar/);assert.ok(!w.document.getElementById('wsAiDialog').textContent.includes('Unexpected end'));
   const count=app.net.calls.length;button(w,'Preparar solicitud de propuesta SQL').click();assert.equal(app.net.calls.length,count);assert.equal(control(w,'Revisé el objetivo','input').checked,false);assert.match(w.document.getElementById('wsCommandText').value,/Incluí sql además/);
   assert.deepEqual(plain(w.eval("definitionPackage().records.find(r=>r.uid==='rule-link-fixture')")),initial);button(w,'Cerrar asistente').click();
  }
  console.log('PASS explicación sin SQL con Gemini/OpenAI: sin validación vacía, sin cambios y preparación de reenvío sin llamada ni consentimiento implícitos');
  await open(app);const patch={definitions:{format:'kathware-definitions',schemaVersion:1,records:[{uid:initial.recordCode,type:'rule',data:{actions:[{type:'setField',field:'description',value:'https://example.org/browse/DEMO-1234'}]}}]}};
  app.net.answer={answerMarkdown:'Propuesta concreta para la regla',sql:w.wsAiSql.format(patch)};await button(w,'Enviar solicitud a la IA').onclick();
  const approval=control(w,'Revisé los cambios','input');assert.equal(approval.disabled,false,w.document.getElementById('wsAiDialog').textContent.slice(-1500));assert.ok(app.net.prompt.includes(initial.recordCode));assert.ok(app.net.prompt.includes('describir lo que harías NO es una propuesta aplicable'));assert.ok(!app.net.prompt.includes('fixture-secret'));assert.ok(!app.net.prompt.includes('"definitions":'));
  assert.deepEqual(plain(w.eval("definitionPackage().records.find(r=>r.uid==='rule-link-fixture')")),initial);
  const validAnswer=app.net.answer;w.document.getElementById('wsCommandText').value='Explicá la propuesta';control(w,'Revisé el objetivo','input').checked=true;app.net.answer={answerMarkdown:'Explicación sin SQL adicional.'};await button(w,'Enviar solicitud a la IA').onclick();assert.equal(control(w,'Propuesta en SQL','textarea').value,'');assert.equal(approval.disabled,true);assert.equal(button(w,'Validar y ver cambios').disabled,true);
  w.document.getElementById('wsCommandText').value='Prepará la propuesta SQL';control(w,'Revisé el objetivo','input').checked=true;app.net.answer=validAnswer;await button(w,'Enviar solicitud a la IA').onclick();assert.equal(approval.disabled,false);approval.checked=true;approval.dispatchEvent(new w.Event('change'));await button(w,'Aplicar cambios revisados').onclick();
  const updated=plain(w.eval("definitionPackage().records.find(r=>r.uid==='rule-link-fixture')"));assert.equal(updated.uid,initial.uid);assert.equal(updated.recordCode,initial.recordCode);assert.equal(updated.data.enabled,false);assert.deepEqual(updated.data.triggers,initial.data.triggers);assert.equal(updated.data.actions[0].value,'https://example.org/browse/DEMO-1234');
  w.document.getElementById('wsCommandText').value='Explicá qué cambió';control(w,'Revisé el objetivo','input').checked=true;app.net.answer={answerMarkdown:'La regla conserva su identidad.'};await button(w,'Enviar solicitud a la IA').onclick();assert.equal(control(w,'Propuesta en SQL','textarea').value,'');assert.equal(approval.disabled,true);assert.equal(button(w,'Validar y ver cambios').disabled,true);button(w,'Cerrar asistente').click();
  console.log('PASS SQL para parche de regla: validación, aprobación, identidad preservada y lógica modificada pendiente de activación; siguiente explicación elimina SQL anterior');
  for(const kind of ['api','model']){await open(app);app.net.raw=kind==='api'?'':null;app.net.result=kind==='model'?'{"answerMarkdown":':null;await button(w,'Enviar solicitud a la IA').onclick();assert.match(w.document.getElementById('wsAiDialog').textContent,/incompleta/);assert.equal(button(w,'Validar y ver cambios').disabled,true);assert.equal(approval.disabled,true);button(w,'Cerrar asistente').click();}
  assert.deepEqual(app.errors,[]);console.log('PASS respuestas HTTP/modelo vacías o truncadas con diagnóstico comprensible y aprobación bloqueada');
 }finally{app.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
