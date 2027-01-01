// KWComment WS:MODULO gemini-batch — Pruebas de interfaz y privacidad con datos ficticios.
const fs=require('fs'),assert=require('node:assert/strict'),path=require('node:path');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');const {randomUUID,webcrypto}=require('crypto');
const html=fs.readFileSync(process.argv[2]||path.join(__dirname,'..','WorkSpace.html'),'utf8');
const pause=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
 let calls=0, mode='success', payloads=[];
 const resp=(body,status=200)=>new Response(JSON.stringify(body),{status});
 const result=(answer,sql='')=>resp({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify({summary:'Resumen',answerMarkdown:answer,sql})}]}}],usageMetadata:{promptTokenCount:20,candidatesTokenCount:3}});
 const mock=async(url,opts)=>{
  if(!String(url).startsWith('https://generativelanguage.googleapis.com/v1beta/models/'))throw Error('Network not allowed');
  if(opts.method==='GET')return resp({inputTokenLimit:1000000,outputTokenLimit:65536});
  let prompt=JSON.parse(opts.body).contents[0].parts[0].text;
  if(String(url).endsWith(':countTokens'))return resp({totalTokens:Math.ceil(prompt.length/4)});
  calls++;payloads.push(prompt);
  if(prompt.includes('Analizá únicamente este fragmento'))return mode==='bad'?result('not valid','DELETE RECORD "x";'):mode==='quota'?resp({error:{message:'quota'}},429):result('evidencia');
  if(prompt.includes('Sintetizá el pedido original'))return result('Respuesta final sintética');
  if(process.env.TEST_INPUT_LIMIT)return resp({error:{message:"The input token count exceeds the maximum number of tokens allowed"}},400);
  return resp({candidates:[{finishReason:'MAX_TOKENS',content:{parts:[{text:'{"incomplete"'}]}}],usageMetadata:{promptTokenCount:5,candidatesTokenCount:2}});
 };
 const dom=new JSDOM(html,{url:'https://offline-workspace.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
 Object.assign(w,{indexedDB:new IDBFactory(),IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});
 w.crypto.randomUUID=randomUUID;Object.defineProperty(w.crypto,'subtle',{value:webcrypto.subtle});
 Object.defineProperty(w.navigator,'onLine',{get:()=>false});
 w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};w.fetch=mock;
 }});
 const w=dom.window;
 try{
 for(let i=0;i<300&&!w.workspaceReady;i++)await pause(10);
 assert.ok(w.workspaceReady,errors.join(';'));
 const b=w.wsGeminiBatch;
 assert.ok(b);
 const split=b.splitText("abc😀xyz");assert.equal(split.join(''),"abc😀xyz");assert.ok(!/\ud83d$/.test(split[0]));
 const fields={model:'test-model',key:'dummy-secret',signal:new AbortController().signal,objective:'consulta ficticia',sql:'LINEA A\nLINEA B',makeFinal:notes=>'Sintetizá el pedido original '+JSON.stringify(notes),request:mock};
 const recovered=await b.recover(fields);
 assert.equal(recovered.fragments,2);assert.equal(recovered.calls,3);assert.equal(recovered.inputTokens,60);assert.equal(recovered.outputTokens,9);
 mode='bad';await assert.rejects(b.recover(fields),/propuso cambios/);
 mode='quota';await assert.rejects(b.recover(fields),/429/);
 mode='success';
 const aborted=new AbortController();aborted.abort();await assert.rejects(b.recover({...fields,signal:aborted.signal}),e=>e.name==='AbortError');
 calls=0;payloads=[];
 // KWComment Probar el recorrido del asistente y la acción Enviar, con datos ficticios.
 const form=w.document.getElementById('wsCommandForm'),command=w.document.getElementById('wsCommandText');
 command.value='Explicame una idea ficticia sobre conejos imaginarios';w.wsOpenAiSettings();
 const dialog=w.document.getElementById('wsAiDialog');
 assert.ok(dialog.open,'composer open');
 const settings=w.document.getElementById('wsConnectionsSettings');
 const key=settings.querySelector('input[type=password]');key.value='dummy-key';
 const selects=settings.querySelectorAll('select');const models=[...selects].find(x=>[...x.options].some(o=>o.value==='gemini-3.5-flash-lite'));
 models.value='gemini-3.5-flash-lite';models.dispatchEvent(new w.Event('change'));
 await pause(200);
 const consent=[...dialog.querySelectorAll('label')].find(l=>l.textContent.includes('Revisé el objetivo')).querySelector('input');consent.checked=true;
 const send=[...dialog.querySelectorAll('button')].find(x=>x.textContent==='Enviar solicitud a la IA');
 await send.onclick();
 console.log('UI result',dialog.textContent.includes('Contexto procesado en 2 fragmentos'), 'calls',calls);
 assert.equal(calls,4);assert.ok(dialog.textContent.includes('Contexto procesado en 2 fragmentos'));assert.ok(dialog.textContent.includes('Respuesta final sintética'));
 assert.equal(payloads.filter(p=>p.includes('Analizá únicamente este fragmento')).length,2);
 assert.ok(payloads.every(x=>!x.includes('dummy-key')));
 const rows=await w.eval('getAll()');console.log('rows after',rows.length);
 assert.equal(rows.filter(x=>x.templateId==='ai-learning').length,1);
 assert.equal(rows.filter(x=>x.templateId==='ai-requests').length,1);
 console.log('PASS: helper, failure modes, and actual UI limit recovery (one request history).');
 }finally{w.eval('db.close()');w.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
