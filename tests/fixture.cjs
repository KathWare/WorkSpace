// Explicit synthetic legacy fixture: never loaded by WorkSpace.html.
const fs = require('node:fs'), path = require('node:path');
const fixture = JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/legacy-synthetic.json'),'utf8'));
module.exports = async function seedLegacy(w) {
  if (w.eval("definitionPackage().records.some(r=>r.type==='template')")) return;
  w.testLegacyFixture = structuredClone(fixture);
  await w.eval(`(async()=>{
    const next=wsClone(appConfig);
    next.engine.definitions=wsClone(window.testLegacyFixture.definitions);
    next.sprint={...wsClone(window.testLegacyFixture.fixtureConfig.sprint),enabled:true,fiscalYear:27,labelPattern:"FY{year} Sprint {number}"};
    syncDefinitionAdapters(next);
    await wsTransaction([],next);appConfig=next;syncConfigGlobals();refreshAdminOptions();await render();
  })()`);
  delete w.testLegacyFixture;
};
