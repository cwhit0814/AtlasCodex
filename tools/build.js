/* Atlas Codex: writes a static page for every entry, plus sitemap.xml and robots.txt.
 *   node tools/build.js          write the pages
 *   node tools/build.js --check  change nothing; fail if any page is missing or out of date (tools/check.js runs this)
 *
 * Why: entry.html?slug=… is one page whose content is drawn by JavaScript, so every compound shared one title and
 * one description, and search engines and link previews saw the same page 244 times. Each entry now has its own
 * address (compound/<slug>/, guide/<slug>/) whose HTML carries its own title, description, canonical address,
 * preview tags, structured data and a readable text copy of the entry. The browser still draws the full entry from
 * the data files over that copy, exactly as before. entry.html?slug=… forwards to the new address.
 *
 * Run it after any change to an entry's name, summary, risks, trials or dates, and commit what it writes.
 * Absolute addresses (canonical, og:url, the sitemap) need site.url in js/data.js; until it is set they are left
 * out and the sitemap is not written, because a sitemap on the wrong domain is worse than none. */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
const CHECK = process.argv.includes("--check");

const order = [...fs.readFileSync(path.join(root, "js/load.js"), "utf8").match(/\[([^\]]+)\]/)[1].matchAll(/"([^"]+)"/g)]
  .map((m) => m[1]).filter((f) => f !== "app").map((f) => `js/${f}.js`);
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
for (const f of order) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const A = ctx.ATLAS, S = A.site;

const SITE = String(S.url || "").replace(/\/?$/, "/");
const hasUrl = /^https?:\/\/[^/]+/.test(S.url || "");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// Entry prose may carry HTML (links, citations). The text copy is plain: tags out, entities kept, spaces folded.
const text = (s) => String(s ?? "").replace(/<sup[^>]*>.*?<\/sup>/gs, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const clip = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[,;:.\s]+$/, "") + "…");
const dirOf = (e) => (e.type === "compound" ? "compound" : "guide");
const rel = (e) => `${dirOf(e)}/${encodeURIComponent(e.slug)}/`;
const cat = (id) => (A.categories.find((c) => c.id === id) || { name: id }).name;
const bySlug = (s) => A.entries.find((e) => e.slug === s);

function titleOf(e) {
  return e.type === "compound" ? `${e.name}: risks, evidence and dosing record · ${S.title}` : `${e.name} · ${S.title}`;
}

// The readable copy inside <main>. The app replaces it on load; crawlers and previews that run no script read it.
function body(e) {
  const out = [`<article class="wrap prerender">`, `<h1>${esc(e.name)}</h1>`];
  if (e.aliases && e.aliases.length) out.push(`<p>Also known as ${esc(e.aliases.join(", "))}.</p>`);
  const facts = [e.class, e.status, cat(e.category)].filter(Boolean);
  if (facts.length) out.push(`<p>${esc(facts.join(" · "))}</p>`);
  if (e.summary) out.push(`<p>${esc(text(e.summary))}</p>`);
  if (e.type === "compound") {
    if (e.names) out.push(`<h2>Names and origin</h2><p>${esc(text(e.names))}</p>`);
    if (e.risks && e.risks.length) {
      out.push(`<h2>Risks</h2><ul>`);
      for (const r of e.risks) out.push(`<li><strong>${esc(text(r.system))}</strong>: ${esc(text(r.level))} risk, evidence ${esc(text(r.evidence))}. ${esc(text(r.text))}</li>`);
      out.push(`</ul>`);
    }
    if (e.activity && e.activity.length) {
      out.push(`<h2>Mechanism and receptor activity</h2><ul>`);
      for (const a of e.activity) out.push(`<li><strong>${esc(text(a.title))}</strong>: ${esc(text(a.summary))}</li>`);
      out.push(`</ul>`);
    }
    out.push(`<h2>Human clinical record</h2>`);
    if (e.trials && e.trials.length) {
      out.push(`<ul>`);
      for (const t of e.trials) out.push(`<li><strong>${esc(text(t.title))}</strong> (${esc(t.evidence)}). ${esc(text(t.body))}</li>`);
      out.push(`</ul>`);
    } else out.push(`<p>${esc(text(e.noTrials || "No human clinical trials are recorded."))}</p>`);
  } else {
    for (const s of e.sections || []) out.push(`<h2>${esc(text(s.heading))}</h2><p>${esc(text(s.body))}</p>`);
  }
  const related = (e.related || []).map(bySlug).filter(Boolean);
  if (related.length) out.push(`<h2>Related</h2><ul>${related.map((r) => `<li><a href="${rel(r)}">${esc(r.name)}</a></li>`).join("")}</ul>`);
  out.push(`<p>${esc(S.disclaimer)}</p>`, `</article>`);
  return out.join("\n    ");
}

function head(e) {
  const desc = clip(text(e.summary || e.name), 158);
  const url = hasUrl ? SITE + rel(e) : "";
  const ld = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: e.name,
    description: desc,
    ...(url ? { url } : {}),
    datePublished: e.added,
    dateModified: e.updated,
    isPartOf: { "@type": "WebSite", name: S.title, ...(hasUrl ? { url: SITE } : {}) },
    ...(e.type === "compound" ? { about: { "@type": "Drug", name: e.name, ...(e.aliases && e.aliases.length ? { alternateName: e.aliases } : {}) } } : {})
  };
  return [
    `<title>${esc(titleOf(e))}</title>`,
    `<meta name="description" content="${esc(desc)}">`,
    url && `<link rel="canonical" href="${esc(url)}">`,
    `<meta property="og:type" content="article">`,
    `<meta property="og:site_name" content="${esc(S.title)}">`,
    `<meta property="og:title" content="${esc(e.name)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    url && `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="article:modified_time" content="${esc(e.updated)}">`,
    `<meta name="twitter:card" content="summary">`,
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`
  ].filter(Boolean).join("\n  ");
}

const template = fs.readFileSync(path.join(root, "entry.html"), "utf8").replace(/\r\n/g, "\n");
function page(e) {
  const swap = (s, from, to) => { if (!from.test(s)) throw new Error(`entry.html no longer has ${from}; update tools/build.js`); return s.replace(from, typeof to === "function" ? to : () => to); };
  let h = template;
  h = swap(h, /<meta charset="utf-8">/, `<meta charset="utf-8">\n  <base href="../../">`);
  h = swap(h, /<title>[^<]*<\/title>\n\s*<meta name="description"[^>]*>/, head(e));
  h = swap(h, /<body data-page="entry">/, `<body data-page="entry" data-slug="${esc(e.slug)}">`);
  h = swap(h, /<main id="entry"([^>]*)><\/main>/, (m, attrs) => `<main id="entry"${attrs}>\n    ${body(e)}\n  </main>`);
  return `<!-- Written by tools/build.js from the data files. Edit the data, then run node tools/build.js. -->\n` + h;
}

// Everything the build owns, path → content.
const files = new Map();
for (const e of A.entries) files.set(path.join(dirOf(e), e.slug, "index.html"), page(e));
const top = ["index.html", "codex.html", "archive.html", "stacks.html", "compare.html", "about.html", "coaching.html", "credits.html", "support.html"];
files.set("robots.txt", `User-agent: *\nAllow: /\n${hasUrl ? `\nSitemap: ${SITE}sitemap.xml\n` : ""}`);
if (hasUrl) {
  const latest = A.entries.map((e) => e.updated).sort().pop();
  const url = (loc, mod) => `  <url><loc>${esc(loc)}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ""}</url>`;
  files.set("sitemap.xml", [`<?xml version="1.0" encoding="UTF-8"?>`, `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...top.map((p) => url(p === "index.html" ? SITE : SITE + p, p === "index.html" || p === "codex.html" || p === "archive.html" ? latest : "")),
    ...A.entries.map((e) => url(SITE + rel(e), e.updated)), `</urlset>`, ``].join("\n"));
}

// Entry folders left behind by a renamed or removed slug.
const stale = [];
for (const d of ["compound", "guide"]) {
  const dir = path.join(root, d);
  if (!fs.existsSync(dir)) continue;
  for (const s of fs.readdirSync(dir)) if (!files.has(path.join(d, s, "index.html"))) stale.push(path.join(d, s));
}
if (!hasUrl && fs.existsSync(path.join(root, "sitemap.xml"))) stale.push("sitemap.xml");

const norm = (s) => s.replace(/\r\n/g, "\n");
const changed = [...files].filter(([p, c]) => { const f = path.join(root, p); return !fs.existsSync(f) || norm(fs.readFileSync(f, "utf8")) !== c; }).map(([p]) => p);

if (CHECK) {
  if (changed.length || stale.length) {
    console.error(`Static pages are out of date (${changed.length} to write, ${stale.length} to remove). Run: node tools/build.js`);
    [...changed, ...stale].slice(0, 10).forEach((p) => console.error("  " + p));
    process.exit(1);
  }
  console.log(`Static pages: ${A.entries.length} up to date${hasUrl ? ", sitemap included" : "; no sitemap until site.url is set"}.`);
} else {
  for (const p of changed) { fs.mkdirSync(path.dirname(path.join(root, p)), { recursive: true }); fs.writeFileSync(path.join(root, p), files.get(p)); }
  for (const p of stale) fs.rmSync(path.join(root, p), { recursive: true, force: true });
  console.log(`Wrote ${changed.length} file(s), removed ${stale.length}. ${A.entries.length} entry pages.${hasUrl ? "" : " No sitemap or canonical addresses: set site.url in js/data.js."}`);
}
