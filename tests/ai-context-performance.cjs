// KWComment WS:MODULO aiContextPerformance — Prueba el contexto completo, los límites y el borrador con datos ficticios.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(path.resolve(__dirname,'../WorkSpace.html'),'utf8');
// KWComment WS:FUNCION validateScripts — Comprueba la sintaxis de cada script ejecutable del HTML.
let scriptCount=0;
for(const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)){
 const type=match[1].match(/\btype\s*=\s*["']?([^"'\s>]+)/i)?.[1];
 if(type||!match[2].trim())continue;
 new vm.Script(match[2],{filename:'workspace-script-'+(++scriptCount)+'.js'});
}
assert.ok(scriptCount>10);
// KWComment WS:FUNCION section — Extrae módulos autocontenidos del motor sin ejecutar el resto de la interfaz.
function section(start,end){const a=html.indexOf(start),b=html.indexOf(end,a);assert.ok(a>=0&&b>a,start);return html.slice(a,b);}
const capacitySource=section('globalThis.wsAiCapacity=','globalThis.wsAiPlan =');
const sqlStart=html.lastIndexOf('globalThis.wsSqlContext='),sqlEnd=html.indexOf('\n})();',sqlStart)+6;
assert.ok(sqlStart>=0&&sqlEnd>sqlStart);
const sqlSource=html.slice(sqlStart,sqlEnd);
const sandbox={performance,setTimeout,clearTimeout,WORKSPACE_VERSION:'prueba',DECLARATIVE_DEFAULTS:{operations:[]},
 wsSqlPublic:{template:id=>({recordCode:'PL-000001',title:id}),column:k=>k,values:r=>r.data||{}}};
vm.createContext(sandbox);vm.runInContext(capacitySource,sandbox);vm.runInContext(sqlSource,sandbox);
// KWComment WS:FUNCION response — Devuelve respuestas locales sin conectar a servicios ni utilizar claves reales.
const response=data=>({ok:true,json:async()=>data});
(async()=>{
 const {limits,countPrompt}=sandbox.wsAiCapacity;
 assert.ok(limits.contextCharacters>=12000000);
 const prompt='Á'.repeat(1200000),calls=[];
 const count=await countPrompt('gemini','fixture',prompt,'clave-ficticia',undefined,async(url,options)=>{
  calls.push({url,options});return response(url.endsWith(':countTokens')?{totalTokens:120000}:{inputTokenLimit:1000000});
 });
 assert.equal(count.tokens,120000);assert.equal(count.limit,1000000);assert.equal(calls.length,2);
 assert.equal(JSON.parse(calls.find(c=>c.url.endsWith(':countTokens')).options.body).contents[0].parts[0].text,prompt);
 await assert.rejects(()=>countPrompt('gemini','fixture',prompt,'clave',undefined,async url=>response(url.endsWith(':countTokens')?{totalTokens:101}:{inputTokenLimit:100})),e=>e.code==='context_limit');
 await assert.rejects(()=>countPrompt('gemini','fixture',prompt,'clave',undefined,async()=>({ok:false})),/No se pudo/);
 await assert.rejects(()=>countPrompt('gemini','fixture',prompt,'clave',undefined,async()=>response({})),/límite/);
 const open=await countPrompt('openai','fixture',prompt,'clave',undefined,async(url,options)=>{
  assert.ok(url.endsWith('/input_tokens'));assert.equal(JSON.parse(options.body).input,prompt);return response({input_tokens:130000});
 });assert.equal(open.tokens,130000);
 const records=Array.from({length:137},(_,i)=>({id:'id-'+i,recordCode:'EL-'+i,templateId:'sección',title:'Registro '+i,notes:"Texto ' íntegro ".repeat(i===0?3000:2)}));
 const ctx={catalog:{templates:[],definitionFields:{}},records};
 const rendered=sandbox.wsSqlContext.render(ctx),asyncRendered=await sandbox.wsSqlContext.renderAsync(ctx);
 assert.equal(asyncRendered,rendered);assert.ok(rendered.includes('Registro 136'));assert.ok(rendered.includes("Texto '' íntegro ".repeat(2)));
 let checks=0;assert.equal(await sandbox.wsSqlContext.renderAsync(ctx,()=>++checks<70),null);
 assert.ok(sandbox.wsSqlContext.prompt(ctx,'Objetivo',false,rendered).includes(rendered));
 console.log('PASS conteo con proveedores simulados, límites, cancelación y SQL completo por grupos');
})().catch(e=>{console.error(e);process.exitCode=1});
