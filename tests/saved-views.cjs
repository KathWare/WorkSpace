// KWComment WS:MODULO saved-views — Pruebas de interfaz y privacidad con datos ficticios.
const fs=require('fs'),assert=require('node:assert/strict'),{JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb'),{randomUUID,webcrypto}=require('crypto');const vc=new VirtualConsole(),errors=[];vc.on('jsdomError',e=>errors.push(e.message)); const wait=ms=>new Promise(r=>setTimeout(r,ms));let calls=0;
const w=new JSDOM(fs.readFileSync(__dirname+'/../WorkSpace.html','utf8'),{url:'https://offline-workspace.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){Object.assign(w,{indexedDB:new IDBFactory(),IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});w.crypto.randomUUID=randomUUID;Object.defineProperty(w.crypto,'subtle',{value:webcrypto.subtle});w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','')};w.HTMLDialogElement.prototype.close=function(){this.removeAttribute('open');this.dispatchEvent(new w.Event('close'))};w.fetch=async()=>{calls++;throw Error('blocked')};}}).window;
(async()=>{try{
for(let i=0;i<300&&!w.workspaceReady;i++)await wait(10);
assert.ok(w.workspaceReady);
const t=w.eval("wsAiSql.parse(\"INSERT INTO TYPE 'template' SET (\\\"title\\\" = 'Prueba');\").definitions.records[0]");
w.fixtureTemplate=t;w.eval('definitionPackage().records.push(window.fixtureTemplate)');
const id=t.data.templateId;const q='SELECT ("titulo" = "title") FROM TEMPLATE '+JSON.stringify(id).replaceAll('"',"'")+' WHERE ("title" = \'Visible\') LIMIT 50;';

w.synthetic=[{id:'fake1',uid:'fake1',type:'element',templateId:id,title:'Visible',notes:'PRIVATE-EXCLUDED'},{id:'fake2',uid:'fake2',type:'element',templateId:id,title:'Hidden',notes:'PRIVATE-EXCLUDED'}];
w.eval('getAll=async()=>window.synthetic');
const result=await w.wsSavedViews.run(q);
assert.equal(result.rows.length,1);assert.equal(result.rows[0].titulo,'Visible');assert.ok(!JSON.stringify(result).includes('PRIVATE-EXCLUDED'));assert.throws(()=>w.wsSavedViews.parse('SELECT * FROM TEMPLATE '+JSON.stringify(id).replaceAll('"',"'")+';'));
assert.throws(()=>w.wsSavedViews.parse(q+" DELETE RECORD 'fake1';"));
const ag="SELECT * FROM TEMPLATE "+JSON.stringify(id).replaceAll('"',"'")+" GROUP BY (ARRAY['title']) AGGREGATE (JSON_OBJECT('cantidad', JSON_OBJECT('op', 'count'))) LIMIT 20;";
const a=await w.wsSavedViews.run(ag);assert.equal(a.rows.length,2);assert.equal(a.rows[0].cantidad,1);assert.ok(!JSON.stringify(a).includes('PRIVATE-EXCLUDED'));
assert.throws(()=>w.wsSavedViews.parse("SELECT (\"privado\" = \"notes\") FROM TEMPLATE "+JSON.stringify(id).replaceAll('"',"'")+";"));
w.wsSavedViews.save('test',q);
assert.equal(w.wsSavedViews.list()[0].name,'test');
w.wsOpenAiSettings();
const sel=[...w.document.querySelectorAll('select')].find(n=>[...n.options].some(o=>o.value==='view'));
assert.ok(sel);sel.value='view';await sel.onchange();
const saved=[...w.document.querySelectorAll('select')].find(n=>[...n.options].some(o=>o.value==='test'));assert.ok(saved);saved.value='test';saved.onchange();
await wait(300);const ctx=JSON.parse(w.document.getElementById('wsAiContextState').value);assert.equal(ctx.viewResults[0].rows.length,1);assert.equal(ctx.records,undefined);await assert.rejects(w.wsAiPlan.prepare({operations:[{action:'update',id:'fake2',values:{title:'Not authorized'}}]},null,[],ctx),/solo lectura/);await assert.rejects(w.wsAiPlan.prepare({bulkOperations:[{action:'delete',scope:'workspace'}]},null,[],ctx),/solo lectura/);await assert.rejects(w.wsAiPlan.prepare({},null,[{type:'definition'}],ctx),/solo lectura/);assert.ok(!JSON.stringify(ctx).includes('PRIVATE-EXCLUDED'));assert.match(w.wsSqlContext.render(ctx),/Visible/);assert.equal(calls,0);assert.equal(errors.length,0);
// KWComment La recuperación Gemini reutiliza la proyección autorizada, no la base completa.
const sent=[];const mock=async(url,opts)=>{if(opts.method==='GET')return new Response(JSON.stringify({inputTokenLimit:10000}),{status:200}); const prompt=JSON.parse(opts.body).contents[0].parts[0].text;sent.push(prompt);if(url.endsWith(':countTokens'))return new Response(JSON.stringify({totalTokens:100}),{status:200});return new Response(JSON.stringify({candidates:[{finishReason:'STOP',content:{parts:[{text:JSON.stringify({summary:'hallazgo',answerMarkdown:'evidencia limitada',sql:''})}]}}]}),{status:200})};
const batch=await w.wsGeminiBatch.recover({model:'test-model',key:'fixture-key',signal:new AbortController().signal,objective:'consultar vista',sql:w.wsSqlContext.render(ctx),makeFinal:notes=>'Sintetizá '+JSON.stringify(notes),request:mock});assert.equal(batch.fragments,2);assert.ok(sent.every(p=>!p.includes('PRIVATE-EXCLUDED')&&!p.includes('fake2')&&!p.includes('fixture-key')));assert.ok(sent.some(p=>p.includes('Visible')));assert.equal(calls,0);
console.log('PASS vista SQL y recuperación Gemini: proyección autorizada, mutaciones bloqueadas, campos privados y claves ausentes.');
}catch(e){console.error(e.stack);process.exitCode=1}finally{w.close()}})();
