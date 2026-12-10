/* Atlas Codex: checks that every product link still works AND still pays. Run it when a source
 * reshuffles its catalog: node tools/links.js
 *
 * This is separate from tools/check.js because it goes out to the network. check.js stays offline
 * and fast so it can run before every commit; this one is run on purpose.
 *
 * The expensive failure it exists to catch is not a dead link, which a visitor can see. It is a live
 * one that quietly stops earning. When a shop renames a product, WordPress answers the old slug with
 * a 301 whose Location header is the bare new URL, so the ?ref= code is dropped on the way through
 * and the sale is credited to nobody. The page still loads, the product is still right, and nothing
 * looks wrong from the outside. In December 2026 eight links were in that state.
 *
 * So a redirect is a failure here even when it ends at the correct product, and the fix is always the
 * same: point the link at the URL the source actually uses now.
 */
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");

const order = [...fs.readFileSync(path.join(root, "js/load.js"), "utf8").match(/\[([^\]]+)\]/)[1].matchAll(/"([^"]+)"/g)]
  .map((m) => m[1]).filter((f) => f !== "app").map((f) => `js/${f}.js`);
const ctx = {}; ctx.window = ctx; vm.createContext(ctx);
for (const f of order) vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
const A = ctx.ATLAS;

// The same rule js/app.js uses: a link gets the source's code unless it already carries one.
const sources = new Map(A.support.sources.map((s) => [s.id, s]));
const withRef = (href, code) => (!code || /[?&]ref=/.test(href) ? href : href + (href.includes("?") ? "&" : "?") + "ref=" + code);

const targets = [];
for (const [slug, items] of Object.entries(A.buy || {}))
  for (const item of items) {
    const src = sources.get(item.source);
    targets.push({ where: slug, source: item.source, href: item.href, url: withRef(item.href, src && src.code) });
  }
for (const s of A.support.sources || [])
  if (s.href) targets.push({ where: "support.sources", source: s.id, href: s.href, url: withRef(s.href, s.code) });

const UA = "AtlasCodexLinkCheck/1.0 (+https://github.com/cwhit0814/AtlasCodex)";
const LIMIT = 6;

/* Shopify stores rate-limit automated page requests but publish their whole catalog at
 * /products.json, so for those a handle is checked against the catalog instead of by fetching the
 * page. One request per host, not one per link, and it answers the question that matters: is this
 * handle still a product the shop sells? Throne is the store this is for, and it carries no referral
 * code, so nothing is at stake there beyond the link being right. */
const catalogs = new Map();
async function shopifyHandles(origin) {
  if (!catalogs.has(origin)) catalogs.set(origin, (async () => {
    try {
      const res = await fetch(`${origin}/products.json?limit=250`, { headers: { "user-agent": UA }, signal: AbortSignal.timeout(30000) });
      if (!res.ok) return null;
      const body = await res.json();
      return Array.isArray(body.products) ? new Set(body.products.map((p) => p.handle)) : null;
    } catch { return null; }
  })());
  return catalogs.get(origin);
}

async function probe(t) {
  const m = t.href.match(/^(https:\/\/[^/]+)\/products\/([a-z0-9-]+)\/?$/i);
  if (m) {
    const handles = await shopifyHandles(m[1]);
    if (handles) return handles.has(m[2])
      ? { ...t, ok: true }
      : { ...t, fail: `${m[2]} is not in the shop's catalog any more` };
  }
  try {
    const res = await fetch(t.url, { redirect: "follow", headers: { "user-agent": UA }, signal: AbortSignal.timeout(30000) });
    const landed = res.url || t.url;
    if (res.status === 403 || res.status === 429) return { ...t, skip: `the source answered ${res.status} to an automated request` };
    if (!res.ok) return { ...t, fail: `${res.status}` };
    // The code has to survive to the page the visitor actually lands on.
    if (landed !== t.url) {
      const kept = /[?&]ref=/.test(landed);
      return { ...t, fail: kept ? `redirects to ${landed}` : `redirects to ${landed} and drops the referral code`, landed };
    }
    return { ...t, ok: true };
  } catch (e) {
    return { ...t, skip: `could not be reached (${e.name})` };
  }
}

(async () => {
  const out = [];
  const queue = targets.slice();
  await Promise.all(Array.from({ length: LIMIT }, async () => {
    while (queue.length) out.push(await probe(queue.shift()));
  }));

  const fails = out.filter((r) => r.fail), skips = out.filter((r) => r.skip);
  for (const r of fails) console.error(`${r.where} (${r.source}): ${r.href}\n  ${r.fail}`);
  if (skips.length) {
    console.error(`\n${skips.length} link(s) could not be checked from here, so they are not a pass or a fail:`);
    for (const r of skips) console.error(`  ${r.where}: ${r.href} — ${r.skip}`);
  }
  const checked = out.length - skips.length;
  if (fails.length) {
    console.error(`\n${fails.length} of ${checked} checked link(s) are broken or no longer pay. ` +
      `Point each at the URL the source uses now; a 301 to the right product is still a lost commission.`);
    process.exit(1);
  }
  console.log(`OK: ${checked} link(s) resolve directly with the referral code intact` +
    (skips.length ? `, ${skips.length} not checkable from here` : "") + ".");
})();
