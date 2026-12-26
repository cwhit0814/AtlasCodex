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
const norm0 = (s) => s.replace(/\r\n/g, "\n");

const order = [...fs.readFileSync(path.join(root, "js/load.js"), "utf8").match(/\[([^\]]+)\]/)[1].matchAll(/"([^"]+)"/g)]
  .map((m) => m[1]).filter((f) => f !== "app").map((f) => `js/${f}.js`);
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
for (const f of order) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const A = ctx.ATLAS, S = A.site;
// Members-only reported doses (site.accounts): while the gate is on, static copies leave them out entirely,
// so search engines and readers see the same page and nothing gated sits in the HTML.
const GATED_REPORTED = !!(S.accounts && S.accounts.enabled && (S.accounts.gate || []).includes("reported-dosing"));
const reportedOf = (d) => (GATED_REPORTED ? [] : (d && d.reported) || []);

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

// Titles follow how people search for a compound (its dose, how long it lasts, what it does to you). The same
// title is set by js/app.js when the page draws, so search engines see one title either way.
function titleOf(e) {
  return e.type === "compound" ? `${e.name}: dosage, half-life and side effects · ${S.title}` : `${e.name} · ${S.title}`;
}
const CONF = { wide: "widely reported", some: "some reports", thin: "thinly reported", none: "no human use on record" };
const STK = (A.stacks && A.stacks.items) || [];
const stackRel = (x) => `stack/${encodeURIComponent(x.id)}/`;
/* Share images, drawn by tools/og.js into img/og/<key>.png. A page names its card only when the card exists and
 * site.url is set (previews need an absolute address); without one it falls back to a plain text preview. */
const ogKey = (e) => `${e.type === "compound" ? "compound" : "guide"}-${e.slug}`;
const ogTags = (key, alt) => {
  if (!hasUrl || !fs.existsSync(path.join(root, "img", "og", key + ".png"))) return [`<meta name="twitter:card" content="summary">`];
  const src = `${SITE}img/og/${key}.png`;
  return [`<meta property="og:image" content="${esc(src)}">`, `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`, `<meta property="og:image:alt" content="${esc(alt)}">`,
    `<meta name="twitter:card" content="summary_large_image">`];
};
const rows = (list) => `<ul>${list.map(([k, v]) => `<li><strong>${esc(text(k))}</strong>: ${esc(text(v))}</li>`).join("")}</ul>`;

// The readable copy inside <main>. The app replaces it on load; crawlers and previews that run no script read it.
function body(e) {
  const out = [`<article class="wrap prerender">`, `<h1>${esc(e.name)}</h1>`];
  if (e.aliases && e.aliases.length) out.push(`<p>Also known as ${esc(e.aliases.join(", "))}.</p>`);
  const facts = [e.class, e.status, cat(e.category)].filter(Boolean);
  if (facts.length) out.push(`<p>${esc(facts.join(" · "))}</p>`);
  if (e.summary) out.push(`<p>${esc(text(e.summary))}</p>`);
  // The simple view's plain lines (js/simple.js), each claim with its grade, as the page opens on them.
  const P = (A.simple || {})[e.slug];
  if (P) {
    out.push(`<h2>In plain words</h2>`);
    if (P.use) out.push(`<p>${esc(text(P.use))}</p>`);
    if ((P.gives || []).length) out.push(`<h3>What the record shows</h3><ul>${P.gives.map(([t, ev]) => `<li>${esc(text(t))} (evidence: ${esc(ev)})</li>`).join("")}</ul>`);
    if ((P.wont || []).length) out.push(`<h3>What it won't do</h3><ul>${P.wont.map((w) => `<li>${esc(text(w))}</li>`).join("")}</ul>`);
  }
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
    // Dosing: the label or trial record first, then what named sources report, attributed and graded, never merged.
    const d = (A.dosing || {})[e.slug];
    out.push(`<h2>Dosing</h2>`);
    if (d && (d.rows || []).length) out.push(`<p>${esc(text(d.source || "Studied or approved"))} (evidence: ${esc(d.evidence || "")}).</p>`, rows(d.rows));
    else out.push(`<p>No established human dose. ${esc(text((S.noDoseBySlug || {})[e.slug] || (S.noDose || {})[e.status] || (S.noDose || {}).default || ""))}</p>`);
    for (const b of reportedOf(d)) {
      const src = (b.source || {}).name || "Reported use";
      out.push(`<h3>Reported use: ${esc(src)} (${esc(CONF[b.confidence] || "thinly reported")})</h3>`);
      if ((b.rows || []).length) out.push(rows(b.rows));
    }
    if (reportedOf(d).length) out.push(`<p>Amounts people say they take, not amounts anyone has tested. A record of practice, not a recommendation.</p>`);
    if (e.pk && (e.pk.rows || []).length) out.push(`<h2>Pharmacokinetics</h2>`, rows(e.pk.rows));
    const mon = (A.monitoring || {})[e.slug];
    if (mon && ((mon.markers || []).length || (mon.watch || []).length)) {
      out.push(`<h2>Monitoring</h2>`);
      if ((mon.markers || []).length) out.push(rows(mon.markers));
      if ((mon.watch || []).length) out.push(`<h3>Warning signs</h3><ul>${mon.watch.map((w) => `<li>${esc(text(w))}</li>`).join("")}</ul>`);
    }
    const inStacks = STK.filter((x) => (x.parts || []).some((p) => p.slug === e.slug));
    const vsOf = (A.versus || []).filter((p) => p.includes(e.slug)).map(([x, y]) => [bySlug(x), bySlug(y)]).filter(([x, y]) => x && y);
    if (vsOf.length) out.push(`<h2>Compared with</h2><ul>${vsOf.map(([x, y]) => `<li><a href="vs/${encodeURIComponent(x.slug + "-vs-" + y.slug)}/">${esc(x.name)} vs ${esc(y.name)}</a></li>`).join("")}</ul>`);
    if (inStacks.length) out.push(`<h2>In stacks</h2><ul>${inStacks.map((x) => `<li><a href="${stackRel(x)}">${esc(x.name)}</a></li>`).join("")}</ul>`);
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
  // Breadcrumbs need absolute addresses, so they wait for site.url like the canonical does.
  const crumbs = url && {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Codex", item: SITE + "codex.html" },
      { "@type": "ListItem", position: 2, name: cat(e.category), item: SITE + "codex.html?cat=" + encodeURIComponent(e.category) },
      { "@type": "ListItem", position: 3, name: e.name, item: url }
    ]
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
    ...ogTags(ogKey(e), `${e.name} in the Atlas Codex`),
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`,
    crumbs && `<script type="application/ld+json">${JSON.stringify(crumbs).replace(/</g, "\\u003c")}</script>`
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

/* Stacks: each gets its own address (stack/<id>/) with its own title, description and a readable copy, as the
 * entries do. stack.html?id=… forwards to it. */
const stackTpl = fs.readFileSync(path.join(root, "stack.html"), "utf8").replace(/\r\n/g, "\n");
const groupOf = (id) => ((A.stacks && A.stacks.groups) || []).find((g) => g.id === id) || { name: "", note: "" };
function stackPage(x) {
  const swap = (h, from, to) => { if (!from.test(h)) throw new Error(`stack.html no longer has ${from}; update tools/build.js`); return h.replace(from, () => to); };
  const desc = clip(text(x.record || x.theory || x.name), 158);
  const url = hasUrl ? SITE + stackRel(x) : "";
  const g = groupOf(x.group);
  const b = [`<article class="wrap prerender">`, `<h1>${esc(x.name)}</h1>`];
  if (x.aka) b.push(`<p>Also known as ${esc(x.aka)}.</p>`);
  if (g.name) b.push(`<p>${esc(g.name)}. ${esc(text(g.note))}</p>`);
  b.push(`<h2>The parts</h2><ul>${(x.parts || []).map((p) => { const e = bySlug(p.slug); return `<li>${e ? `<a href="${rel(e)}">${esc(e.name)}</a>` : esc(p.slug)}: ${esc(text(p.role))}${p.ev ? ` (evidence: ${esc(p.ev)})` : ""}</li>`; }).join("")}</ul>`);
  if (x.theory) b.push(`<h2>The theory</h2><p>${esc(text(x.theory))}</p>`);
  if ((x.levels || []).length) b.push(`<h2>The levels</h2><ol>${x.levels.map((l) => { const e = l.entry && bySlug(l.entry), t = l.stack && STK.find((s) => s.id === l.stack), nm = esc(l.name); return `<li>${l.n ? `Level ${esc(l.n)}. ` : ""}${e || t ? `<a href="${e ? rel(e) : stackRel(t)}">${nm}</a>` : nm}. ${esc(l.verdict)}. ${esc(text(l.text))}</li>`; }).join("")}</ol>`);
  if (x.record) b.push(`<h2>The record</h2><p>${esc(text(x.record))}</p>`);
  if (x.studied) b.push(`<h2>Dosing in trials</h2><p>${esc(text(x.studied))}</p>`);
  if ((x.watch || []).length) b.push(`<h2>What to watch</h2><ul>${x.watch.map((w) => `<li>${esc(text(w))}</li>`).join("")}</ul>`);
  if (x.note) b.push(`<p>${esc(text(x.note))}</p>`);
  b.push(`<p>A stack in the codex describes the record. It is not a recommendation to run it.</p>`, `<p>${esc(S.disclaimer)}</p>`, `</article>`);
  let h = stackTpl;
  h = swap(h, /<meta charset="utf-8">/, `<meta charset="utf-8">\n  <base href="../../">`);
  h = swap(h, /<title>[^<]*<\/title>\n\s*<meta name="description"[^>]*>/, [
    `<title>${esc(x.name)} · Stacks · ${esc(S.title)}</title>`,
    `<meta name="description" content="${esc(desc)}">`,
    url && `<link rel="canonical" href="${esc(url)}">`,
    `<meta property="og:type" content="article">`, `<meta property="og:site_name" content="${esc(S.title)}">`,
    `<meta property="og:title" content="${esc(x.name)}">`, `<meta property="og:description" content="${esc(desc)}">`,
    url && `<meta property="og:url" content="${esc(url)}">`, ...ogTags(`stack-${x.id}`, `${x.name}, a stack in the Atlas Codex`)
  ].filter(Boolean).join("\n  "));
  h = swap(h, /<body data-page="stack">/, `<body data-page="stack" data-stack="${esc(x.id)}">`);
  if (!/<main id="stack"([^>]*)><\/main>/.test(h)) throw new Error("stack.html no longer has its empty main; update tools/build.js");
  h = h.replace(/<main id="stack"([^>]*)><\/main>/, (m, attrs) => `<main id="stack"${attrs}>\n    ${b.join("\n    ")}\n  </main>`);
  return `<!-- Written by tools/build.js from the data files. Edit the data, then run node tools/build.js. -->\n` + h;
}
for (const x of STK) files.set(path.join("stack", x.id, "index.html"), stackPage(x));

/* "X vs Y": one page per pair in js/versus.js, at vs/<a>-vs-<b>/, plus vs/ listing them all. Every line on a
 * comparison page is taken from one of the two entries, set in two columns; the page never says which is better.
 * The pages are static: the app draws only the header and footer around them. */
const VS = (A.versus || []).map(([a, b]) => [bySlug(a), bySlug(b)]).filter(([a, b]) => a && b);
const vsSlug = (a, b) => `${a.slug}-vs-${b.slug}`;
const vsRel = (a, b) => `vs/${encodeURIComponent(vsSlug(a, b))}/`;
const EVL = { "human rct": ["Human RCT", "t-good"], established: ["Established", "t-good"], "human obs": ["Human observational", "t-obs"],
  animal: ["Animal", "t-weak"], "in vitro": ["In vitro", "t-weak"], anecdotal: ["Anecdotal", "t-weak"], contested: ["Contested", "t-weak"], unknown: ["Unknown", "t-plain"] };
const STL = { approved: "t-good", investigational: "t-weak", "research only": "t-bad", discontinued: "t-plain", veterinary: "t-obs",
  "never approved": "t-bad", banned: "t-solid-bad", supplement: "t-weak", compounded: "t-obs", cosmetic: "t-plain", device: "t-plain" };
const LKL = { rx: "t-good", otc: "t-good", controlled: "t-obs", supplement: "t-weak", cosmetic: "t-plain", unapproved: "t-bad", prohibited: "t-solid-bad",
  vet: "t-obs", "sport-banned": "t-solid-bad", "sport-in-comp": "t-bad", "sport-monitored": "t-weak", "sport-allowed": "t-good" };
const evB = (ev) => { const [l, c] = EVL[ev] || [ev, "t-plain"]; return `<span class="ev ${c}">${esc(l)}</span>`; };
const stB = (st) => `<span class="st ${STL[String(st).toLowerCase()] || "t-plain"}">${esc(String(st).charAt(0).toUpperCase() + String(st).slice(1))}</span>`;
const pkRow = (e, re) => ((e.pk && e.pk.rows) || []).find(([k]) => re.test(k));
const LVL = { high: 3, moderate: 2, low: 1, unknown: 0 };
function vsCol(e, part) {
  const P = (A.simple || {})[e.slug] || {};
  const d = (A.dosing || {})[e.slug];
  const none = `<p class="muted">Nothing on record.</p>`;
  if (part === "glance") {
    const half = pkRow(e, /half/i), route = pkRow(e, /^route/i);
    const rep = !half && ((A.pkReported || {})[e.slug] || [])[0];
    const r = [["Status", stB(e.status)], ["Class", esc(text(e.class || ""))], ["Filed under", esc(cat(e.category))],
      ["Route", route ? esc(text(route[1])) : "Not recorded"],
      ["Half-life", half ? esc(text(half[1])) : rep && rep.rows && rep.rows[0] ? `Not measured. Reported: ${esc(text(rep.rows[0][1]))} (${esc(rep.source.name)})` : "Not measured"],
      ["Human trials on file", String((e.trials || []).length)],
      ["Established dose", d && (d.rows || []).length ? esc(text(d.source || "On a label or trial")) : "None"]];
    return `<table class="table"><tbody>${r.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("")}</tbody></table>`;
  }
  if (part === "use") return P.use ? `<p>${esc(text(P.use))}</p>` : `<p>${esc(clip(text(e.summary || ""), 220))}</p>`;
  if (part === "shows") return (P.gives || []).length ? `<ul class="vs-list">${P.gives.map(([t, ev]) => `<li>${esc(text(t))} ${evB(ev)}</li>`).join("")}</ul>` : none;
  if (part === "wont") return (P.wont || []).length ? `<ul class="vs-list">${P.wont.map((w) => `<li>${esc(text(w))}</li>`).join("")}</ul>` : none;
  if (part === "risks") {
    const rs = [...(e.risks || [])].filter((r) => LVL[r.level] >= 2).sort((x, y) => LVL[y.level] - LVL[x.level]).slice(0, 6);
    return rs.length ? `<ul class="vs-list">${rs.map((r) => `<li><strong>${esc(text(r.system))}</strong>, ${esc(r.level)} risk: ${esc(text(r.text))} ${evB(r.evidence)}</li>`).join("")}</ul>` : `<p class="muted">No high or moderate risk on record.</p>`;
  }
  if (part === "dose") {
    const out = [];
    if (d && (d.rows || []).length) out.push(`<p class="vs-src">${esc(text(d.source || "Label or trial"))} ${evB(d.evidence || "established")}</p><table class="table"><tbody>${d.rows.slice(0, 3).map(([k, v]) => `<tr><th scope="row">${esc(text(k))}</th><td>${esc(text(v))}</td></tr>`).join("")}</tbody></table>`);
    else out.push(`<p>No established human dose.</p>`);
    for (const b of reportedOf(d).slice(0, 1)) out.push(`<p class="vs-src">Reported use: ${esc((b.source || {}).name || "")} (${esc(CONF[b.confidence] || "thinly reported")})</p><table class="table"><tbody>${(b.rows || []).slice(0, 3).map(([k, v]) => `<tr><th scope="row">${esc(text(k))}</th><td>${esc(text(v))}</td></tr>`).join("")}</tbody></table>`);
    return out.join("");
  }
  if (part === "legal") {
    const L = ((A.legal || {})[e.slug] || []).filter((r) => r.where === "US" || r.where === "WADA");
    return L.length ? `<table class="table"><tbody>${L.map((r) => `<tr><th scope="row">${r.where === "WADA" ? "Sport (WADA)" : "United States"}</th><td><span class="st ${LKL[r.kind] || "t-plain"}">${esc(r.status)}</span></td></tr>`).join("")}</tbody></table>` : `<p class="muted">Not recorded.</p>`;
  }
  if (part === "watch") {
    const mon = (A.monitoring || {})[e.slug];
    return mon && (mon.markers || []).length ? `<ul class="vs-list">${mon.markers.map(([k]) => `<li>${esc(text(k))}</li>`).join("")}</ul>` : none;
  }
  return "";
}
const vsTpl = fs.readFileSync(path.join(root, "stack.html"), "utf8").replace(/\r\n/g, "\n");
function vsHead(title, desc, url, key, alt) {
  return [`<title>${esc(title)}</title>`, `<meta name="description" content="${esc(desc)}">`, url && `<link rel="canonical" href="${esc(url)}">`,
    `<meta property="og:type" content="article">`, `<meta property="og:site_name" content="${esc(S.title)}">`,
    `<meta property="og:title" content="${esc(title.replace(/ · .*$/, ""))}">`, `<meta property="og:description" content="${esc(desc)}">`,
    url && `<meta property="og:url" content="${esc(url)}">`, ...ogTags(key, alt)].filter(Boolean).join("\n  ");
}
function vsShell(head, main) {
  let h = vsTpl;
  const swap = (from, to) => { if (!from.test(h)) throw new Error(`stack.html no longer has ${from}; update tools/build.js`); h = h.replace(from, () => to); };
  swap(/<meta charset="utf-8">/, `<meta charset="utf-8">\n  <base href="${main.depth}">`);
  swap(/<title>[^<]*<\/title>\n\s*<meta name="description"[^>]*>/, head);
  swap(/<body data-page="stack">/, `<body data-page="versus">`);
  swap(/<main id="stack"([^>]*)><\/main>/, `<main id="versus"$1>\n    ${main.html}\n  </main>`);
  return `<!-- Written by tools/build.js from the data files. Edit the data, then run node tools/build.js. -->\n` + h;
}
const vsSec = (title, note, a, b, part) => `<section class="wrap spread entry-sec"><div class="side"><h2>${esc(title)}</h2>${note ? `<p class="note">${note}</p>` : ""}</div>
      <div class="main vs-cols"><div><h3 class="vs-name">${esc(a.name)}</h3>${vsCol(a, part)}</div><div><h3 class="vs-name">${esc(b.name)}</h3>${vsCol(b, part)}</div></div></section>`;
function vsPage(a, b) {
  const title = `${a.name} vs ${b.name}: dosage, half-life and side effects compared · ${S.title}`;
  const desc = clip(`${a.name} and ${b.name} side by side: what each is used for, what the human record shows, risks, label and reported doses, half-life and legal status, every claim graded by its evidence.`, 158);
  const url = hasUrl ? SITE + vsRel(a, b) : "";
  const both = STK.filter((x) => [a, b].every((e) => (x.parts || []).some((p) => p.slug === e.slug)));
  const others = VS.filter(([x, y]) => (x === a || y === a || x === b || y === b) && !(x === a && y === b));
  const body = [
    `<header class="wrap spread page-title"><div class="side"><p>Two records set side by side. Every line comes from the compound's own entry; neither is ranked above the other.</p></div><div class="main"><h1>${esc(a.name)} <span class="vs-vs">vs</span> ${esc(b.name)}</h1></div></header>`,
    vsSec("At a glance", "", a, b, "glance"),
    vsSec("What it is used for", "", a, b, "use"),
    vsSec("What the record shows", "Each claim with the grade of its evidence.", a, b, "shows"),
    vsSec("What it won't do", "", a, b, "wont"),
    vsSec("Main risks", "High and moderate risks on record, with the grade of the evidence for each.", a, b, "risks"),
    vsSec("Dosing on record", "The label or trial dose first, then the leading reported source. Reported amounts are what people say they take, not amounts anyone has tested.", a, b, "dose"),
    vsSec("Legal status", "In the United States and in tested sport. Each entry has the full table.", a, b, "legal"),
    vsSec("What to monitor", "", a, b, "watch"),
    `<section class="wrap spread entry-sec"><div class="side"><h2>Read further</h2></div><div class="main"><ul class="vs-list">
      <li><a class="link" href="${rel(a)}">The full record for ${esc(a.name)}</a></li><li><a class="link" href="${rel(b)}">The full record for ${esc(b.name)}</a></li>
      ${both.map((x) => `<li><a class="link" href="${stackRel(x)}">${esc(x.name)}</a>: the two as a stack</li>`).join("")}
      ${others.length ? others.map(([x, y]) => `<li><a class="link" href="${vsRel(x, y)}">${esc(x.name)} vs ${esc(y.name)}</a></li>`).join("") : ""}
      <li><a class="link" href="vs/">Every comparison</a></li></ul>
      <p class="muted" style="margin-top:1.5rem">${esc(S.disclaimer)}</p></div></section>`
  ].join("\n    ");
  return vsShell(vsHead(title, desc, url, `vs-${vsSlug(a, b)}`, `${a.name} vs ${b.name} in the Atlas Codex`), { depth: "../../", html: body });
}
for (const [a, b] of VS) files.set(path.join("vs", vsSlug(a, b), "index.html"), vsPage(a, b));
if (VS.length) {
  const groups = {};
  for (const [a, b] of VS) (groups[cat(a.category)] = groups[cat(a.category)] || []).push([a, b]);
  const list = Object.entries(groups).map(([g, ps]) => `<section class="wrap spread entry-sec"><div class="side"><h2>${esc(g)}</h2></div><div class="main"><ul class="vs-list">${ps.map(([a, b]) => `<li><a class="link" href="${vsRel(a, b)}">${esc(a.name)} vs ${esc(b.name)}</a></li>`).join("")}</ul></div></section>`).join("\n    ");
  const html = `<header class="wrap spread page-title"><div class="side"><p>Pairs people weigh against each other, set side by side from their own records. Neither side is ranked.</p></div><div class="main"><h1>Comparisons</h1></div></header>\n    ${list}`;
  files.set(path.join("vs", "index.html"), vsShell(vsHead(`Comparisons: compound vs compound · ${S.title}`, `${VS.length} side-by-side comparisons of peptides and research compounds: uses, evidence, risks, doses and half-lives from each compound's own record.`, hasUrl ? SITE + "vs/" : "", "site", "Atlas Codex comparisons"), { depth: "../", html }));
}

/* The list pages draw their lists by script. A plain list of links sits in each list's place until then, so a
 * crawler that runs no script still reaches every entry and stack from them. The app replaces it on load. */
const plainLinks = (items) => `\n          <ul class="prerender">${items.map(([href, name]) => `<li><a href="${href}">${esc(name)}</a></li>`).join("")}</ul>\n        `;
const byName = (a, b) => a.name.localeCompare(b.name);
const listed = (file, re, items) => {
  const h = fs.readFileSync(path.join(root, file), "utf8").replace(/\r\n/g, "\n");
  if (!re.test(h)) throw new Error(`${file} no longer has ${re}; update tools/build.js`);
  files.set(file, h.replace(re, (m, open) => open + plainLinks(items) + "</div>"));
};
const entryLinks = [...A.entries].sort(byName).map((e) => [rel(e), e.name]);
listed("codex.html", /(<div class="bands" id="codex-list">)[\s\S]*?<\/div>/, entryLinks);
listed("archive.html", /(<div class="main" id="archive-list">)[\s\S]*?<\/div>/, entryLinks);
/* The log page lists the same records newest first; the plain list keeps that order for crawlers. */
const recentLinks = [...A.entries].sort((a, b) => (b.updated || "").localeCompare(a.updated || "") || byName(a, b)).map((e) => [rel(e), e.name]);
listed("updates.html", /(<div class="main" id="updates-list">)[\s\S]*?<\/div>/, recentLinks);
listed("stacks.html", /(<div id="stack-list">)[\s\S]*?<\/div>/, [...STK].sort(byName).map((x) => [stackRel(x), x.name]));
const top = ["index.html", "codex.html", "archive.html", "updates.html", "stacks.html", "compare.html", "about.html", "coaching.html", "credits.html", "support.html"];
/* The site pages are written by hand; the build keeps one canonical address in each, right after its description,
 * once site.url is set. A page the build already rewrote above (the list pages) is patched in that copy. */
if (hasUrl) for (const p of top) {
  const h = files.has(p) ? files.get(p) : fs.readFileSync(path.join(root, p), "utf8").replace(/\r\n/g, "\n");
  const pageUrl = p === "index.html" ? SITE : SITE + p;
  const title = ((h.match(/<title>([^<]*)<\/title>/) || [])[1] || S.title).trim();
  const desc = ((h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  // Canonical and preview tags, kept as one block the build owns and rewrites.
  const link = [`<link rel="canonical" href="${esc(pageUrl)}">`, `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${esc(S.title)}">`, `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${desc}">`, `<meta property="og:url" content="${esc(pageUrl)}">`,
    ...ogTags("site", "Atlas Codex, an evidence-graded reference library"),
    // The home page also says who the site is: its name (for the site name Google shows) and its own profiles.
    ...(p === "index.html" ? [`<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [
      { "@type": "WebSite", "@id": SITE + "#website", url: SITE, name: S.title, alternateName: "The Atlas Codex", description: desc, inLanguage: "en", publisher: { "@id": SITE + "#org" } },
      { "@type": "Organization", "@id": SITE + "#org", name: S.title, url: SITE, logo: SITE + "favicon.svg", sameAs: (S.socials || []).map((x) => x.url) }
    ] }).replace(/</g, "\\u003c")}</script>`] : [])].join("\n  ");
  const clean = h.replace(/\n[ \t]*<link rel="canonical"[^>]*>/, "").replace(/\n[ \t]*<meta (?:property="og:[^"]*"|name="twitter:card")[^>]*>/g, "").replace(/\n[ \t]*<script type="application\/ld\+json">.*<\/script>/g, "");
  if (!/<meta name="description"[^>]*>/.test(clean)) throw new Error(`${p} has no description meta; update tools/build.js`);
  files.set(p, clean.replace(/(\n([ \t]*)<meta name="description"[^>]*>)/, (m, line, ind) => `${line}\n${ind}${link}`));
}
files.set("robots.txt", `User-agent: *\nAllow: /\n${hasUrl ? `\nSitemap: ${SITE}sitemap.xml\n` : ""}`);
if (hasUrl) {
  const latest = A.entries.map((e) => e.updated).sort().pop();
  const url = (loc, mod) => `  <url><loc>${esc(loc)}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ""}</url>`;
  files.set("sitemap.xml", [`<?xml version="1.0" encoding="UTF-8"?>`, `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...top.map((p) => url(p === "index.html" ? SITE : SITE + p, p === "index.html" || p === "codex.html" || p === "archive.html" || p === "updates.html" ? latest : "")),
    ...A.entries.map((e) => url(SITE + rel(e), e.updated)), ...STK.map((x) => url(SITE + stackRel(x), x.updated || "")), ...(VS.length ? [url(SITE + "vs/", "")] : []), ...VS.map(([a, b]) => url(SITE + vsRel(a, b), [a.updated, b.updated].sort().pop())), `</urlset>`, ``].join("\n"));
}

/* Cache busting. Every page's script and stylesheet links carry ?v=<fingerprint of all of js/ and css/>, and
 * js/load.js hands the same ?v= to the scripts it loads. Without it, phones kept running yesterday's app.js
 * after a refresh. The fingerprint reads line endings as LF, so a Windows checkout and the server agree. */
const assetFiles = ["js", "css", "vendor"].flatMap((d) => fs.readdirSync(path.join(root, d)).filter((f) => /\.(js|css)$/.test(f)).sort().map((f) => path.join(d, f)));
const VERSION = require("crypto").createHash("sha1").update(assetFiles.map((f) => f + "\0" + norm0(fs.readFileSync(path.join(root, f), "utf8"))).join("\0")).digest("hex").slice(0, 10);
const stamp = (h) => h.replace(/((?:src|href)="(?:js|css)\/[\w.-]+\.(?:js|css))(?:\?v=[\w]*)?"/g, (m, a) => `${a}?v=${VERSION}"`);
for (const p of [...top, "entry.html", "stack.html"]) if (!files.has(p)) files.set(p, fs.readFileSync(path.join(root, p), "utf8").replace(/\r\n/g, "\n"));
for (const [p, c] of files) if (p.endsWith(".html")) files.set(p, stamp(c));

// Entry folders left behind by a renamed or removed slug.
const stale = [];
for (const d of ["compound", "guide", "stack", "vs"]) {
  const dir = path.join(root, d);
  if (!fs.existsSync(dir)) continue;
  for (const s of fs.readdirSync(dir)) if (!files.has(path.join(d, s)) && !files.has(path.join(d, s, "index.html"))) stale.push(path.join(d, s));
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
