const fs = require("node:fs"), path = require("node:path"), assert = require("node:assert/strict");
const { JSDOM, VirtualConsole } = require("jsdom");
const { IDBFactory, IDBKeyRange } = require("fake-indexeddb");
const html = fs.readFileSync(path.resolve(__dirname, "../WorkSpace.html"), "utf8");
const NOW = "2026-11-30T12:00:00-03:00", pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const eq = (a, b) => assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)));
(async () => {
  const errors = [], vc = new VirtualConsole();
  vc.on("jsdomError", (error) => errors.push(error.message));
  let confirmations = 0;
  const dom = new JSDOM(html, {
    url: "https://deadlines.test/WorkSpace.html", runScripts: "dangerously", pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      const NativeDate = w.Date;
      w.Date = class extends NativeDate {
        constructor(...args) { super(...(args.length ? args : [NOW])); }
        static now() { return NativeDate.parse(NOW); }
      };
      Object.assign(w, { indexedDB: new IDBFactory(), IDBKeyRange, structuredClone,
        confirm: () => { confirmations++; return true; }, alert: () => {} });
      w.crypto.randomUUID = require("node:crypto").randomUUID;
      w.URL.createObjectURL = () => "blob:test"; w.URL.revokeObjectURL = () => {};
      w.navigator.clipboard = { writeText: async () => {} };
    },
  });
  const w = dom.window, ev = (source) => w.eval(source);
  try {
    for (let i = 0; i < 200 && !w.workspaceReady; i++) await pause(10);
    assert.ok(w.workspaceReady, errors.join("; "));
    await require("./fixture.cjs")(w);
    const base = { type: "element", templateId: "tasks", title: "Registro", status: "Pendiente",
      category: "Visible", priority: "2-High", sprintMode: "none", related: [], parentId: null, notes: "Conservar notas" };
    w.rows = [
      { ...base, id: "expired", uid: "expired", dueDate: "2026-11-29", sprintMode: "fixed", sprint: "FY27 Sprint 8" },
      ...[0, 1, 2, 3].map((i) => ({ ...base, id: "near-" + i, uid: "near-" + i, dueDate: i < 2 ? "2026-11-30" : "2026-12-01" })),
      { ...base, id: "future", uid: "future", dueDate: "2026-12-12" },
      { ...base, id: "completed", uid: "completed", dueDate: "2026-11-29", status: "Completada" },
      { ...base, id: "archived", uid: "archived", dueDate: "2026-11-29", archivedAt: NOW },
      { ...base, id: "hidden", uid: "hidden", dueDate: "2026-11-29", category: "Otra categoría" },
      { ...base, id: "foreign", uid: "foreign", dueDate: "2026-11-29", templateId: "tickets" },
    ];
    await ev("wsTransaction(window.rows)");
    ev("$('workspaceSpaceSelect').value='tasks';applyWorkspaceSpace(false);wsFilterDraft.category={values:['Visible']}");
    await ev("render()");
    let alerts = await ev("getAll().then(rows=>publishTaskAlerts(rows))");
    eq([alerts.overdue.length, alerts.near.length, alerts.unreviewed.length], [1, 4, 1]);
    for (const [status, count] of [["overdue", 1], ["near", 4], ["unreviewed", 1]]) {
      ev("$('dueStatusFilter').value=" + JSON.stringify(status)); await ev("render()");
      assert.equal(w.document.querySelectorAll("#taskList tr[data-id]").length, count, status);
      assert.ok(w.document.querySelector('#dueStatusFilter option[value="' + status + '"]').textContent.endsWith("(" + count + ")"));
      const text = w.document.getElementById("taskAlertMessage").textContent;
      assert.ok(text.includes("1 tarea vencida") && text.includes("4 tareas próximas a vencer"), text);
    }
    ev("$('search').value='no coincide con ningún registro'"); await ev("render()");
    assert.equal(w.document.querySelectorAll("#taskList tr[data-id]").length, 0);
    assert.equal(w.document.getElementById("taskAlertMessage").textContent, "");
    ev("$('search').value='';$('dueStatusFilter').value='all'");
    console.log("PASS avisos 1/4/1 y filtros idénticos por plantilla, búsqueda y filtros activos");

    const states = ev("(()=>{const now=new Date(),base={templateId:'tasks',status:'Pendiente',sprintMode:'none'};return {today:wsTemporalState({...base,dueDate:'2026-11-30'},now).status,past:wsTemporalState({...base,dueDate:'2026-11-29'},now).status,invalid:wsTemporalState({...base,dueDate:'2026-02-30'},now).status}})()");
    eq(states, { today: "near", past: "overdue", invalid: "none" });
    const before = JSON.stringify(await ev("getAll()"));
    await ev("(()=>{const pkg=definitionPackage();pkg.records.push({uid:'tpl-other',type:'template',title:'Otra plantilla',data:{templateId:'other',services:['dueAlerts'],fields:[{key:'title',label:'Documento',type:'text',required:true},{key:'starts',label:'Comienzo',type:'date',role:'start'},{key:'expires',label:'Caduca',type:'datetime',role:'due'},{key:'done',label:'Hecho',type:'checkbox'},{key:'count',label:'Cantidad',type:'number'},{key:'tags',label:'Etiquetas',type:'multiselect',options:['A','B']},{key:'description',label:'Comentario',type:'textarea'}]}});syncDefinitionAdapters();refreshAdminOptions()})()");
    const customStates = ev("(()=>{const now=new Date(),base={templateId:'other',starts:'2020-01-01'},at=offset=>new Date(now.getTime()+offset).toISOString();return [wsTemporalState({...base,expires:at(1)},now).status,wsTemporalState({...base,expires:at(172800000)},now).status,wsTemporalState({...base,expires:at(172800001)},now).status,wsTemporalState({...base,expires:'2026-11-30T11:59:59-03:00'},now).status]})()");
    eq(customStates, ["near", "near", "current", "overdue"]);
    const configurableWindow = ev("(()=>{const r=definitionPackage().records.find(r=>r.uid==='builtin-deadline-state'),original=r.data.parameters.windowMs;wsTemplate('other').data.deadlinePolicy={stateRule:r.uid};r.data.parameters.windowMs=86400000;const status=wsTemporalState({templateId:'other',expires:new Date(Date.now()+90000000).toISOString()},new Date()).status;r.data.parameters.windowMs=original;return status})()");
    assert.equal(configurableWindow, "current", "La regla general conserva su ventana configurable");
    assert.equal(JSON.stringify(await ev("getAll()")), before);
    console.log("PASS fecha explícita, fin de día local, zona horaria y otra plantilla con nombres propios");

    ev("wsFilterDraft={sprintMode:{values:['auto']}};wsFilterState['tasks:element']=wsFilterDraft;controlsSignature='';syncTemplateControls(true)");
    eq(ev("wsFilterDraft.sprint.groups"), ["current", "previous"]);
    assert.equal(ev("Object.hasOwn(wsFilterDraft,'sprintMode')"), false);
    assert.equal(w.document.querySelectorAll("#extraFilters [data-filter-field=sprint]").length, 1);
    assert.equal(w.document.querySelectorAll("#extraFilters [data-filter-field=sprintMode]").length, 0);
    assert.equal(w.document.querySelectorAll("#extraFilters [data-filter-field=sprint] input[type=checkbox]").length, 4);
    console.log("PASS un solo filtro de sprint y adaptación de modalidades guardadas");

    const dates = ev("(()=>{const ctx=wsContext([]),old={id:'manual-due',uid:'manual-due',type:'element',templateId:'tasks',title:'Fechas manuales',status:'Pendiente',sprintMode:'auto',sprint:'FY27 Sprint 5',startDate:'2026-10-29',dueDate:'2026-12-09',related:[]},next=prepareElement({...old,priority:'4-Low'},old,{context:ctx});return {due:next.dueDate,start:next.startDate,sprint:next.sprint}})()");
    eq(dates, { due: "2026-12-09", start: "2026-10-29", sprint: "FY27 Sprint 5" });
    const emptyDates = ev("(()=>{const old={id:'empty-dates',uid:'empty-dates',type:'element',templateId:'tasks',title:'Sin fechas',sprintMode:'auto',sprint:'FY27 Sprint 5',startDate:'',dueDate:'',related:[]},updated=prepareElement({...old,priority:'4-Low'},old),withDate={...old,dueDate:'2026-12-09'},cleared=prepareElement({...withDate,dueDate:''},withDate);return [updated.startDate,updated.dueDate,cleared.dueDate]})()");
    eq(emptyDates, ["", "", ""]);
    console.log("PASS cambiar otra propiedad conserva vencimiento explícito y ciclo ya asignado");

    await ev("wsTransaction([],appConfig)");
    w.otherRows = ["one", "two"].map((id) => ({ id, uid: id, type: "element", templateId: "other",
      title: "Registro " + id, expires: "2026-12-20T18:00:00-03:00", done: true, count: 5,
      tags: ["A"], description: "No modificar", related: [], notes: "Notas históricas" }));
    await ev("wsTransaction(window.otherRows)");
    ev("$('workspaceSpaceSelect').value='other';applyWorkspaceSpace(false)");
    await ev("render()");
    assert.equal(w.document.getElementById("dueStatusFilter").closest("label").hidden, false);
    const draft = ev("structuredClone(wsFilterDraft)");
    assert.equal(draft.sprint, undefined);
    ev("selectedTaskIds.clear();selectedTaskIds.add('one');selectedTaskIds.add('two');selectedTaskIds.add('expired');syncTemplateControls(true)");
    for (const field of ["done", "count", "tags", "expires"]) {
      const picker=w.document.getElementById("wsBulkPicker");picker.value=field;picker.dispatchEvent(new w.Event("change"));
      const section = w.document.querySelector('[data-bulk-field="' + field + '"]');
      assert.ok(section?.querySelector("h3"), field + " debe tener encabezado");
    }
    assert.equal(w.document.querySelectorAll("#extraBulk [data-apply-field],#extraBulk [data-clear-field]").length, 0);
    const done = w.document.querySelector("#extraBulk [data-ws-field=done]");
    done.value = "false"; done.dispatchEvent(new w.Event("change", { bubbles: true }));
    const count = w.document.querySelector("#extraBulk [data-ws-field=count]");
    count.value = "0"; count.dispatchEvent(new w.Event("input", { bubbles: true }));
    const tag = w.document.querySelector('[data-bulk-field=tags] input[type=checkbox]');
    tag.click(); tag.click(); // Una lista editada y desmarcada significa vaciarla.
    await ev("$('applyBulk').onclick()");
    const stored = await ev("getAll()");
    for (const id of ["one", "two"]) {
      const row = stored.find((r) => r.id === id);
      assert.equal(row.done, false); assert.equal(row.count, 0); eq(row.tags, []);
      assert.equal(row.expires, "2026-12-20T18:00:00-03:00");
      assert.equal(row.description, "No modificar"); assert.equal(row.notes, "Notas históricas");
      assert.ok(row.changeHistory.some((e) => e.field === "done"));
    }
    assert.equal(stored.find((r) => r.id === "expired").priority, "2-High");
    assert.equal(confirmations, 0, "Aplicar ya es la confirmación de los cambios de valores");
    assert.equal(w.document.querySelector("#extraBulk [data-ws-field=done]"), null);
    console.log("PASS lotes directos con encabezados: false, cero y lista vacía; sin casillas ni confirmación adicional");

    ev("selectedTaskIds.add('one')");
    assert.equal(w.document.querySelector('#extraBulk [data-ws-field=description]'), null);
    const picker=w.document.getElementById('wsBulkPicker');picker.value='count';picker.dispatchEvent(new w.Event('change'));
    const discarded = w.document.querySelector('#extraBulk [data-ws-field=count]');
    discarded.value = '7'; discarded.dispatchEvent(new w.Event('input', {bubbles:true}));
    await [...w.document.querySelectorAll('[data-bulk-field=count] button')].find(b => b.textContent.startsWith('No cambiar ')).onclick();
    await ev("$('applyBulk').onclick()");
    assert.equal((await ev("getAll()")).find((r) => r.id === "one").description, "No modificar");
    assert.equal((await ev('getAll()')).find(r => r.id === 'one').count, 0);
    console.log("PASS No cambiar y campos intactos; ninguna escritura por valores sin elegir");

    ev("(()=>{definitionPackage().records.push({uid:'other-pending',type:'rule',title:'Pendientes propios',data:{enabled:true,templates:['other'],triggers:['query'],parameters:{},condition:true,actions:[],dependencies:[],output:{op:'not',args:[{field:'done'}]}}});wsTemplate('other').data.deadlinePolicy={stateRule:'builtin-deadline-state',pendingRule:'other-pending'};Declarative.validate(definitionPackage())})()");
    assert.equal(ev("wsTemporalState({templateId:'other',done:true,expires:'2026-11-29T11:00:00-03:00'},new Date()).eligible"), false);
    const pkg = await ev("wsExport('template')");
    assert.ok(pkg.definitions.records.some((r) => r.uid === "builtin-deadline-state"));
    assert.ok(pkg.definitions.records.some((r) => r.uid === "other-pending"));
    w.packageFixture = JSON.parse(JSON.stringify(pkg));
    await ev("showWorkspaceImport(window.packageFixture)");
    ev("importControls.querySelector('select').value='clone'");
    await ev("[...importControls.querySelectorAll('button')].find(b=>b.textContent==='Confirmar importación').onclick()");
    const clone = ev("definitionPackage().records.find(r=>r.type==='template'&&r.title==='Otra plantilla (copia)')");
    assert.ok(clone);
    assert.notEqual(clone.data.deadlinePolicy.stateRule, "builtin-deadline-state");
    w.cloneFixture = clone;
    assert.equal(ev("wsTemporalState({templateId:window.cloneFixture.data.templateId,done:false,expires:'2026-11-29T11:00:00-03:00'},new Date()).status"), "overdue");
    assert.equal(ev("wsTemporalState({templateId:window.cloneFixture.data.templateId,done:true,expires:'2026-11-29T11:00:00-03:00'},new Date()).eligible"), false);
    console.log("PASS regla propia por plantilla y portabilidad de las dependencias generales de vencimiento");
    assert.deepEqual(errors, []);
  } finally { ev("db.close()"); dom.window.close(); }
})().catch((error) => { console.error(error); process.exitCode = 1; });

