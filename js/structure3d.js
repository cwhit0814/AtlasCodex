/* Atlas Codex: the 2D/3D switch on a compound's structure plate.
 *
 * The flat PubChem drawing is what the page ships with: it is an <img> with alt text, it costs
 * nothing, and it is what a search engine and a reader without JavaScript see. The 3D model is
 * opt-in. Nothing here loads until someone presses 3D, and then the viewer (about 512 KB) and the
 * one structure file are fetched once and kept for the rest of the visit.
 *
 * Structure files live in mol/<slug>.sdf and are built by tools/mol.py. Each is either PubChem's
 * own 3D conformer or, for the peptides PubChem will not compute, one low-energy shape generated
 * with RDKit. mol/index.json says which, and a computed one is labelled on the page, because a
 * flexible peptide has many shapes and this is only one of them.
 */
(() => {
  "use strict";
  const A = window.ATLAS;
  // tools/build.js and tools/check.js run the data scripts outside a browser; there is nothing to wire there.
  if (!A || typeof document === "undefined") return;

  const VIEWER = "vendor/3Dmol-min.js";
  /* The same ?v= fingerprint js/load.js put on this script, so a new viewer or a new structure file
     is a new address and no browser keeps an old one. */
  const V = (() => { try { return new URL(document.currentScript.src).searchParams.get("v") || ""; } catch (e) { return ""; } })();
  const vq = (sep) => (V ? sep + "v=" + V : "");
  let libPromise = null, index = null, indexPromise = null;

  /* The model sits in the plate, so it takes the plate's own colour rather than a colour of its
     own. Read it from the card, so the two can never drift apart. */
  const bgOf = (el) => {
    const m = (getComputedStyle(el).backgroundColor || "").match(/\d+/g);
    return m && m.length >= 3
      ? "#" + m.slice(0, 3).map((n) => Number(n).toString(16).padStart(2, "0")).join("")
      : "#17191d";
  };

  /* Every model on the page, so a change of theme repaints them. Without this a model opened in one
     theme kept that background when the reader switched. */
  const live = [];
  const repaint = () => live.forEach(({ viewer, card }) => {
    try { viewer.setBackgroundColor(bgOf(card)); viewer.render(); } catch (e) { /* gone */ }
  });
  let watching = false;
  const watchTheme = () => {
    if (watching) return;
    watching = true;
    new MutationObserver(repaint).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = window.matchMedia("(prefers-color-scheme: dark)");   // for a reader following their device
    if (mq.addEventListener) mq.addEventListener("change", () => setTimeout(repaint, 0));
  };

  const loadLib = () => {
    if (window.$3Dmol) return Promise.resolve(window.$3Dmol);
    if (libPromise) return libPromise;
    libPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = VIEWER + vq("?");
      s.onload = () => (window.$3Dmol ? resolve(window.$3Dmol) : reject(new Error("viewer did not start")));
      s.onerror = () => reject(new Error("viewer did not load"));
      document.head.appendChild(s);
    });
    return libPromise;
  };

  const loadIndex = () => {
    if (index) return Promise.resolve(index);
    if (indexPromise) return indexPromise;
    indexPromise = fetch("mol/index.json" + vq("?"))
      .then((r) => (r.ok ? r.json() : {}))
      .then((j) => (index = j))
      .catch(() => (index = {}));
    return indexPromise;
  };

  /* Is there a model for this compound? Used to decide whether to draw the switch at all. */
  const has = (slug) => loadIndex().then((i) => !!i[slug]);

  const style = (viewer, kind) => {
    viewer.setStyle({}, {});
    if (kind === "stick") {
      viewer.setStyle({}, { stick: { radius: 0.13, colorscheme: "Jmol" } });
    } else if (kind === "ball") {
      viewer.setStyle({}, { stick: { radius: 0.1, colorscheme: "Jmol" }, sphere: { scale: 0.25, colorscheme: "Jmol" } });
    } else {
      viewer.setStyle({}, { sphere: { scale: 0.95, colorscheme: "Jmol" } });
    }
    viewer.render();
  };

  /* Mount a model into `host`, with its controls and caption in `tools`.
     Returns a promise that settles when the model is on screen or has failed. */
  const mount = (host, tools, slug) => {
    const say = (cls, text) => {
      const p = document.createElement("p");
      p.className = cls;
      p.textContent = text;
      return p;
    };
    host.textContent = "";
    tools.textContent = "";
    tools.appendChild(say("mol-status", "Loading the model\u2026"));
    return Promise.all([
      loadLib(),
      loadIndex(),
      fetch("mol/" + slug + ".sdf" + vq("?")).then((r) => {
        if (!r.ok) throw new Error("no structure file");
        return r.text();
      }),
    ])
      .then(([$3Dmol, idx, sdf]) => {
        host.textContent = "";
        tools.textContent = "";
        const stage = document.createElement("div");
        stage.className = "mol-stage";
        host.appendChild(stage);
        const card = host.parentElement;
        const viewer = $3Dmol.createViewer(stage, { backgroundColor: bgOf(card) });
        live.push({ viewer, card });
        watchTheme();
        viewer.addModel(sdf, "sdf");
        style(viewer, "ball");
        viewer.zoomTo();
        viewer.render();
        viewer.zoom(1.1, 400);

        const bar = document.createElement("div");
        bar.className = "mol-bar";
        const kinds = [["ball", "Ball and stick"], ["stick", "Stick"], ["space", "Space filling"]];
        let current = "ball";
        kinds.forEach(([k, label]) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "mol-style" + (k === current ? " on" : "");
          b.textContent = label;
          b.setAttribute("aria-pressed", k === current ? "true" : "false");
          b.addEventListener("click", () => {
            current = k;
            style(viewer, k);
            bar.querySelectorAll(".mol-style").forEach((x) => {
              const on = x === b;
              x.classList.toggle("on", on);
              x.setAttribute("aria-pressed", on ? "true" : "false");
            });
          });
          bar.appendChild(b);
        });
        const spin = document.createElement("button");
        spin.type = "button";
        spin.className = "mol-style";
        spin.textContent = "Spin";
        spin.setAttribute("aria-pressed", "false");
        let spinning = false;
        spin.addEventListener("click", () => {
          spinning = !spinning;
          viewer.spin(spinning ? "y" : false);
          spin.classList.toggle("on", spinning);
          spin.setAttribute("aria-pressed", spinning ? "true" : "false");
        });
        bar.appendChild(spin);
        tools.appendChild(bar);

        const src = (idx[slug] && idx[slug].source) || "pubchem";
        const cap = document.createElement("p");
        cap.className = "mol-note";
        cap.innerHTML = src === "computed"
          ? "Drag to turn, scroll to zoom. <strong>A computed shape.</strong> PubChem holds no 3D structure for a molecule this size, so this one was generated from the compound's formula. A flexible molecule has many shapes; this is one of them, not a measured structure."
          : "Drag to turn, scroll to zoom. A computed conformer from PubChem, not a crystal structure.";
        tools.appendChild(cap);
        return viewer;
      })
      .catch((err) => {
        host.textContent = "";
        tools.textContent = "";
        tools.appendChild(say("mol-status", "The 3D model could not be loaded. The drawing is unaffected."));
        if (window.console && console.warn) console.warn("structure3d:", err && err.message);
      });
  };

  /* Wire the switch on a plate card: <figure class="plate-card" data-mol="<slug>"> */
  const attach = (card) => {
    const slug = card.dataset.mol;
    if (!slug || card.dataset.molReady === "1") return;
    has(slug).then((ok) => {
      if (!ok || card.dataset.molReady === "1") return;
      card.dataset.molReady = "1";
      const flat = card.querySelector("img");
      const tools = document.createElement("div");
      tools.className = "mol-tools";
      const switcher = document.createElement("div");
      switcher.className = "mol-switch";
      switcher.setAttribute("role", "group");
      switcher.setAttribute("aria-label", "Structure view");
      const host = document.createElement("div");
      host.className = "mol-host";
      host.hidden = true;

      const make = (label, on) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "mol-tab" + (on ? " on" : "");
        b.textContent = label;
        b.setAttribute("aria-pressed", on ? "true" : "false");
        return b;
      };
      const two = make("2D", true), three = make("3D", false);
      let built = false;
      const show3d = (yes) => {
        two.classList.toggle("on", !yes);
        three.classList.toggle("on", yes);
        two.setAttribute("aria-pressed", yes ? "false" : "true");
        three.setAttribute("aria-pressed", yes ? "true" : "false");
        if (flat) flat.hidden = yes;
        host.hidden = !yes;
        card.classList.toggle("mol-on", yes);
        if (!yes) tools.textContent = "";
        if (yes && !built) { built = true; mount(host, tools, slug); }
        if (yes && built && !tools.firstChild) mount(host, tools, slug);
      };
      two.addEventListener("click", () => show3d(false));
      three.addEventListener("click", () => show3d(true));
      switcher.appendChild(two);
      switcher.appendChild(three);

      card.appendChild(host);
      const wrap = document.createElement("div");
      wrap.className = "mol-panel";
      wrap.appendChild(switcher);
      wrap.appendChild(tools);
      card.insertAdjacentElement("afterend", wrap);
    });
  };

  A.structure3d = { attach, has };
  document.addEventListener("atlas:page", () => {
    document.querySelectorAll(".plate-card[data-mol]").forEach(attach);
  });
  if (document.readyState === "complete") document.querySelectorAll(".plate-card[data-mol]").forEach(attach);
})();
