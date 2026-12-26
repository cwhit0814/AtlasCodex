/* Atlas Codex: checks that the hand-written data holds together. Run before committing: node tools/check.js
 * One bad reference id, missing trial meta or missing date blanks a page in the browser, so this fails loudly instead. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
// Same files, same order as the pages load them (js/load.js), plus structures.js for the compare keys.
const order = [...fs.readFileSync(path.join(root, "js/load.js"), "utf8").match(/\[([^\]]+)\]/)[1].matchAll(/"([^"]+)"/g)]
  .map((m) => m[1]).filter((f) => f !== "app").concat("structures").map((f) => `js/${f}.js`);
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
for (const f of order) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });

const A = ctx.ATLAS, out = [];
const date = /^\d{4}-\d\d-\d\d$/;
const count = (list) => list.reduce((m, k) => m.set(k, (m.get(k) || 0) + 1), new Map());
const slugs = count(A.entries.map((e) => e.slug));
for (const [s, n] of slugs) if (n > 1) out.push(`slug ${s} used by ${n} entries`);
const has = (s) => slugs.has(s);
const refs = (list, where) => (list || []).forEach((r) => A.references[r] == null && out.push(`${where}: reference ${r} does not exist`));
const cats = new Set(A.categories.map((c) => c.id));

for (const e of A.entries) {
  if (!cats.has(e.category)) out.push(`${e.slug}: unknown category ${e.category}`);
  for (const k of ["added", "updated"]) if (!date.test(e[k] || "")) out.push(`${e.slug}: ${k} is "${e[k]}", not YYYY-MM-DD`);
  (e.related || []).forEach((r) => has(r) || out.push(`${e.slug}: related ${r} has no entry`));
  (e.parts || []).forEach((r) => has(r) || out.push(`${e.slug}: ingredient ${r} has no entry`));
  (e.trials || []).forEach((t, i) => Array.isArray(t.meta) || out.push(`${e.slug}: trial ${i + 1} has no meta list`));
  [...(e.risks || []), ...(e.activity || []), ...(e.trials || []), e.pk || {}].forEach((x) => refs(x.refs, e.slug));
  refs(e.noTrialsRefs, e.slug); refs(e.refs, e.slug);
  (e.profile ? e.profile.rows : []).forEach((r) => (typeof r.score !== "number" || r.score < 0 || r.score > 5) && out.push(`${e.slug}: profile score ${r.score} outside 0-5`));
}
for (const k of ["dosing", "monitoring", "interactions", "legal", "buy"]) for (const s of Object.keys(A[k] || {})) has(s) || out.push(`${k}: ${s} has no entry`);
// Editor's notes (site.editorNotes): the owner's opinion, kept off research compounds, banned compounds and devices.
for (const n of A.site.editorNotes || []) {
  if (!n.id || typeof n.text !== "string" || !n.text.trim()) out.push(`editor note ${n.id || "?"}: needs an id and text`);
  (n.slugs || []).forEach((s) => {
    const e = A.entries.find((y) => y.slug === s);
    if (!e) return out.push(`editor note ${n.id}: ${s} has no entry`);
    if (/^(research only|never approved|banned|device)$/i.test(e.status)) out.push(`editor note ${n.id}: ${s} is ${e.status}, and editor's notes stay off those`);
  });
}
// Comparisons (js/versus.js): pairs of two different compound entries, each pair once in either order.
{
  const seen = new Set();
  for (const p of A.versus || []) {
    if (!Array.isArray(p) || p.length !== 2) { out.push(`versus: ${JSON.stringify(p)} is not a pair`); continue; }
    const [a, b] = p;
    for (const s of p) { const e = A.entries.find((y) => y.slug === s); if (!e) out.push(`versus: ${s} has no entry`); else if (e.type !== "compound") out.push(`versus: ${s} is not a compound`); }
    if (a === b) out.push(`versus: ${a} is paired with itself`);
    const k = [a, b].sort().join("|");
    if (seen.has(k)) out.push(`versus: ${a} and ${b} are listed twice`);
    seen.add(k);
  }
}
// Simple view (js/simple.js): plain lines on a compound, each claim carrying a grade from the evidence vocabulary.
const GRADES = new Set(["human rct", "human obs", "established", "animal", "in vitro", "anecdotal", "contested", "unknown"]);
for (const [s, x] of Object.entries(A.simple || {})) {
  const e = A.entries.find((y) => y.slug === s);
  if (!e) { out.push(`simple: ${s} has no entry`); continue; }
  if (e.type !== "compound") out.push(`simple: ${s} is not a compound, and only compound pages have a simple view`);
  if (x.use !== undefined && (typeof x.use !== "string" || !x.use.trim())) out.push(`simple ${s}: use must be a sentence`);
  (x.gives || []).forEach((g, i) => (!Array.isArray(g) || typeof g[0] !== "string" || !GRADES.has(g[1])) && out.push(`simple ${s}: gives ${i + 1} needs [text, grade] with a grade from the evidence vocabulary`));
  (x.wont || []).forEach((w, i) => (typeof w !== "string" || !w.trim()) && out.push(`simple ${s}: wont ${i + 1} must be a sentence`));
}
// Dosing: label and trial rows, plus reported blocks (js/dosing-reported.js) that must each carry a grade and a named source.
const CONF = new Set(["wide", "some", "thin", "none"]);
// Accounts: the gate hides reported doses from the page, so the file holding them must not stay public.
{
  const ac = A.site.accounts || {};
  if (ac.enabled && (ac.gate || []).includes("reported-dosing") && /"dosing-reported"/.test(fs.readFileSync(path.join(root, "js/load.js"), "utf8")))
    out.push("accounts: reported dosing is gated but js/load.js still loads js/dosing-reported.js publicly; serve it to signed-in readers only");
  if (ac.enabled && !ac.signUpHref && !ac.signInHref) out.push("accounts: enabled with no signUpHref or signInHref, so the gate has no way in");
}
for (const [s, d] of Object.entries(A.dosing || {})) {
  if (!Array.isArray(d.rows) && !d.reported) out.push(`dosing ${s}: no rows`);
  refs(d.refs, "dosing " + s);
  if (d.reported === undefined) continue;
  if (!Array.isArray(d.reported)) { out.push(`dosing ${s}: reported must be a list of blocks, one per source`); continue; }
  // One block per source: the same source twice on one compound means two entries were merged by mistake.
  const named = d.reported.map((r) => (r.source || {}).name).filter(Boolean);
  new Set(named).size === named.length || out.push(`dosing ${s}: reported carries two blocks from the same source (${named.join(", ")})`);
  d.reported.forEach((r, i) => {
    const at = `dosing ${s}: reported block ${i + 1}`;
    if (!CONF.has(r.confidence)) out.push(`${at}: confidence "${r.confidence}" is not wide, some, thin or none`);
    const rows = r.rows || [];
    if (rows.length && !(r.source && r.source.name)) out.push(`${at}: carries numbers but names no source`);
    if (rows.length && r.confidence === "none") out.push(`${at}: confidence is "none" but it carries ${rows.length} row(s)`);
    rows.forEach((row) => Array.isArray(row) && row.length === 2 || out.push(`${at}: a row is not [context, amount]`));
  });
}
// Reported pharmacokinetics (js/pk-reported.js): same rules as reported dosing, and it may only sit
// under an entry that has a pk table of its own, so a reported figure never stands alone on a page.
for (const [s, list] of Object.entries(A.pkReported || {})) {
  has(s) || out.push(`pkReported: ${s} has no entry`);
  const e = A.entries.find((x) => x.slug === s);
  if (e && !e.pk) out.push(`pkReported ${s}: the entry has no pharmacokinetics table to sit under`);
  if (!Array.isArray(list)) { out.push(`pkReported ${s}: must be a list of blocks, one per source`); continue; }
  const named = list.map((r) => (r.source || {}).name).filter(Boolean);
  new Set(named).size === named.length || out.push(`pkReported ${s}: two blocks from the same source (${named.join(", ")})`);
  list.forEach((r, i) => {
    const at = `pkReported ${s}: block ${i + 1}`;
    if (!CONF.has(r.confidence)) out.push(`${at}: confidence "${r.confidence}" is not wide, some, thin or none`);
    const rows = r.rows || [];
    if (rows.length && !(r.source && r.source.name)) out.push(`${at}: carries figures but names no source`);
    if (rows.length && !(r.source && r.source.href)) out.push(`${at}: names a source but gives no link to it`);
    if (rows.length && r.confidence === "none") out.push(`${at}: confidence is "none" but it carries ${rows.length} row(s)`);
    rows.forEach((row) => Array.isArray(row) && row.length === 2 || out.push(`${at}: a row is not [label, value]`));
  });
}
for (const [s, rows] of Object.entries(A.interactions || {})) rows.forEach((r) => refs(r.refs, "interactions " + s));
const JUR = new Set(["US", "UK", "EU", "CA", "AU", "NZ", "JP", "CN", "RU", "WADA"]);
const KIND = new Set(["rx", "otc", "controlled", "supplement", "cosmetic", "unapproved", "prohibited", "vet", "sport-banned", "sport-in-comp", "sport-monitored", "sport-allowed"]);
const LEVEL = new Set(["low", "moderate", "high", "unknown"]);
for (const [s, rows] of Object.entries(A.interactions || {})) rows.forEach((r) => LEVEL.has(r.level) || out.push(`interactions ${s}: unknown level ${r.level}`));
for (const [s, rows] of Object.entries(A.legal || {})) rows.forEach((r) => {
  if (!JUR.has(r.where)) out.push(`legal ${s}: unknown jurisdiction ${r.where}`);
  if (!KIND.has(r.kind)) out.push(`legal ${s} ${r.where}: unknown kind ${r.kind}`);
  if (!(r.refs || []).length) out.push(`legal ${s} ${r.where}: no reference`);
  refs(r.refs, "legal " + s);
});
// Anecdotes: never a dose, and every editor's anecdote names where it was said.
const DOSE = /\d\s*(mg|mcg|µg|ug|iu|ml|cc|units?|g)\b/i;
for (const [k, label] of [["anecdotes", "anecdote"], ["readerReports", "reader report"]]) for (const [s, rows] of Object.entries(A[k] || {})) {
  has(s) || out.push(`${k}: ${s} has no entry`);
  rows.forEach((r, i) => {
    const at = `${label} ${s} ${i + 1}`;
    if (!["effect", "side", "none"].includes(r.kind)) out.push(`${at}: unknown kind ${r.kind}`);
    if (!r.text) out.push(`${at}: no text`);
    if (DOSE.test([r.text, r.recordNote, r.stopped, r.note].join(" "))) out.push(`${at}: looks like it carries a dose`);
    if (k === "anecdotes") {
      if (!["often", "some", "single"].includes(r.often)) out.push(`${at}: unknown often ${r.often}`);
      if (!["agrees", "silent", "disagrees"].includes(r.record)) out.push(`${at}: unknown record ${r.record}`);
      if (!(r.source && r.source.name)) out.push(`${at}: no source name`);
      if (r.added && !date.test(r.added)) out.push(`${at}: added is "${r.added}", not YYYY-MM-DD`);
      refs(r.refs, at);
    } else {
      if (!date.test(r.sent || "")) out.push(`${at}: sent is "${r.sent}", not YYYY-MM-DD`);
      if (!Number.isInteger(r.issue)) out.push(`${at}: no issue number`);
    }
  });
}
for (const u of A.uses || []) u.slugs.forEach((s) => has(s) || out.push(`use ${u.id}: ${s} has no entry`));

const uses = new Set((A.uses || []).map((u) => u.id)), groups = new Set(A.stacks.groups.map((g) => g.id));
for (const [s, n] of count(A.stacks.items.map((s) => s.id))) if (n > 1) out.push(`stack id ${s} used ${n} times`);
for (const s of A.stacks.items) {
  if (!groups.has(s.group)) out.push(`stack ${s.id}: unknown group ${s.group}`);
  (s.uses || []).forEach((u) => uses.has(u) || out.push(`stack ${s.id}: unknown use ${u}`));
  s.parts.forEach((p) => p.slug && !has(p.slug) && out.push(`stack ${s.id}: part ${p.slug} has no entry`));
  (s.levels || []).forEach((l) => {
    if (l.entry ? !has(l.entry) : l.stack && !A.stacks.items.some((x) => x.id === l.stack)) out.push(`stack ${s.id}: level "${l.name}" links to nothing`);
    if (!l.verdict || !l.text) out.push(`stack ${s.id}: level "${l.name}" needs a verdict and a text`);
  });
  refs((s.refs || []).filter((r) => typeof r === "number"), "stack " + s.id);
  for (const k of ["added", "updated"]) if (!date.test(s[k] || "")) out.push(`stack ${s.id}: ${k} is "${s[k]}", not YYYY-MM-DD`);
}
{
  const c = A.site.coaching, cats = new Set(A.categories.map((x) => x.id)), stackIds = new Set(A.stacks.items.map((x) => x.id));
  if (!["soon", "open", "full"].includes(c.status)) out.push(`coaching: unknown status ${c.status}`);
  if (c.status === "open" && !c.offers.some((o) => o.applyHref)) out.push("coaching: status is open but no offer has an applyHref");
  if (!c.angles.default) out.push("coaching: no default angle");
  for (const k of Object.keys(c.angles)) {
    const [kind, id] = k.includes(":") ? k.split(":") : ["slug", k];
    const ok = k === "default" || (kind === "slug" ? has(id) : kind === "cat" ? cats.has(id) : kind === "use" ? uses.has(id) : kind === "stack" && stackIds.has(id));
    if (!ok) out.push(`coaching: angle ${k} matches nothing`);
  }
}
A.support.sources.flatMap((s) => s.popular || []).forEach((p) => p.slug && !has(p.slug) && out.push(`support popular: ${p.slug} has no entry`));
for (const k of ["noDoseBySlug", "approvedWhere"]) for (const s of Object.keys(A.site[k] || {})) has(s) || out.push(`site.${k}: ${s} has no entry`);
for (const s of Object.keys((A.structures || {}).smiles || {})) has(s) || out.push(`structures: ${s} has no entry`);

/* PRODUCT.md states the size of the record in prose, and prose does not update itself: its entry
 * count read "about 170" long after the record had passed 200. Every figure it gives is checked
 * against the data here, at every mention, so the document cannot drift from the thing it describes
 * and its three statements of the same count cannot drift from each other. A figure dropped from the
 * document on purpose should be dropped from this list in the same change. */
const product = fs.readFileSync(path.join(root, "PRODUCT.md"), "utf8");
const typed = (t) => A.entries.filter((e) => e.type === t).length;
const n = (x) => x.toLocaleString("en-US");
for (const [what, re, truth] of [
  ["compound entries", /([\d,]+) compound entries/g, typed("compound")],
  ["guides", /([\d,]+) guides/g, typed("article")],
  ["references", /([\d,]+) PubMed-linked/g, Object.keys(A.references).length],
  ["stacks", /([\d,]+) stacks/g, A.stacks.items.length]
]) {
  const said = [...product.matchAll(re)].map((m) => Number(m[1].replace(/,/g, "")));
  if (!said.length) {
    out.push(`PRODUCT.md: no count of ${what} found, so this check is blind. Fix the pattern in ` +
      `tools/check.js, or drop ${what} from its list if the document no longer gives that figure.`);
    continue;
  }
  said.forEach((says, i) => says !== truth && out.push(
    `PRODUCT.md: says ${n(says)} ${what}${said.length > 1 ? ` (mention ${i + 1} of ${said.length})` : ""}, ` +
    `the data has ${n(truth)}`));
}

if (out.length) { console.error(out.join("\n") + `\n\n${out.length} problem(s).`); process.exit(1); }
console.log(`OK: ${A.entries.length} entries, ${Object.keys(A.references).length} references, ${A.stacks.items.length} stacks.`);

// The static entry pages and sitemap (tools/build.js) must match the data they were written from.
try { require("child_process").execFileSync(process.execPath, [path.join(__dirname, "build.js"), "--check"], { stdio: "inherit" }); } catch (_) { process.exit(1); }
