#!/usr/bin/env node
// Compila configuración declarativa al HTML autónomo sin dependencias.
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const read = (name) => JSON.parse(fs.readFileSync(path.join(root, "config", name), "utf8"));
const json = (value) => JSON.stringify(value).replaceAll("<", "\\u003c").replaceAll("\u2028", "\\u2028").replaceAll("\u2029", "\\u2029");
const file = path.join(root, "WorkSpace.html");
const original = fs.readFileSync(file, "utf8");
let html = original;
const replace = (pattern, render) => {
  const matches = [...html.matchAll(new RegExp(pattern.source, "g"))];
  if (matches.length !== 1) throw Error("Expected exactly one generated block: " + pattern.source);
  html = html.replace(pattern, () => render());
};
const seed = read("definitions.json");
const baseline = read("migration-baselines.json");
const config = read("defaults.json");
if (seed.format !== "kathware-definitions" || seed.schemaVersion !== 1 || !Array.isArray(seed.records) || !Array.isArray(seed.operations)) throw Error("Invalid definitions");
if (new Set(seed.records.map(r => r.uid)).size !== seed.records.length) throw Error("Duplicate definition UID");
if (seed.records.some(r => r.type === "element")) throw Error("Definitions cannot contain user elements");
const portable = JSON.parse(fs.readFileSync(path.join(root,"workspace.json"),"utf8")).definitions;
const rules = p => p.records.filter(r => r.type === "rule");
const alignRules = p => Object.fromEntries(rules(p).map(r=>[r.uid, r]));
const {isDeepStrictEqual} = require("node:util");
if (!isDeepStrictEqual(alignRules(seed),alignRules(portable)) || !isDeepStrictEqual(seed.operations, portable.operations)) throw Error("Portable rules/operations differ from seed; regenerate workspace.json deliberately.");
replace(/<script type="application\/json" id="wsDefinitions">[^]*?<\/script>/, () => '<script type="application/json" id="wsDefinitions">' + json(seed) + '</script>');
replace(/const DEFAULT_CONFIG=\{[^\n]*\};/, () => "const DEFAULT_CONFIG=" + json(config) + ";");
replace(/const WS_OPERATIONAL_BASELINES = \{[^\n]*\};/, () => "const WS_OPERATIONAL_BASELINES = " + json(baseline) + ";");
if (process.argv.includes("--check")) {
  if (html !== original) throw Error("Generated blocks differ. Run node scripts/embed-config.cjs and review.");
  console.log("Configuration blocks and portable rules match.");
} else {
  fs.writeFileSync(file, html);
  console.log("Embedded configuration regenerated; no runtime fetch.");
}
