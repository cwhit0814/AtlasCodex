/* Atlas Codex: shared rendering for every page. Content lives in data.js and the entries-*.js files. */
(function () {
  const A = window.ATLAS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const strip = (s) => String(s ?? "").replace(/<[^>]+>/g, "");
  // Escape a sentence and make sure it ends with terminal punctuation, so content reads consistently.
  const sent = (s) => { const t = String(s ?? "").trim(); return esc(t && !/[.!?]$/.test(t) ? t + "." : t); };
  const cat = (id) => A.categories.find((c) => c.id === id) || { id, name: id };
  const byName = (a, b) => a.name.localeCompare(b.name, "en", { numeric: true, sensitivity: "base" });
  const bySlug = (s) => A.entries.find((e) => e.slug === s);
  const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  // Every entry has its own static page, written by tools/build.js: compound/<slug>/ or guide/<slug>/.
  const entryUrl = (e) => (e.type === "compound" ? "compound/" : "guide/") + encodeURIComponent(e.slug) + "/";
  A.entryUrl = entryUrl;
  // The entry this page shows: a static page names it on <body data-slug>; entry.html takes it from ?slug=.
  const currentSlug = () => document.body.dataset.slug || new URLSearchParams(location.search).get("slug") || "";
  /* Static entry pages sit two folders down and carry <base href="../../">, so every relative link and script
   * still resolves from the site root. A bare "#section" link would resolve against the base too and jump to
   * the home page, so in-page links are kept on this page here. */
  if (document.querySelector("base[href]")) {
    document.addEventListener("click", (ev) => {
      const a = ev.target.closest && ev.target.closest('a[href^="#"]');
      if (!a || ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      const id = decodeURIComponent(a.getAttribute("href").slice(1));
      if (id) location.hash = id; else history.replaceState(null, "", location.pathname + location.search);
    });
  }
  /* A compound entry names its PubChem record either by name or, where PubChem does not index it
     under its own name, by CID: pubchem: "cid:171934787". */
  const pubPath = (ref) => (/^cid:\d+$/.test(ref) ? `cid/${ref.slice(4)}` : `name/${encodeURIComponent(ref)}`);
  const plateUrl = (ref, size = 300) => `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/${pubPath(ref)}/PNG?image_size=${size}x${size}`;
  const compounds = () => A.entries.filter((e) => e.type === "compound");
  const hasRct = (e) => (e.trials || []).some((t) => t.evidence === "human rct");
  const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty"];
  const word = (n) => words[n] || String(n);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }
  };
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
  // The referral code is added to any source link that does not already carry one.
  const withRef = (href, code) => {
    try { const u = new URL(href); if (code && !u.searchParams.has("ref")) u.searchParams.set("ref", code); return u.href; } catch (_) { return href; }
  };
  const mainSource = () => ((A.support && A.support.sources) || [])[0];
  // What the reader saves with a source's code: "20% off", or "" when the source gives no discount.
  const pct = (s) => (s && s.code && s.discount ? `${s.discount}% off` : "");
  const forOff = (s) => (pct(s) ? ` for ${pct(s)} your order` : "");

  /* Aggregate visit counts (site.analytics in data.js): cookieless, nothing that identifies a reader, off while
   * the script URL is blank. The queue stub lets events fire before the script arrives. */
  const AN = A.site.analytics || {};
  if (AN.script) {
    window.plausible = window.plausible || function () { (window.plausible.q = window.plausible.q || []).push(arguments); };
    window.plausible.init = window.plausible.init || function (o) { window.plausible.o = o || {}; };
    window.plausible.init();
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = AN.script;
    if (AN.domain) tag.dataset.domain = AN.domain;
    document.head.appendChild(tag);
  }
  const track = (name, props) => { if (AN.script && window.plausible) { try { window.plausible(name, { props }); } catch (_) {} } };
  // Which surface a click came from, so the counts say which shop prompts actually earn.
  const SURFACES = [[".notice", "notice strip"], [".sbar", "scroll bar"], [".side-support", "side card"], [".band.aff", "list row"],
    [".gilt-band", "home band"], [".support-sheet", "entry band"], [".buy-mini", "buy mini"], [".buy", "entry buy block"],
    [".cmp-links", "compare"], [".person", "support page"], [".ticker", "ticker"], [".foot", "footer"], ["#search, .search", "search"]];
  const surfaceOf = (el) => (SURFACES.find(([sel]) => { try { return el.closest(sel); } catch (_) { return false; } }) || [0, "other"])[1];
  const pageSlug = () => (document.body.dataset.page === "entry" ? currentSlug() : "");
  if (AN.script) {
    const onClick = (ev) => {
      const a = ev.target.closest && ev.target.closest('a[rel~="sponsored"]');
      if (a) { let host = ""; try { host = new URL(a.href).hostname; } catch (_) {} track("Affiliate click", { surface: surfaceOf(a), compound: pageSlug(), source: host }); return; }
      const c = ev.target.closest && ev.target.closest(".code-btn");
      if (c) track("Code copied", { surface: surfaceOf(c), compound: pageSlug() });
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("auxclick", (ev) => ev.button === 1 && onClick(ev), true);
  }
  /* A compound's product links from js/buy.js, each with its source and the referral code added. Banned compounds
   * get none, even when a source sells them: a shop link on a banned drug's page is the placement most likely to
   * cost the site trust in search (owner's decision, 2026-12-23, after briefly allowing them). */
  const buyFor = (e) => {
    if (!e || String(e.status).toLowerCase() === "banned") return [];
    const sources = (A.support && A.support.sources) || [];
    return ((A.buy || {})[e.slug] || [])
      .map((b) => ({ ...b, src: sources.find((s) => s.id === b.source) }))
      .filter((b) => b.src && b.href)
      .map((b) => ({ ...b, href: withRef(b.href, b.src.code) }));
  };
  A.buyFor = buyFor; // compare.js reads it too
  // A small sponsored "Buy" link for lists that name a compound; empty when nothing is listed.
  const buyLink = (e) => {
    const b = buyFor(e)[0];
    return b ? `<a class="buy-mini" href="${esc(b.href)}" target="_blank" rel="noopener${b.src.code ? " sponsored" : ""}" aria-label="Buy ${esc(e.name)} at ${esc(b.src.name)}${b.src.code ? " (affiliate link)" : ""}">Buy</a>` : "";
  };
  const copyCode = (b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.code); } catch (_) { return; }
    const html = b.innerHTML;
    b.textContent = "Copied";
    setTimeout(() => (b.innerHTML = html), 1400);
  });
  /* Accounts (site.accounts, off until set up): a gated part of the record shows a sign-up panel in its place.
   * The sign-in provider marks a signed-in reader by setting window.ATLAS_AUTH.user; nothing else is read. */
  const signedIn = () => !!(window.ATLAS_AUTH && window.ATLAS_AUTH.user);
  const gated = (part) => { const ac = A.site.accounts || {}; return !!ac.enabled && (ac.gate || []).includes(part) && !signedIn(); };
  function gatePanel(n) {
    const ac = A.site.accounts || {};
    return `<div class="sheet gate">
        <p class="gate-title">${esc(ac.title || "For members")}${n ? ` <span class="soft nums">${n === 1 ? "One source" : `${n} sources`} on file.</span>` : ""}</p>
        <p>${esc(ac.text || "")}</p>
        <div class="gate-actions">
          ${ac.signUpHref ? `<a class="button" href="${esc(ac.signUpHref)}">${esc(ac.signUp || "Create a free account")}</a>` : ""}
          ${ac.signInHref ? `<a class="button quiet" href="${esc(ac.signInHref)}">${esc(ac.signIn || "Sign in")}</a>` : ""}
        </div>
      </div>`;
  }
  // A banned compound's page carries no shop link of any kind, not even the general support one.
  const isBanned = (e) => !!e && String(e.status).toLowerCase() === "banned";
  // Is this compound named in the source's own "popular" list? Banned compounds never get a shop prompt.
  const listedAt = (e) => {
    const s = mainSource();
    if (!s || !e || e.type !== "compound" || String(e.status).toLowerCase() === "banned") return null;
    return (s.popular || []).some((p) => p.slug === e.slug) ? s : null;
  };
  /* "Where it's sold": the compound's own listings, placed where a reader finishes, after the risks and
   * the watch list. It states where the product is sold and what the code does, never that it should be
   * bought, and the commission and the legal line sit inside the panel, beside the links. Banned compounds
   * and compounds with no listing get nothing here (the generic support sheet covers those). */
  function soldAt(e) {
    const items = buyFor(e);
    const hit = !items.length && listedAt(e);
    const rows = items.length ? items.map((b) => ({ href: b.href, src: b.src, label: b.label || b.src.name }))
      : hit ? [{ href: withRef(hit.href, hit.code), src: hit, label: hit.name }] : [];
    if (!rows.length) return "";
    const coded = rows.find((r) => r.src.code);
    const s = coded && coded.src;
    // The coded source sells research-labelled products whatever the compound's own status, so the line follows the shop.
    const research = !!s;
    return `<div class="sold">
        <div class="sold-rows">${rows.map((r) => `<a class="sold-row" href="${esc(r.href)}" target="_blank" rel="noopener${r.src.code ? " sponsored" : ""}">
            ${r.src.logo ? `<span class="buy-logo sold-logo" style="${r.src.logoBg ? `background:${esc(r.src.logoBg)}` : ""}"><img src="${esc(r.src.logo)}" alt=""></span>` : `<span class="sold-logo" aria-hidden="true"></span>`}
            <span class="sold-name"><b>${esc(e.name)}</b><span>${esc(r.label.replace(/^.*?·\s*/, "") === r.label ? `at ${r.src.name}` : `${r.label.replace(/^.*?·\s*/, "")} at ${r.src.name}`)}</span></span>
            <span class="sold-go">Shop ${esc(r.src.name)} <span aria-hidden="true">&rarr;</span></span>
          </a>`).join("")}</div>
        ${s ? `<div class="sold-code"><p>Code <b>${esc(s.code)}</b>${pct(s) ? ` takes ${pct(s)} your order` : " supports the codex"} at ${esc(s.name)}.</p><button class="code-btn" type="button" data-code="${esc(s.code)}">Copy code <b>${esc(s.code)}</b></button></div>` : ""}
        <p class="fine">${s ? "Affiliate link: the codex earns a commission, at no extra cost to you." : "These links earn the codex nothing."} A listing is not an endorsement or a dose.${research ? " Products sold for research are not sold for human use." : ""} Check the law where you are.</p>
      </div>`;
  }
  // A compact gold card for side zones (codex and archive filters).
  function supportCard() {
    const s = mainSource();
    if (!s) return "";
    return `<aside class="side-support" aria-label="Support the codex">
        <p><b>Keep the codex free.</b> Use code <b class="code">${esc(s.code)}</b> at ${esc(s.name)}${forOff(s)}.</p>
        <a class="button ink" href="${esc(withRef(s.href, s.code))}" target="_blank" rel="noopener sponsored">Shop ${esc(s.name)}</a>
        <p class="fine">Affiliate link: ${pct(s) ? `you get ${pct(s)} your order` : "no extra cost to you"}, and the codex earns a commission.</p>
      </aside>`;
  }
  // One clearly labelled affiliate row for banded lists.
  function affRow() {
    const s = mainSource();
    if (!s) return "";
    return `<a class="band aff" href="${esc(withRef(s.href, s.code))}" target="_blank" rel="noopener sponsored">
        <span class="st aff-tag">Affiliate</span>
        <span class="band-text"><span class="band-name">${esc(s.name)}: code ${esc(s.code)}${pct(s) ? `, ${pct(s)}` : ""}</span><span class="band-note">${esc(s.blurb || "")} The codex earns a commission.</span></span>
        <span class="aff-go">Shop →</span>
      </a>`;
  }
  /* Compound pages carry their own "Buy from" block beside the name and a support box at the end, so the notice
   * strip and the scroll bar stay off them: a health page should not have a prompt following the reader down it
   * (owner's decision, 2026-12-22). Comparison pages (vs/) follow the same rule. Guides and every other page keep both. */
  const onCompoundPage = () => document.body.dataset.page === "versus" || (document.body.dataset.page === "entry" && (bySlug(currentSlug()) || {}).type === "compound");
  // The slim bar that rises as soon as the reader starts scrolling. Dismissed bars stay away for the session.
  function supportBar() {
    const s = mainSource();
    const page = document.body.dataset.page;
    if (!s || page === "support" || onCompoundPage()) return;
    let off = false;
    try { off = sessionStorage.getItem("atlas-bar-off") === "1"; } catch (_) {}
    if (off) return;
    const e = page === "entry" ? bySlug(currentSlug()) : null;
    const hit = listedAt(e);
    const text = hit
      ? `${esc(s.name)} lists ${esc(e.name)}. Use code <b>${esc(s.code)}</b>${pct(s) ? ` for ${pct(s)}` : ""}.`
      : `Support the codex: code <b>${esc(s.code)}</b> at ${esc(s.name)}${forOff(s)}.`;
    const bar = document.createElement("div");
    bar.className = "sbar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Support the codex");
    // The disclosure stays at every width; phones get the short form.
    bar.innerHTML = `<p>${text} <span class="fine"><span class="long">Affiliate${pct(s) ? "" : "; no extra cost to you"}.</span><span class="short">Affiliate link.</span></span></p>
      <a class="button ink" href="${esc(withRef(s.href, s.code))}" target="_blank" rel="noopener sponsored">Shop</a>
      <button class="sbar-x" type="button" aria-label="Hide for this visit">${icons.close}</button>`;
    document.body.appendChild(bar);
    let shown = false, ticking = false;
    const check = () => {
      ticking = false;
      if (!bar.isConnected) return;
      const want = scrollY > 16;
      if (want !== shown) { shown = want; bar.classList.toggle("show", want); document.body.classList.toggle("sbar-on", want); }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(check); } };
    addEventListener("scroll", onScroll, { passive: true });
    check();
    $(".sbar-x", bar).addEventListener("click", () => {
      try { sessionStorage.setItem("atlas-bar-off", "1"); } catch (_) {}
      removeEventListener("scroll", onScroll);
      bar.remove();
      document.body.classList.remove("sbar-on");
    });
  }

  /* The newsletter sign-up (site.newsletter): nothing at all until a provider's form action or sign-up page is set.
   * The form posts straight to the provider in a new tab; the codex never sees or stores the address. */
  function newsletterBlock() {
    const N = A.site.newsletter || {};
    if (!N.action && !N.href) return "";
    const body = N.action
      ? `<form class="nl-form" action="${esc(N.action)}" method="post" target="_blank">
          <label class="sr-only" for="nl-email">Email address</label>
          <input id="nl-email" type="email" name="${esc(N.emailName || "email")}" required autocomplete="email" placeholder="you@example.com">
          ${Object.entries(N.hidden || {}).map(([k, v]) => `<input type="hidden" name="${esc(k)}" value="${esc(v)}">`).join("")}
          <button class="button ink" type="submit">${esc(N.button || "Subscribe")}</button>
        </form>`
      : `<a class="button ink" href="${esc(N.href)}" target="_blank" rel="noopener">${esc(N.button || "Subscribe")}</a>`;
    return `<section class="foot-news" aria-labelledby="foot-news-h">
        <div><h2 id="foot-news-h">${esc(N.title)}</h2><p class="muted">${esc(N.text)}</p></div>
        ${body}
      </section>`;
  }

  // The gold support band: large on the home page, compact at the end of every entry.
  function supportBand(compact) {
    const s = mainSource();
    if (!s) return "";
    const shop = withRef(s.href, s.code);
    const actions = `<div class="gilt-actions">
        <a class="button ink" href="${esc(shop)}" target="_blank" rel="noopener sponsored">Shop ${esc(s.name)}</a>
        ${s.code ? `<button class="code-btn on-gilt" type="button" data-code="${esc(s.code)}">Copy code <b>${esc(s.code)}</b></button>` : ""}
      </div>`;
    if (compact) return `<div class="support-sheet">
        <div><h3>Keep the codex free</h3><p>Use code <b>${esc(s.code)}</b> at ${esc(s.name)}${forOff(s)}. ${pct(s) ? "You save, and" : "It costs you nothing extra, and"} the codex earns a commission. A listing is not an endorsement.</p></div>
        ${actions}
      </div>`;
    return `<div class="gilt-band">
        <div class="gilt-copy">
          <h2 class="statement big" data-reveal>Keep the codex free.</h2>
          <p class="small-lines" data-reveal style="--i:1">Every entry here is free to read, with no ads. If it has been useful, use code <b>${esc(s.code)}</b> at ${esc(s.name)}: ${pct(s) ? `it takes ${pct(s)} your order` : "it costs you nothing extra"} and keeps new entries coming.</p>
          <div data-reveal style="--i:2">${actions}</div>
          <p class="fine" data-reveal style="--i:3">${esc(A.support.disclosure)} <a href="support.html">See every source</a>.</p>
        </div>
        <a class="gilt-logo" href="${esc(shop)}" target="_blank" rel="noopener sponsored" data-reveal style="--i:1;${s.logoBg ? `background:${esc(s.logoBg)}` : ""}">${s.logo ? `<img src="${esc(s.logo)}" alt="${esc(s.name)} logo" width="600" height="400">` : `<span class="head">${esc(s.name)}</span>`}</a>
      </div>`;
  }

  /* The author's own ask, set against the affiliate surfaces rather than with them: a reading, not an
   * advertisement. It keeps the plain panel and a quiet action, because the amber is already spent on
   * the one action a page has, and a second gold button in the same column would make the coaching
   * read as a third shop prompt. With no destination set yet it prints the standing line instead of a
   * dead button; see site.coaching in js/data.js. */
  // The action for one offer: its button when open, otherwise the line that says why there is none.
  const coachOpen = (o) => A.site.coaching.status === "open" && !!o.applyHref;
  function coachAction(o) {
    const c = A.site.coaching;
    if (coachOpen(o)) return `<a class="button" href="${esc(o.applyHref)}">${esc(o.applyLabel)}</a>`;
    if (c.status === "full") return `<p class="coach-pending">${esc(c.full)}${c.waitlistHref ? ` <a class="link go" href="${esc(c.waitlistHref)}">Join the waitlist &rarr;</a>` : ""}</p>`;
    return `<p class="coach-pending">${esc(c.pending)}</p>`;
  }
  // keys: what this page is, most specific first (see angles in js/data.js).
  function coachingSheet(keys = []) {
    const c = A.site.coaching;
    if (!c) return "";
    const angle = c.angles[keys.find((k) => c.angles[k]) || "default"];
    const open = c.offers.some(coachOpen);
    return `<div class="sheet coach-sheet">
        <p class="coach-angle">${esc(angle)}</p>
        <dl class="coach-spec">${c.offers.map((o) => `<dt>${esc(o.name)}</dt><dd>${esc(o.short)}</dd>`).join("")}</dl>
        ${open ? `<a class="button quiet" href="${esc(c.href)}#offers">See both options</a>`
          : `<p class="coach-pending">${esc(c.status === "full" ? c.full : c.pending)} <a class="link go" href="${esc(c.href)}#offers">See both options &rarr;</a></p>`}
        <p class="fine">${esc(c.note)}</p>
      </div>`;
  }

  const icons = {
    // Brand marks for the owner's profiles, drawn in currentColor so they sit in the site's own ink.
    instagram: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    sun: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    // An open book for "ask the archive": it searches the codex's own pages, so it gets a reference mark, not an AI one.
    book: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M3 5.5c3-1.2 6-1 9 .8 3-1.8 6-2 9-.8v13.2c-3-1.2-6-1-9 .8-3-1.8-6-2-9-.8Z"/><path d="M12 6.3v13.4"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    chev: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'
  };

  /* ---------- evidence grades and status, set as words ---------- */
  const EV = {
    "human rct": ["Human RCT", "t-good"], established: ["Established", "t-good"], "human obs": ["Human observational", "t-obs"],
    animal: ["Animal", "t-weak"], "in vitro": ["In vitro", "t-weak"], anecdotal: ["Anecdotal", "t-weak"],
    contested: ["Contested", "t-weak"], unknown: ["Unknown", "t-plain"]
  };
  const ST = {
    approved: "t-good", investigational: "t-weak", "research only": "t-bad", discontinued: "t-plain", veterinary: "t-obs",
    "never approved": "t-bad", banned: "t-solid-bad", supplement: "t-weak", compounded: "t-obs", cosmetic: "t-plain", device: "t-plain"
  };
  // Jurisdictions for the legal status table, in display order, and the tone of each kind of status.
  const JUR = { US: "United States", UK: "United Kingdom", EU: "European Union", CA: "Canada", AU: "Australia", NZ: "New Zealand", JP: "Japan", CN: "China", RU: "Russia", WADA: "Sport (WADA)" };
  const LK = {
    rx: "t-good", otc: "t-good", controlled: "t-obs", supplement: "t-weak", cosmetic: "t-plain", unapproved: "t-bad", prohibited: "t-solid-bad", vet: "t-obs",
    "sport-banned": "t-solid-bad", "sport-in-comp": "t-bad", "sport-monitored": "t-weak", "sport-allowed": "t-good"
  };
  const badge = (ev) => { if (!ev) return ""; const [label, tone] = EV[ev] || [cap(ev), "t-plain"]; return `<span class="ev ${tone}">${esc(label)}</span>`; };
  // "Approved" names where, when that is not the US or not as a drug (site.approvedWhere).
  const statusTag = (s, slug) => {
    const where = slug && String(s).toLowerCase() === "approved" && (A.site.approvedWhere || {})[slug];
    return `<span class="st ${ST[String(s).toLowerCase()] || "t-plain"}">${esc(cap(String(s)))}${where ? `<small class="st-where">${esc(where)}</small>` : ""}</span>`;
  };
  // A link that opens a prefilled report on the codex's issue tracker.
  const reportUrl = (title, body = "") => {
    const c = A.site.contact;
    if (!c || !c.href) return "about.html#contact";
    const u = new URL(c.href);
    u.searchParams.set("title", title);
    if (body) u.searchParams.set("body", body);
    return u.href;
  };
  const meter = (n, cls = "") => `<span class="meter ${cls}" aria-hidden="true">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= n ? "on" : ""}" data-v="${i}"></i>`).join("")}</span>`;
  // The reader's own score: real buttons, so it can be set from the keyboard. Enabled only while editing.
  const mineMeter = (n, label) => `<span class="meter mine">${[1, 2, 3, 4, 5].map((i) => `<button type="button" class="${i <= n ? "on" : ""}" data-v="${i}" aria-label="Set ${esc(label)} to ${i} of 5" disabled></button>`).join("")}</span>`;
  const refsLine = (refs) => refs && refs.length ? `<p class="refs-line">References ${refs.map((r) => `<a href="#ref-${r}">${r}</a>`).join(", ")}</p>` : "";
  const selectBox = (id, label, options) => `<label class="select"><span class="sr-only">${label}</span><select class="field" id="${id}">${options}</select>${icons.chev}</label>`;

  /* ---------- theme: the reader's own choice, else the device's setting, else dark ----------
   * Set here, in the head, before the page paints, so there is no flash of the other theme. Until the reader
   * presses the toggle, the page follows the device as it changes (an evening switch to dark, for one). */
  const root = document.documentElement;
  const deviceTheme = () => (window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  root.dataset.theme = store.get("atlas-theme") || deviceTheme();
  if (window.matchMedia) matchMedia("(prefers-color-scheme: light)").addEventListener?.("change", () => {
    if (store.get("atlas-theme")) return;
    root.dataset.theme = deviceTheme();
    const b = document.getElementById("theme-toggle");
    if (b) { b.innerHTML = root.dataset.theme === "dark" ? icons.sun : icons.moon; b.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to the light theme" : "Switch to the dark theme"); }
  });
  function toggleTheme() {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    store.set("atlas-theme", root.dataset.theme);
    const b = $("#theme-toggle");
    b.innerHTML = root.dataset.theme === "dark" ? icons.sun : icons.moon;
    b.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to the light theme" : "Switch to the dark theme");
  }

  /* ---------- entrances: each part rises once as its section arrives ---------- */
  let io;
  function reveal(scope = document) {
    const targets = $$("[data-reveal]:not(.is-in)", scope);
    if (!targets.length) return;
    if (!("IntersectionObserver" in window)) { targets.forEach((el) => el.classList.add("is-in")); return; }
    io = io || new IntersectionObserver((entries) => {
      for (const en of entries) if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    targets.forEach((el) => io.observe(el));
  }
  // Safety net: nothing may stay hidden if the observer never fires.
  window.addEventListener("load", () => setTimeout(() => $$("[data-reveal]:not(.is-in)").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) el.classList.add("is-in");
  }), 2500));

  /* ---------- shell ---------- */
  function shell() {
    const page = document.body.dataset.page;
    const S = A.site;
    const here = (p) => (p === page ? ' aria-current="page"' : "");
    // The owner's profiles, with their marks: icon only in the header, mark and name elsewhere.
    const social = (cls, named) => (S.socials || []).map((x) => `<a class="${cls}" href="${esc(x.url)}" rel="me noopener" target="_blank"${named ? "" : ` aria-label="Atlas Codex on ${esc(x.name)}" title="${esc(x.name)}"`}>${icons[x.name.toLowerCase()] || ""}${named ? `<span>${esc(x.name)}</span>` : ""}</a>`).join("");
    const header = $("#site-header");
    // Skip link: the first stop for keyboard readers, straight past the header and the support line.
    const main = $("main");
    if (main) { main.id = main.id || "main"; main.tabIndex = -1; }
    header.insertAdjacentHTML("beforebegin", `<a class="skip button" href="#${main ? main.id : "top"}">Skip to content</a>`);
    header.innerHTML = `
      <div class="top" id="top">
        <a class="wordmark" href="index.html">${esc(S.wordmark[0])} <span>${esc(S.wordmark[1])}</span></a>
        <nav class="top-nav" id="top-nav" aria-label="Main">
          <a class="link" href="codex.html"${here("codex")}>Codex</a>
          <a class="link" href="archive.html"${here("archive")}>Archive</a>
          <a class="link" href="updates.html"${here("updates")}>Updates</a>
          <a class="link" href="stacks.html"${page === "stack" ? here("stack") : here("stacks")}>Stacks</a>
          <a class="link" href="codex.html?cat=guides">Guides</a>
          <a class="link" href="coaching.html"${here("coaching")}>Coaching</a>
          <a class="link" href="credits.html"${here("credits")}>Credits</a>
          <button class="link nav-theme" id="theme-toggle-2" type="button">Switch theme</button>
          <span class="nav-social">${social("link", true)}</span>
        </nav>
        <div class="top-tools">
          <span class="top-social">${social("icon-btn", false)}</span>
          <button class="icon-btn" id="theme-toggle" type="button" aria-label="${root.dataset.theme === "dark" ? "Switch to the light theme" : "Switch to the dark theme"}">${root.dataset.theme === "dark" ? icons.sun : icons.moon}</button>
          <button class="menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="top-nav">Menu</button>
          <button class="button quiet" id="search-open" type="button" title="Search (${isMac ? "⌘K" : "Ctrl K"} or /)" aria-label="Search">${icons.search}<span class="wide">Search</span></button>
          <a class="button" href="support.html"${page === "support" ? ' aria-current="page"' : ""}><span>Support<span class="me"> me</span></span></a>
        </div>
      </div>${(() => {
        const s = mainSource();
        return s && s.code && !onCompoundPage() ? `<div class="notice"><span><span class="long">${pct(s) ? `Code <b>${esc(s.code)}</b> takes ${pct(s)} your order at ${esc(s.name)} and supports the codex.` : `Support the codex with code <b>${esc(s.code)}</b> at ${esc(s.name)}, at no extra cost to you.`} <span class="muted">The codex earns a commission.</span></span><span class="short">Code <b>${esc(s.code)}</b>${pct(s) ? `: ${pct(s)}` : ""} at ${esc(s.name)}. <span class="muted">Affiliate.</span></span></span><a class="go link" href="${esc(withRef(s.href, s.code))}" target="_blank" rel="noopener sponsored">Shop →</a></div>` : "";
      })()}`;

    const footer = $("#site-footer");
    footer.className = "foot";
    footer.innerHTML = `
      <p class="foot-name" aria-hidden="true">${esc(S.wordmark[0])} <span>${esc(S.wordmark[1])}</span></p>
      <div class="foot-row">
        <div class="foot-places">
          <button type="button" class="link" data-act="search">Search the codex</button>
          <button type="button" class="link" data-act="ask">Ask the archive</button>
          <a class="link" href="support.html">Support the codex</a>
          ${(S.socials || []).length ? `<div class="foot-social"><p>Follow <b>@theatlascodex</b></p><div>${social("foot-soc", true)}</div></div>` : ""}
        </div>
        <div class="foot-cols">
          <div><h2>Browse</h2><ul class="plain"><li><a class="link" href="codex.html">Every entry</a></li><li><a class="link" href="archive.html">Archive</a></li><li><a class="link" href="updates.html">What changed</a></li><li><a class="link" href="stacks.html">Stacks</a></li><li><a class="link" href="vs/">Comparisons</a></li><li><a class="link" href="codex.html?cat=guides">Guides</a></li><li><a class="link" href="compare.html">Compare structures</a></li></ul></div>
          <div><h2>The codex</h2><ul class="plain"><li><a class="link" href="about.html">About</a></li><li><a class="link" href="about.html#method">How entries are made</a></li><li><a class="link" href="about.html#grades">Evidence grades</a></li><li><a class="link" href="about.html#glossary">Glossary</a></li><li><a class="link" href="credits.html">Credits</a></li></ul></div>
          <div><h2>Elsewhere</h2><ul class="plain"><li><a class="link" href="coaching.html">Work with me</a></li><li><a class="link" href="support.html">Support me</a></li><li><a class="link" href="about.html#contact">Request an entry</a></li><li><a class="link" href="about.html#contact">Report an error</a></li></ul></div>
        </div>
      </div>
${newsletterBlock("footer")}
      <section class="foot-disclaimer" aria-labelledby="foot-legal-h">
        <h2 id="foot-legal-h">Not medical advice</h2>
        <p>${esc(S.disclaimer)}</p>
        ${(S.legal || []).map((l) => `<p>${esc(l)}</p>`).join("")}
        ${(() => { const s = mainSource(); return s && s.code ? `<p>Some links are affiliate links. Atlas Codex earns a commission on purchases made with code ${esc(s.code)} at ${esc(s.name)}. A listing is not an endorsement of any product. <a class="link" href="support.html">Every source</a>.</p>` : ""; })()}
        <p>${esc(AN.script ? AN.note : AN.offNote || "")}</p>
      </section>
      <p class="foot-credits muted">Structure drawings from <a href="https://pubchem.ncbi.nlm.nih.gov/">PubChem</a>, US National Library of Medicine, public domain.</p>
      <div class="foot-legal muted"><span>© ${new Date().getFullYear()} ${esc(S.title)} · <span class="nums">${A.entries.length}</span> entries</span><a class="link" href="#top">Back to top</a></div>`;

    const fab = document.createElement("button");
    fab.className = "ask-fab";
    fab.type = "button";
    fab.setAttribute("aria-label", "Ask the archive");
    fab.innerHTML = `${icons.book}<span>Ask the archive</span>`;
    fab.addEventListener("click", () => openAsk());
    document.body.appendChild(fab);
    supportBar();
    const band = $("#support-band");
    if (band) { band.innerHTML = supportBand(false); $$(".code-btn", band).forEach(copyCode); }

    $("#theme-toggle").addEventListener("click", toggleTheme);
    $("#theme-toggle-2").addEventListener("click", toggleTheme);
    $("#search-open").addEventListener("click", () => openSearch());
    $("#menu-btn").addEventListener("click", (ev) => {
      const open = $("#top").classList.toggle("open");
      ev.currentTarget.setAttribute("aria-expanded", open);
      ev.currentTarget.textContent = open ? "Close" : "Menu";
    });
    $$(".nl-form", footer).forEach((f) => f.addEventListener("submit", () => track("Newsletter signup", { surface: "footer" })));
    $$("[data-act]", footer).forEach((b) => b.addEventListener("click", () => (b.dataset.act === "ask" ? openAsk() : openSearch())));
    document.addEventListener("keydown", (e) => {
      const typing = /input|textarea|select/i.test(document.activeElement.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) { e.preventDefault(); openSearch(); }
      if (e.key === "Escape") { closeSearch(); closeAsk(); }
    });
    $$("[data-count='entries']").forEach((n) => (n.textContent = A.entries.length));
    $$("[data-count='guides']").forEach((n) => (n.textContent = word(A.entries.filter((e) => e.type === "article").length)));
  }

  /* ---------- search ---------- */
  const haystack = (e) => [e.name, e.summary, e.class, cat(e.category).name, ...(e.aliases || []), ...(e.tags || [])].join(" ").toLowerCase();
  const matches = (e, q) => !q || q.toLowerCase().split(/\s+/).every((w) => haystack(e).includes(w));

  function openSearch(initial = "") {
    let d = $("#search-dialog");
    if (!d) {
      // A native modal dialog keeps focus inside, closes on Escape and hands focus back on close.
      d = document.createElement("dialog");
      d.id = "search-dialog";
      d.className = "overlay";
      d.setAttribute("aria-label", "Search the codex");
      d.innerHTML = `<div class="search-panel">
        <div class="search-row">${icons.search}<input id="search-input" type="search" placeholder="Search compounds, aliases, tags" autocomplete="off" aria-label="Search the codex"><kbd>Esc</kbd></div>
        <ul id="search-results"></ul></div>`;
      document.body.appendChild(d);
      d.addEventListener("click", (e) => { if (e.target === d) closeSearch(); });
      const input = $("#search-input");
      const render = () => {
        const q = input.value.trim();
        const hits = (q ? A.entries.filter((e) => matches(e, q)) : A.entries).slice(0, 9);
        $("#search-results").innerHTML = hits.map((e) => `<li><a href="${entryUrl(e)}"><span class="r-name">${esc(e.name)}</span><span class="r-class">${esc(e.class || e.summary)}</span><span class="r-cat">${esc(cat(e.category).name)}</span></a></li>`).join("") ||
          `<li class="empty">No matches for “${esc(q)}”. Try <button class="text-btn" id="ask-instead" type="button">asking the archive</button> instead.</li>`;
        const stackHits = q ? STK.items.filter((x) => stackMatches(x, q)).slice(0, 3) : [];
        if (stackHits.length) $("#search-results").insertAdjacentHTML("beforeend", stackHits.map((x) => `<li><a href="${stackUrl(x)}"><span class="r-name">${esc(x.name)}</span><span class="r-class">${plateNames(x).map(esc).join(" + ")}</span><span class="r-cat">Stack</span></a></li>`).join(""));
        const ai = $("#ask-instead");
        if (ai) ai.onclick = () => { closeSearch(); openAsk(q); };
      };
      input.addEventListener("input", render);
      // Enter opens the first real result, never the affiliate row.
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") { const a = $("#search-results li a"); if (a) location.href = a.href; } });
      d._render = render;
    }
    if (!d.open) d.showModal();
    const input = $("#search-input");
    input.value = initial;
    d._render();
    input.focus();
  }
  function closeSearch() { const d = $("#search-dialog"); if (d && d.open) d.close(); }

  /* ---------- ask the archive (local keyword retrieval over entry text; not an AI model) ---------- */
  const STOP = new Set("a an and are as at be but by can do does for from has have how i if in is it its me my of on or should so than that the their them then there these they this to was what when where which who why will with would you your about any much many does did".split(" "));
  function entryText(e) {
    const parts = [e.name, (e.aliases || []).join(" "), e.class, e.summary, e.names, e.structure];
    (e.risks || []).forEach((r) => parts.push(`${r.system}: ${r.text}. ${r.detail || ""}`));
    (e.activity || []).forEach((a) => parts.push(`${a.title}: ${a.summary}. ${a.detail || ""}`));
    (e.trials || []).forEach((t) => parts.push(`${t.title}. ${t.body} ${t.note || ""}`));
    (e.sections || []).forEach((s) => parts.push(`${s.heading}. ${s.body}`));
    if (e.noTrials) parts.push(e.noTrials);
    ((A.interactions || {})[e.slug] || []).forEach((r) => parts.push(`Interaction with ${r.with}: ${r.text}. ${r.detail || ""}`));
    const m = (A.monitoring || {})[e.slug];
    if (m) parts.push("Monitoring. " + (m.markers || []).map(([k, v]) => `${k}: ${v}.`).join(" ") + " " + (m.watch || []).join(" "));
    const d = (A.dosing || {})[e.slug];
    if (d) parts.push("Dosing. " + d.rows.map(([k, v]) => `${k}: ${v}.`).join(" "));
    if (e.pk) parts.push("Pharmacokinetics. " + e.pk.rows.map(([k, v]) => `${k}: ${v}.`).join(" ") + " " + (e.pk.note || ""));
    ((A.pkReported || {})[e.slug] || []).forEach((r) => parts.push(`Reported pharmacokinetics, per ${(r.source || {}).name || "a named source"}. `
      + (r.rows || []).map(([k, v]) => `${k}: ${v}.`).join(" ") + " " + (r.note || "")));
    [...((A.anecdotes || {})[e.slug] || []), ...((A.readerReports || {})[e.slug] || [])].forEach((a) => parts.push(`Reported: ${a.text}.`));
    return strip(parts.filter(Boolean).join(" \n "));
  }
  function ask(q) {
    const terms = q.toLowerCase().replace(/[^a-z0-9\-+ ]/g, " ").split(/\s+/).filter((t) => t.length > 1 && !STOP.has(t));
    if (!terms.length) return [];
    return A.entries.map((e) => {
      const text = entryText(e), low = text.toLowerCase(), name = (e.name + " " + (e.aliases || []).join(" ")).toLowerCase();
      let score = 0;
      terms.forEach((t) => { if (name.includes(t)) score += 8; score += Math.min((low.match(new RegExp(t.replace(/[-+]/g, "\\$&"), "g")) || []).length, 5); });
      const sentences = text.split(/(?<=[.!?])\s+|\n/).filter((s) => s.length > 30);
      const best = sentences.map((s) => ({ s, n: terms.filter((t) => s.toLowerCase().includes(t)).length })).sort((a, b) => b.n - a.n).slice(0, 2).filter((x) => x.n).map((x) => x.s.trim());
      return { e, score, best };
    }).filter((r) => r.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
  }
  function openAsk(initial = "") {
    let p = $("#ask-panel");
    if (!p) {
      p = document.createElement("div");
      p.id = "ask-panel";
      p.className = "ask-panel";
      p.setAttribute("role", "dialog");
      p.setAttribute("aria-label", "Ask the archive");
      p.innerHTML = `
        <div class="ask-head"><span>Ask the archive</span><button class="icon-btn" id="ask-close" type="button" aria-label="Close">${icons.close}</button></div>
        <div class="ask-body" id="ask-body"><p class="muted">Ask in plain words. Answers are sentences pulled from codex entries by keyword, with a link to each source. It is a search, not an AI model.</p></div>
        <form class="ask-form" id="ask-form"><input id="ask-input" placeholder="Which compounds raise heart rate?" autocomplete="off" aria-label="Your question"><button class="button">Ask</button></form>`;
      document.body.appendChild(p);
      $("#ask-close").onclick = closeAsk;
      $("#ask-form").addEventListener("submit", (ev) => {
        ev.preventDefault();
        const q = $("#ask-input").value.trim();
        if (!q) return;
        const res = ask(q);
        const body = $("#ask-body");
        body.insertAdjacentHTML("beforeend", `<div class="ask-q">${esc(q)}</div>` + (res.length
          ? `<div class="ask-a">${res.map((r) => `<div class="ask-hit"><a class="link" href="${entryUrl(r.e)}">${esc(r.e.name)}</a>${r.best.map((s) => `<p>${esc(s)}</p>`).join("") || `<p>${esc(r.e.summary)}</p>`}</div>`).join("")}</div>`
          : `<div class="ask-a"><p>Nothing in the codex covers that yet. <a class="link-plain" href="${esc(reportUrl("Entry request: " + q))}" target="_blank" rel="noopener">Request an entry</a>.</p></div>`));
        body.scrollTop = body.scrollHeight;
        $("#ask-input").value = "";
      });
    }
    p.classList.add("open");
    $("#ask-input").value = initial;
    $("#ask-input").focus();
    if (initial) $("#ask-form").requestSubmit();
  }
  function closeAsk() { const p = $("#ask-panel"); if (p) p.classList.remove("open"); }

  /* ---------- the banded row used everywhere ---------- */
  function band(e, i = 0, opts = {}) {
    const note = opts.note ?? (e.class || e.summary);
    return `<a class="band${opts.cls ? " " + opts.cls : ""}" href="${entryUrl(e)}" data-reveal style="--i:${Math.min(i, 6)}">
      ${opts.lead ?? statusTag(e.status, e.slug)}
      <span class="band-text"><span class="band-name">${esc(e.name)}</span><span class="band-note">${esc(note)}</span></span>
      ${opts.tail ?? ""}
    </a>`;
  }

  /* ---------- use cases (js/uses.js) and stacks (js/stacks.js) ---------- */
  const USES = A.uses || [];
  const useOf = (id) => USES.find((u) => u.id === id);
  const usesFor = (slug) => USES.filter((u) => u.slugs.includes(slug));
  const STK = A.stacks || { groups: [], items: [] };
  const stackUrl = (s) => "stack/" + encodeURIComponent(s.id) + "/";
  const stackById = (id) => STK.items.find((s) => s.id === id);
  const groupOf = (id) => STK.groups.find((g) => g.id === id) || { id, name: id, note: "" };
  const useName = (id) => (useOf(id) || { name: id }).name;
  const pairNote = {
    "human rct": "Tested as a pair in a controlled human trial", "human obs": "Seen as a pair only in observational data",
    established: "Established as a pair", animal: "Tested as a pair only in animals",
    contested: "Trials of the pair disagree", unknown: "Never tested as a pair"
  };
  // Two parts are a pair; three or more are a combination.
  const whole = (s) => (s.parts.length > 2 ? "combination" : "pair");
  const wholeNote = (s) => (pairNote[s.together] || "").replace(/\bpair\b/g, whole(s));
  const partName = (p) => { const e = p.slug && bySlug(p.slug); return p.name || (e && e.name) || p.slug; };
  // Filters that take several values keep them in the URL as a comma list: ?use=fatloss,muscle
  const listParam = (v, ok) => new Set(String(v || "").split(",").filter(ok));
  const setParam = (url, k, set) => (set.size ? url.searchParams.set(k, [...set].join(",")) : url.searchParams.delete(k));
  const toggle = (set, id) => { if (id === "all") set.clear(); else if (set.has(id)) set.delete(id); else set.add(id); };
  // The use cases at the right of a band, one per line; the ones being filtered on stand out.
  // Past two, the column steps down a size so a long list fits the row instead of stretching it.
  const usesCol = (ids, on = new Set()) => `<span class="band-uses${ids.length > 2 ? " many" : ""}">${[...ids].sort((a, b) => on.has(b) - on.has(a)).map((id) => `<span${on.has(id) ? " class=\"on\"" : ""}>${esc(useName(id))}</span>`).join("")}</span>`;
  const plateNames = (s) => s.plate || s.parts.map(partName);
  const stackHay = (s) => [s.name, s.aka, groupOf(s.group).name, ...s.parts.map(partName), ...(s.uses || []).map(useName)].join(" ").toLowerCase();
  const stackMatches = (s, q) => !q || q.toLowerCase().split(/\s+/).every((w) => stackHay(s).includes(w));
  // A row in a list of stacks: the grade of the pair, its name, its parts, and its use cases at the right.
  // Where the record pushes back, a strong grade is strong evidence of a cost, so the band says so under it.
  function stackBand(s, i = 0, on) {
    const lead = s.group === "pushback" ? `<span class="band-lead">${badge(s.together)}<span class="against">Cost found</span></span>` : badge(s.together);
    return `<a class="band stack-band" href="${stackUrl(s)}" data-reveal style="--i:${Math.min(i, 6)}">
      ${lead}
      <span class="band-text"><span class="band-name">${esc(s.name)}</span><span class="band-note">${plateNames(s).map(esc).join(" + ")}</span></span>
      ${usesCol(s.uses || [], on)}
    </a>`;
  }
  // The account: each part with its own grade, any class finding the pair borrows from, then the pair's own grade.
  function stackLedger(s) {
    const part = (p) => {
      const e = p.slug && bySlug(p.slug);
      return `<tr>
        <th scope="row">${e ? `<a class="link" href="${entryUrl(e)}">${esc(partName(p))}</a> ${statusTag(e.status, e.slug)} ${buyLink(e)}` : `<span>${esc(partName(p))}</span> <span class="st t-plain">Not in the codex yet</span>`}</th>
        <td>${sent(p.role)}</td>
        <td class="grade">${badge(p.ev)}</td>
      </tr>`;
    };
    return `<table class="stack-ledger">
      <caption class="sr-only">The parts of ${esc(s.name)}, with the evidence for each part and for the ${whole(s)}</caption>
      <thead class="sr-only"><tr><th scope="col">Part</th><th scope="col">What it adds</th><th scope="col">Evidence</th></tr></thead>
      <tbody>
        ${s.parts.map(part).join("")}
        ${(s.basis || []).map((b) => `<tr class="basis"><th scope="row"><span>${esc(b.name)}</span></th><td>The class finding the ${whole(s)} borrows from.</td><td class="grade">${badge(b.ev)}</td></tr>`).join("")}
      </tbody>
      <tfoot><tr class="sum"><th scope="row">Together</th><td>${sent(wholeNote(s))}</td><td class="grade">${badge(s.together)}</td></tr></tfoot>
    </table>`;
  }
  // A reference that carries its own URL (a statute, register or regulator page) links there instead of PubMed.
  const refItem = (n, t) => { const url = (String(t).match(/https?:\/\/\S+[^\s.,;)]/) || [])[0]; return url
    ? `<li id="ref-${n}" value="${n}">${esc(t.replace(url, "").replace(/[\s:]+$/, "").replace(/\s+\./, "."))} <a class="link-plain" href="${esc(url)}" target="_blank" rel="noopener">Source</a></li>`
    : refItemPaper(n, t); };
  const refItemPaper = (n, t) => `<li id="ref-${n}" value="${n}">${esc(t)}${/announcement|prescribing information|federal register|product characteristics|prohibited list|clinicaltrials.gov|healio/i.test(t) ? "" : ` <a class="link-plain" href="https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(t.split(". ").slice(1, 2).join(""))}" target="_blank" rel="noopener">PubMed</a>`}</li>`;
  const ornament = `<div class="ornament" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1"><path d="M12 1.5 13.6 10.4 22.5 12 13.6 13.6 12 22.5 10.4 13.6 1.5 12 10.4 10.4Z"/><circle cx="12" cy="12" r="10.2" stroke-width=".55"/></svg></div>`;

  /* A guide names compounds in running prose. linkCompounds links the first mention of each in a passage to its
     entry, in text only: never inside a tag, never inside a link already there, never the page's own compound,
     and never a compound the passage already links. A name in capitals (HCG, GLOW) has to match its case, so the
     word "grow" stays a word. The part of a name in brackets is left off: "Amphetamine (Adderall)" matches
     "amphetamine". */
  let nameRe = null, bySlugName = null;
  const linkCompounds = (html, self) => {
    if (!nameRe) {
      bySlugName = new Map();
      A.entries.filter((x) => x.type !== "article").forEach((x) => {
        const n = x.name.replace(/\s*\(.*\)\s*$/, "").trim();
        if (n.length >= 2 && !bySlugName.has(n.toLowerCase())) bySlugName.set(n.toLowerCase(), { slug: x.slug, name: n, caps: n === n.toUpperCase() });
      });
      const alt = [...bySlugName.values()].map((v) => v.name).sort((a, b) => b.length - a.length)
        .map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
      nameRe = new RegExp(`(?<![\\w-])(${alt})(?![\\w-])`, "gi");
    }
    const done = new Set([self, ...[...String(html).matchAll(/slug=([\w-]+)/g)].map((m) => m[1])]);
    let inLink = 0;
    return String(html).split(/(<[^>]+>)/).map((part) => {
      if (part.startsWith("<")) {
        if (/^<a[\s>]/i.test(part)) inLink++;
        else if (/^<\/a>/i.test(part)) inLink = Math.max(0, inLink - 1);
        return part;
      }
      if (inLink) return part;
      return part.replace(nameRe, (m, _n, at, str) => {
        const v = bySlugName.get(m.toLowerCase());
        if (!v || done.has(v.slug) || (v.caps && m !== v.name)) return m;
        // "free T3" and "free T4" are lab tests, not the compound
        if (v.caps && /free\s$/i.test(str.slice(Math.max(0, at - 5), at))) return m;
        done.add(v.slug);
        return `<a href="entry.html?slug=${v.slug}">${m}</a>`;
      });
    }).join("");
  };

  /* ---------- pages ---------- */
  const pages = {
    home() {
      $("#hero-search").addEventListener("click", () => openSearch());

      // The live figure: how many compounds have a randomized trial in people, recounted per field.
      const all = compounds();
      const fields = A.categories.filter((c) => all.some((e) => e.category === c.id));
      const picker = $("#picker");
      picker.innerHTML = [`<option value="all">all ${all.length} compounds</option>`,
        ...fields.map((c) => `<option value="${c.id}">${esc(c.name)} (${all.filter((e) => e.category === c.id).length})</option>`)].join("");
      const count = (id) => {
        const set = id === "all" ? all : all.filter((e) => e.category === id);
        const r = set.filter(hasRct).length, none = set.filter((e) => !(e.trials || []).length).length;
        const pct = set.length ? Math.round((r / set.length) * 100) : 0;
        const where = id === "all" ? "" : ` in ${cat(id).name}`;
        const claim = pct === 50 ? "Half have a randomized human trial." : pct > 50 ? "Most have a randomized human trial." : "Most have no randomized human trial.";
        const n = set.length;
        const rest = none === 0 ? "Every one has some human trial on record."
          : none === n ? (n === 1 ? "It has no human trial on record." : "None has a human trial on record.")
          : `${none} ${none === 1 ? "has" : "have"} no human trial on record.`;
        return { pct, claim, caption: `${r} of ${n} ${n === 1 ? "compound" : "compounds"}${where} ${r === 1 ? "has" : "have"} a randomized controlled trial in people. ${rest}` };
      };
      const show = (id) => {
        const c = count(id);
        const v = $("#fig-v");
        v.textContent = c.pct;
        v.classList.remove("swap"); void v.offsetWidth; v.classList.add("swap");
        $("#fig-cap").textContent = c.caption;
        $("#tested-title").textContent = c.claim;
      };
      picker.addEventListener("change", () => show(picker.value));
      show("all");

      // Browse by field: tabs on the left, the field's entries as bands on the right.
      const withEntries = A.categories.filter((c) => A.entries.some((e) => e.category === c.id));
      $("#field-count").textContent = `${cap(word(withEntries.length))} fields,`;
      const tabs = [{ id: "recent", name: "Recently updated", n: 8 }, ...withEntries.map((c) => ({ id: c.id, name: c.name, n: A.entries.filter((e) => e.category === c.id).length }))];
      $("#tabs").innerHTML = tabs.map((t, i) => `<button class="tab" role="tab" type="button" id="tab-${t.id}" data-id="${t.id}" aria-selected="${i === 0}"><b>${esc(t.name)}</b><span class="n nums">${t.n}</span></button>`).join("");
      const fill = (id) => {
        $$("#tabs .tab").forEach((b) => b.setAttribute("aria-selected", b.dataset.id === id));
        $("#bands").setAttribute("aria-labelledby", "tab-" + id);
        const list = id === "recent"
          ? [...A.entries].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 8)
          : A.entries.filter((e) => e.category === id).sort((a, b) => a.name.localeCompare(b.name));
        const shown = list.slice(0, 10);
        $("#bands").innerHTML = shown.map((e, i) => band(e, i, id === "recent" ? { note: `Updated ${fmtDate(e.updated)} · ${e.class || cat(e.category).name}` } : {})).join("") +
          (list.length > shown.length ? `<a class="band" href="codex.html?cat=${id}" data-reveal style="--i:6"><span></span><span class="band-text"><span class="band-name go">See all ${list.length} in ${esc(cat(id).name)}</span></span></a>` : "");
        reveal($("#bands"));
      };
      $("#tabs").addEventListener("click", (ev) => { const b = ev.target.closest(".tab"); if (b) fill(b.dataset.id); });
      fill("recent");

      // The range of the record: one table, from large outcome trials to none.
      const rows = ["semaglutide", "clenbuterol", "bpc-157"].map(bySlug).filter(Boolean);
      $("#range").innerHTML = `<caption class="sr-only">Three entries compared</caption>
        <thead><tr><th scope="col">Entry</th><th scope="col">Status</th><th scope="col">Human trials</th><th scope="col">Half-life</th><th scope="col">In short</th></tr></thead>
        <tbody>${rows.map((e) => {
          const hl = e.pk && e.pk.rows.find(([k]) => /half-life/i.test(k));
          const n = (e.trials || []).length;
          return `<tr>
            <th scope="row"><a class="link" href="${entryUrl(e)}">${esc(e.name)}</a><small class="muted">${esc(e.class || "")}</small></th>
            <td data-label="Status">${statusTag(e.status, e.slug)}</td>
            <td data-label="Human trials" class="nums">${n ? n : "None"}</td>
            <td data-label="Half-life">${hl ? esc(hl[1].replace(/\s*\(.*\)/, "")) : "Not published"}</td>
            <td class="sum">${sent(e.summary)}</td>
          </tr>`;
        }).join("")}</tbody>`;

    },

    codex() {
      const params = new URLSearchParams(location.search);
      const cats = A.categories.filter((c) => A.entries.some((e) => e.category === c.id));
      const useCount = (u) => u.slugs.filter(bySlug).length;
      const uses = USES.filter(useCount);
      // Fields and use cases each take several picks: any of the picked fields, and any of the picked uses.
      const state = {
        q: params.get("q") || "",
        cats: listParam(params.get("cat"), (id) => cats.some((c) => c.id === id)),
        uses: listParam(params.get("use"), (id) => uses.some((u) => u.id === id)),
        status: "all", sort: "field"
      };
      const statuses = [...new Set(A.entries.map((e) => e.status))];
      $("#codex-filters").innerHTML = `
        <label><span class="sr-only">Filter entries</span><input class="field" id="codex-q" type="search" placeholder="Filter by name, alias or tag"></label>
        ${selectBox("status-filter", "Filter by status", `<option value="all">Any status</option>` + statuses.map((s) => `<option value="${esc(s)}">${esc(cap(s))}</option>`).join(""))}
        ${selectBox("sort", "Sort", `<option value="field">By field, A to Z</option><option value="name">A to Z</option><option value="updated">Recently updated</option>`)}
        <p class="count nums" id="codex-count" aria-live="polite"></p>
        <p class="filter-note" id="use-note" hidden></p>
        ${supportCard()}`;
      const q = $("#codex-q");
      q.value = state.q;
      const chip = (kind, id, name, n) => `<button class="tab" type="button" data-${kind}="${id}" aria-pressed="false"><b>${esc(name)}</b>${n == null ? "" : `<span class="n nums">${n}</span>`}</button>`;
      $("#use-chips").innerHTML = [chip("use", "all", "Any"), ...uses.map((u) => chip("use", u.id, u.name, useCount(u)))].join("");
      $("#cat-chips").innerHTML = [chip("cat", "all", "All", A.entries.length), ...cats.map((c) => chip("cat", c.id, c.name, A.entries.filter((e) => e.category === c.id).length))].join("");
      const usesOfEntry = (e) => usesFor(e.slug).map((u) => u.id);
      const pick = (row, set) => $$(`${row} .tab`).forEach((b) => {
        const id = b.dataset.cat || b.dataset.use;
        b.setAttribute("aria-pressed", id === "all" ? !set.size : set.has(id));
      });

      // On phones the two tab rows fold behind one line that counts the picks, so the list starts on the first screen.
      const fold = $("#filter-fold");
      const narrow = matchMedia("(max-width: 56rem)");
      if (fold) { fold.open = !narrow.matches; narrow.addEventListener("change", () => (fold.open = !narrow.matches)); }

      function render() {
        pick("#cat-chips", state.cats);
        pick("#use-chips", state.uses);
        const picks = state.cats.size + state.uses.size;
        if (fold) $("#fold-count").textContent = picks ? `${picks} picked` : "";
        const list = A.entries
          .filter((e) => (!state.cats.size || state.cats.has(e.category))
            && (!state.uses.size || usesOfEntry(e).some((u) => state.uses.has(u)))
            && (state.status === "all" || e.status === state.status) && matches(e, state.q))
          .sort((a, b) => state.sort === "updated" ? b.updated.localeCompare(a.updated) : byName(a, b));
        $("#codex-count").textContent = `${list.length} ${list.length === 1 ? "entry" : "entries"}`;
        // Picked use cases say what they cover and link across to their stacks.
        const picked = uses.filter((u) => state.uses.has(u.id));
        const un = $("#use-note");
        const ns = STK.items.filter((x) => (x.uses || []).some((u) => state.uses.has(u))).length;
        un.hidden = !picked.length;
        un.innerHTML = !picked.length ? "" : `${picked.length === 1 ? esc(picked[0].note) : `Entries filed under any of ${picked.map((u) => esc(u.name.toLowerCase())).join(", ")}.`} Filed by what a compound is studied or used for, not by whether it works.${ns ? ` <a class="link go" href="stacks.html?use=${[...state.uses].join(",")}">${ns} ${ns === 1 ? "stack" : "stacks"} for ${picked.length === 1 ? esc(picked[0].name.toLowerCase()) : "these use cases"}</a>` : ""}`;
        // The field sort sections the list by field, unless one field is all that's showing.
        const grouped = state.sort === "field" && state.cats.size !== 1;
        // The affiliate row only sits in the unsectioned list of every field, never inside a field.
        const affAt = grouped || state.cats.size ? -1 : Math.min(5, list.length - 1);
        let n = 0;
        const row = (e) => band(e, n % 8, { cls: "with-uses", tail: usesCol(usesOfEntry(e), state.uses) });
        const rows = (items) => items.map((e) => row(e) + (n++ === affAt ? affRow() : "")).join("");
        $("#codex-list").innerHTML = !list.length ? `<p class="empty-state">No entries match these filters. <button class="text-btn" type="button" id="clear-filters">Clear them</button>.</p>`
          : !grouped ? rows(list)
          : cats.map((c) => [c, list.filter((e) => e.category === c.id)]).filter(([, items]) => items.length).map(([c, items]) => `
          <section class="field-block" aria-label="${esc(c.name)}">
            <h2 class="month-h" data-reveal>${esc(c.name)} <span class="nums">${items.length} ${items.length === 1 ? "entry" : "entries"}</span></h2>
            <div class="bands">${rows(items)}</div>
          </section>`).join("");
        const cf = $("#clear-filters");
        if (cf) cf.onclick = () => { state.q = ""; state.cats.clear(); state.uses.clear(); state.status = "all"; q.value = ""; $("#status-filter").value = "all"; render(); };
        reveal($("#codex-list"));
        const url = new URL(location);
        state.q ? url.searchParams.set("q", state.q) : url.searchParams.delete("q");
        setParam(url, "cat", state.cats);
        setParam(url, "use", state.uses);
        history.replaceState(null, "", url);
      }
      q.addEventListener("input", () => { state.q = q.value.trim(); render(); });
      $("#cat-chips").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { toggle(state.cats, b.dataset.cat); render(); } });
      $("#use-chips").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { toggle(state.uses, b.dataset.use); render(); } });
      $("#status-filter").addEventListener("change", (e) => { state.status = e.target.value; render(); });
      $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
      render();
    },

    updates() {
      /* A dated log of the record itself. Every row is built from an entry's or stack's own added and updated
       * dates, so nothing here is hand-kept and it cannot fall out of step with the data. */
      const state = { kind: "all", type: "all" };
      $("#updates-filters").innerHTML = `
        ${selectBox("updates-kind", "Show", `<option value="all">Added and revised</option><option value="new">Newly added</option><option value="updated">Revised</option>`)}
        ${selectBox("updates-type", "Type", `<option value="all">Everything</option><option value="compound">Compounds</option><option value="article">Guides</option><option value="stack">Stacks</option>`)}
        <p class="count nums" id="updates-count" aria-live="polite"></p>
        <p class="filter-note">Records that predate the codex keeping an added date show only their latest revision.</p>
        ${supportCard()}`;
      $("#updates-kind").value = state.kind;
      $("#updates-type").value = state.type;
      // One row per thing that happened: a record arriving, and any later day it was revised.
      const events = [];
      for (const e of A.entries) {
        if (e.added) events.push({ date: e.added, kind: "new", type: e.type, name: e.name, e });
        if (e.updated && e.updated !== e.added) events.push({ date: e.updated, kind: "updated", type: e.type, name: e.name, e });
      }
      for (const s of STK.items) {
        if (s.added) events.push({ date: s.added, kind: "new", type: "stack", name: s.name, s });
        if (s.updated && s.updated !== s.added) events.push({ date: s.updated, kind: "updated", type: "stack", name: s.name, s });
      }
      const monthOf = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-US", { year: "numeric", month: "long" });
      const kindName = (k) => (k === "new" ? "Added" : "Revised");
      function render() {
        const list = events
          .filter((v) => (state.kind === "all" || v.kind === state.kind) && (state.type === "all" || v.type === state.type))
          .sort((a, b) => b.date.localeCompare(a.date) || (a.kind === b.kind ? 0 : a.kind === "new" ? -1 : 1) || a.name.localeCompare(b.name));
        $("#updates-count").textContent = `${list.length} ${list.length === 1 ? "change" : "changes"}`;
        // Grouped by month, then dated inside it, so a long log stays readable.
        const months = [];
        for (const v of list) {
          const key = v.date.slice(0, 7);
          if (!months.length || months[months.length - 1].key !== key) months.push({ key, label: monthOf(v.date), rows: [] });
          months[months.length - 1].rows.push(v);
        }
        $("#updates-list").innerHTML = list.length ? months.map((m) => {
          // Within a month, one heading per day and kind, so each row needs no tag of its own.
          const days = [];
          for (const v of m.rows) {
            const last = days[days.length - 1];
            if (!last || last.date !== v.date || last.kind !== v.kind) days.push({ date: v.date, kind: v.kind, rows: [] });
            days[days.length - 1].rows.push(v);
          }
          return `
          <section class="letter-block" aria-label="${esc(m.label)}">
            <h2 class="letter-h" data-reveal>${esc(m.label)} <span class="nums">${m.rows.length}</span></h2>
            ${days.map((d) => `
            <h3 class="updates-day nums" data-reveal>${esc(fmtDate(d.date))} <span class="updates-kind">${kindName(d.kind)}</span></h3>
            <div class="bands">${d.rows.map((v, i) => v.s
              ? stackBand(v.s, i % 8)
              : band(v.e, i % 8, { note: `${v.type === "article" ? "Guide" : v.e.class || "Compound"} \u00b7 ${cat(v.e.category).name}` })).join("")}</div>`).join("")}
          </section>`;
        }).join("") : `<p class="empty-state">Nothing matches that filter.</p>`;
        reveal($("#updates-list"));
      }
      $("#updates-kind").addEventListener("change", (e) => { state.kind = e.target.value; render(); });
      $("#updates-type").addEventListener("change", (e) => { state.type = e.target.value; render(); });
      render();
    },

    archive() {
      const state = { q: "", type: "all" };
      $("#archive-filters").innerHTML = `
        <label><span class="sr-only">Search the archive</span><input class="field" id="archive-q" type="search" placeholder="Search the archive"></label>
        ${selectBox("archive-type", "Type", `<option value="all">All types</option><option value="compound">Compounds</option><option value="article">Guides</option>`)}
        <p class="count nums" id="archive-count" aria-live="polite"></p>
        ${supportCard()}`;
      // The archive is an index: A to Z, one section per letter. Names that open on a digit or a Greek letter file under #.
      const letterOf = (e) => { const c = e.name.normalize("NFD").charAt(0).toUpperCase(); return /[A-Z]/.test(c) ? c : "#"; };
      const ALPHA = ["#", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
      function render() {
        const list = A.entries
          .filter((e) => (state.type === "all" || e.type === state.type) && matches(e, state.q))
          .sort(byName);
        $("#archive-count").textContent = `${list.length} ${list.length === 1 ? "record" : "records"}`;
        const groups = new Map(ALPHA.map((l) => [l, []]));
        list.forEach((e) => groups.get(letterOf(e)).push(e));
        const filled = ALPHA.filter((l) => groups.get(l).length);
        const id = (l) => "letter-" + (l === "#" ? "num" : l);
        const jump = `<nav class="az" aria-label="Jump to a letter">${ALPHA.map((l) => groups.get(l).length
          ? `<a href="#${id(l)}">${l}</a>` : `<span aria-hidden="true">${l}</span>`).join("")}</nav>`;
        $("#archive-list").innerHTML = list.length ? jump + filled.map((l) => {
          const items = groups.get(l);
          return `
          <section class="letter-block" id="${id(l)}" aria-label="${l === "#" ? "Numbers and symbols" : "Letter " + l}">
            <h2 class="letter-h" data-reveal>${l} <span class="nums">${items.length}</span></h2>
            <div class="bands">${items.map((e, i) => band(e, i % 8, {
              note: `${e.type === "article" ? "Guide" : e.class || "Compound"} · ${cat(e.category).name}`
            })).join("")}</div>
          </section>`;
        }).join("") : `<p class="empty-state">Nothing in the archive matches.</p>`;
        reveal($("#archive-list"));
      }
      $("#archive-q").addEventListener("input", (e) => { state.q = e.target.value.trim(); render(); });
      $("#archive-type").addEventListener("change", (e) => { state.type = e.target.value; render(); });
      render();
    },

    entry() {
      const slug = currentSlug();
      const e = bySlug(slug);
      // entry.html?slug=… is the old address: send the reader (and search engines) on to the entry's own page.
      if (e && !document.body.dataset.slug && /^https?:/.test(location.protocol)) { location.replace(entryUrl(e) + location.hash); return; }
      const host = $("#entry");
      if (!e) {
        document.title = `Entry not found · ${A.site.title}`;
        // The closest entries: any that share a word with the name that was asked for.
        const terms = slug.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 1);
        const near = A.entries.map((x) => ({ x, n: terms.filter((w) => (x.slug + " " + haystack(x)).includes(w)).length }))
          .filter((r) => r.n).sort((a, b) => b.n - a.n || byName(a.x, b.x)).slice(0, 5).map((r) => r.x);
        host.innerHTML = `<div class="wrap spread page-title">
            <div class="side"><p>${slug ? `Nothing in the codex is filed under “${esc(slug)}”.` : "This link doesn't name an entry."}</p></div>
            <div class="main"><h1>Entry not found</h1>
              <div class="hero-actions"><button class="button" type="button" id="nf-search">Search the codex</button><a class="link go" href="codex.html">Browse every entry</a><a class="link go" href="${esc(reportUrl("Entry request: " + slug))}" target="_blank" rel="noopener">Request this entry</a></div>
            </div>
          </div>
          ${near.length ? `<section class="wrap spread entry-sec"><div class="side"><h2>Closest entries</h2></div><div class="main"><div class="bands">${near.map((x, i) => band(x, i)).join("")}</div></div></section>` : ""}`;
        $("#nf-search").addEventListener("click", () => openSearch(terms.join(" ")));
        return;
      }
      // Same title tools/build.js writes into the static page, so search engines see one title either way.
      document.title = e.type === "compound" ? `${e.name}: dosage, half-life and side effects · ${A.site.title}` : `${e.name} · ${A.site.title}`;
      const md = $('meta[name="description"]');
      if (md && e.summary) md.setAttribute("content", strip(e.summary));
      const isCompound = e.type === "compound";
      // Every section is a spread with an id, and joins the contents list in the head.
      const toc = [];
      const sec = (id, title, note, body, listed = true) => {
        if (listed) toc.push([id, title]);
        return `<section class="wrap spread entry-sec" id="${id}" aria-labelledby="${id}-h"><div class="side"><h2 id="${id}-h" data-reveal>${esc(title)}</h2>${note ? `<p class="note" data-reveal style="--i:1">${note}</p>` : ""}</div><div class="main" data-reveal style="--i:1">${body}</div></section>`;
      };
      const out = [];
      // One risk row, used by the risk grid and the interactions list alike.
      const riskRow = (r, name) => `
          <div class="risk lv-${esc(r.level || "unknown")}">
            <div class="risk-top"><span class="risk-sys">${esc(name)}<span class="lv">${esc(cap(r.level || "unknown"))} risk</span></span>${r.detail ? `<button class="plus" type="button" aria-expanded="false" aria-label="More about ${esc(name)}">+</button>` : ""}</div>
            <p>${sent(r.text)}</p>
            ${badge(r.evidence)}
            ${r.detail ? `<div class="risk-detail" hidden><p>${sent(r.detail)}</p>${refsLine(r.refs)}</div>` : ""}
          </div>`;
      const riskKey = `<div class="risk-key" aria-hidden="true"><span>Risk, and how serious</span><span>What the record shows, and how strong the evidence is</span></div>`;
      const isInter = (r) => /interact/i.test(r.system || "");
      const inter = isCompound ? [...((A.interactions || {})[e.slug] || []), ...(e.risks || []).filter(isInter)] : [];
      const risks = (e.risks || []).filter((r) => !isInter(r));

      // profile: editorial scores. A low risk score on a thin human record is drawn without colour and says so.
      if (e.profile) {
        const mine = store.get("atlas-rate-" + e.slug) || {};
        const hasMine = Object.keys(mine).length > 0;
        const thinRecord = !hasRct(e) && (!(e.trials || []).some((t) => /human/.test(t.evidence)) || (e.risks || []).filter((r) => r.level === "unknown").length >= 2);
        const thin = (r) => thinRecord && r.neg && /risk/i.test(r.label) && r.score <= 2;
        const anyThin = e.profile.rows.some(thin);
        const tone = (r) => (thin(r) ? "var(--muted)" : `var(--risk-${Math.min(5, Math.max(1, r.score))})`);
        out.push(sec("profile", "Profile", `Editorial scores from 1 to 5, relative to similar compounds. Risk rows, where higher is worse, run from green at 1 to red at 5. <a class="link-plain" href="about.html#profile">How scores are set</a>.`, `
          <div class="sheet profile" id="profile">
            ${e.profile.rows.map((r) => `
              <div class="p-wrap">
                <div class="p-row${r.neg ? " neg" : ""}${thin(r) ? " thin" : ""}"${r.neg ? ` style="--rk: ${tone(r)}"` : ""}><span class="p-label">${esc(r.label)}${thin(r) ? `<span class="p-flag">Thin human record</span>` : ""}</span>${meter(r.score, r.neg ? "graded" : "")}<span class="p-score nums">${r.score} of 5</span></div>
                <div class="p-mine" data-label="${esc(r.label)}" ${hasMine ? "" : "hidden"}><span>Your score</span>${mineMeter(mine[r.label] || 0, r.label)}<span class="p-score nums">${mine[r.label] ? mine[r.label] + " of 5" : "Not set"}</span></div>
              </div>`).join("")}
            ${e.profile.note || anyThin ? `<p class="soft small" style="margin-top:1rem">${e.profile.note ? sent(e.profile.note) + " " : ""}${anyThin ? "A low risk score on a thin human record means little is known, not that little is risky, so it is drawn without colour." : ""}</p>` : ""}
          </div>
          <div class="sheet rate-bar"><span>${hasMine ? "You have scored this compound. Your scores stay in this browser and are not part of the codex's assessment." : "Score it yourself. Your scores stay in this browser and are not part of the codex's assessment."}</span><button class="button quiet" id="rate-btn" type="button">${hasMine ? "Edit my scores" : "Add my scores"}</button></div>`));
      }

      // risks: how serious, then how strong the evidence
      if (risks.length) {
        out.push(sec("risk", "Risk", `How serious each risk is, then how strong the evidence behind it is. Open one for the detail. <a class="link-plain" href="about.html#risk-levels">How risk is rated</a>.`,
          `<div class="risks">${riskKey}${risks.map((r) => riskRow(r, r.system)).join("")}</div>`));
      }

      // interactions and cautions (js/interactions.js, plus any interaction rows from the risk grid)
      if (isCompound) {
        out.push(sec("interactions", "Interactions", "Other drugs, supplements and conditions that change this compound's risk.", inter.length
          ? `<div class="risks">${riskKey}${inter.map((r) => riskRow(r, r.with || r.system)).join("")}</div>`
          : `<div class="sheet no-dose"><p><strong>No interactions recorded.</strong> This entry doesn't list any yet. That is a gap in the codex, not evidence that none exist. For an approved medicine, the label's interactions section is the place to look, and a pharmacist can check everything you take together.</p></div>`));
      }

      // legal status by jurisdiction (js/legal.js). A jurisdiction with no row is "not yet checked", never "unregulated".
      const legal = isCompound ? (A.legal || {})[e.slug] || [] : [];
      if (isCompound && !(e.parts || []).length) {
        const seen = new Set(legal.map((r) => r.where));
        const unchecked = Object.keys(JUR).filter((k) => !seen.has(k)).map((k) => JUR[k]);
        const legalNote = `Where it is a prescription medicine, controlled, or banned, from each regulator's own schedule or register.${A.legalChecked ? ` Checked ${fmtDate(A.legalChecked)}.` : ""}`;
        out.push(sec("legal", "Legal status", legalNote, `
          <div class="sheet">
            ${legal.length ? `<table class="table legal"><tbody>${legal.map((r) => `<tr><th scope="row">${esc(JUR[r.where] || r.where)}</th><td><span class="st ${LK[r.kind] || "t-plain"}">${esc(r.status)}</span><p>${sent(r.text)}</p>${refsLine(r.refs)}</td></tr>`).join("")}</tbody></table>` : `<p><strong>No legal status recorded.</strong> This entry doesn't list any jurisdiction yet.</p>`}
            ${legal.length && unchecked.length ? `<p class="soft small" style="margin-top:1rem">Not yet checked: ${esc(unchecked.join(", "))}. A gap here is not a sign the compound is unregulated there.</p>` : ""}
            <p class="caveat">Law changes, and possession, import and sale are often treated differently. This is a summary of the record, not legal advice.</p>
          </div>`));
      }

      // monitoring
      const mon = (A.monitoring || {})[e.slug];
      const monNote = "Which markers this compound makes worth watching. Target ranges are left out on purpose.";
      if (mon && ((mon.markers && mon.markers.length) || (mon.watch && mon.watch.length))) {
        out.push(sec("monitoring", "Monitoring", monNote, `
          <div class="sheet">
            ${mon.markers && mon.markers.length ? `<table class="table"><tbody>${mon.markers.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${sent(v)}</td></tr>`).join("")}</tbody></table>` : ""}
            ${mon.watch && mon.watch.length ? `<div class="watch"><h3>Warning signs</h3><ul>${mon.watch.map((w) => `<li>${sent(w)}</li>`).join("")}</ul></div>` : ""}
            <p class="caveat">${mon.note ? sent(mon.note) + " " : ""}What a result means depends on the person, the lab and the assay. Take results to a clinician.</p>
          </div>`));
      } else if (isCompound) {
        out.push(sec("monitoring", "Monitoring", monNote,
          `<div class="sheet no-dose"><p><strong>No markers recorded.</strong> This entry doesn't list compound-specific markers yet. That is a gap in the codex, not a sign that nothing needs watching. A clinician can say which tests fit your situation.</p></div>`));
      }

      // trials
      if (isCompound) {
        const n = (e.trials || []).length;
        out.push(sec("trials", "Human clinical record", n ? `${cap(word(n))} ${n === 1 ? "trial" : "trials"} recorded, each with the editor's reading.` : "", n
          ? e.trials.map((t) => `
              <article class="sheet trial">
                <h3>${esc(t.title)} ${badge(t.evidence)}</h3>
                <p class="trial-meta">${t.meta.map(esc).join(" · ")}</p>
                <p>${sent(t.body)}</p>
                ${t.note ? `<p class="editor-note"><b>Editor's note.</b> ${sent(t.note)}</p>` : ""}
                ${refsLine(t.refs)}
              </article>`).join("")
          : `<div class="sheet"><p>${sent(e.noTrials || "No controlled human trials are recorded for this compound.")}</p>${refsLine(e.noTrialsRefs)}</div>`));
      }

      // anecdotes (js/anecdotes.js): the editor's collection, then readers' own reports. Below the record, and never a dose.
      if (isCompound) {
        const KIND = { effect: "Effect", side: "Side effect", none: "No effect noticed" };
        const OFTEN = { often: [3, "Often reported"], some: [2, "Sometimes reported"], single: [1, "One report"] };
        const REC = { agrees: "The record backs this up.", silent: "The record has nothing on this yet.", disagrees: "The record points the other way." };
        const said = (a) => `<p class="anec-said">${a.verbatim ? `“${esc(String(a.text).trim())}”` : sent(a.text)}</p>`;
        const recordLine = (a) => a.record ? `<p class="anec-record rec-${esc(a.record)}"><b>${REC[a.record] || ""}</b> ${a.recordNote ? sent(a.recordNote) : ""}</p>${refsLine(a.refs)}` : "";
        const anecKey = `<div class="risk-key anec-key" aria-hidden="true"><span>What was reported, and how often</span><span>What people say, where they said it, and how it sits against the record</span></div>`;

        const ane = (A.anecdotes || {})[e.slug] || [];
        out.push(sec("anecdotes", "Anecdotal reports", `What people say they noticed, collected by the editor and set against the record. Anecdote is the weakest grade there is. <a class="link-plain" href="about.html#anecdotes">How anecdotes are collected</a>.`, ane.length
          ? `<div class="risks anecs">${anecKey}${ane.map((a) => {
              const [n, often] = OFTEN[a.often] || OFTEN.single;
              const src = a.source || {};
              const where = src.name ? (src.href ? `<a class="link-plain" href="${esc(src.href)}" target="_blank" rel="noopener">${esc(src.name)}</a>` : esc(src.name)) : "";
              return `
              <article class="anec">
                <p class="anec-kind">${esc(KIND[a.kind] || "Reported")}<span class="anec-often"><span class="meter often" aria-hidden="true">${[1, 2, 3].map((i) => `<i class="${i <= n ? "on" : ""}"></i>`).join("")}</span>${often}</span></p>
                <div class="anec-body">
                  ${said(a)}
                  <p class="anec-src">${badge("anecdotal")}${where ? `<span>${where}${src.year ? `, <span class="nums">${esc(src.year)}</span>` : ""}</span>` : ""}</p>
                  ${recordLine(a)}
                </div>
              </article>`;
            }).join("")}</div>`
          : `<div class="sheet no-dose"><p><strong>No anecdotes collected yet.</strong> The editor hasn't gathered reports for this compound. That is a gap in the collection, not a sign that nobody has reported anything.</p></div>`));

        const rep = (A.readerReports || {})[e.slug] || [];
        const tracker = A.site.contact && A.site.contact.href ? A.site.contact.href.replace(/\/new$/, "/") : "";
        const month = (d) => new Date(d + "T00:00:00").toLocaleDateString("en-US", { year: "numeric", month: "long" });
        const withName = (w) => { const x = bySlug(w); return x ? `<a class="link-plain" href="${entryUrl(x)}">${esc(x.name)}</a>` : esc(w); };
        const reportBody = `Compound: ${e.name}\n\n` +
          `What you noticed (a change, a side effect, or nothing at all):\n\n\n` +
          `Roughly how many weeks in you noticed it:\n\n` +
          `Anything else you were taking at the same time:\n\n` +
          `What happened when you stopped, if you did:\n\n` +
          `Anything else that may have played a part (sleep, diet, training, illness):\n\n` +
          `---\nPlease leave out doses, vendors, product names and anything that identifies you. This tracker is public. Reports are read before they appear in the codex, and doses, vendors and identifying details are removed.`;
        out.push(sec("reader-reports", "Reader reports", `Sent in by readers and read by the editor before they go up. Each is one person's account, unverified, and not part of the codex's assessment.`, `
          ${rep.length ? `<div class="risks anecs">${rep.map((r) => {
            const facts = [
              r.weeks ? `Noticed after <span class="nums">${esc(r.weeks)}</span> ${+r.weeks === 1 ? "week" : "weeks"}` : "",
              (r.with || []).length ? `Alongside ${r.with.map(withName).join(", ")}` : "",
              r.stopped ? `On stopping: ${esc(String(r.stopped).trim().replace(/\.$/, ""))}` : ""
            ].filter(Boolean);
            return `
            <article class="anec reader">
              <p class="anec-kind">${esc(KIND[r.kind] || "Reported")}<span class="anec-often">${r.sent ? `Sent <span class="nums">${esc(month(r.sent))}</span>` : "Reader report"}</span></p>
              <div class="anec-body">
                ${said(r)}
                ${facts.length ? `<p class="anec-facts">${facts.join("<span aria-hidden=\"true\"> · </span>")}</p>` : ""}
                <p class="anec-src">${badge("anecdotal")}<span class="ev t-plain">Unverified</span>${r.issue && tracker ? `<span><a class="link-plain" href="${esc(tracker + r.issue)}" target="_blank" rel="noopener">Report <span class="nums">#${esc(r.issue)}</span></a></span>` : ""}</p>
                ${r.note ? `<p class="anec-record rec-note"><b>Editor's note.</b> ${sent(r.note)}</p>` : ""}
              </div>
            </article>`;
          }).join("")}</div>` : `<div class="sheet no-dose"><p><strong>No reader reports yet.</strong> Nobody has sent one in for this compound. If you have used it, yours can be the first.</p></div>`}
          <div class="sheet anec-send">
            <div>
              <h3>Send your own report</h3>
              <p>Say what you noticed, good, bad or nothing, and leave out doses, vendors and your name. The tracker is public, so anything you write there can be read by anyone. Reports are read before they appear here, and opening one needs a free GitHub account.</p>
            </div>
            <a class="button" href="${esc(reportUrl("Reader report: " + e.name, reportBody))}" target="_blank" rel="noopener">Send a report</a>
          </div>`));
      }

      // What a named source reports, under the record and never merged into it. Used by dosing and by
      // pharmacokinetics, which each pass their own closing caveat and their own empty-block wording.
      const CONF = {
        wide: ["Widely reported", "t-weak"], some: ["Some reports", "t-weak"],
        thin: ["Thinly reported", "t-plain"], none: ["No human use on record", "t-plain"]
      };
      const REPORTED_CAVEAT = {
        dosing: "These are anecdotes from real-world use: amounts people say they take, not amounts anyone has tested. The tier words are the source's own and describe where an amount sits among people running it, not whether it is safe or whether it works. A record of practice, not a recommendation.",
        pk: "These are figures a named source gives, not measurements anyone has published. Where the table above states a gap, this does not close it: a figure in circulation is not a figure that has been measured."
      };
      const REPORTED_EMPTY = {
        dosing: "<strong>Nothing to report.</strong> No human use of this compound is on record, so there is no reported amount to give. That absence is the finding.",
        pk: "<strong>Nothing to report.</strong> No source gives a figure for how long this compound lasts. That absence is the finding."
      };
      // One block per source, so two sources that disagree are both shown rather than one winning.
      const reportedBlock = (kind) => (r) => {
        const [label, tone] = CONF[r.confidence] || CONF.thin;
        const rows = r.rows || [], x = r.source || {};
        const where = x.name ? (x.href
          ? `<a class="link-plain" href="${esc(x.href)}" target="_blank" rel="noopener">${esc(x.name)}</a>${x.year ? `, <span class="nums">${esc(x.year)}</span>` : ""}`
          : esc(x.name) + (x.year ? `, ${esc(x.year)}` : "")) : "";
        return `
          <div class="sheet reported-dose">
            <p class="anec-kind">${where || "Reported use"} <span class="ev ${tone}">${esc(label)}</span></p>
            ${rows.length
              ? `<table class="table"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${sent(v)}</td></tr>`).join("")}</tbody></table>`
              : `<p>${REPORTED_EMPTY[kind]}</p>`}
            ${r.note ? `<p class="caveat">${sent(r.note)}</p>` : ""}
          </div>`;
      };
      const reportedRun = (list, kind) => {
        if (!list || !list.length) return "";
        return list.map(reportedBlock(kind)).join("") + `
            <p class="caveat reported-caveat">${REPORTED_CAVEAT[kind]}</p>`;
      };

      // dosing: labels and trials first, then what people report taking, graded and kept apart
      if (isCompound) {
        const d = (A.dosing || {})[e.slug];
        const fixed = "These are the amounts studied or approved, recorded for reference. They are not a recommendation, and they are not adjusted for any individual.";
        if (d) {
          out.push(sec("dosing", "Dosing", `${esc(d.source || "Source")} ${badge(d.evidence)}`, `
            ${(d.rows || []).length ? `<div class="sheet">
              <table class="table"><tbody>${d.rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${sent(v)}</td></tr>`).join("")}</tbody></table>
              <p class="caveat">${d.note ? sent(d.note) + " " : ""}${fixed}</p>${refsLine(d.refs)}
            </div>` : ""}
            ${(d.reported || []).length && gated("reported-dosing") ? gatePanel(d.reported.length) : reportedRun(d.reported, "dosing")}`));
        } else {
          const special = (A.site.noDoseBySlug || {})[e.slug];
          out.push(sec("dosing", "Dosing in labels and trials", "Only regulator labels and doses a published trial gave are recorded here.", `
            <div class="sheet no-dose"><p><strong>${special ? "No dose listed here." : "No established human dose."}</strong> ${esc(special || A.site.noDose[e.status] || A.site.noDose.default)}</p></div>`));
        }
      }

      // pharmacokinetics
      if (e.pk) {
        const pkr = (A.pkReported || {})[e.slug];
        out.push(sec("pk", "Pharmacokinetics", `Source quality ${badge(e.pk.evidence)}`, `
          <div class="sheet">
            <table class="table"><tbody>${e.pk.rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${sent(v)}</td></tr>`).join("")}</tbody></table>
            ${e.pk.note ? `<p class="soft" style="margin-top:1rem;font-size:1rem">${sent(e.pk.note)}</p>` : ""}${refsLine(e.pk.refs)}
          </div>
          ${reportedRun(pkr, "pk")}`));
      }

      // activity
      if (e.activity && e.activity.length) {
        out.push(sec("mechanism", "Mechanism and receptor activity", "Choose a mechanism to read the detail beside it.", `
          <div class="act">
            <div class="act-list">${e.activity.map((a, i) => `
              <button class="act-item${i === 0 ? " sel" : ""}" type="button" data-i="${i}" aria-pressed="${i === 0}">
                <span class="act-top"><span>${esc(a.title)}</span>${badge(a.evidence)}</span>
                <span class="act-sum">${sent(a.summary)}</span>
              </button>`).join("")}</div>
            <div class="act-detail" id="act-detail" aria-live="polite"></div>
          </div>`));
      }

      // article sections, with each compound they name linked to its own entry
      if (e.sections) e.sections.forEach((s, i) => out.push(sec("part-" + (i + 1), s.heading, "", `<div class="sheet prose">${linkCompounds(s.body, e.slug)}</div>`)));

      // references
      const ids = new Set();
      [...(e.risks || []), ...inter, ...legal, ...(e.activity || []), ...(e.trials || []), ...((A.anecdotes || {})[e.slug] || []), { refs: e.noTrialsRefs }, { refs: e.refs }, e.pk || {}, (A.dosing || {})[e.slug] || {}].forEach((x) => (x.refs || []).forEach((r) => ids.add(r)));
      if (ids.size) {
        const sorted = [...ids].sort((a, b) => a - b);
        out.push(ornament);
        out.push(sec("references", "References", "Linked to a PubMed search where the source is a paper.", `<div class="sheet"><ol class="refs-list nums">${sorted.map((id) => refItem(id, A.references[id])).join("")}</ol></div>`));
      }

      // Stacks this compound is part of.
      const inStacks = STK.items.filter((x) => x.parts.some((p) => p.slug === e.slug)).sort(byName);
      if (inStacks.length) out.push(sec("stacks", "In stacks", "Combinations that include this compound, graded on the pair itself.", `<div class="bands">${inStacks.map((x, i) => stackBand(x, i)).join("")}</div>`));

      // A blend lists what is in it; an ingredient lists the blends it is sold in. Neither repeats under Related.
      const parts = (e.parts || []).map(bySlug).filter(Boolean);
      const inBlends = A.entries.filter((x) => (x.parts || []).includes(e.slug)).sort(byName);
      if (parts.length) out.push(sec("ingredients", "Ingredients", "Each ingredient's own record. The blend is no better studied than its weakest part.", `<div class="bands">${parts.map((r, i) => band(r, i)).join("")}</div>`));
      if (inBlends.length) out.push(sec("in-blends", "Sold in blends", "Blends that contain this compound. None has been studied as a combination.", `<div class="bands">${inBlends.map((r, i) => band(r, i)).join("")}</div>`));
      const shown = new Set([...parts, ...inBlends]);
      const related = (e.related || []).map(bySlug).filter((r) => r && !shown.has(r));
      // Editor's notes: the owner's opinion, in a marked box apart from the graded record, in both views.
      const notes = (A.site.editorNotes || []).filter((n) => (n.slugs || []).includes(e.slug));
      const noteBody = notes.length ? `<div class="sheet editor-note">${notes.map((n) => `<p class="anec-kind">Editor's note <span class="ev t-plain">Opinion</span></p><p>${esc(n.text)}</p>`).join("")}<p class="caveat">An opinion, not part of the graded record, and not a claim about what any product does.</p></div>` : "";
      if (noteBody) out.push(sec("editor-note", "Editor's note", "", noteBody, false));
      if (related.length) out.push(sec("related", "Related", "", `<div class="bands">${related.map((r, i) => band(r, i)).join("")}</div>`, false));
      // "X vs Y" pages (js/versus.js, written by tools/build.js) this compound is one side of.
      const vs = (A.versus || []).filter((p) => p.includes(e.slug)).map(([x, y]) => [bySlug(x), bySlug(y)]).filter(([x, y]) => x && y);
      if (vs.length) out.push(sec("compared", "Compared with", "Side by side, from each record. Neither is ranked.", `<ul class="vs-list">${vs.map(([x, y]) => `<li><a class="link" href="vs/${encodeURIComponent(x.slug + "-vs-" + y.slug)}/">${esc(x.name)} vs ${esc(y.name)}</a></li>`).join("")}</ul>`, false));
      if (A.site.coaching) out.push(sec("coaching", "Coaching", "", coachingSheet([e.slug, "cat:" + e.category]), false));
      const soldFull = isCompound ? soldAt(e) : "";
      if (soldFull) out.push(sec("sold", "Where it's sold", "", soldFull, false));
      else if (mainSource() && !isBanned(e)) out.push(sec("support", "Support", "", supportBand(true), false));
      // The record: dates, a citation to copy, a printable copy to take to a clinician, and the way to report an error.
      const here = /^https?:/.test(location.protocol) ? new URL(entryUrl(e), document.baseURI).href : "";
      const cite = `Atlas Codex. “${e.name}.” Last updated ${fmtDate(e.updated)}.${here ? " " + here : ""}`;
      out.push(sec("record", "Record", "", `<p class="updated nums">Added ${fmtDate(e.added)}. Last updated ${fmtDate(e.updated)}.</p>
        <p class="cite">${esc(cite)}</p>
        <div class="record-actions">
          <button class="button quiet" type="button" id="print-btn">Print or save as PDF</button>
          <button class="code-btn" type="button" data-code="${esc(cite)}">Copy citation</button>
          <a class="link go" href="${esc(reportUrl("Correction: " + e.name, "Entry: " + (here || e.slug) + "\n\nWhat is wrong, and the source that shows it:\n"))}" target="_blank" rel="noopener">Report an error in this entry</a>
        </div>
        <p class="disclaimer" style="margin-top:1.5rem">${esc(A.site.disclaimer)}</p>`, false));

      /* The simple view: the same record in plain words, for a reader who wants to know what a compound is
         taken for, how people run it and what to watch before, or instead of, reading the full record. It is
         assembled from the record, plus the hand-written lines in js/simple.js, and it never says more than
         the record does: every claim keeps its grade, every dose keeps its source, and the full record is
         one press away from every section. */
      const simpleOut = [];
      if (isCompound) {
        const S = (A.simple || {})[e.slug] || {};
        const ssec = (id, title, body) => `<section class="wrap spread entry-sec simple-sec" id="s-${id}" aria-labelledby="s-${id}-h"><div class="side"><h2 id="s-${id}-h">${esc(title)}</h2></div><div class="main">${body}</div></section>`;
        const toFull = (id, text) => `<p class="simple-more"><button class="link go to-full" type="button" data-to="${id}">${esc(text)}</button></p>`;
        const list = (items) => `<ul class="simple-list">${items.join("")}</ul>`;

        const us = usesFor(e.slug);
        if (S.use || us.length) simpleOut.push(ssec("use", "What it's used for", `<div class="sheet">
            ${S.use ? `<p class="simple-lede">${sent(S.use)}</p>` : ""}
            ${us.length ? `<p class="soft">${S.use ? "Filed under" : "People look it up for"} ${us.map((u) => `<a class="link-plain" href="codex.html?use=${u.id}">${esc(u.name.toLowerCase())}</a>`).join(", ")}. A use case is why people look a compound up, not a claim that it works for that.</p>` : ""}
          </div>`));

        // How far the human record goes, in one sentence, from the trials themselves.
        const nRct = (e.trials || []).filter((t) => t.evidence === "human rct").length;
        const nHuman = (e.trials || []).filter((t) => /human|established/.test(t.evidence)).length;
        const hs = ((e.profile || {}).rows || []).find((r) => /^human evidence$/i.test(r.label));
        const evLine = nRct ? `Tested in randomized human trials: ${word(nRct)} on file.`
          : nHuman ? "Studied in people, but no randomized trial is on file."
          : "No human trial on file. What is known comes from animal or lab work, or from reports of use.";
        const gives = (S.gives || []).length ? S.gives.map(([t, ev]) => `<li>${sent(t)} ${badge(ev)}</li>`)
          : (e.activity || []).slice(0, 3).map((a) => `<li>${sent(a.summary)} ${badge(a.evidence)}</li>`);
        simpleOut.push(ssec("shows", "What the record shows", `<div class="sheet">
            <p class="simple-lede">${esc(evLine)}${hs ? ` <span class="soft nums">Human evidence ${hs.score} of 5.</span>` : ""}</p>
            ${gives.length ? list(gives) : ""}
            ${toFull((e.trials || []).length ? "trials" : "risk", (e.trials || []).length ? "Every trial, with the editor's reading" : "Every risk, graded")}
          </div>`));

        if ((S.wont || []).length) simpleOut.push(ssec("wont", "What it won't do", `<div class="sheet">${list(S.wont.map((w) => `<li>${sent(w)}</li>`))}</div>`));

        // How people run it: the label or trial dose if there is one, then the leading reported source.
        const d = (A.dosing || {})[e.slug];
        const rep = (d && d.reported) || [];
        const studied = d && (d.rows || []).length ? `<div class="sheet">
            <p class="anec-kind">${esc(d.source || "Studied or approved")} ${badge(d.evidence)}</p>
            <table class="table"><tbody>${d.rows.slice(0, 3).map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${sent(v)}</td></tr>`).join("")}</tbody></table>
          </div>` : "";
        const special = (A.site.noDoseBySlug || {})[e.slug];
        const none = studied ? "" : `<div class="sheet no-dose"><p><strong>${special ? "No dose listed here." : "No established human dose."}</strong> ${esc(special || A.site.noDose[e.status] || A.site.noDose.default)}</p></div>`;
        simpleOut.push(ssec("run", "How people run it", `${studied || none}
            ${rep.length && gated("reported-dosing") ? gatePanel(rep.length) : rep.length ? reportedBlock("dosing")(rep[0]) + `<p class="caveat reported-caveat">Amounts people say they take, not amounts anyone has tested. A record of practice, not a recommendation.</p>` : ""}
            ${toFull("dosing", rep.length > 1 ? `Every source, ${word(rep.length)} in all, in the full record` : "Dosing in the full record")}`));

        // What to watch: the serious risks first, then the warning signs, then the markers people check.
        const serious = risks.filter((r) => r.level === "high");
        const watch = [
          ...serious.map((r) => `<li><strong>${esc(r.system)}.</strong> ${sent(r.text)} ${badge(r.evidence)}</li>`),
          ...((mon && mon.watch) || []).map((w) => `<li>${sent(w)}</li>`)
        ];
        const markers = ((mon && mon.markers) || []).map(([k]) => k);
        simpleOut.push(ssec("watch", "What to watch", `<div class="sheet">
            ${watch.length ? list(watch) : `<p><strong>No warning signs recorded.</strong> That is a gap in the codex, not a sign that nothing needs watching.</p>`}
            ${markers.length ? `<p class="soft simple-markers">Blood work and measures the record points to: ${esc(markers.join("; "))}. Target ranges are left out on purpose: take results to a clinician.</p>` : ""}
            ${toFull("risk", "Every risk, graded")}
          </div>`));

        if (inStacks.length) simpleOut.push(ssec("stacks", "What it goes with", `<p class="soft simple-intro">Combinations in the codex that include it, graded on the pair itself. A stack here describes the record, not a recommendation.</p><div class="bands">${inStacks.map((x, i) => stackBand(x, i)).join("")}</div>`));

        if (noteBody) simpleOut.push(ssec("note", "Editor's note", noteBody));
        const sold = soldAt(e);
        if (sold) simpleOut.push(ssec("sold", "Where it's sold", sold));
        else if (mainSource() && !isBanned(e)) simpleOut.push(ssec("support", "Support", supportBand(true)));
        simpleOut.push(`<section class="wrap spread entry-sec simple-sec simple-foot"><div class="side"></div><div class="main">
            <button class="button quiet to-full" type="button" data-to="">Read the full record</button>
            <p class="disclaimer" style="margin-top:1.5rem">${esc(A.site.disclaimer)}</p>
          </div></section>`);
      }
      /* A guide's simple view is written by hand in its entry (e.simple): the same guide in short plain points,
         saying nothing the full guide does not, each part one press from the full section it shortens. */
      const guideSimple = e.type === "article" && (e.simple || []).length;
      if (guideSimple) {
        e.simple.forEach((p, i) => simpleOut.push(`<section class="wrap spread entry-sec simple-sec" id="s-${i + 1}" aria-labelledby="s-${i + 1}-h"><div class="side"><h2 id="s-${i + 1}-h">${esc(p.heading)}</h2></div><div class="main"><div class="sheet">
            ${linkCompounds(`${p.lede ? `<p class="simple-lede">${p.lede}</p>` : ""}
            ${(p.points || []).length ? `<ul class="simple-list">${p.points.map((t) => `<li>${t}</li>`).join("")}</ul>` : ""}`, e.slug)}
            ${p.to ? `<p class="simple-more"><button class="link go to-full" type="button" data-to="${esc(p.to)}">${esc(p.more || "The full section, with sources")}</button></p>` : ""}
          </div></div></section>`));
        simpleOut.push(`<section class="wrap spread entry-sec simple-sec simple-foot"><div class="side"></div><div class="main">
            <button class="button quiet to-full" type="button" data-to="">Read the full guide</button>
            <p class="disclaimer" style="margin-top:1.5rem">${esc(A.site.disclaimer)}</p>
          </div></section>`);
      }

      // head: the plate and the facts in the side zone, the name and the lede on the axis. The contents
      // list sits below, under the key strip, where it has the full width to run across.
      const comparable = A.structures && A.structures.smiles[e.slug];
      const plate = e.pubchem ? `<figure class="plate-card" data-mol="${esc(e.slug)}" data-rise style="--i:0"><img alt="Structure drawing of ${esc(e.name)}" src="${plateUrl(e.pubchem, 500)}" width="500" height="500" onerror="this.closest('figure').remove()"></figure>${comparable ? `<a class="link plate-link" data-rise style="--i:0" href="compare.html?a=${encodeURIComponent(e.slug)}">Compare this structure</a>` : ""}` : "";
      const intro = e.type === "article"
        ? `<div class="entry-intro" data-rise style="--i:2"><p>${esc(e.summary)}</p></div>`
        : `<div class="entry-intro simple-only" data-rise style="--i:2"><p>${esc(e.summary)}</p></div>
          <div class="entry-intro full-only" data-rise style="--i:2">
            ${e.names ? `<div><h2>Names and origin</h2><p>${e.names}</p></div>` : ""}
            ${e.structure ? `<div><h2>Structure</h2><p>${e.structure}</p></div>` : ""}
            ${!e.names && !e.structure ? `<p>${esc(e.summary)}</p>` : ""}
          </div>`;
      const contents = toc.length > 3 ? `<nav class="toc" aria-label="On this page" data-rise style="--i:3"><p class="toc-h">On this page</p><ol>${toc.map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join("")}</ol></nav>` : "";
      /* The key strip: the readings a visitor checks before anything else, pulled off the record rather
         than restated. A value earns a cell only if it reads as a figure at a glance, so the long
         half-lives stay in the pharmacokinetics table, where testosterone's four esters have room. */
      const pkRow = (re) => ((e.pk || {}).rows || []).find((r) => re.test(r[0]));
      const atAGlance = (row) => row && String(row[1]).length <= 32 ? strip(row[1]) : "";
      const nTrials = (e.trials || []).length;
      const keyCells = [
        // A guide has no trials of its own, so it leaves the cell out rather than reading "None".
        e.type === "article" ? null : [nTrials ? String(nTrials) : "None", nTrials === 1 ? "Trial on file" : "Trials on file"],
        ids.size ? [String(ids.size), ids.size === 1 ? "Reference" : "References"] : null,
        [atAGlance(pkRow(/half.?life/i)), "Half-life"],
        [atAGlance(pkRow(/^route/i)), "Route"],
        e.updated ? [fmtDate(e.updated), "Last reviewed"] : null
      ].filter((c) => c && c[0]);
      // Below three readings it is a list of leftovers, not a strip, and the record section says the rest.
      const keys = keyCells.length > 2
        ? `<div class="wrap"><div class="keys">${keyCells.map(([v, label], i) =>
            `<div class="key" style="--k:${i}"><b>${esc(v)}</b><span>${esc(label)}</span></div>`).join("")}</div></div>`
        : "";
      const head = `<header class="wrap spread entry-head" style="padding-top:clamp(2rem,5vw,4rem)">
        <div class="side entry-side">
          ${plate}
          <div class="meta-list" data-rise style="--i:1">
            ${isCompound ? `<span>${statusTag(e.status, e.slug)}</span>` : ""}
            ${e.class ? `<span>${esc(e.class)}</span>` : ""}
            <span>Filed under <a class="link-plain" href="codex.html?cat=${e.category}">${esc(cat(e.category).name)}</a></span>
            ${usesFor(e.slug).length ? `<span>Use case ${usesFor(e.slug).map((u) => `<a class="link-plain" href="codex.html?use=${u.id}">${esc(u.name)}</a>`).join(", ")}</span>` : ""}
          </div>
          ${isCompound ? buyBlock(e) : ""}
        </div>
        <div class="main">
          <h1 class="lines"><span class="line"><span data-line>${esc(e.name)}</span></span></h1>
          ${intro}
        </div>
      </header>`;
      const fullBody = (contents ? `<div class="wrap">${contents}</div>` : "") + out.join("");
      // The switch: simple first, the reader's own choice remembered after that. A link into a section of the
      // full record opens the full record, without changing what the reader chose.
      const viewSwitch = `<div class="wrap view-row"><div class="view-switch" role="group" aria-label="How much of the record to show">
          <button class="tab" type="button" data-view="simple" aria-pressed="false"><b>Simple</b></button>
          <button class="tab" type="button" data-view="full" aria-pressed="false"><b>Full record</b></button>
        </div></div>`;
      host.innerHTML = isCompound || guideSimple
        ? viewSwitch + head + keys + `<div class="simple-only">${simpleOut.join("")}</div><div class="full-only">${fullBody}</div>`
        : head + keys + fullBody;
      if (isCompound || guideSimple) {
        const setView = (v, save) => {
          host.dataset.view = v;
          $$(".view-switch .tab", host).forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === v));
          if (save) store.set("atlas-view", v);
          reveal(host);
        };
        const target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
        setView(target && target.closest(".full-only") ? "full" : store.get("atlas-view") === "full" ? "full" : "simple");
        $$(".view-switch .tab", host).forEach((b) => b.addEventListener("click", () => setView(b.dataset.view, true)));
        $$(".to-full", host).forEach((b) => b.addEventListener("click", () => {
          setView("full", true);
          const t = b.dataset.to ? document.getElementById(b.dataset.to) : $(".full-only", host);
          if (t) t.scrollIntoView({ block: "start" });
        }));
        addEventListener("hashchange", () => {
          const t = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
          if (t && t.closest(".full-only") && host.dataset.view !== "full") { setView("full"); t.scrollIntoView({ block: "start" }); }
        });
      }
      $$(".code-btn", host).forEach(copyCode);
      $("#print-btn").addEventListener("click", () => print());

      // risk rows open for their detail
      $$(".risk .plus").forEach((b) => b.addEventListener("click", () => {
        const d = b.closest(".risk").querySelector(".risk-detail");
        d.hidden = !d.hidden;
        b.textContent = d.hidden ? "+" : "−";
        b.setAttribute("aria-expanded", !d.hidden);
      }));
      if (e.activity && e.activity.length) {
        const show = (i) => {
          const a = e.activity[i];
          $$(".act-item").forEach((x) => { x.classList.toggle("sel", +x.dataset.i === i); x.setAttribute("aria-pressed", +x.dataset.i === i); });
          $("#act-detail").innerHTML = `<h3>${esc(a.title)}</h3><p>${sent(a.summary)} ${badge(a.evidence)}</p>${a.detail ? `<p>${sent(a.detail)}</p>` : ""}${refsLine(a.refs)}`;
        };
        $$(".act-item").forEach((x) => x.addEventListener("click", () => {
          show(+x.dataset.i);
          if (matchMedia("(max-width: 56rem)").matches) $("#act-detail").scrollIntoView({ behavior: "smooth", block: "nearest" });
        }));
        show(0);
      }
      const rb = $("#rate-btn");
      if (rb) rb.addEventListener("click", () => {
        const prof = $("#profile");
        const editing = prof.classList.toggle("editing");
        $$(".p-mine", prof).forEach((m) => (m.hidden = false));
        $$(".p-mine .meter button", prof).forEach((x) => (x.disabled = !editing));
        rb.textContent = editing ? "Done" : "Edit my scores";
        if (editing) { const f = $(".p-mine .meter button", prof); if (f) f.focus(); }
        if (!editing) $(".rate-bar span").textContent = "You have scored this compound. Your scores stay in this browser and are not part of the codex's assessment.";
      });
      $$(".p-mine .meter button").forEach((sq) => sq.addEventListener("click", () => {
        const row = sq.closest(".p-mine"), v = +sq.dataset.v;
        const mine = store.get("atlas-rate-" + e.slug) || {};
        mine[row.dataset.label] = v;
        store.set("atlas-rate-" + e.slug, mine);
        $$(".meter button", row).forEach((x) => x.classList.toggle("on", +x.dataset.v <= v));
        row.lastElementChild.textContent = v + " of 5";
      }));
    },

    support() {
      const S = A.support;
      $("#support-title").textContent = S.title;
      $("#support-intro").textContent = S.intro;
      $("#support-disclosure").textContent = S.disclosure;
      const initials = (n) => n.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
      const tags = (label, list) => list && list.length ? `<div class="tag-group"><h3>${label}</h3><div class="chips">${list.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div></div>` : "";
      $("#sources").innerHTML = S.sources.filter((s) => s.code).map((s) => `
        <article class="wrap spread person">
          <div class="side"><a class="source-logo" data-reveal style="${s.logoBg ? `background:${esc(s.logoBg)}` : ""}" href="${esc(s.href)}" target="_blank" rel="noopener sponsored">${s.logo ? `<img src="${esc(s.logo)}" alt="${esc(s.name)} logo">` : `<span class="head">${esc(initials(s.name))}</span>`}</a></div>
          <div class="main" data-reveal style="--i:1">
            <h2>${esc(s.name)}</h2>
            ${s.blurb ? `<p class="known">${esc(s.blurb)}</p>` : ""}
            <div class="person-actions">
              <a class="button" href="${esc(s.href)}" target="_blank" rel="noopener sponsored">Shop ${esc(s.name)}</a>
              ${s.code ? `<button class="code-btn" type="button" data-code="${esc(s.code)}">Copy code <b>${esc(s.code)}</b></button>` : ""}
            </div>
            ${pct(s) ? `<p class="known">Code <b>${esc(s.code)}</b> takes ${pct(s)} your order.</p>` : ""}
            ${tags("Attributes", s.attributes)}
            ${tags("What they sell", s.sells)}
            ${s.popular && s.popular.length ? `<div class="tag-group"><h3>Listed by the source, with the codex entry</h3><div class="chips">${s.popular.map((p) => p.slug && bySlug(p.slug) ? `<a class="chip go" href="${esc(entryUrl(bySlug(p.slug)))}">${esc(p.name)}</a>` : `<span class="chip">${esc(p.name)}</span>`).join("")}</div></div>` : ""}
          </div>
        </article>`).join("");
      $$(".code-btn").forEach(copyCode);
    },

    credits() {
      const C = A.credits;
      $("#credits-title").textContent = C.title;
      $("#credits-intro").textContent = C.intro;
      $("#credits-note").textContent = C.note;
      // Two-letter monogram: initials for multi-word names, first two characters otherwise.
      const initials = (n) => {
        const w = n.replace(/[^A-Za-z0-9 ]/g, "").split(/\s+/).filter(Boolean);
        return (w.length > 1 ? w.map((x) => x[0]).join("") : (w[0] || "?").slice(0, 2)).slice(0, 2).toUpperCase();
      };
      $("#creators").innerHTML = C.people.map((p) => `
        <article class="wrap spread person">
          <div class="side">
            ${p.image
              ? `<figure class="person-pic" data-reveal><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"${p.imagePos ? ` style="object-position:${esc(p.imagePos)}"` : ""}></figure>`
              : `<div class="person-pic mono" data-reveal style="background:${esc(p.accent)}" aria-hidden="true">${esc(initials(p.name))}</div>`}
          </div>
          <div class="main" data-reveal style="--i:1">
            <h2>${esc(p.name)}</h2>
            <p class="handle">${esc(p.handle)}${p.memorial ? ` · <span class="memorial">${esc(p.memorial)}</span>` : ""}</p>
            <p class="known">${sent(p.known)}</p>
            <p class="text">${sent(p.text)}</p>
            ${p.topics && p.topics.length ? `<div class="chips">${p.topics.map(([l, h]) => `<a class="chip" href="${esc(h)}">${esc(l)}</a>`).join("")}</div>` : ""}
            <div class="person-actions"><a class="link go" href="${esc(p.href)}" target="_blank" rel="noopener">${esc(p.linkLabel || "Visit")} ↗</a></div>
          </div>
        </article>`).join("");
    },

    // The stacks index: every combination as a band, filtered by use case, by how far the record goes, or by name.
    stacks() {
      const params = new URLSearchParams(location.search);
      const usable = USES.filter((u) => STK.items.some((s) => (s.uses || []).includes(u.id)));
      const state = {
        q: params.get("q") || "",
        uses: listParam(params.get("use"), (id) => usable.some((u) => u.id === id)),
        group: STK.groups.some((g) => g.id === params.get("group")) ? params.get("group") : "all",
        sort: ["group", "name", "updated"].includes(params.get("sort")) ? params.get("sort") : "group"
      };
      $("#stack-filters").innerHTML = `
        <label><span class="sr-only">Filter stacks</span><input class="field" id="stack-q" type="search" placeholder="Filter by name or compound"></label>
        ${selectBox("group-filter", "Filter by how far the record goes", `<option value="all">Any record</option>` + STK.groups.map((g) => `<option value="${g.id}">${esc(g.name)}</option>`).join(""))}
        ${selectBox("stack-sort", "Sort", `<option value="group">By record, A to Z</option><option value="name">A to Z</option><option value="updated">Recently updated</option>`)}
        <p class="count nums" id="stack-count" aria-live="polite"></p>
        <p class="filter-note"><a class="link go" href="guide/why-compounds-get-combined/">Why compounds get combined</a></p>
        ${supportCard()}`;
      const q = $("#stack-q");
      q.value = state.q;
      $("#group-filter").value = state.group;
      $("#stack-sort").value = state.sort;
      const inUse = (s, u) => u === "all" || (s.uses || []).includes(u);
      const inUses = (s) => !state.uses.size || (s.uses || []).some((u) => state.uses.has(u));
      $("#use-tabs").innerHTML = [{ id: "all", name: "All" }, ...usable].map((u) => `<button class="tab" type="button" data-use="${u.id}" aria-pressed="false"><b>${esc(u.name)}</b><span class="n nums">${STK.items.filter((s) => inUse(s, u.id)).length}</span></button>`).join("");

      function render() {
        $$("#use-tabs .tab").forEach((b) => b.setAttribute("aria-pressed", b.dataset.use === "all" ? !state.uses.size : state.uses.has(b.dataset.use)));
        const list = STK.items
          .filter((s) => inUses(s) && (state.group === "all" || s.group === state.group) && stackMatches(s, state.q))
          .sort((a, b) => state.sort === "updated" ? b.updated.localeCompare(a.updated) || byName(a, b) : byName(a, b));
        $("#stack-count").textContent = `${list.length} ${list.length === 1 ? "stack" : "stacks"}`;
        // Picked use cases link across to the compounds filed under them.
        const picked = usable.filter((x) => state.uses.has(x.id));
        const n = new Set(picked.flatMap((x) => x.slugs.filter(bySlug))).size;
        $("#use-line").innerHTML = picked.length
          ? `<p>${picked.length === 1 ? esc(picked[0].note) : `Stacks for any of ${picked.map((x) => esc(x.name.toLowerCase())).join(", ")}.`} <a class="link go" href="codex.html?use=${[...state.uses].join(",")}">${n === 1 ? "The one compound" : `All ${n} compounds`} filed under ${picked.length === 1 ? esc(picked[0].name.toLowerCase()) : "them"}</a></p>`
          : `<p>Pick a use case to narrow the list. Every stack is graded on what the pair has been shown to do, never on the strength of its parts.</p>`;
        const grouped = state.sort === "group";
        $("#stack-list").innerHTML = !list.length
          ? `<p class="empty-state">No stacks match these filters. <button class="text-btn" type="button" id="clear-filters">Clear them</button>.</p>`
          : !grouped ? `<div class="bands">${list.map((s, i) => stackBand(s, i % 8, state.uses)).join("")}</div>`
          : STK.groups.map((g) => [g, list.filter((s) => s.group === g.id)]).filter(([, items]) => items.length).map(([g, items]) => `
            <section class="field-block" aria-labelledby="g-${g.id}">
              <h2 class="month-h" id="g-${g.id}" data-reveal>${esc(g.name)} <span class="nums">${items.length} ${items.length === 1 ? "stack" : "stacks"}</span></h2>
              <p class="group-note" data-reveal>${esc(g.note)}</p>
              <div class="bands">${items.map((s, i) => stackBand(s, i % 8, state.uses)).join("")}</div>
            </section>`).join("");
        const cf = $("#clear-filters");
        if (cf) cf.onclick = () => { Object.assign(state, { q: "", group: "all" }); state.uses.clear(); q.value = ""; $("#group-filter").value = "all"; render(); };
        reveal($("#stack-list"));
        const url = new URL(location);
        const set = (k, v, d) => (v !== d ? url.searchParams.set(k, v) : url.searchParams.delete(k));
        set("q", state.q, ""); setParam(url, "use", state.uses); set("group", state.group, "all"); set("sort", state.sort, "group");
        history.replaceState(null, "", url);
      }
      q.addEventListener("input", () => { state.q = q.value.trim(); render(); });
      $("#use-tabs").addEventListener("click", (e) => { const b = e.target.closest(".tab"); if (b) { toggle(state.uses, b.dataset.use); render(); } });
      $("#group-filter").addEventListener("change", (e) => { state.group = e.target.value; render(); });
      $("#stack-sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
      // Links into the old single-page layout (stacks.html#stack-id) now go to the stack's own page.
      const old = location.hash.match(/^#stack-(.+)$/);
      if (old && stackById(old[1])) { location.replace(stackUrl(stackById(old[1]))); return; }
      render();
    },

    // One stack on its own page, laid out like a compound entry.
    stack() {
      const s = stackById(document.body.dataset.stack || new URLSearchParams(location.search).get("id"));
      // stack.html?id=… is the old address: send the reader (and search engines) on to the stack's own page.
      if (s && !document.body.dataset.stack && /^https?:/.test(location.protocol)) { location.replace(stackUrl(s) + location.hash); return; }
      const host = $("#stack");
      if (!s) {
        document.title = `Stack not found · ${A.site.title}`;
        host.innerHTML = `<div class="wrap spread page-title"><div class="side"><p>That stack isn't in the codex.</p></div><div class="main"><h1>Stack not found</h1><p style="margin-top:1.5rem"><a class="button" href="stacks.html">Browse every stack</a></p></div></div>`;
        return;
      }
      document.title = `${s.name} · Stacks · ${A.site.title}`;
      const sec = (title, note, body) => `<section class="wrap spread entry-sec"><div class="side"><h2 data-reveal>${esc(title)}</h2>${note ? `<p class="note" data-reveal style="--i:1">${note}</p>` : ""}</div><div class="main" data-reveal style="--i:1">${body}</div></section>`;
      const g = groupOf(s.group);
      const refs = (s.refs || []).map((r) => (typeof r === "number" ? A.references[r] : r)).filter(Boolean);
      const allRefs = refs.map((_, i) => i + 1);
      const out = [];

      // head: the formula plate and the facts in the side zone, the name and the theory on the axis
      out.push(`<header class="wrap spread entry-head" style="padding-top:clamp(2rem,5vw,4rem)">
        <div class="side entry-side">
          <figure class="formula" data-rise style="--i:0" aria-label="${esc(plateNames(s).join(" with "))}, graded ${esc((EV[s.together] || [s.together])[0])} as a ${whole(s)}">
            ${plateNames(s).map((n, i) => `<span class="f-part">${i ? `<span class="f-plus" aria-hidden="true">+</span>` : ""}${esc(n)}</span>`).join("")}
            <figcaption>${badge(s.together)}<span>${esc(wholeNote(s))}</span></figcaption>
          </figure>
          <div class="meta-list" data-rise style="--i:1">
            <span>Filed under <a class="link-plain" href="stacks.html?group=${g.id}">${esc(g.name)}</a></span>
            ${(s.uses || []).length ? `<span>Use case ${s.uses.map((u) => `<a class="link-plain" href="stacks.html?use=${esc(u)}">${esc(useName(u))}</a>`).join(", ")}</span>` : ""}
            <a class="link-plain" href="stacks.html">Every stack</a>
          </div>
        </div>
        <div class="main">
          <h1 class="lines"><span class="line"><span data-line>${esc(s.name)}</span></span></h1>
          <div class="entry-intro" data-rise style="--i:2">
            ${s.aka ? `<p class="aka">Also known as ${esc(s.aka)}</p>` : ""}
            <div><h2>The theory</h2><p>${s.theory}</p></div>
          </div>
        </div>
      </header>`);

      if ((s.levels || []).length) out.push(sec("The levels", "Each step adds one piece, or swaps one for another. The verdict is the editor's.", `<div class="sheet"><ol class="levels">${s.levels.map((l, i) => {
        const e = l.entry && bySlug(l.entry), x = l.stack && stackById(l.stack);
        const href = e ? entryUrl(e) : x ? stackUrl(x) : "";
        return `<li data-n="${esc(l.n || i + 1)}"><h3>${href ? `<a class="link" href="${href}">${esc(l.name)}</a>` : esc(l.name)}</h3><p class="verdict">${esc(l.verdict)}</p><p>${l.text}</p></li>`;
      }).join("")}</ol></div>`));
      out.push(sec("The parts", `Each part's own record for this purpose, then the grade of the ${whole(s)} itself.`, `<div class="sheet">${stackLedger(s)}</div>`));
      out.push(sec("The record", `${esc(g.name)}. ${esc(g.note)}`, `
        <div class="sheet"><p>${s.record}</p>${s.note ? `<p class="editor-note"><b>Editor's reading.</b> ${sent(s.note)}</p>` : ""}${refsLine(allRefs)}</div>`));
      out.push(sec("Dosing in trials", "Only doses a published trial gave this combination are recorded.", s.studied
        ? `<div class="sheet"><p>${sent(s.studied)}</p><p class="soft" style="margin-top:1rem;font-size:1rem">These are the amounts studied, recorded for reference. They are not a recommendation, and they are not adjusted for any individual.</p></div>`
        : `<div class="sheet no-dose"><p><strong>No combination dose.</strong> No published human trial has given this combination, so no dose is listed. Doses on each part's own entry are for that part alone, not for the ${whole(s)}.</p></div>`));
      // What the people running it say they take. Kept under the trial section so the order is always record first.
      if (s.reported) {
        const CONF = {
          wide: ["Widely reported", "t-weak"], some: ["Some reports", "t-weak"],
          thin: ["Thinly reported", "t-plain"], none: ["No human use on record", "t-plain"]
        };
        const r = s.reported, [cLabel, cTone] = CONF[r.confidence] || CONF.thin;
        const where = (r.sources || []).map((x) => x.href
          ? `<a class="link-plain" href="${esc(x.href)}" target="_blank" rel="noopener">${esc(x.name)}</a>${x.year ? `, <span class="nums">${esc(x.year)}</span>` : ""}`
          : esc(x.name) + (x.year ? `, ${esc(x.year)}` : "")).join("; ");
        out.push(sec("What people report running", `How much agreement is behind these amounts <span class="ev ${cTone}">${esc(cLabel)}</span>`, `
          <div class="sheet reported-dose">
            ${(r.rows || []).length ? `<table class="table"><tbody>${r.rows.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${sent(v)}</td></tr>`).join("")}</tbody></table>` : ""}
            <p class="caveat">${r.note ? sent(r.note) + " " : ""}These are anecdotes from real-world use: amounts people say they run, not amounts anyone has tested. Nobody has studied this combination, so no part of this has been shown to be safe together. It is a record of what is done, not a recommendation.${where ? ` Collected from ${where}.` : ""}</p>
          </div>`));
      }
      const linked = s.parts.map((p) => p.slug && bySlug(p.slug)).filter(Boolean);
      if ((s.watch || []).length) out.push(sec("What to watch", "Signs and markers this combination makes worth watching. Target ranges are left out on purpose.", `
        <div class="sheet"><div class="watch" style="margin-top:0"><h3>Warning signs and markers</h3><ul>${s.watch.map((w) => `<li>${sent(w)}</li>`).join("")}</ul></div>
        ${linked.length ? `<p class="soft" style="margin-top:1rem;font-size:1rem">Each part's full monitoring list is on its entry: ${linked.map((e) => `<a class="link-plain" href="${entryUrl(e)}">${esc(e.name)}</a>`).join(", ")}. Take results to a clinician.</p>` : ""}</div>`));
      if (refs.length) {
        out.push(ornament);
        out.push(sec("References", "Linked to a PubMed search where the source is a paper.", `<div class="sheet"><ol class="refs-list nums">${refs.map((t, i) => refItem(i + 1, t)).join("")}</ol></div>`));
      }
      // More stacks for the same use cases, nearest first, then the compounds filed there.
      const more = STK.items.filter((x) => x !== s && (x.uses || []).some((u) => (s.uses || []).includes(u))).sort(byName).slice(0, 6);
      const u0 = useOf((s.uses || [])[0]);
      if (more.length || u0) out.push(sec(u0 ? `More for ${u0.name.toLowerCase()}` : "More stacks", "", `
        ${more.length ? `<div class="bands">${more.map((x, i) => stackBand(x, i)).join("")}</div>` : ""}
        <p class="more-links">${u0 ? `<a class="link go" href="stacks.html?use=${u0.id}">Every stack for ${esc(u0.name.toLowerCase())}</a><a class="link go" href="codex.html?use=${u0.id}">Every compound for ${esc(u0.name.toLowerCase())}</a>` : `<a class="link go" href="stacks.html">Every stack</a>`}</p>`));
      if (A.site.coaching) out.push(sec("Coaching", "", coachingSheet(["stack:" + s.id, ...(s.uses || []).map((u) => "use:" + u)])));
      if (mainSource()) out.push(sec("Support", "", supportBand(true)));
      out.push(sec("Record", "", `<p class="updated nums">Added ${fmtDate(s.added)}. Last updated ${fmtDate(s.updated)}.</p><p class="disclaimer" style="margin-top:1rem">A stack in the codex describes the record. It is not a recommendation to run it. Where a combination is one people actually run, the amounts they report are recorded under what people report running, graded by how much agreement is behind them and kept apart from anything a trial established.</p><p class="disclaimer" style="margin-top:1rem">${esc(A.site.disclaimer)}</p>`));
      host.innerHTML = out.join("");
      $$(".code-btn", host).forEach(copyCode);
    },

    coaching() {
      const c = A.site.coaching;
      $("#coaching-disclaimer").textContent = A.site.disclaimer;
      $("#coaching-offers").innerHTML = c.offers.map((o) => `<section class="sheet coach-sheet offer" id="offer-${esc(o.id)}">
          <h3>${esc(o.name)}</h3>
          <p class="offer-kind">${esc([o.price, o.kind].filter(Boolean).join(" · "))}</p>
          <p>${esc(o.text)}</p>
          <ul>${o.includes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          ${coachAction(o)}
        </section>`).join("");
    },

    about() {}
  };

  // "Buy from" block on compound pages. Links live in js/buy.js; sources in support.sources.
  function buyBlock(e) {
    const items = buyFor(e);
    const hit = !items.length && listedAt(e);
    if (hit) {
      return `<div class="buy" data-rise style="--i:2">
        <span class="buy-title">Listed at ${esc(hit.name)}. Code <b>${esc(hit.code)}</b>${pct(hit) ? ` for ${pct(hit)}` : ""}. The codex earns a commission.</span>
        <a class="buy-btn" href="${esc(withRef(hit.href, hit.code))}" target="_blank" rel="noopener sponsored">
          ${hit.logo ? `<span class="buy-logo" style="${hit.logoBg ? `background:${esc(hit.logoBg)}` : ""}"><img src="${esc(hit.logo)}" alt=""></span>` : ""}
          <span class="buy-lab"><b>Shop at ${esc(hit.name)}</b><small>${esc(e.name)}</small></span><span class="buy-go" aria-hidden="true">&rarr;</span>
        </a>
      </div>`;
    }
    if (!items.length) {
      const s = mainSource();
      if (isBanned(e)) return `<div class="buy" data-rise style="--i:2"><span class="buy-title">Banned for human use. No product is linked for this compound.</span></div>`;
      if (!s) return `<div class="buy" data-rise style="--i:2"><span class="buy-title">Buy from</span><span class="buy-none">No current listing</span></div>`;
      return `<div class="buy" data-rise style="--i:2">
        <span class="buy-title">${String(e.status).toLowerCase() === "banned" ? "Banned for human use. No product listing for this compound." : "No product listing for this compound."}</span>
        <a class="buy-support" href="${esc(withRef(s.href, s.code))}" target="_blank" rel="noopener sponsored"><strong>Support the codex at ${esc(s.name)}</strong><span>Use code <b>${esc(s.code)}</b>${forOff(s)}. The codex earns a commission.</span></a>
      </div>`;
    }
    const codes = [...new Set(items.map((b) => b.src.code).filter(Boolean))];
    return `<div class="buy" data-rise style="--i:2">
      <span class="buy-title">Buy from${codes.length ? `, code <b>${codes.map(esc).join(", ")}</b>${(() => { const d = [...new Set(items.map((b) => pct(b.src)).filter(Boolean))]; return d.length === 1 ? ` for ${d[0]}` : ""; })()}. The codex earns a commission${items.some((b) => !b.src.code) ? ` on coded links only` : ""}` : ". These links earn the codex nothing"}.</span>
      ${items.map((b) => `
        <a class="buy-btn" href="${esc(b.href)}" target="_blank" rel="noopener${b.src.code ? " sponsored" : ""}">
          ${b.src.logo ? `<span class="buy-logo" style="${b.src.logoBg ? `background:${esc(b.src.logoBg)}` : ""}"><img src="${esc(b.src.logo)}" alt=""></span>` : ""}
          <span class="buy-lab"><b>Shop at ${esc(b.src.name)}</b>${b.label && b.label !== b.src.name ? `<small>${esc(b.label.replace(/^.*?·\s*/, ""))}</small>` : ""}</span><span class="buy-go" aria-hidden="true">&rarr;</span>
        </a>`).join("")}
    </div>`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    shell();
    (pages[document.body.dataset.page] || (() => {}))();
    reveal();
    // The page is on screen. js/structure3d.js waits for this to wire the 2D/3D switch on a structure plate.
    document.dispatchEvent(new CustomEvent("atlas:page"));
  });
})();
