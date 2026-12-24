/* Atlas Codex: writes tools/mol-list.json, the input tools/mol.py builds the 3D structures from.
 * One line per entry that names a PubChem compound: its slug, name, that PubChem name, and the
 * SMILES the compare page already holds, where there is one. Run it after adding or renaming an
 * entry, then run tools/mol.py. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
const order = [...fs.readFileSync(path.join(root, "js/load.js"), "utf8").match(/\[([^\]]+)\]/)[1].matchAll(/"([^"]+)"/g)]
  .map((m) => m[1]).filter((f) => f !== "app").concat("structures").map((f) => `js/${f}.js`);
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
for (const f of order) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const A = ctx.ATLAS;
const out = A.entries.filter((e) => e.pubchem).map((e) => ({
  slug: e.slug, name: e.name, pubchem: e.pubchem, smiles: A.structures.smiles[e.slug] || null,
}));
fs.writeFileSync(path.join(root, "tools/mol-list.json"), JSON.stringify(out, null, 1) + "\n");
console.log(`Wrote tools/mol-list.json: ${out.length} compound(s), ${out.filter((x) => x.smiles).length} with SMILES.`);
