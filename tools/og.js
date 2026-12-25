/* Atlas Codex: draws the share images (the picture a link preview shows on Reddit, Discord, X, iMessage).
 *   node tools/og.js            draw any card that is missing or whose content changed
 *   node tools/og.js --all      redraw every card
 *   node tools/og.js bpc-157    draw only these (entry slugs, stack ids, or "site")
 *
 * One 1200×630 PNG per compound, guide, stack and comparison (js/versus.js), plus one for the site, written to img/og/. Each card is a small
 * HTML page in the site's own colours and fonts, photographed by headless Chrome (or Edge). Compound cards carry
 * the PubChem structure drawing where the entry names one, as the entry page does.
 *
 * Not run by tools/check.js, because it needs a browser. tools/build.js adds og:image to a page only when its card
 * exists, so a missing card means a plain text preview, never a broken one. A hash of each card's content is kept
 * in img/og/cards.json, so a rerun redraws only the cards whose text changed. Run it after adding an entry or
 * changing a name, class, status or plain-words line, then run node tools/build.js. */
const fs = require("fs"), vm = require("vm"), path = require("path"), os = require("os"), crypto = require("crypto");
const { execFileSync } = require("child_process");
const root = path.join(__dirname, "..");
const outDir = path.join(root, "img", "og");
const args = process.argv.slice(2);
const ALL = args.includes("--all");
const only = new Set(args.filter((a) => !a.startsWith("--")));

const order = [...fs.readFileSync(path.join(root, "js/load.js"), "utf8").match(/\[([^\]]+)\]/)[1].matchAll(/"([^"]+)"/g)]
  .map((m) => m[1]).filter((f) => f !== "app").map((f) => `js/${f}.js`);
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
for (const f of order) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const A = ctx.ATLAS, S = A.site;

const browser = [
  process.env.CHROME,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"
].find((p) => p && fs.existsSync(p));
if (!browser) { console.error("No Chrome, Chromium or Edge found. Set CHROME to its path."); process.exit(1); }

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const text = (s) => String(s ?? "").replace(/<sup[^>]*>.*?<\/sup>/gs, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const clip = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[,;:.\s]+$/, "") + "…");
const cat = (id) => (A.categories.find((c) => c.id === id) || { name: id }).name;
const TONE = { approved: "good", investigational: "weak", "research only": "bad", "never approved": "bad", banned: "bad",
  veterinary: "obs", compounded: "obs", supplement: "weak" };
const cap = (s) => String(s).charAt(0).toUpperCase() + String(s).slice(1);
const fontUrl = (f) => "file:///" + path.join(root, "fonts", f).replace(/\\/g, "/");
// Either a PubChem name or, where PubChem does not index the compound under its name, "cid:<n>".
const plate = (ref) => `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/${/^cid:\d+$/.test(ref) ? `cid/${ref.slice(4)}` : `name/${encodeURIComponent(ref)}`}/PNG?image_size=500x500`;
const mark = `<svg viewBox="0 0 32 32" width="100%" height="100%"><circle cx="16" cy="16" r="9.5" fill="none" stroke="#f0a02a" stroke-width="1.1"/><path d="M6.5 16h19M16 6.5c-4 3.2-4 15.8 0 19M16 6.5c4 3.2 4 15.8 0 19" fill="none" stroke="#f0a02a" stroke-width=".8"/></svg>`;

// Everything a card shows. The hash of this decides whether a card needs redrawing.
function cardsOf() {
  const cards = [];
  for (const e of A.entries) {
    if (e.type === "compound") {
      const P = (A.simple || {})[e.slug] || {};
      cards.push({ key: `compound-${e.slug}`, id: e.slug, kicker: cat(e.category), name: e.name, sub: e.class || "",
        status: e.status || "", line: clip(text(P.use || e.summary || ""), 150), pubchem: e.pubchem || "" });
    } else {
      cards.push({ key: `guide-${e.slug}`, id: e.slug, kicker: "Guide", name: e.name, sub: "", status: "",
        line: clip(text(e.summary || ""), 150), pubchem: "" });
    }
  }
  for (const x of (A.stacks && A.stacks.items) || []) {
    const parts = x.plate || (x.parts || []).map((p) => (A.entries.find((e) => e.slug === p.slug) || { name: p.slug }).name);
    cards.push({ key: `stack-${x.id}`, id: x.id, kicker: "Stack", name: x.name, sub: parts.join(" + "), status: "",
      line: clip(text(x.record || x.theory || ""), 150), pubchem: "" });
  }
  for (const [x, y] of A.versus || []) {
    const a = A.entries.find((e) => e.slug === x), b = A.entries.find((e) => e.slug === y);
    if (!a || !b) continue;
    cards.push({ key: `vs-${a.slug}-vs-${b.slug}`, id: `${a.slug}-vs-${b.slug}`, kicker: "Comparison", name: `${a.name} vs ${b.name}`,
      sub: "", status: "", line: "Uses, evidence, risks, doses and half-life, side by side from each compound's own record.", pubchem: "" });
  }
  cards.push({ key: "site", id: "site", kicker: "Reference library", name: S.title,
    sub: `${A.entries.filter((e) => e.type === "compound").length} peptides and research compounds`, status: "",
    line: "Risks, human trials, dosing and half-lives for each compound, written from primary sources.", pubchem: "" });
  return cards;
}

function html(c) {
  const m = c.name.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
  const main = m ? m[1] : c.name, aside = m ? m[2] : "";
  const tone = TONE[String(c.status).toLowerCase()] || "plain";
  const size = main.length > 34 ? 64 : main.length > 24 ? 78 : main.length > 14 ? 96 : 116;
  const art = c.pubchem
    ? `<div class="plate"><img src="${esc(plate(c.pubchem))}" alt="" onerror="this.parentNode.outerHTML=document.getElementById('mark').innerHTML"></div><template id="mark"><div class="mark">${mark}</div></template>`
    : `<div class="mark">${mark}</div>`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: "Plex"; src: url("${fontUrl("plex-sans-latin.woff2")}") format("woff2"); font-weight: 400 700; }
@font-face { font-family: "Plex"; src: url("${fontUrl("plex-sans-latin-ext.woff2")}") format("woff2"); font-weight: 400 700; unicode-range: U+0100-024F, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF; }
@font-face { font-family: "Plex"; src: url("${fontUrl("plex-sans-greek.woff2")}") format("woff2"); font-weight: 400 700; unicode-range: U+0370-0377, U+037A-037F, U+0384-038A, U+038C, U+038E-03A1, U+03A3-03FF; }
@font-face { font-family: "Mono"; src: url("${fontUrl("plex-mono-500-latin.woff2")}") format("woff2"); font-weight: 500; }
* { margin: 0; box-sizing: border-box; }
html, body { width: 1200px; height: 630px; overflow: hidden; }
body { background: #101114; color: #e8eaed; font-family: "Plex", sans-serif; display: grid; grid-template-columns: 1fr ${c.pubchem ? "430px" : "300px"}; gap: 56px; padding: 64px 72px; position: relative; }
body::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 10px; background: #f0a02a; }
.copy { display: flex; flex-direction: column; min-width: 0; height: 502px; overflow: hidden; }
.copy > * { flex-shrink: 0; }
.brand { font-weight: 600; font-size: 26px; letter-spacing: .22em; }
.brand b { color: #f0a02a; font-weight: 600; }
.kicker { margin-top: 44px; font-family: "Mono", monospace; font-size: 22px; letter-spacing: .08em; text-transform: uppercase; color: #969ba5; }
h1 { margin-top: 14px; font-size: ${size}px; line-height: 1.02; font-weight: 600; letter-spacing: -.02em; }
.aside { margin-top: 10px; font-size: 30px; color: #c6c9cf; }
.meta { margin-top: 22px; display: flex; gap: 16px; align-items: center; flex-wrap: wrap; font-size: 24px; color: #969ba5; }
.st { font-family: "Mono", monospace; font-size: 20px; padding: 5px 12px; border: 2px solid; border-radius: 4px; }
.good { color: #6fcf97; } .weak { color: #e0ac5e; } .bad { color: #ef8b8b; } .obs { color: #67b9c4; } .plain { color: #b9bdc5; }
.line { margin-top: auto; padding-top: 22px; font-size: 27px; line-height: 1.38; color: #d3d6db; display: -webkit-box; -webkit-line-clamp: ${c.name.length > 18 ? 2 : 3}; -webkit-box-orient: vertical; overflow: hidden; }
.foot { margin-top: 22px; white-space: nowrap; font-family: "Mono", monospace; font-size: 18px; color: #969ba5; letter-spacing: .04em; }
.foot b { color: #f0a02a; font-weight: 500; }
.plate { align-self: center; width: 430px; height: 430px; border-radius: 6px; overflow: hidden; background: #f5f5f5; display: grid; place-items: center; }
.plate img { width: 100%; height: 100%; object-fit: contain; }
.mark { align-self: center; width: 300px; height: 300px; opacity: .9; }
</style></head><body>
<div class="copy">
  <div class="brand">ATLAS <b>CODEX</b></div>
  <div class="kicker">${esc(c.kicker)}</div>
  <h1>${esc(main)}</h1>${aside ? `<div class="aside">${esc(aside)}</div>` : ""}
  ${c.sub || c.status ? `<div class="meta">${c.status ? `<span class="st ${tone}">${esc(cap(c.status))}</span>` : ""}${c.sub ? `<span>${esc(clip(c.sub, 70))}</span>` : ""}</div>` : ""}
  ${c.line ? `<p class="line">${esc(c.line)}</p>` : ""}
  <div class="foot">Evidence-graded reference · <b>atlascodex.org</b></div>
</div>
${art}
<script>
// Shrink the name, then drop the description, until everything fits on the card.
document.fonts.ready.then(() => {
  const copy = document.querySelector(".copy"), h1 = document.querySelector("h1"), line = document.querySelector(".line");
  const over = () => copy.scrollHeight > copy.clientHeight + 1 || h1.scrollWidth > h1.clientWidth + 1;
  let px = parseFloat(getComputedStyle(h1).fontSize);
  while (over() && px > 48) { px -= 4; h1.style.fontSize = px + "px"; }
  if (over() && line) line.style.webkitLineClamp = "1";
  if (over() && line) line.remove();
});
</script>
</body></html>`;
}

fs.mkdirSync(outDir, { recursive: true });
const indexFile = path.join(outDir, "cards.json");
const index = fs.existsSync(indexFile) ? JSON.parse(fs.readFileSync(indexFile, "utf8")) : {};
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "atlas-og-"));
const profile = path.join(tmp, "profile"); // its own profile, so a running browser is never touched
let drawn = 0, kept = 0, failed = [];
const cards = cardsOf();
for (const c of cards) {
  if (only.size && !only.has(c.id) && !only.has(c.key)) continue;
  const hash = crypto.createHash("sha1").update(JSON.stringify(c)).digest("hex").slice(0, 12);
  const out = path.join(outDir, `${c.key}.png`);
  if (!ALL && !only.size && index[c.key] === hash && fs.existsSync(out)) { kept++; continue; }
  const page = path.join(tmp, `${c.key}.html`);
  fs.writeFileSync(page, html(c));
  try {
    execFileSync(browser, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run", "--no-default-browser-check",
      `--user-data-dir=${profile}`, "--window-size=1200,630", "--force-device-scale-factor=1", "--virtual-time-budget=8000",
      `--screenshot=${out}`, "file:///" + page.replace(/\\/g, "/")], { stdio: "ignore", timeout: 60000 });
    if (!fs.existsSync(out) || fs.statSync(out).size < 2000) throw new Error("no image written");
    index[c.key] = hash; drawn++;
    if (drawn % 20 === 0) console.log(`  ${drawn} drawn…`);
  } catch (err) { failed.push(`${c.key}: ${err.message.split("\n")[0]}`); }
}
// Cards for entries or stacks that no longer exist.
const live = new Set(cards.map((c) => c.key));
let removed = 0;
for (const f of fs.readdirSync(outDir)) {
  const key = f.replace(/\.png$/, "");
  if (f.endsWith(".png") && !live.has(key)) { fs.unlinkSync(path.join(outDir, f)); delete index[key]; removed++; }
}
fs.writeFileSync(indexFile, JSON.stringify(Object.fromEntries(Object.entries(index).sort()), null, 1) + "\n");
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`Drew ${drawn} card(s), kept ${kept}, removed ${removed}.${failed.length ? `\nFailed:\n  ${failed.join("\n  ")}` : ""}`);
if (failed.length) process.exit(1);
