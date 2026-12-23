const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { JSDOM, VirtualConsole } = require("jsdom");
const { indexedDB, IDBKeyRange } = require("fake-indexeddb");
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
(async () => {
  const errors = [], virtualConsole = new VirtualConsole();
  virtualConsole.on("jsdomError", error => errors.push(error.message));
  const dom = new JSDOM(fs.readFileSync(path.resolve(__dirname, "../WorkSpace.html"), "utf8"), {
    url: "https://identity-import.test/", runScripts: "dangerously", pretendToBeVisual: true, virtualConsole,
    beforeParse(w) {
      Object.assign(w, { indexedDB, IDBKeyRange, structuredClone, confirm: () => true, alert: () => {} });
      w.crypto.randomUUID = require("node:crypto").randomUUID;
      w.URL.createObjectURL = () => "blob:test";
      w.URL.revokeObjectURL = () => {};
    }
  });
  const w = dom.window, ev = code => w.eval(code);
  try {
    for (let i = 0; i < 100 && !w.workspaceReady; i++) await delay(10);
    assert.ok(w.workspaceReady, errors.join("; "));
    await require("./fixture.cjs")(w);
    await ev(`wsTransaction([
      {id:'same',uid:'same-uid',type:'element',templateId:'tasks',title:'Igual',description:'Igual',parentId:null,related:[]},
      {id:'update',uid:'update-uid',type:'element',templateId:'tasks',title:'Anterior',description:'Vieja',parentId:null,related:['same'],localOnly:'quitar'},
      {id:'outside',uid:'outside-uid',type:'element',templateId:'tasks',title:'Conservar',parentId:null,related:[]}
    ],null,[
      {id:'time-update',taskId:'update',duration:10},
      {id:'time-outside',taskId:'outside',duration:30}
    ])`);
    const before = JSON.parse(JSON.stringify(await ev("buildBackupData()")));
    const same = before.tasks.find(row => row.id === "same");
    const old = before.tasks.find(row => row.id === "update");
    const replacement = {...old,title:"Actualizado",description:"Nueva"};
    delete replacement.localOnly;
    const data = {...before,records:[same,replacement,{id:"new",uid:"new-uid",type:"element",templateId:"tasks",title:"Nuevo",parentId:null,related:["update"]}],
      timeSessions:[{id:"time-update",taskId:"update",duration:20},{id:"time-new",taskId:"new",duration:40}]};
    w.identityImportData = data;
    await ev("showWorkspaceImport(identityImportData)");
    const controls = w.document.getElementById("wsImportControls") || ev("importControls");
    const text = controls.textContent;
    assert.match(text,/1 nuevos, 1 para actualizar y 1 sin cambios/);
    const live = [...controls.querySelectorAll('[role="status"]')].find(node => node.textContent.includes("para actualizar"));
    assert.ok(live);
    const confirm = [...controls.querySelectorAll("button")].find(button => button.textContent === "Confirmar importación");
    assert.ok(confirm);
    await confirm.onclick();
    let after = JSON.parse(JSON.stringify(await ev("buildBackupData()")));
    assert.equal(after.tasks.length,4);
    const updated = after.tasks.find(row => row.id === "update");
    assert.equal(updated.title,"Actualizado");
    assert.equal(updated.description,"Nueva");
    assert.equal(updated.uid,old.uid);
    assert.equal(updated.recordCode,old.recordCode);
    assert.deepEqual(updated.related,["same"]);
    assert.equal("localOnly" in updated,false);
    assert.deepEqual(after.tasks.find(row => row.id === "outside"),before.tasks.find(row => row.id === "outside"));
    assert.deepEqual(after.tasks.find(row => row.id === "same"),same);
    assert.equal(after.timeSessions.length,3);
    assert.equal(after.timeSessions.find(row => row.id === "time-update").duration,20);
    assert.ok(after.timeSessions.some(row => row.id === "time-outside"));
    await ev("showWorkspaceImport(identityImportData)");
    const controls2 = ev("importControls");
    assert.match(controls2.textContent,/0 nuevos, 0 para actualizar y 3 sin cambios/);
    await [...controls2.querySelectorAll("button")].find(button => button.textContent === "Confirmar importación").onclick();
    after = JSON.parse(JSON.stringify(await ev("buildBackupData()")));
    assert.equal(after.tasks.length,4);
    assert.equal(after.timeSessions.length,3);
    const identical = ev("wsPlanIdentityImport([{b:2,a:1,id:'x',uid:'x',type:'element',parentId:null,related:[]}],[{id:'x',uid:'x',a:1,b:2,type:'element',related:[],parentId:null}])");
    assert.equal(identical.unchanged,1);
    assert.equal(identical.changes.length,0);
    assert.throws(()=>ev("wsPlanIdentityImport([{id:'same',uid:'foreign',title:'No'}],"+JSON.stringify(before.tasks)+")"),/otro UID/);
    assert.throws(()=>ev("wsPlanIdentityImport([{id:'a',uid:'u'},{id:'b',uid:'u'}],[])"),/UID duplicado/);
    assert.throws(()=>ev("wsPlanIdentityImport([{id:'other-id',uid:'same-uid',title:'No'}],"+JSON.stringify(before.tasks)+")"),/no identifican el mismo/);
    assert.equal(JSON.stringify(data),JSON.stringify(w.identityImportData),"La importación no modifica el objeto de entrada");
    console.log("PASS importación por identidad: actualización, altas, idempotencia, sesiones, referencias y resumen accesible");
  } finally { w.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
