const fs = require("fs"),
  assert = require("node:assert/strict");
const { JSDOM, VirtualConsole } = require("jsdom");
const { indexedDB, IDBKeyRange } = require("fake-indexeddb");
const html = fs.readFileSync(
  require("node:path").resolve(__dirname, "../WorkSpace.html"),
  "utf8",
);
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
async function load() {
  const errors = [],
    vc = new VirtualConsole();
  vc.on("jsdomError", (e) => errors.push(e.message));
  const dom = new JSDOM(html, {
    url: "https://workspace.test/WorkSpace.html",
    runScripts: "dangerously",
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(w) {
      Object.assign(w, {
        indexedDB,
        IDBKeyRange,
        structuredClone,
        confirm: () => true,
        alert: () => {},
        matchMedia: () => ({ matches: false }),
        requestAnimationFrame: (fn) => setTimeout(fn, 0),
      });
      w.crypto.randomUUID = require("crypto").randomUUID;
      w.URL.createObjectURL = () => "blob:test";
      w.URL.revokeObjectURL = () => {};
      w.navigator.clipboard = { writeText: async () => {} };
    },
  });
  for (let i = 0; i < 50; i++) {
    await delay(20);
    if (dom.window.workspaceReady) break;
  }
  await require("./fixture.cjs")(dom.window);
  return { dom, w: dom.window, errors };
}
(async () => {
  const { dom, w, errors } = await load();
  assert.equal(
    w.workspaceReady,
    true,
    errors.join(";") +
      " " +
      w.document.getElementById("statusMessage").textContent,
  );
  console.log("PASS boot with empty selection");
  assert.equal(w.document.getElementById("workspaceSpaceSelect").value, "");
  console.log(w.eval("definitionPackage().records.length") + " definitions");
  w.eval("$('workspaceSpaceSelect').value='tasks';applyWorkspaceSpace(false)");
  await delay(50);
  w.eval("openWsElement(null)");
  assert.equal(
    w.document.getElementById("wsElementEditor").classList.contains("hidden"),
    false,
  );
  console.log("PASS universal editor opens");
  const ev = (code) => w.eval(code);
  await ev(
    `(async()=>{const ctx=wsContext([],{today:'2026-11-26',now:'2026-11-26T15:00:00.000Z'});const old={id:'ticket-1',uid:'ticket-uid',type:'element',templateId:'tickets',title:'Anterior',ticketBaseTitle:'Revisión',sprint:'FY27 Sprint 6',sprintMode:'fixed',ticketDateRule:'sprintRange',ritmId:'RITM123',notes:'Conservar',history:[{x:1}],changeHistory:[]};const next=prepareElement({...old,sprint:'FY27 Sprint 7'},old,{context:ctx});if(next.title!=='Revisión | 11-16 to 11-27')throw Error('Ticket title '+next.title);if(next.ritmId!=='')throw Error('RITM not cleared');if(next.notes!=='Conservar'||next.history[0].x!==1)throw Error('History lost');if(!next.changeHistory.some(e=>e.field==='ritmId'))throw Error('Missing history');await wsTransaction([old]);})()`,
  );
  console.log("PASS ticket title, dates, RITM and history");
  ev(
    `$('workspaceSpaceSelect').value='tasks';wsKind=kindSelect.value='element';openWsElement(null);$('wsElementInputs').querySelector('[data-ws-field=title]').value='Tarea nueva';$('wsElementForm').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}))`,
  );
  await delay(60);
  assert.equal(
    await ev("getAll().then(r=>r.filter(x=>x.title==='Tarea nueva').length)"),
    1,
    w.document.getElementById("wsEditorStatus").textContent,
  );
  console.log("PASS create in universal form");
  const before = await ev("getAll().then(JSON.stringify)");
  const sessions = await ev("getAllSessions().then(JSON.stringify)");
  ev("db.close()");
  dom.window.close();
  const re = await load();
  assert.equal(re.w.workspaceReady, true, re.errors.join(";"));
  assert.equal(await re.w.eval("getAll().then(JSON.stringify)"), before);
  assert.equal(
    await re.w.eval("getAllSessions().then(JSON.stringify)"),
    sessions,
  );
  console.log("PASS restart does not rewrite records or sessions");
  const engineResults = await re.w.eval(
    `(()=>{const cases=[['logic',{op:'and',args:[{op:'not',args:[false]},{op:'or',args:[false,true]}]},true],['sum',{op:'sum',args:[[1,2,3]]},6],['group',{op:'groupBy',args:[{literal:[{kind:'a',value:1},{kind:'a',value:2}]},{field:'kind'}]},{a:[{kind:'a',value:1},{kind:'a',value:2}]}],['date',{op:'addMonths',args:['2026-01-31',1]},'2026-02-28'],['map',{op:'map',args:[[1,2,3],{op:'multiply',args:[{variable:'item'},2]}]},[2,4,6]],['empty',{op:'isEmpty',args:[[]]},true]];return cases.map(([name,x,wanted])=>({name,value:Declarative.evaluate(x,{record:{}}),wanted}))})()`,
  );
  for (const c of engineResults)
    assert.equal(JSON.stringify(c.value), JSON.stringify(c.wanted), c.name);
  console.log("PASS primitive operations and nested expressions");
  const rejects = await re.w.eval(
    `(()=>{let n=0;for(const expr of [{op:'eval',args:['alert(1)']},{op:'divide',args:[1,0]},{op:'addDays',args:['2026-02-30',1]}])try{Declarative.validateExpr(expr);Declarative.evaluate(expr,{record:{}})}catch{n++}const p=structuredClone(DECLARATIVE_DEFAULTS);p.records.push({uid:'bad',type:'rule',title:'bad',data:{enabled:true,templates:[],triggers:['create'],actions:[{type:'setField',field:'uid',value:'x'}]}});try{Declarative.validate(p)}catch{n++}const q=structuredClone(DECLARATIVE_DEFAULTS);q.records.push({uid:'loop',type:'rule',title:'loop',data:{enabled:true,templates:[],triggers:['query'],actions:[],output:{rule:'loop'}}});try{Declarative.validate(q)}catch{n++}return n})()`,
  );
  assert.equal(rejects, 5);
  console.log(
    "PASS invalid operations, dates, protected identities and rule cycles",
  );
  console.log("ERRORS", JSON.stringify([...errors, ...re.errors]));
  re.w.eval("db.close()");
  re.dom.window.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
