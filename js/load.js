/* Atlas Codex: the one list of data and app scripts every page loads, in order. A new data file goes here, once.
 * document.write keeps them blocking and in order, so app.js still runs after the data and before DOMContentLoaded.
 * Pages that need more (structures.js, the compare scripts) add their own tags after this one.
 * Each page loads this file as js/load.js?v=<version>, a fingerprint tools/build.js takes of every script and
 * stylesheet. The same ?v= goes on every script below, so a change to any of them is a new address and no
 * browser can keep running an old copy. */
const atlasV = (() => { try { return new URL(document.currentScript.src).searchParams.get("v") || ""; } catch (e) { return ""; } })();
["data", "entries-aas", "entries-noots", "entries-noots-2", "entries-metabolic", "entries-fatloss", "builder", "entries-faq-1", "entries-faq-2",
  "entries-cns", "entries-products", "entries-guides", "pk", "pk-reported", "dosing", "dosing-reported", "monitoring", "interactions", "legal", "entries-new",
  "refs-research", "refs-legal", "refs-pk", "refs-pk2", "anecdotes", "buy", "uses", "simple", "stacks", "versus", "structure3d", "app"].forEach((f) => document.write(`<script src="js/${f}.js${atlasV ? `?v=${atlasV}` : ""}"><\/script>`));
