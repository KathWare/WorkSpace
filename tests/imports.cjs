const fs = require("fs"),
  assert = require("node:assert/strict");
const { JSDOM, VirtualConsole } = require("jsdom");
const { indexedDB, IDBKeyRange } = require("fake-indexeddb");
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const errors = [],
    vc = new VirtualConsole();
  vc.on("jsdomError", (e) => errors.push(e.message));
  const d = new JSDOM(
    fs.readFileSync(
      require("node:path").resolve(__dirname, "../WorkSpace.html"),
      "utf8",
    ),
    {
      url: "https://imports.test/",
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
        });
        w.crypto.randomUUID = require("crypto").randomUUID;
        w.URL.createObjectURL = () => "blob:test";
        w.URL.revokeObjectURL = () => {};
      },
    },
  );
  const w = d.window,
    ev = (s) => w.eval(s);
  try {
    for (let i = 0; i < 100 && !w.workspaceReady; i++) await delay(10);
    assert.ok(w.workspaceReady, errors.join(";"));
    await ev(
      `(async()=>{await wsTransaction([{id:'csv-existing',uid:'existing-uid',type:'element',templateId:'tasks',title:'Registro CSV',description:'Conservar descripción',notes:'Conservar notas',sprintMode:'none',opaque:{keep:true},changeHistory:[]}]);$('workspaceSpaceSelect').value='tasks';applyWorkspaceSpace(false)})()`,
    );
    async function loadFile(name, text) {
      const input = w.document.getElementById("universalImportFile");
      Object.defineProperty(input, "files", {
        configurable: true,
        value: [
          { name, size: Buffer.byteLength(text), text: async () => text },
        ],
      });
      input.dispatchEvent(new w.Event("change", { bubbles: true }));
      await delay(35);
    }
    await loadFile(
      "registros.csv",
      "title,Edad,Fecha\nRegistro CSV,42,2026-12-01\nNuevo CSV,35,2026-12-03",
    );
    const controls = w.document.getElementById("universalImportControls");
    assert.ok(
      controls.textContent.includes("Preparar importación"),
      w.document.getElementById("universalImportStatus").textContent,
    );
    const types = [...controls.querySelectorAll("select")].filter((x) =>
      x.closest("label")?.textContent.startsWith("Tipo de campo nuevo"),
    );
    assert.equal(types.length, 3);
    types[1].value = "number";
    types[1].dispatchEvent(new w.Event("change"));
    types[2].value = "date";
    types[2].dispatchEvent(new w.Event("change"));
    ev(
      "$('uiImportTemplate').value='tasks';$('uiImportTemplate').dispatchEvent(new Event('change'))",
    );
    const match = [...controls.querySelectorAll("select")].find((x) =>
      x
        .closest("label")
        ?.textContent.startsWith("Campo para buscar coincidencias"),
    );
    match.value = "title";
    const policy = [...controls.querySelectorAll("select")].find((x) =>
      x.closest("label")?.textContent.startsWith("Cuando se encuentra"),
    );
    policy.value = "replace";
    await [...controls.querySelectorAll("button")]
      .find((b) => b.textContent === "Revisar coincidencias y cambios")
      .onclick();
    assert.ok(
      w.document
        .getElementById("universalImportPreview")
        .textContent.includes("Coincidencias: 1"),
      w.document.getElementById("universalImportStatus").textContent,
    );
    await [
      ...w.document
        .getElementById("universalImportPreview")
        .querySelectorAll("button"),
    ]
      .find((b) => b.textContent === "Confirmar e importar registros")
      .onclick();
    const saved = await ev("getAll()");
    assert.equal(
      saved.length,
      2,
      w.document.getElementById("universalImportStatus").textContent,
    );
    const fields = ev("wsFields('tasks')");
    const age = fields.find((f) => f.label === "Edad"),
      date = fields.find((f) => f.label === "Fecha");
    assert.ok(age && date, "New imported fields must be in active definitions");
    const old = saved.find((r) => r.id === "csv-existing");
    assert.equal(old[age.key], 42);
    assert.equal(old[date.key], "2026-12-01");
    assert.equal(old.description, "Conservar descripción");
    assert.equal(old.notes, "Conservar notas");
    assert.equal(old.opaque.keep, true);
    assert.ok(old.changeHistory.some((e) => e.field === age.key));
    console.log(
      "PASS CSV a plantilla existente: campos nuevos tipados, historial y datos no importados",
    );
    assert.throws(() => ev("coerceImportField('2026-02-30','date','Fecha',0)"));
    assert.throws(() =>
      ev("coerceImportField('no es número','number','Edad',0)"),
    );
    const array = ev(
      "coerceImportField(['a','b','a'],'multiselect','Etiquetas',0)",
    );
    assert.equal(JSON.stringify(array), '["a","b"]');
    console.log(
      "PASS conversión de importación: fechas reales, números y listas",
    );
    ev(
      "wsKind=kindSelect.value='rule';controlsSignature='';openWsElement(null)",
    );
    assert.ok(
      w.document
        .getElementById("wsElementInputs")
        .textContent.includes("Condiciones de la regla, una por fila"),
    );
    assert.ok(
      w.document
        .getElementById("wsElementInputs")
        .textContent.includes("Agregar grupo O"),
    );
    console.log("PASS constructor accesible de condiciones anidadas");
    const duplicateIDs = ev(
      "(()=>{const all=[...document.querySelectorAll('[id]')].map(x=>x.id);return all.filter((x,i)=>all.indexOf(x)!==i)})()",
    );
    assert.equal(duplicateIDs.length, 0, JSON.stringify(duplicateIDs));
    const hiddenUidLabels = ev(
      "[...document.querySelectorAll('label')].filter(x=>!x.hidden&&x.textContent.includes('UID del padre')).length",
    );
    assert.equal(hiddenUidLabels, 0);
    console.log(
      "PASS identificadores DOM únicos y relaciones sin entrada de UID",
    );
    await ev(
      `(async()=>{const rows=await getAll();rows[0].status='Pendiente';await wsTransaction([rows[0]]);wsKind=kindSelect.value='classification';openWsElement(definitionPackage().records.find(r=>r.uid==='tasks-status'));const input=$('wsElementInputs').querySelector('[data-ws-field=values]');input.value=input.value.replace('Pendiente','A revisar');$('wsElementForm').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));})()`,
    );
    await delay(35);
    assert.ok(
      w.document.getElementById("wsClassMigration"),
      "Classification changes need a review",
    );
    assert.equal(await ev("getAll().then(r=>r[0].status)"), "Pendiente");
    ev(
      `$('wsClassMigration').querySelector('select').value='value:A revisar';$('wsElementForm').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}))`,
    );
    await delay(35);
    assert.equal(
      await ev("getAll().then(r=>r[0].status)"),
      "A revisar",
      w.document.getElementById("wsEditorStatus").textContent,
    );
    console.log(
      "PASS cambio de clasificación con revisión, reasignación e historial",
    );
    const auto = await ev(
      `(()=>{const r=definitionPackage().records.find(r=>r.uid==='builtin-auto-cycle'),ctx=wsContext([],{today:'2026-11-26',now:'2026-11-26T15:00:00Z'}),record={id:'auto',type:'element',templateId:'tasks',sprintMode:'auto',sprint:'FY27 Sprint 6',status:'Pendiente',changeHistory:[]};const unreviewed=Declarative.run(r,record,record,ctx);record.changeHistory.push({source:'user',at:'2026-11-03T12:00:00Z'});const reviewed=Declarative.run(r,record,record,ctx);return {enabled:r.data.enabled,triggers:r.data.triggers,unreviewed:unreviewed.matched,reviewed:reviewed.matched,sprint:reviewed.record.sprint,old:record.sprint}})()`,
    );
    assert.equal(auto.unreviewed, false);
    assert.equal(auto.enabled, false);
    assert.equal(JSON.stringify(auto.triggers), '[]');
    assert.equal(auto.reviewed, false);
    assert.equal(auto.sprint, "FY27 Sprint 6");
    assert.equal(auto.old, "FY27 Sprint 6");
    console.log(
      "PASS automatización de ciclo pendiente: permanece desactivada y conserva el registro",
    );
    const temporal = ev(
      `(() => { const f={key:'moment',label:'Momento',type:'datetime'}, original='2026-12-01T23:40:17-03:00', control=wsControl(f,original,'tasks').querySelector('input');return {value:wsReadControl(control,f),parsed:Declarative.day(original),valid:control.checkValidity()}; })()`,
    );
    assert.equal(temporal.value, "2026-12-01T23:40:17-03:00");
    assert.equal(temporal.valid, true);
    assert.ok(Number.isFinite(temporal.parsed));
    ev(
      `(() => { const f={key:'refs',label:'Referencias de prueba',type:'reference'}, control=wsControl(f,['missing-reference'],'tasks');control.id='test-missing-reference';document.body.append(control); })()`,
    );
    await delay(30);
    assert.equal(
      JSON.stringify(
        ev("wsReadControl($('test-missing-reference'),{type:'reference'})"),
      ),
      '["missing-reference"]',
    );
    ev("$('test-missing-reference').remove()");
    console.log(
      "PASS fecha/hora con zona y referencias no disponibles conservadas",
    );
    assert.equal(errors.length, 0, errors.join(";"));
  } finally {
    ev("db.close()");
    d.window.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});

