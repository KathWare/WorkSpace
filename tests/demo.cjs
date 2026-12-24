const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { JSDOM, VirtualConsole } = require('jsdom');
const { indexedDB, IDBKeyRange } = require('fake-indexeddb');
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

(async () => {
  const errors = [];
  const console = new VirtualConsole();
  console.on('jsdomError', error => errors.push(error.message));
  const demo = JSON.parse(fs.readFileSync(path.join(__dirname, '../examples/workspace-demo.json'), 'utf8'));
  const dom = new JSDOM(fs.readFileSync(path.join(__dirname, '../WorkSpace.html'), 'utf8'), {
    url: 'https://workspace-demo.test/', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: console,
    beforeParse(w) {
      Object.assign(w, { indexedDB, IDBKeyRange, structuredClone, confirm: () => true, alert: () => {}, matchMedia: () => ({ matches: false }) });
      w.crypto.randomUUID = require('node:crypto').randomUUID;
      w.URL.createObjectURL = () => 'blob:demo';
      w.URL.revokeObjectURL = () => {};
    }
  });
  try {
    const w = dom.window;
    for (let i = 0; i < 100 && !w.workspaceReady; i++) await delay(10);
    assert.ok(w.workspaceReady, errors.join(';'));
    w.demoFixture = structuredClone(demo);
    await w.eval('showWorkspaceImport(window.demoFixture)');
    w.eval("importControls.querySelector('select').value='merge'");
    await w.eval("[...importControls.querySelectorAll('button')].find(b=>b.textContent==='Confirmar importación').onclick()");
    const actual = JSON.parse(JSON.stringify(await w.eval('getAll()')));
    const sorted = rows => [...rows].sort((a, b) => a.id.localeCompare(b.id));
    assert.ok(actual.every(r => /^EL-\d{6,}$/.test(r.recordCode)));
    assert.equal(new Set(actual.map(r => r.recordCode)).size, actual.length);
    assert.deepEqual(sorted(actual.map(({recordCode, ...r}) => r)), sorted(demo.records));
    assert.equal((await w.eval('getAllSessions()')).length, 0);
    assert.equal(errors.length, 0, errors.join(';'));
    process.stdout.write('PASS public demo: three synthetic records merged through the real importer\n');
  } finally { dom.window.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
