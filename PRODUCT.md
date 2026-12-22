# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary reader is a self-experimenter who is already using a peptide, anabolic, nootropic or other research compound, or is about to. They usually open the codex in the middle of a decision. They want to check a specific compound's risks, how strong the evidence is, what is known about dosing, how it behaves in the body, and which blood markers to watch. They are informed and skeptical. They want to know what the record actually shows, not reassurance and not a sales pitch.

## Product Purpose

Atlas Codex is an open reference library of peptides and research compounds: 244 compound entries and 7 guides. Each entry covers what the compound is, its structure, its mechanism and receptor activity, a risk grid graded by evidence, the human clinical record, pharmacokinetics, monitoring and references. Success means a reader leaves knowing what the evidence supports, how strong that evidence is, and what to watch for, without having been told what to do.

## Positioning

It sits in the same space as Tanner Tattered's FAQ and 1MinAnabolics' Maximum Pharma Archive, and since 2026-11-12 it also draws on both of them by name for reported dosing (owner's decision: these amounts are required everywhere, to the best of the available sourcing). What sets the codex apart is therefore not what it refuses to carry, but how it separates, attributes and grades what it carries:

- **Two dosing layers, never merged.** The first holds only what an approved regulator label or a published trial established. The second records what people report taking, each block attributed to a named, linked source and carrying its own confidence grade (`wide`, `some`, `thin`, `none`). A reported figure never overwrites, revises or stands in for the record: it prints beneath it, behind a rule, under a standing caveat that these are amounts people say they take rather than amounts anyone has tested. Of 183 dosing records, 143 have a label or trial dose, 118 carry a reported figure, and 40 have a reported figure and nothing else.
- **The same two layers over pharmacokinetics** (owner's decision, 2026-12-11). Measured values sit in the table and cite a label or a study; what a named, linked source says about how long a compound lasts prints beneath it, graded, in `js/pk-reported.js`. The layers are never merged, and the reported one never closes a gap in the record. A figure that no label, study or named source will stand behind is not recorded in either layer: twenty compounds lost a half-life on 2026-12-11 on that rule, including seven whose ester half-lives had no published measurement, and hexarelin's widely repeated 55 minutes, which described the decay of the growth-hormone response rather than the drug. Those rows state the gap, and where doping-control excretion studies exist they carry a detection window instead, which is what the human record actually holds.
- **A declared source order.** Where both reported sources cover a compound, Tanner Tattered's FAQ leads and the Maximum Pharma Archive fills only what it leaves out (owner's decision, 2026-11-12). Where the two materially disagree and the FAQ's figure is the higher one, the Archive's lower figure folds into a line inside the FAQ's block rather than printing beside it, so one figure leads without the more cautious number disappearing. The FAQ leads on 112 compounds, the Archive on 6, and no page prints the Archive above the FAQ. Two blocks are not treated as corroboration when a source declines to give a figure at all.
- **Every claim still graded, and the record still outranks the creators.** The evidence grade sits beside the claim it belongs to, and the strength of a reported figure is derived from how many independent sources report it rather than asserted. Where a creator's view and the published record disagree, the record is what the record section says; the disagreement is named rather than resolved by deletion.
- **A simple view first, the full record one press away** (owner's decision, 2026-12-21). Every compound page opens on a plain-language view: what it is used for, what the record shows and how strongly, what it won't do, how people run it, what to watch, and the stacks it sits in. It is assembled from the record, plus hand-written lines in `js/simple.js` that are filled a compound at a time, and it never says more than the full record: each claim keeps its evidence grade beside it, each reported dose keeps its named source and confidence grade, and every section links through to its part of the full record. A reader's choice of view is remembered in their browser, and print always takes the full record.
- **The same structure on every compound.** Each entry has the same sections (profile scores, risk grid, mechanism, trials, PK, dosing, monitoring), so compounds can be compared side by side.
- **A broader, curated catalog.** 244 compound entries and 7 guides. It covers compounds the others skip and leaves out ones that don't belong. Its overlap with Tanner's list is expected to shrink.

## Operating Context

- Coaching is the second thing a reader can be led to, and it is kept visually apart from the affiliate surfaces: those are amber panels with an amber button, the coaching panel is a plain one with a quiet action, so a reader can tell "support the codex with a code" from "work with me" before reading either.
- People mostly read one compound page at a time, reaching it through ⌘K / Ctrl+K / `/` search, the codex filters (category, status, sort), the archive, or links between entries.
- The open-book "ask the archive" button runs a keyword search over entry text. It is not an AI model and must never be presented as one.
- Visitors can add their own 1–5 profile scores, which are saved only in their browser.
- Readers come with lab results and blood-work routines in mind. The monitoring sections deliberately leave out target ranges, because interpreting a result is a clinical decision.

## Capabilities and Constraints

- A static site with no build step and no dependencies: plain HTML, `css/style.css` and `js/*.js`. It is served by any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages) and run locally with `python3 -m http.server 8000`.
- Content lives in JS data files. `js/load.js` holds the load order and is the one place a new data file is registered. They are: `js/data.js`, `js/entries-*.js` (`js/builder.js` holds the short form they are written in), `js/pk.js`, `js/pk-reported.js`, `js/dosing.js`, `js/dosing-reported.js` (generated by `tools/dosing/gen.js`; see `tools/dosing/README.md`), `js/monitoring.js`, `js/interactions.js`, `js/legal.js`, `js/refs-research.js`, `js/refs-legal.js`, `js/anecdotes.js`, `js/buy.js`, `js/uses.js`, `js/simple.js`, `js/stacks.js`. `js/structures.js` is loaded only by the pages that need it. Each page is rendered from them, and `node tools/check.js` validates them. `node tools/links.js` is the network half, run on purpose rather than before every commit. It checks every product link in `js/buy.js` and every source href, failing a link that redirects as loudly as one that 404s, and then reads each source's catalog the other way round to name products the source stocks for a compound that has an entry and no link. The catalog it reads is the sitemap, not WooCommerce's Store API, because the Store API leaves out products that are out of stock or hidden from the feed, which is the set the reverse pass exists to find.
- Evidence vocabulary: `human rct`, `human obs`, `established`, `animal`, `in vitro`, `anecdotal`, `contested`, `unknown`. Status labels include Research only, Never approved, Banned, Veterinary, Discontinued, Supplement, Cosmetic and Compounded.
- Compounds with no label or trial dose show an honest "no established human dose" panel, with per-compound wording in `site.noDoseBySlug`. That panel states a gap in the record and is never filled with an invented number. Where a named source reports an amount, it prints below the panel as a graded reported figure, which records practice and does not close the gap.
- Commerce, second line (owner's decision, 2026-12-09): one-to-one coaching. Calls of 30 to 60 minutes scheduled against open slots, protocol and bloodwork review, and a private community, sold as a monthly membership. The codex itself never collects anything and never will: the site promises no account and no tracking of you, and it is static besides, so the application and the billing live on an outside platform and every surface here only links out. That platform is not chosen yet, so `site.coaching.applyHref` in `js/data.js` is blank and every surface prints a standing line in place of the action; setting the href is the only change needed to open it. Three lines hold: the coaching is never described as medical care, the page states plainly that the owner is not a clinician and that a call does not replace one, and no coaching surface is worded as a recommendation to use any compound.
- Privacy promise (owner's decision, 2026-12-10): "no tracking of you", replacing "no analytics". The codex counts visits and affiliate clicks in aggregate through a cookieless tool (Plausible, `site.analytics` in `js/data.js`, off while its script URL is blank), with nothing that identifies a reader. Each affiliate click records the surface it came from and the compound page, so the counts show which prompts earn.
- Update list (owner's decision, 2026-12-10): a newsletter is planned. `site.newsletter` holds the sign-up; the footer block appears once a provider's form action or sign-up URL is set, and the form posts straight to the provider.
- Legal footer (owner's decision, 2026-12-10): every footer carries a "Not medical advice" block: the disclaimer, approval and legality, 18+, no liability, the affiliate disclosure and the privacy line.
- Commerce: Half Nattys referrals (code `ATLAS`, which takes 20% off the reader's order, owner's statement 2026-12-10) fund the codex. **Support is actively promoted** (owner's decision, 2026-10-14): a notice strip on every page, a gold Support me button in the header, a support band on the home page and at the end of every entry, and a support link on every compound page. Every page is built to lead the reader to the affiliate source (owner's goal, 2026-10-14): notice strip, header button, a rising support bar, side cards and an affiliate row on list pages, a shop row in search, and direct shop buttons for compounds the source lists. Product links rot in a way that is invisible from the outside, so they are checked rather than trusted (2026-12-10): when a shop renames a product its old URL answers with a 301 whose Location header has no query string, so the referral code is dropped on the way through and the sale is credited to nobody while the page still loads and still shows the right product. Eight links were in that state when this was first checked, and both sources had reshuffled their catalogs. A link must therefore point at the URL the source uses now; a redirect to the correct product is still a lost commission. Three lines hold regardless: the commission disclosure sits beside every affiliate link, no support surface reads as a recommendation of a compound, and banned compounds never get a compound-specific shop prompt.
- Contact and requests (interim, set 2026-10-17): corrections and entry requests go to the public GitHub issue tracker (`site.contact` in `js/data.js`). Every entry has a prefilled "Report an error in this entry" link, and About explains the process. A community channel is still undecided.

## Brand Commitments

- Name: Atlas Codex, with the wordmark ATLAS / CODEX. The mark is `favicon.svg`.
- Voice: plain, precise and non-promotional. The editorial voice is first person and comes from the site owner (as on the credits and support pages). It names uncertainty outright and does not hedge it away.
- The disclaimer is binding: "Atlas Codex is an educational reference. Nothing here is medical advice, and nothing here is an endorsement of using any compound. Talk to a licensed clinician before making health decisions."
- Credits are thanks, not endorsement. Featured creators are not affiliated with the site. Use their images only with permission.

## Evidence on Hand

- 244 compound entries and 7 guides, carrying 1,353 PubMed-linked and primary-source references, PubChem structure images, 15 stacks, and dosing, PK and monitoring data.
- Creator images in `img/creator-*.{png,webp}`, used with permission, and the Half Nattys logo in `img/halfnattys.png`.
- Absences: no user testimonials, no community size, no traffic or usage numbers, and no clinician or expert review of entries. Future work must not invent any of these.

## Product Principles

1. **The record outranks everyone.** That includes creators, vendors and the site's own revenue.
2. **Grade every claim.** Show how strong the evidence is right where the claim is made, not in a footnote.
3. **Say "unknown" honestly.** A missing dose, trial or range is shown plainly and never filled in. A reported figure from a named source is not a filling-in: it sits in its own layer, graded, and the gap in the record stays visible beside it.
4. **Same shape, every compound.** Consistent structure is what makes comparison and quick lookups possible.
5. **Inform about compounds; ask openly for support.** Harm-relevant information is easy to find and nothing pushes the reader toward using a compound. Asking readers to support the codex through the referral code is open, frequent and always disclosed.
