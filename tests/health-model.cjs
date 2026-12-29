// KWComment WS:MODULO healthModelTests — Prueba un modelo de salud ficticio con el SQL público; no importa informes ni datos personales y no implementa criterios clínicos.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
(async()=>{
 const errors=[],vc=new VirtualConsole();vc.on('jsdomError',error=>errors.push(error.message));
 const dom=new JSDOM(html,{url:'https://health-model.test/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){Object.assign(w,{indexedDB:new IDBFactory(),IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});w.crypto.randomUUID=require('node:crypto').randomUUID;w.URL.createObjectURL=()=> 'blob:fixture';w.URL.revokeObjectURL=()=>{};w.fetch=async()=>{throw Error('Sin servicios externos en la evaluación del motor')};}});
 const w=dom.window;
 try{
  for(let i=0;i<400&&!w.workspaceReady;i++)await new Promise(resolve=>setTimeout(resolve,10));assert.ok(w.workspaceReady,errors.join('; '));
  const sql=fs.readFileSync(path.resolve(__dirname,'../examples/health-demo.sql'),'utf8'),prepared=await w.wsDatabase.prepare(sql);assert.equal((await w.eval('getAll()')).length,0);await w.wsDatabase.apply(prepared);assert.equal((await w.eval('getAll()')).length,9);
  const queries=`SELECT * FROM TEMPLATE 'demo-occurrences' GROUP BY (ARRAY['status']) AGGREGATE (JSON_OBJECT('cantidad',JSON_OBJECT('op','count'))) LIMIT 500;
SELECT * FROM TEMPLATE 'demo-measurements' GROUP BY (ARRAY['indicator','unit']) AGGREGATE (JSON_OBJECT('promedio',JSON_OBJECT('op','average','field','value'),'minimo',JSON_OBJECT('op','min','field','value'),'maximo',JSON_OBJECT('op','max','field','value'))) LIMIT 500;
SELECT * FROM TEMPLATE 'demo-stock' GROUP BY (ARRAY['regimenKey']) AGGREGATE (JSON_OBJECT('saldo',JSON_OBJECT('op','sum','field','delta'))) LIMIT 500;`;
  const result=await w.wsDatabase.prepare(queries);assert.equal(result.changes.length,0);assert.equal(result.results[0].rows.length,2);assert.equal(result.results[1].rows[0].promedio,13);assert.equal(result.results[1].rows[0].minimo,12);assert.equal(result.results[1].rows[0].maximo,14);assert.equal(result.results[2].rows[0].saldo,9);
  const rule=await w.wsDatabase.prepare(`CREATE RULE 'demo-score' TITLE 'Suma de dos respuestas ficticias' IN TEMPLATE 'demo-questionnaires' AS BEGIN RULE
ON EVENTS ('create','update','manual'); FOR TEMPLATES ('demo-questionnaires'); WHEN TRUE;
DO BEGIN SET "score" = ADD(GET("answers",'pregunta_1'), GET("answers",'pregunta_2')); END;
END RULE;`);await w.wsDatabase.apply(rule);
  const saved=w.eval("definitionPackage().records.find(r=>r.uid==='demo-score')");await w.wsDatabase.apply(await w.wsDatabase.prepare(w.wsRecordSql.activation(saved,true)));
  const form=(await w.eval('getAll()')).find(r=>r.templateId==='demo-questionnaires');await w.wsDatabase.apply(await w.wsDatabase.prepare(`UPDATE RECORD '${form.recordCode}' SET ("score" = 0);`));assert.equal((await w.eval('getAll()')).find(r=>r.uid===form.uid).score,5);
  assert.deepEqual(errors,[]);console.log('PASS modelo SQL ficticio: seis secciones, nueve elementos, estados, medias/mínimos/máximos, saldo por movimientos y cálculo declarativo de cuestionario');
 }finally{w.eval('db.close()');dom.window.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
