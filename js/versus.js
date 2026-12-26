/* Atlas Codex: the "X vs Y" pairs. tools/build.js writes one page per pair at vs/<a>-vs-<b>/, set side by side
 * from the two entries' own records: what each is used for, what the record shows, what it won't do, risks, the
 * label or trial dose, reported use, half-life, legal status and monitoring. Nothing on a comparison page is
 * written for it: every line comes from one of the two entries, so a correction to an entry corrects its pages.
 * A comparison page never says which is better, and it never ranks the pair.
 *
 * Add a pair as ["slug-a", "slug-b"]. Both must be compound entries; tools/check.js refuses anything else and
 * any pair listed twice. Pick pairs people actually weigh against each other: the same job done two ways, a
 * drug and its successor, or two compounds often confused. */
(function (A) {
  A.versus = [
    // GLP-1 and incretin drugs
    ["semaglutide", "tirzepatide"],
    ["tirzepatide", "retatrutide"],
    ["semaglutide", "retatrutide"],
    ["semaglutide", "liraglutide"],
    ["semaglutide", "cagrilintide"],
    ["cagrilintide", "eloralintide"],
    ["metformin", "berberine"],
    // Repair peptides
    ["bpc-157", "tb-500"],
    ["bpc-157", "kpv"],
    ["tb-500", "thymosin-alpha-1"],
    // Growth hormone secretagogues
    ["ipamorelin", "cjc-1295"],
    ["ipamorelin", "ghrp-6"],
    ["ghrp-2", "ghrp-6"],
    ["mk-677", "ipamorelin"],
    ["mk-677", "growth-hormone"],
    ["mk-677", "tesamorelin"],
    ["tesamorelin", "cjc-1295"],
    ["sermorelin", "cjc-1295"],
    ["aod-9604", "hgh-frag-176-191"],
    // Nootropics and stimulants
    ["semax", "selank"],
    ["modafinil", "adrafinil"],
    ["piracetam", "phenylpiracetam"],
    ["piracetam", "aniracetam"],
    ["piracetam", "noopept"],
    ["amphetamine", "methylphenidate"],
    ["ephedrine", "caffeine"],
    ["clenbuterol", "albuterol"],
    // SARMs
    ["ostarine", "lgd-4033"],
    ["rad-140", "lgd-4033"],
    ["ostarine", "rad-140"],
    // Anabolic steroids
    ["anavar", "winstrol"],
    ["anavar", "dianabol"],
    ["dianabol", "anadrol"],
    ["trenbolone", "nandrolone"],
    ["testosterone", "nandrolone"],
    ["masteron", "primobolan"],
    // Hormone support
    ["clomiphene", "enclomiphene"],
    ["clomiphene", "tamoxifen"],
    ["tamoxifen", "raloxifene"],
    ["anastrozole", "letrozole"],
    ["anastrozole", "exemestane"],
    ["kisspeptin", "hcg"],
    ["cabergoline", "pramipexole"],
    // Hair, skin and sexual health
    ["finasteride", "dutasteride"],
    ["finasteride", "minoxidil"],
    ["ghk-cu", "ahk-cu"],
    ["melanotan-1", "melanotan-2"],
    ["bremelanotide", "melanotan-2"],
    ["sildenafil", "tadalafil"],
    // Longevity and smoking
    ["nmn", "nicotinamide-riboside"],
    ["aicar", "slu-pp-332"],
    ["varenicline", "cytisine"],
    ["bupropion", "varenicline"],
    // GABA-B agonists
    ["phenibut", "baclofen"],
    // Gabapentinoids
    ["gabapentin", "pregabalin"],
    ["pregabalin", "phenibut"]
  ];
})(window.ATLAS);
