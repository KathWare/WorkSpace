// KWComment WS:MODULO responseFormatCheck — Prueba la interfaz de IA con proveedores y respuestas ficticios.
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const {JSDOM,VirtualConsole}=require("jsdom"),{IDBFactory,IDBKeyRange}=require("fake-indexeddb");
const {randomUUID}=require("node:crypto");
const html=fs.readFileSync(path.resolve(__dirname,"../WorkSpace.html"),"utf8");
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function until(fn){for(let i=0;i<500;i++){if(fn())return;await pause(10)}throw Error("Tiempo agotado");}
async function run(){
  const calls=[],errors=[],replies=[],vc=new VirtualConsole();vc.on("jsdomError",e=>errors.push(e.message));
  const dom=new JSDOM(html,{url:"https://response-format.test/",runScripts:"dangerously",pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
    Object.assign(w,{indexedDB:new IDBFactory(),IDBKeyRange,structuredClone,TextEncoder,TextDecoder,confirm:()=>true,alert:()=>{},matchMedia:()=>({matches:false})});
    w.crypto.randomUUID=randomUUID;
    w.HTMLDialogElement.prototype.showModal=function(){this.setAttribute("open","")};
    w.HTMLDialogElement.prototype.close=function(){this.removeAttribute("open");this.dispatchEvent(new w.Event("close"))};
    w.URL.createObjectURL=()=>"blob:fixture";w.URL.revokeObjectURL=()=>{};
    w.fetch=async(url,options)=>{
      const metadata=options.method==="GET"&&url.endsWith("/fixture-model");
      const count=url.endsWith(":countTokens");
      assert.ok(metadata||count||url.includes("generateContent")||url.endsWith("/responses"));
      calls.push(metadata?{metadata:true}:count?{count:true}:JSON.parse(options.body));const r=replies.shift();assert.ok(r,"Solicitud inesperada");
      if(r.metadata)assert.ok(metadata,"Se esperaba consulta de capacidad");
      if(r.count)assert.ok(count,"Se esperaba conteo de tokens");
      return new Response(JSON.stringify(r.body),{status:r.status||200});
    };
  }});
  const w=dom.window;
  try{
    await until(()=>w.workspaceReady);await w.wsLocalBackup.ready;await require("./fixture.cjs")(w);
    await w.wsOpenChat("Explicá el estado del espacio",null,w.document.getElementById("wsCommandText"));
    await until(()=>w.document.getElementById("wsAiSqlContext").value.includes("TEMPLATE"));
    const control=(prefix,tag)=>{
      const l=[...w.document.querySelectorAll("#wsAiDialog label, #wsConnectionsSettings label")].find(x=>x.textContent.startsWith(prefix));
      assert.ok(l,prefix);return l.querySelector(tag);
    };
    const button=name=>{const b=[...w.document.querySelectorAll("#wsAiDialog button")].find(x=>x.textContent===name);assert.ok(b,name);return b;};
    async function provider(name){
      const p=control("Proveedor","select");p.value=name;await p.onchange();
      const m=control("Modelo","select");m.value="custom";m.dispatchEvent(new w.Event("change"));
      control("Identificador personalizado","input").value="fixture-model";
      control("Clave de API propia","input").value="fixture-secret";
    }
    async function send(){control("Revisé el objetivo","input").checked=true;await button("Enviar solicitud a la IA").onclick();}
    const gem=(text,finishReason="STOP")=>({candidates:[{finishReason,content:{parts:[{text}]}}]});
    const oa=text=>({status:"completed",output:[{type:"message",content:[{type:"output_text",text}]}]});
    const payload=JSON.stringify({summary:"Prueba",answerMarkdown:"Respuesta completa",sql:""});
    await provider("gemini");replies.push({body:gem(payload)});await send();
    assert.ok(calls.at(-1).generationConfig.responseJsonSchema);
    assert.ok(w.document.getElementById("wsAiDialog").textContent.includes("Respuesta completa"));
    replies.push({status:400,body:{error:{message:'Unknown name "responseJsonSchema"'}}},{body:gem("\x60\x60\x60json\n"+payload+"\n\x60\x60\x60")});
    const before=calls.length;await send();assert.equal(calls.length,before+2);
    assert.equal(calls.at(-1).generationConfig.responseJsonSchema,undefined);
    replies.push({body:gem('{"summary":"incompleto')});await send();
    assert.ok(w.document.getElementById("wsAiDialog").textContent.includes("formato JSON inválido"));
    // KWComment MAX_TOKENS inicia recuperación, pero sin metadata válida no se prepara ni aplica nada.
    const source=JSON.stringify(await w.eval("getAll().then(rs=>rs.filter(r=>!['ai-learning','ai-requests'].includes(r.templateId)))"));
    replies.push({body:gem(payload,"MAX_TOKENS")},{metadata:true,status:503,body:{error:{message:"No disponible"}}});
    let countBefore=calls.length;await send();
    assert.equal(calls.length,countBefore+2);assert.ok(calls.at(-1).metadata);
    assert.ok(w.document.getElementById("wsAiDialog").textContent.includes("No se pudieron consultar los límites de Gemini"));
    assert.equal(control("Revisé los cambios","input").disabled,true);
    assert.equal(JSON.stringify(await w.eval("getAll().then(rs=>rs.filter(r=>!['ai-learning','ai-requests'].includes(r.templateId)))")),source);
    // KWComment No confundir una cuota excedida con un límite de contexto: no enviar fragmentos ni reintentar.
    countBefore=calls.length;replies.push({status:429,body:{error:{status:"RESOURCE_EXHAUSTED",message:"Quota exceeded"}}});await send();
    assert.equal(calls.length,countBefore+1);assert.ok(w.document.getElementById("wsAiDialog").textContent.includes("límite de solicitudes o cuota"));
    assert.equal(control("Revisé los cambios","input").disabled,true);
    await provider("openai");replies.push({body:oa(payload)});await send();
    assert.equal(calls.at(-1).text.format.type,"json_schema");assert.equal(calls.at(-1).text.format.strict,true);
    replies.push({body:{status:"incomplete",incomplete_details:{reason:"max_output_tokens"}}});await send();
    assert.ok(w.document.getElementById("wsAiDialog").textContent.includes("MAX_OUTPUT_TOKENS"));
    assert.deepEqual(errors,[]);assert.equal(replies.length,0);
    console.log("PASS interfaz IA con Gemini y OpenAI simulados, respaldo, JSON inválido y salida truncada");
  }finally{w.eval("db.close()");w.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
