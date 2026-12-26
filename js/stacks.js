/*
 * Atlas Codex: stacks. Combinations people run, sorted by how far the record goes.
 *
 * Each stack:
 *   id        anchor on stacks.html (#stack-id) and the link target from entry pages
 *   group     "together" | "parts" | "pushback"  (see groups below)
 *   uses      use-case ids from js/uses.js, used by the filters
 *   added, updated  dates; the list can sort by them
 *   parts     [{ slug, name, role, ev }]  slug links to the entry; name is used when there is no entry.
 *             ev grades that part's own record for this purpose.
 *   plate     optional names for the formula plate and the list, when the parts are a menu and not a sum
 *   levels    optional ladder: [{ n, name, entry | stack, verdict, text }]  entry is a slug, stack is a stack id, n a label for alternatives (5a, 5b)
 *   basis     optional extra ledger rows: [{ name, ev }] for a class-level finding the pair borrows from
 *   together  the grade of the combination itself. It is never higher than what the pairing has been shown to do.
 *   theory, record   prose (HTML allowed)
 *   studied   doses a published trial gave the combination, or null. Never forum or vendor protocols.
 *   watch     warning signs and markers the combination makes worth watching
 *   note      the editor's reading
 *   refs      strings, or numbers that point into ATLAS.references
 */
(function (A) {
  const today = "2026-10-17";
  const WADA = "World Anti-Doping Agency. Prohibited List.";
  A.stacks = {
    groups: [
      { id: "together", name: "Tested together", note: "The combination itself has been through a controlled trial in people." },
      { id: "parts", name: "Tested only in parts", note: "Each part has some record. The combination has never been tested in people." },
      { id: "pushback", name: "Where the record pushes back", note: "A popular theory, where trials found a cost or a cancellation." }
    ],
    items: [
      {
        id: "cagrisema", name: "Semaglutide with cagrilintide", aka: "CagriSema", group: "together", uses: ["fatloss", "sugar"],
        parts: [
          { slug: "semaglutide", role: "GLP-1 agonist. Slows the stomach and cuts appetite", ev: "human rct" },
          { slug: "cagrilintide", role: "Long-acting amylin analog. Signals fullness by a separate route", ev: "human rct" }
        ],
        together: "human rct",
        theory: "Amylin and GLP-1 are both released after a meal and signal fullness through partly separate parts of the brain. A long-acting analog of each should add to the other rather than duplicate it.",
        record: "In REDEFINE 1, 3,417 adults with obesity and without diabetes took the fixed combination or placebo for 68 weeks. Mean body weight fell 20.4% on the combination and 3.0% on placebo, and the combination did better than either part given alone.",
        studied: "Cagrilintide 2.4 mg with semaglutide 2.4 mg, injected under the skin once weekly after a dose-escalation period, for 68 weeks.",
        watch: [
          "Nausea, vomiting and constipation, mostly while the dose is rising, as with each part alone",
          "Gallbladder problems and pancreatitis, the known risks of the GLP-1 class",
          "Material sold online under this name is not the trial product, and its contents are unverified"
        ],
        note: "The strongest stack here: a fixed combination designed, dosed and tested as one product. It shows what a combination claim looks like when it has been earned.",
        refs: ["Garvey WT et al. Coadministered Cagrilintide and Semaglutide in Adults with Overweight or Obesity. N Engl J Med 2025."]
      },
      {
        id: "statin-ezetimibe", name: "A statin with ezetimibe", group: "together", uses: ["heart"],
        parts: [
          { slug: "rosuvastatin", role: "Or another statin. Blocks cholesterol synthesis in the liver", ev: "human rct" },
          { slug: "ezetimibe", role: "Blocks cholesterol absorption in the gut", ev: "human rct" }
        ],
        together: "human rct",
        theory: "When a statin cuts the liver's own cholesterol production, the gut absorbs more to make up for it. Ezetimibe closes that route, so the pair works on both sources of supply.",
        record: "IMPROVE-IT gave 18,144 patients who had had an acute coronary syndrome either simvastatin with ezetimibe or simvastatin alone. LDL fell further on the combination, and major cardiovascular events at 7 years were 32.7% against 34.7%. RACING later found a moderate statin dose with ezetimibe no worse than a high statin dose alone over 3 years, with fewer people stopping because of side effects.",
        studied: "Simvastatin 40 mg with ezetimibe 10 mg daily in IMPROVE-IT. Rosuvastatin 10 mg with ezetimibe 10 mg daily in RACING.",
        watch: [
          "Muscle pain or weakness, and creatine kinase if it appears",
          "Liver enzymes"
        ],
        note: "The textbook case of complementary mechanisms, and one of the few stacks measured against heart attacks and strokes rather than a lab number. The extra benefit is real and modest.",
        refs: [
          "Cannon CP et al. Ezetimibe Added to Statin Therapy after Acute Coronary Syndromes. N Engl J Med 2015;372:2387–2397.",
          "Kim BK et al. Long-term efficacy and safety of moderate-intensity statin with ezetimibe combination therapy versus high-intensity statin monotherapy in patients with atherosclerotic cardiovascular disease (RACING): a randomised, open-label, non-inferiority trial. Lancet 2022;400:380–390."
        ]
      },
      {
        id: "varenicline-nrt", name: "Varenicline with a nicotine patch", group: "together", uses: ["quitting"],
        parts: [
          { slug: "varenicline", role: "α4β2 partial agonist. Dulls craving and the reward of a cigarette", ev: "human rct" },
          { slug: "nicotine", name: "Nicotine replacement", role: "Steady nicotine from a patch. Covers withdrawal", ev: "human rct" }
        ],
        together: "human rct",
        theory: "Varenicline only partly activates the receptor, so some withdrawal can break through. A patch fills that gap, while varenicline blunts the reward of any cigarette smoked on top.",
        record: "In a trial of 446 smokers, adding a nicotine patch to varenicline raised continuous abstinence at 12 and 24 weeks compared with varenicline and a placebo patch. Not every trial of the pair has found a gain. Separately, Cochrane reviewers found that a patch combined with a fast-acting form of nicotine works better than a single form.",
        studied: null,
        watch: [
          "Nausea and vivid dreams from varenicline",
          "Too much nicotine when a patch and smoking overlap: nausea, palpitations, dizziness",
          "Caffeine levels roughly double after quitting smoke, which is easily mistaken for withdrawal"
        ],
        note: "Both parts are approved quit aids and the pair is used in practice. The direction of the effect is consistent; its size is not.",
        refs: [
          "Koegelenberg CFN et al. Efficacy of varenicline combined with nicotine replacement therapy vs varenicline alone for smoking cessation: a randomized clinical trial. JAMA 2014;312:155–161.",
          "Lindson N et al. Different doses, durations and modes of delivery of nicotine replacement therapy for smoking cessation. Cochrane Database Syst Rev 2019;4:CD013308."
        ]
      },
      {
        id: "finasteride-minoxidil", name: "Finasteride with minoxidil", group: "together", uses: ["hair"],
        parts: [
          { slug: "finasteride", role: "5α-reductase inhibitor. Lowers the DHT that shrinks follicles", ev: "human rct" },
          { slug: "minoxidil", role: "Lengthens the growth phase of the follicle", ev: "human rct" }
        ],
        together: "human rct",
        theory: "Two routes to one outcome: one drug removes the hormone that miniaturizes susceptible follicles, the other pushes follicles to grow for longer. Their effects should add.",
        record: "In a randomized comparison in men with androgenetic alopecia, the combination improved hair more than either drug alone at 12 months. The trials of the pair are smaller and less rigorous than the trials that got each drug approved.",
        studied: "Finasteride 1 mg by mouth daily with 5% minoxidil solution on the scalp twice daily.",
        watch: [
          "Finasteride roughly halves PSA, which matters for prostate screening",
          "Sexual side effects from finasteride, uncommon, and reported to persist in some men",
          "Scalp irritation and a temporary shed in the first weeks of minoxidil"
        ],
        note: "Both parts are approved for hair loss and the pair is standard dermatology practice. Here the combination trial is the weak link, not the parts.",
        refs: ["Hu R et al. Combined treatment with oral finasteride and topical minoxidil in male androgenetic alopecia: a randomized and comparative study in Chinese patients. Dermatol Ther 2015;28:303–308."]
      },
      {
        id: "caffeine-theanine", name: "Caffeine with L-theanine", group: "together", uses: ["cognition"],
        parts: [
          { name: "Caffeine", role: "Adenosine receptor antagonist. Alertness and reaction time", ev: "human rct" },
          { name: "L-theanine", role: "An amino acid from tea, said to smooth caffeine's edge", ev: "human rct" }
        ],
        together: "human rct",
        theory: "Tea contains both. The idea is that theanine takes the jitter out of caffeine while caffeine keeps the alertness.",
        record: "Small crossover trials found that the pair improved accuracy when switching between tasks and reduced distractibility in the hour or two after a dose, on some measures more than caffeine alone. The samples were a few dozen people, the effects were modest and short-term, and some of the early work was done with a tea company.",
        studied: "Caffeine 50 mg with L-theanine 100 mg in one trial, and caffeine 150 mg with L-theanine 250 mg in another, each as a single dose.",
        watch: [
          "Caffeine's own effects on sleep, heart rate and blood pressure, which theanine does not cancel"
        ],
        note: "Well tested for a supplement pair, but tested here means lab tasks after one dose. Nothing shows the combination matters over weeks of daily use.",
        refs: [
          "Owen GN et al. The combined effects of L-theanine and caffeine on cognitive performance and mood. Nutr Neurosci 2008;11:193–198.",
          "Haskell CF et al. The effects of L-theanine, caffeine and their combination on cognition and mood. Biol Psychol 2008;77:113–122."
        ]
      },
      {
        id: "testosterone-hcg", name: "Testosterone with hCG", group: "together", uses: ["hormones"],
        parts: [
          { slug: "testosterone", role: "Suppresses LH and FSH, which shuts down the testes", ev: "human rct" },
          { slug: "hcg", role: "Acts on the LH receptor, standing in for the missing signal", ev: "human rct" }
        ],
        together: "human rct",
        theory: "Testosterone from outside switches off LH, and without LH the testes stop making their own testosterone and shrink. hCG acts on the LH receptor directly, so the testes keep working.",
        record: "In 29 healthy men suppressed with testosterone for three weeks, testosterone inside the testes fell by about 94% without hCG. Low-dose hCG every other day kept it near baseline, and more hCG kept more of it.",
        studied: "Testosterone enanthate 200 mg weekly by injection with hCG 125, 250 or 500 IU every other day, for three weeks.",
        watch: [
          "Estradiol, which rises because the stimulated testes aromatize",
          "Hematocrit and the usual androgen markers",
          "Fertility was not measured: only a semen analysis shows sperm production"
        ],
        note: "The trial shows the testes keep making testosterone. It was short and small, and it did not test fertility or long-term use, which is what most people adding hCG want to know.",
        refs: ["Coviello AD et al. Low-dose human chorionic gonadotropin maintains intratesticular testosterone in normal men with testosterone-induced gonadotropin suppression. J Clin Endocrinol Metab 2005;90:2595–2602."]
      },
      {
        id: "nr-pterostilbene", name: "Nicotinamide riboside with pterostilbene", aka: "NRPT", group: "together", uses: ["longevity"],
        parts: [
          { slug: "nad-plus", name: "Nicotinamide riboside", role: "A precursor that raises NAD+", ev: "human rct" },
          { name: "Pterostilbene", role: "A resveratrol relative, said to activate sirtuins", ev: "animal" }
        ],
        together: "human rct",
        theory: "Sirtuins use NAD+ to do their work. NR supplies the NAD+ and pterostilbene is claimed to switch the sirtuins on: fuel and an accelerator together.",
        record: "An 8-week trial in 120 older adults raised blood NAD+ in a dose-dependent way, and levels stayed raised through the trial. It measured no clinical outcome. In a separate trial, pterostilbene alone raised LDL cholesterol.",
        studied: "Nicotinamide riboside 250 mg with pterostilbene 50 mg daily, or twice that, for 8 weeks.",
        watch: [
          "LDL cholesterol, which pterostilbene raised in its own trial"
        ],
        note: "A raised blood level is a biomarker, not a benefit. That is the pattern for most longevity stacks: the chemistry moves, and nobody has shown that health does.",
        refs: [
          "Dellinger RW et al. Repeat dose NRPT (nicotinamide riboside and pterostilbene) increases NAD+ levels in humans safely and sustainably: a randomized, double-blind, placebo-controlled study. NPJ Aging Mech Dis 2017;3:17.",
          "Riche DM et al. Pterostilbene on metabolic parameters: a randomized, double-blind, and placebo-controlled trial. Evid Based Complement Alternat Med 2014;2014:459165."
        ]
      },

      {
        id: "ipamorelin-cjc", name: "Ipamorelin with CJC-1295", group: "parts", uses: ["muscle"],
        parts: [
          { slug: "cjc-1295", role: "GHRH analog. Raises the signal to release growth hormone", ev: "human rct" },
          { slug: "ipamorelin", role: "Ghrelin receptor agonist. Lowers somatostatin, the brake on that signal", ev: "human rct" }
        ],
        basis: [{ name: "Any GHRH with a ghrelin agonist", ev: "established" }],
        together: "unknown",
        theory: "One raises the release signal and the other takes the brake off it, so together they should release more growth hormone than either alone.",
        record: "That synergy is real for the class: in healthy men, GHRP-6 with GHRH released far more growth hormone than either alone. That was one intravenous dose of different molecules. CJC-1295 and ipamorelin have each been given to people on their own, and the pair has never been tested. CJC-1295 with its drug-affinity complex lasts about a week, which gives a raised baseline rather than pulses; what is sold as \"CJC-1295 no DAC\" is a different molecule, modified GRF(1-29).",
        studied: null,
        watch: [
          "IGF-1, the marker that shows growth hormone exposure",
          "Water retention, tingling or numbness in the hands, and rising fasting glucose",
          "Both are prohibited in sport"
        ],
        note: "A sound mechanism and an untested product. Synergy here describes acute hormone release in a lab, not body composition.",
        refs: [
          "Bowers CY et al. Growth hormone (GH)-releasing peptide stimulates GH release in normal men and acts synergistically with GH-releasing hormone. J Clin Endocrinol Metab 1990;70:975–982.",
          16,
          "Raun K et al. Ipamorelin, the first selective growth hormone secretagogue. Eur J Endocrinol 1998;139:552–561.",
          WADA
        ]
      },
      {
        id: "healing", name: "The healing stack, level by level", aka: "Injury recovery stack, peptide healing stack", group: "parts", uses: ["healing"],
        plate: ["BPC-157", "TB-500", "GHK-Cu", "KPV", "A growth hormone layer"],
        parts: [
          { slug: "bpc-157", role: "Said to promote new blood vessels and tendon repair", ev: "animal" },
          { slug: "tb-500", role: "A thymosin β4 fragment, said to help cells move into an injury", ev: "animal" },
          { slug: "ghk-cu", role: "Copper peptide that raises collagen production in skin cells. Its human trials used it on the skin, not injected", ev: "in vitro" },
          { slug: "kpv", role: "Calms inflammation in mouse colitis. Never tested in people", ev: "animal" },
          { slug: "growth-hormone", role: "Raises collagen production in tendon and muscle. Trials on real injuries are mixed", ev: "human rct" },
          { slug: "cjc-1295", role: "Raises the body's own growth hormone. No injury trial", ev: "unknown" },
          { slug: "ipamorelin", role: "Raises the body's own growth hormone. No injury trial", ev: "unknown" },
          { slug: "mk-677", role: "Oral growth hormone secretagogue. Two hip fracture trials showed no clear recovery benefit, and one was stopped early", ev: "human rct" }
        ],
        together: "unknown",
        theory: "Healing takes blood supply, cells moving into the injury, new collagen and inflammation that settles down. Each peptide is said to help with a different one of those, and growth hormone is said to raise collagen production across all of it. The levels below add one piece at a time, and level 5 is a choice of one, so you can see what each step brings and what it costs.",
        levels: [
          { name: "BPC-157 alone", entry: "bpc-157", verdict: "Start here",
            text: "The baseline every other level has to beat. It has the most animal research on tendon, ligament and muscle of any peptide here. In people it has three small studies with no control group, about 30 people in all. Running one compound also means you can tell what it did." },
          { name: "BPC-157 with TB-500", stack: "bpc-tb500", verdict: "Popular, no added benefit shown",
            text: "The Wolverine stack. In the one study that tested the pair, in rats with a repaired Achilles tendon, the two together did no better than either alone, and TB-500 alone had the best results." },
          { name: "GLOW: add GHK-Cu", stack: "glow", verdict: "Worth it if skin is part of the goal",
            text: "GHK-Cu is the collagen and skin piece. Its human trials put it on the skin: it helped diabetic foot ulcers close and did not beat its comparison on skin quality after laser resurfacing. Injected GHK-Cu has no controlled human trial, so the case for a tendon or joint is thin." },
          { name: "KLOW: add KPV", stack: "klow", verdict: "The weakest step",
            text: "KPV is the anti-inflammatory piece. Its evidence is mostly mouse colitis, plus a few animal studies on eye and mouth wounds, with no human trial at all. The best argument for it is a gut problem alongside the injury, and even that rests on mice." },
          { n: "5a", name: "Add growth hormone", stack: "healing-gh", verdict: "The only layer with human tissue data",
            text: "Growth hormone raised collagen production in healthy people's tendon and muscle. On real injuries the trials are mixed. It also has the longest list of side effects here, and it needs blood work." },
          { n: "5b", name: "Or ipamorelin with CJC-1295", stack: "ipamorelin-cjc", verdict: "Milder, and unproven for healing",
            text: "These raise your own growth hormone instead of replacing it. The hormone rise is real in people. Nobody has tested whether it heals an injury, so the healing case is borrowed from growth hormone itself." },
          { n: "5c", name: "Or MK-677", entry: "mk-677", verdict: "Easiest to take, poorest trade",
            text: "A daily pill rather than an injection. It has been tested in recovery: two hip fracture trials in older adults found no clear functional benefit, and one was stopped early over heart failure. Expect more appetite, water retention and higher fasting glucose." },
          { n: "5d", name: "Or tesamorelin with ipamorelin", entry: "ipamorelin-tesamorelin", verdict: "Skip it for healing",
            text: "Tesamorelin is approved for belly fat in people with HIV, and that is what its trials measured. We found no published trial of it on a tendon, muscle or wound injury. Its label dose is an injection every day, and ipamorelin lasts only about two hours, so the pair means frequent pinning for a benefit nobody has shown." }
        ],
        record: "No level above the first has been tested in people. The only combination on this page with a published study of its own is BPC-157 with TB-500, in 32 rats, and it found no added benefit from using both. There is one lab reason to pair BPC-157 with growth hormone: in rat tendon cells, BPC-157 raised the number of growth hormone receptors, and growth hormone then made those cells multiply more. That has not been tested in a living animal or a person. A 2026 review of these peptides in sports medicine concluded that their claimed benefits for recovery are not backed by human trials. BPC-157, TB-500, KPV, growth hormone and the secretagogues are all prohibited in sport.",
        studied: null,
        watch: [
          "Purity, sterility and identity of vendor material, which nobody has checked",
          "The theoretical concern that anything promoting new blood vessels could feed an existing tumor",
          "Redness, heat, swelling or pus at an injection site",
          "With any growth hormone layer: IGF-1, fasting glucose and HbA1c, swelling, joint pain, and tingling or numbness in the hands",
          "Growth hormone is not for anyone with an active cancer or a critical illness",
          "Pain relief that outruns healing. An injury that feels better can still tear under load"
        ],
        note: "Go up a level only when the one below has had a fair run and you know what the next piece is for. BPC-157 alone is the sensible start. GLOW makes sense when skin or scarring is part of the goal. If a growth hormone layer is worth adding, growth hormone itself has the best record, and ipamorelin with CJC-1295 is the milder route. Tesamorelin with ipamorelin is a waste of time for healing, with an inconvenient amount of pinning. None of this replaces a diagnosis and progressive loading, which is the part of injury recovery with real evidence.",
        refs: [603, "Biçer O et al. Effects of BPC-157 and TB-500 on Achilles tendon healing in rats: a histopathological and biomechanical study. Jt Dis Relat Surg 2026;37:822–837. PMID 42542926.", 612, 613, 639, 640, "Doessing S et al. Growth hormone stimulates the collagen synthesis in human tendon and skeletal muscle without affecting myofibrillar protein synthesis. J Physiol 2010;588:341–351. PMID 19933753.", "Raschke M et al. Effects of growth hormone in patients with tibial fracture: a randomised, double-blind, placebo-controlled clinical trial. Eur J Endocrinol 2007;156:341–351. PMID 17322494.", "Chang CH et al. Pentadecapeptide BPC 157 enhances the growth hormone receptor expression in tendon fibroblasts. Molecules 2014;19:19066–19077. PMID 25415472.", "Bach MA et al. The effects of MK-0677, an oral growth hormone secretagogue, in patients with hip fracture. J Am Geriatr Soc 2004;52:516–523. PMID 15066065.", 322, 16, 306, 331, 336, 305, 4749, WADA],
        added: "2026-12-24", updated: "2026-12-24"
      },
      {
        id: "glow", name: "GLOW: BPC-157, TB-500 and GHK-Cu", aka: "GLOW stack", group: "parts", uses: ["healing", "hair"],
        parts: [
          { slug: "bpc-157", role: "Said to promote new blood vessels and tendon repair", ev: "animal" },
          { slug: "tb-500", role: "A thymosin β4 fragment, said to help cells move into an injury", ev: "animal" },
          { slug: "ghk-cu", role: "Copper peptide that raises collagen production in skin cells. Its human trials used it on the skin, not injected", ev: "in vitro" }
        ],
        together: "unknown",
        theory: "BPC-157 is said to bring blood supply, TB-500 to move cells into the injury, and GHK-Cu to raise collagen production and remodel skin. The three together are sold as a repair stack that also improves how skin looks.",
        record: "No study has tested the three together, in animals or in people. BPC-157 with TB-500 has one rat study, where the pair did no better than either alone. GHK-Cu has human trials only as a gel or cream: a randomized trial in diabetic foot ulcers found much better closure, and one after laser resurfacing found no difference in skin quality on blinded assessment. That says little about injecting it. GLOW is usually sold as one vial with five times as much GHK-Cu as either other peptide, so the ratio is fixed and changing one changes all three.",
        studied: null,
        watch: [
          "Purity, sterility and identity of vendor material, which nobody has checked",
          "The theoretical concern that anything promoting new blood vessels could feed an existing tumor",
          "Redness, heat, swelling or pus at an injection site",
          "Copper. GHK-Cu is the largest part of the vial, and injected copper has no human safety data"
        ],
        note: "Worth considering over BPC-157 alone when skin or scarring is part of the goal. For a tendon or a joint, the third peptide adds a cost and not much of a reason. For skin alone, GHK-Cu put on the skin is the form with human trials.",
        refs: [603, "Biçer O et al. Effects of BPC-157 and TB-500 on Achilles tendon healing in rats: a histopathological and biomechanical study. Jt Dis Relat Surg 2026;37:822–837. PMID 42542926.", 612, 613, 13, 611, 4749],
        added: "2026-12-24", updated: "2026-12-24"
      },
      {
        id: "klow", name: "KLOW: GLOW with KPV", aka: "KLOW stack", group: "parts", uses: ["healing", "hair"],
        parts: [
          { slug: "bpc-157", role: "Said to promote new blood vessels and tendon repair", ev: "animal" },
          { slug: "tb-500", role: "A thymosin β4 fragment, said to help cells move into an injury", ev: "animal" },
          { slug: "ghk-cu", role: "Copper peptide that raises collagen production in skin cells. Its human trials used it on the skin, not injected", ev: "in vitro" },
          { slug: "kpv", role: "Calms inflammation in mouse colitis. Never tested in people", ev: "animal" }
        ],
        together: "unknown",
        theory: "GLOW covers blood supply, cell movement and collagen. KPV, a three-amino-acid piece of the hormone α-MSH, is added to quiet inflammation, on the idea that an injury that stays inflamed heals slowly.",
        record: "No study has tested the four together, in animals or in people. KPV reduced gut inflammation in mice with colitis, and as eye drops it sped up healing of scraped corneas in rabbits. It has no human trials. We found no study of KPV on a tendon, ligament or muscle injury. It is also not settled that less inflammation is better: early inflammation is part of how tissue repairs itself. Vials are commonly sold as 80 mg in total, but sellers do not always publish how much of each peptide is inside.",
        studied: null,
        watch: [
          "Purity, sterility and identity of vendor material, which nobody has checked",
          "The theoretical concern that anything promoting new blood vessels could feed an existing tumor",
          "Redness, heat, swelling or pus at an injection site",
          "The label. If the seller does not state the amount of each peptide, there is no way to know what you are taking"
        ],
        note: "The fourth peptide is the least supported of the four. The best case for it is gut inflammation alongside the injury, and that case rests on mice. With four compounds in one vial, a good or bad reaction cannot be traced to any of them.",
        refs: [639, 640, "Bonfiglio V et al. Effects of the COOH-terminal tripeptide alpha-MSH(11-13) on corneal epithelial wound healing: role of nitric oxide. Exp Eye Res 2006;83:1366–1372. PMID 16965771.", 603, "Biçer O et al. Effects of BPC-157 and TB-500 on Achilles tendon healing in rats: a histopathological and biomechanical study. Jt Dis Relat Surg 2026;37:822–837. PMID 42542926.", 612, 4749, WADA],
        added: "2026-12-24", updated: "2026-12-24"
      },
      {
        id: "healing-gh", name: "GLOW with growth hormone", aka: "Healing stack with HGH", group: "parts", uses: ["healing"],
        parts: [
          { slug: "bpc-157", role: "Said to promote new blood vessels and tendon repair", ev: "animal" },
          { slug: "tb-500", role: "A thymosin β4 fragment, said to help cells move into an injury", ev: "animal" },
          { slug: "ghk-cu", role: "Copper peptide that raises collagen production in skin cells. Its human trials used it on the skin, not injected", ev: "in vitro" },
          { slug: "growth-hormone", role: "Raises collagen production in tendon and muscle. Trials on real injuries are mixed", ev: "human rct" }
        ],
        together: "unknown",
        theory: "The peptides are said to work at the injury, while growth hormone raises collagen production throughout the body. BPC-157 is also said to make tendon cells more responsive to growth hormone, so the two are claimed to add up to more than either alone.",
        record: "<strong>The combination.</strong> It has never been tested. In rat tendon cells in a dish, BPC-157 raised growth hormone receptors, and growth hormone then made the cells multiply more. That is the whole basis for the pairing.</p><p><strong>Growth hormone on tendon.</strong> In healthy young adults, 14 days of growth hormone raised tendon collagen production about 1.3-fold. In 20 young men with a leg immobilized for two weeks, tendon stiffness fell on placebo and did not on growth hormone. Muscle strength was lost and regained equally in both groups.</p><p><strong>Growth hormone on real injuries.</strong> In 406 people with a broken shin bone, it did not speed healing overall. Closed fractures healed faster at the highest dose, in a subgroup, and open fractures did not. In a pilot trial of 19 men having ACL surgery, six weeks of growth hormone left the thigh muscle about 29% stronger than placebo, with no difference in how patients rated their knee.</p><p><strong>The cost.</strong> The tendon studies used 33 to 50 micrograms per kilogram a day, far above the label's usual starting dose of about 0.2 mg a day. In critically ill adults, high doses roughly doubled the risk of death.",
        studied: null,
        watch: [
          "IGF-1, the marker that shows growth hormone exposure",
          "Fasting glucose and HbA1c, since growth hormone lowers insulin sensitivity",
          "Swelling, joint pain, and tingling or numbness in the hands",
          "Growth hormone is not for anyone with an active cancer or a critical illness",
          "The theoretical concern that anything promoting new blood vessels could feed an existing tumor",
          "Counterfeit or underdosed growth hormone, and unchecked vendor peptides"
        ],
        note: "Growth hormone is the best-studied part of this stack, and even its record on real injuries is mixed. It has the human data here, and most of the side effects too. Milder options are ipamorelin with CJC-1295, which has no healing trial, and MK-677, whose hip fracture trials did not show a clear benefit. The levels page compares them.",
        refs: ["Chang CH et al. Pentadecapeptide BPC 157 enhances the growth hormone receptor expression in tendon fibroblasts. Molecules 2014;19:19066–19077. PMID 25415472.", "Doessing S et al. Growth hormone stimulates the collagen synthesis in human tendon and skeletal muscle without affecting myofibrillar protein synthesis. J Physiol 2010;588:341–351. PMID 19933753.", "Boesen AP et al. Tendon and skeletal muscle matrix gene expression and functional responses to immobilisation and rehabilitation in young males: effect of growth hormone administration. J Physiol 2013;591:6039–6052. PMID 24081158.", "Raschke M et al. Effects of growth hormone in patients with tibial fracture: a randomised, double-blind, placebo-controlled clinical trial. Eur J Endocrinol 2007;156:341–351. PMID 17322494.", "Mendias CL et al. The use of recombinant human growth hormone to protect against muscle weakness in patients undergoing anterior cruciate ligament reconstruction: a pilot, randomized placebo-controlled trial. Am J Sports Med 2020;48:1916–1928. PMID 32452208.", "Takala J et al. Increased mortality associated with growth hormone treatment in critically ill adults. N Engl J Med 1999;341:785–792. PMID 10477776.", 305, 603, "Biçer O et al. Effects of BPC-157 and TB-500 on Achilles tendon healing in rats: a histopathological and biomechanical study. Jt Dis Relat Surg 2026;37:822–837. PMID 42542926.", 612, WADA],
        added: "2026-12-24", updated: "2026-12-24"
      },
      {
        id: "bpc-tb500", name: "BPC-157 with TB-500", aka: "Wolverine stack", updated: "2026-12-24", group: "parts", uses: ["healing"],
        parts: [
          { slug: "bpc-157", role: "Said to promote new blood vessels and tendon repair", ev: "animal" },
          { slug: "tb-500", role: "A thymosin β4 fragment, said to help cells move into an injury", ev: "animal" }
        ],
        together: "animal",
        theory: "The two are said to act on different steps of healing, blood supply and cell migration, so their effects are claimed to add.",
        record: "The pair has one published study, in rats. Thirty-two animals with a cut and repaired Achilles tendon were given BPC-157, TB-500, both or neither for four weeks. TB-500 alone gave a significantly stronger tendon than no treatment. The two together did no better than either alone. With eight rats in each group, it is a small, exploratory result. The pair has never been tested in people, and neither peptide has an established human dose. Neither is approved by the FDA, and both are prohibited in sport.",
        studied: null,
        watch: [
          "Purity, sterility and identity of vendor material, which nobody has checked",
          "The theoretical concern that anything promoting new blood vessels could feed an existing tumor",
          "Infection at the injection site"
        ],
        note: "Two animal-grade compounds do not make a human-grade pair. This is one of the most widely sold stacks, and the only study of it found no gain from adding the second peptide.",
        refs: ["Biçer O et al. Effects of BPC-157 and TB-500 on Achilles tendon healing in rats: a histopathological and biomechanical study. Jt Dis Relat Surg 2026;37:822–837. PMID 42542926.", 10, 11, 603, WADA]
      },
      {
        id: "extreme-fatloss", name: "The everything-at-once fat loss stack", aka: "Extreme cutting stack, kitchen-sink stack", group: "parts", uses: ["fatloss", "muscle"],
        plate: ["A GLP-1", "Two beta agonists", "An uncoupler", "A GH layer", "Substrate and mitochondrial drugs", "Ancillaries"],
        parts: [
          { slug: "tirzepatide", role: "The GLP-1 layer, and the only part of this page with measured weight loss in people. Retatrutide or semaglutide stand in the same place", ev: "human rct" },
          { slug: "clenbuterol", role: "Beta-2 agonist. No human fat-loss trial, and the heaviest cardiovascular load here. Albuterol stands in the same place", ev: "contested" },
          { slug: "mirabegron", role: "Beta-3 agonist. Switches on brown fat in people, at four times its approved dose, without weight loss in the one chronic trial", ev: "human rct" },
          { slug: "bam15", role: "Mitochondrial uncoupler. Raises heat production without touching the heart. Never given to a human in a published study", ev: "animal" },
          { slug: "growth-hormone", role: "Defends lean mass and visceral fat in a deficit, and raises glucose against what the GLP-1 is doing. Tesamorelin or a secretagogue stand in the same place, with weaker evidence", ev: "human rct" },
          { slug: "gw501516", role: "PPAR-delta agonist, added to shift fuel use toward fat. Abandoned after two-year rodent studies found cancers in several organs", ev: "animal" },
          { slug: "slu-pp-332", role: "ERR agonist, an exercise mimetic. Reduced obesity in mice and has never been given to a person", ev: "animal" },
          { slug: "mots-c", role: "Mitochondrial peptide, added on the same exercise-mimetic logic. No human fat-loss trial", ev: "animal" },
          { slug: "l-carnitine", role: "Carries fatty acids into mitochondria. The weakest-rationale part here: oral dosing barely raises muscle carnitine", ev: "human rct" },
          { slug: "nebivolol", role: "Ancillary. Beta-1 selective blocker, to shield the heart from the beta-2 agonist", ev: "animal" },
          { slug: "telmisartan", role: "Ancillary. For the blood pressure rise mirabegron brings at the dose that activates brown fat", ev: "human rct" },
          { slug: "metformin", role: "Ancillary. For the glucose the growth hormone layer raises", ev: "human rct" }
        ],
        together: "unknown",
        theory: "Every separate route to a deficit, switched on at the same time. Appetite goes down with the GLP-1; expenditure goes up three ways at once, adrenergically through beta-2 and beta-3 receptors and non-adrenergically by uncoupling; fuel use is pushed toward fat with a PPAR-delta agonist and carnitine; the mitochondria are pushed with exercise mimetics; growth hormone is there to make the loss come off fat rather than muscle; and the ancillaries exist to blunt the cardiac, blood-pressure and glucose costs the rest of it creates. The argument for it is that the routes are mechanistically separate, so in principle they should add up.",
        record: "Nothing on this page has been tested in combination, and several parts have never been given to a person at all. The GLP-1 layer is the only one with large trials: tirzepatide took off about 21% of body weight in SURMOUNT-1. Growth hormone has human trials showing lean mass defended during a deficit. Mirabegron is the best-evidenced way to switch on human brown fat, and in the one chronic trial body weight did not change. Clenbuterol has no human fat-loss trial of any kind. BAM15 and SLU-PP-332 have never been given to a human. MOTS-c has no human fat-loss trial. L-carnitine has human trials, and a meta-analysis of them found a small effect that oral dosing struggles to explain, because it barely raises muscle carnitine. Cardarine was abandoned in 2007 after two-year rodent studies found cancers in multiple organs at exposures relevant to human dosing, and WADA took the unusual step of issuing a public health warning about it.",
        studied: null,
        watch: [
          "Core temperature, and any unexplained fever, heavy sweating or feeling overheated. An uncoupler and a beta-2 agonist are two separate heat sources, and in the uncoupler class overheating is the mechanism and the way it kills",
          "Heart rate and rhythm. Two adrenergic drugs run together, on top of a GLP-1 that raises heart rate on its own",
          "Potassium and magnesium. Beta-2 agonists drive potassium into cells, and a GLP-1 causing vomiting or diarrhea takes more out",
          "Blood pressure, which mirabegron raises at the dose that activates brown fat",
          "Fasting glucose and HbA1c, which the growth hormone layer raises",
          "Kidney function, and hydration, with a heat load on top of a drug that can leave you short of fluid",
          "Lean mass by DEXA or a tape and strength log, since the scale cannot tell you what the weight was",
          "Identity, purity and sterility of anything bought on the research market, which is most of this list"
        ],
        note: "This is the most dangerous page in the codex, and it is here because people run versions of it, not because the record supports it. Three things are worth saying plainly. First, the layers fight each other: a beta-1 blocker added to protect the heart blunted mirabegron's brown fat activation in the one human study that tested that question, so the ancillary that makes the beta-2 agonist safer takes away what the beta-3 agonist was added for, and growth hormone raises the glucose a GLP-1 is lowering. Second, the risks do not simply add: an uncoupler and a beta-2 agonist are two independent heat sources, and the GLP-1 underneath them can be stripping fluid and potassium at the same time, which is the combination that turns a tolerable drug into an emergency. Third, the two parts with the strongest safety signals against them, cardarine and BAM15, are also the two with no human efficacy data at all, so they are pure cost on this page. If someone is going to run something like this anyway, the harm-mitigation version is shorter than the list above: pick one heat source rather than two, keep the ancillaries and the bloods, and accept that the GLP-1 and the training are doing nearly all of the measured work. My own view is that the honest ladder is better value, and the extra layers here buy very little for what they cost.",
        refs: [6, 1, 8, 67, 69, 71, 443, 469, 884, 85, 86, 450, 453, WADA, "Dumont L et al. The effects of the beta-1 adrenergic receptor antagonist bisoprolol administration on mirabegron-stimulated human brown adipose tissue thermogenesis. Acta Physiol (Oxf) 2024;240:e14127. PMID 38502056.", "Arora G, Conde KR, Desouza CV. Pharmacologic treatments for the preservation of lean body mass during weight loss. J Clin Med 2026;15:541. PMID 41598480."],
        added: "2026-12-26", updated: "2026-12-26"
      },
      {
        id: "fatloss", name: "The fat loss stack, level by level", aka: "Cutting stack, GLP-1 stack", group: "parts", uses: ["fatloss", "muscle"],
        plate: ["A GLP-1", "A lean-mass layer", "A thermogenic layer"],
        parts: [
          { slug: "tirzepatide", role: "The GLP-1 layer, and where almost all the measured weight loss comes from. Semaglutide or retatrutide stand in the same place", ev: "human rct" },
          { slug: "cagrilintide", role: "Amylin analog. A second appetite route, and the only addition here tested with a GLP-1 in people", ev: "human rct" },
          { slug: "growth-hormone", role: "Defends lean mass and visceral fat during a deficit. Raises glucose", ev: "human rct" },
          { slug: "cjc-1295", role: "Raises the body's own growth hormone. No diet or body-composition trial", ev: "unknown" },
          { slug: "ipamorelin", role: "The same, by the ghrelin receptor. No diet or body-composition trial", ev: "unknown" },
          { slug: "sana", role: "Raises heat production through the creatine cycle. One 15-day human trial", ev: "human rct" },
          { slug: "mirabegron", role: "Beta-3 agonist. Switches on brown fat in people, at four times its approved dose", ev: "human rct" },
          { slug: "clenbuterol", role: "Beta-2 agonist. No human fat-loss trial, and the heaviest cardiovascular load here", ev: "contested" }
        ],
        together: "unknown",
        theory: "A GLP-1 creates the deficit, and everything else on this page is added for one of two reasons: to keep the weight lost from being muscle, or to raise what the body spends at rest. The levels add one piece at a time, and the alternatives at each level are a choice of one rather than a list to run together.",
        levels: [
          { n: "1", name: "Diet, training, protein and sleep", verdict: "Where the result actually comes from",
            text: "Nothing below replaces this, and every trial quoted on this page was run on top of it. Resistance training and enough protein are the part with the best evidence for keeping muscle while losing fat, and the growth hormone trial that defended lean mass did it on a diet holding 1.2 g of protein per kilogram." },
          { n: "2", name: "A GLP-1 alone", entry: "tirzepatide", verdict: "Start here, and the only layer with large trials",
            text: "Tirzepatide took off about 21% of body weight in SURMOUNT-1 and semaglutide about 15% in STEP 1. The gap it leaves is that a meaningful share of what comes off is lean mass, which is the reason for level 4. Retatrutide is further again in phase 3 and not approved." },
          { n: "3", name: "Add an amylin analog", stack: "cagrisema", verdict: "The only step tested as a combination",
            text: "Cagrilintide with semaglutide reached about 20% in phase 3, and eloralintide with tirzepatide about 23% in phase 2. Everything below this line is a combination nobody has tested." },
          { n: "4a", name: "Defend lean mass with growth hormone", stack: "glp-gh", verdict: "Best answer to the gap, heaviest cost",
            text: "The only drug layer here with human trials showing lean mass defended during a deficit. It also raises glucose, which runs against what the GLP-1 is doing, and nobody has measured the two together." },
          { n: "4b", name: "Or ipamorelin with CJC-1295", stack: "glp-secretagogue", verdict: "Cheaper, and unproven for this",
            text: "They raise growth hormone in people, which is where the argument stops: neither has a diet or body-composition trial. The only secretagogue ever tested during caloric restriction is MK-677, a different drug." },
          { n: "5a", name: "Add SANA", stack: "sana-glp", verdict: "The thermogenic with human data",
            text: "The only one of the non-adrenergic thermogenics tested in people: about 3% of body weight over 15 days. Also the one with a kidney signal, which is worth weighing against a drug that can leave you dehydrated." },
          { n: "5b", name: "Or BAM15 and ATX-304 as well", stack: "uncoupler-glp", verdict: "Three routes, two with no human data",
            text: "BAM15 and ATX-304 add two more ways to spend energy without touching the heart. Neither has been given to a person for fat loss, and BAM15 belongs to the class DNP belongs to." },
          { n: "6a", name: "Or a beta-3 agonist", stack: "glp-beta3", verdict: "Real brown fat, no weight loss shown",
            text: "Mirabegron is the best-evidenced way to switch on human brown fat, and in the one chronic trial body weight did not change. It needs four times its approved dose to do it, and that raises blood pressure." },
          { n: "6b", name: "Or a beta-2 agonist", stack: "glp-beta2", verdict: "The most risk for the least evidence",
            text: "Clenbuterol has no human fat-loss trial of any kind, and the clearest things on its record are arrhythmia case reports and low potassium. Adding nebivolol to protect the heart is a common idea with a problem: see the stack." }
        ],
        record: "No combination on this page has been tested except the amylin step. What the record does support, separately, is the shape of the problem: GLP-1 drugs take off a large amount of weight and a meaningful share of it is lean mass, and a 2026 review of that problem lists growth hormone and GHRH analogs among the drug classes being studied to hold it back. Everything at level 5 and 6 is aimed at the other side, raising what the body spends, and none of it has produced weight loss in a trial on top of a GLP-1 because no such trial exists. Two of the layers pull against the GLP-1 directly: growth hormone and MK-677 raise fasting glucose and lower insulin sensitivity, which is the opposite of what a GLP-1 does, and the ghrelin-receptor drugs raise appetite, which is the GLP-1's whole job. Nobody has measured which one wins.",
        studied: null,
        watch: [
          "Lean mass, not just the scale. A DEXA scan or a tape and strength log tells you what the weight was",
          "Resting heart rate, with any beta agonist on top of a GLP-1, since both raise it",
          "Potassium, with a beta-2 agonist, and more so if the GLP-1 is causing vomiting or diarrhea",
          "Fasting glucose and HbA1c with any growth hormone layer",
          "Kidney function, with SANA or with any drug added while a GLP-1 is leaving you short of fluid",
          "Identity, purity and sterility of anything bought on the research market"
        ],
        note: "The honest ladder is short. Level 1 does most of the work, level 2 is the only layer with large trials, and level 3 is the only addition anyone has tested alongside it. Level 4 answers a real gap, and growth hormone is the one with human evidence for it, at a real cost in money, glucose and side effects. Levels 5 and 6 raise what you spend, and none of them has been shown to make a person lose more weight on top of a GLP-1. If the goal is keeping muscle, training and protein are free and come first.",
        refs: [6, 1, 8, "Arora G, Conde KR, Desouza CV. Pharmacologic treatments for the preservation of lean body mass during weight loss. J Clin Med 2026;15:541. PMID 41598480.", "Kim KR et al. Low-dose growth hormone treatment with diet restriction accelerates body fat loss, exerts anabolic effect and improves growth hormone secretory dysfunction in obese adults. Horm Res 1999;51:78-84. PMID 10352397.", "Sun F et al. Effects of low-dose growth hormone treatment on obesity: a meta-analysis of randomized controlled trials. Postgrad Med 2025;137:665-675. PMID 41036661.", "Murphy MG et al. MK-677, an orally active growth hormone secretagogue, reverses diet-induced catabolism. J Clin Endocrinol Metab 1998;83:320-325. PMID 9467534.", 884, 85, 86, "Dumont L et al. The effects of the beta-1 adrenergic receptor antagonist bisoprolol administration on mirabegron-stimulated human brown adipose tissue thermogenesis. Acta Physiol (Oxf) 2024;240:e14127. PMID 38502056.", 450, 453, WADA],
        added: "2026-12-24", updated: "2026-12-24"
      },
      {
        id: "glp-gh", name: "A GLP-1 with growth hormone", aka: "GLP-1 and HGH, lean-mass stack", group: "parts", uses: ["fatloss", "muscle"],
        parts: [
          { slug: "tirzepatide", role: "The GLP-1 layer, and where almost all the measured weight loss comes from. Semaglutide or retatrutide stand in the same place", ev: "human rct" },
          { slug: "growth-hormone", role: "Added to keep the weight lost from being muscle, and for visceral fat", ev: "human rct" }
        ],
        basis: [{ name: "Low-dose growth hormone during a calorie-restricted diet", ev: "human rct" }],
        together: "unknown",
        theory: "A GLP-1 takes off a large amount of weight, and a meaningful share of it is lean mass. Growth hormone is added to defend that lean mass and to push the loss toward fat, especially visceral fat.",
        record: "<strong>The combination has never been tested.</strong> Each half has human trials; the pair has none.</p><p><strong>The gap it is meant to fill is real.</strong> Weight lost on a GLP-1 includes a meaningful share of lean mass, and a 2026 review of the problem lists growth hormone and GHRH analogs among the classes being studied against it.</p><p><strong>Growth hormone on a diet.</strong> In a 12-week randomized trial, 24 adults with obesity ate 25 kcal per kilogram of ideal body weight with 1.2 g of protein per kilogram. The placebo group lost 2.6 kg of lean mass and stayed in negative nitrogen balance; the growth hormone group gained 1.1 kg of lean mass and was in positive balance. More of the weight lost was fat, and visceral fat fell further. A 2025 meta-analysis of 10 randomized trials in 420 adults with obesity and no growth hormone deficiency found less visceral fat and more thigh muscle on low-dose growth hormone, with fasting glucose about 4 mg/dL higher and no serious adverse events reported.</p><p><strong>Where they pull against each other.</strong> Growth hormone lowers insulin sensitivity and raises fasting glucose. A GLP-1 does the opposite. Which way the two settle has never been measured.</p><p><strong>The cost.</strong> Fluid retention, joint pain and carpal tunnel symptoms are the most common effects of growth hormone, it is a daily injection, it is expensive, the gray-market supply is often counterfeit or degraded, and whether long-term use above replacement raises cancer risk is unresolved.",
        studied: null,
        watch: [
          "Lean mass measured, not assumed: DEXA, or a strength log and tape",
          "Fasting glucose and HbA1c, which growth hormone pushes the wrong way",
          "IGF-1, the marker that shows growth hormone exposure",
          "Swelling, joint pain, and tingling or numbness in the hands",
          "Growth hormone is not for anyone with an active cancer or a critical illness",
          "Counterfeit or underdosed growth hormone, which is common outside a pharmacy"
        ],
        note: "Of everything people add to a GLP-1 for body composition, this is the one with human trials behind the idea, and the trials are of growth hormone during a diet rather than of this pair. Before it, the free version of the same job is resistance training and enough protein, which is what the trial diet above also did.",
        refs: [6, 1, "Arora G, Conde KR, Desouza CV. Pharmacologic treatments for the preservation of lean body mass during weight loss. J Clin Med 2026;15:541. PMID 41598480.", "Kim KR et al. Low-dose growth hormone treatment with diet restriction accelerates body fat loss, exerts anabolic effect and improves growth hormone secretory dysfunction in obese adults. Horm Res 1999;51:78-84. PMID 10352397.", "Sun F et al. Effects of low-dose growth hormone treatment on obesity: a meta-analysis of randomized controlled trials. Postgrad Med 2025;137:665-675. PMID 41036661.", 47, 301, 49, 305, 303, WADA],
        added: "2026-12-24", updated: "2026-12-24"
      },
      {
        id: "glp-secretagogue", name: "A GLP-1 with ipamorelin and CJC-1295", aka: "GLP-1 with GH secretagogues", group: "parts", uses: ["fatloss", "muscle"],
        parts: [
          { slug: "tirzepatide", role: "The GLP-1 layer, and where almost all the measured weight loss comes from. Semaglutide or retatrutide stand in the same place", ev: "human rct" },
          { slug: "cjc-1295", role: "GHRH analog. Raises the signal to release growth hormone", ev: "human rct" },
          { slug: "ipamorelin", role: "Ghrelin receptor agonist. Takes the brake off that signal", ev: "human rct" }
        ],
        basis: [{ name: "A GH secretagogue during caloric restriction", ev: "human rct" }],
        together: "unknown",
        theory: "Instead of injecting growth hormone, raise the body's own. The claim is that this defends lean mass during a GLP-1 deficit at less cost than growth hormone itself.",
        record: "<strong>Nothing about this combination has been tested.</strong> The pair of peptides has never been studied together either, and neither has ever been given to people for fat loss or body composition.</p><p><strong>What they do is raise a hormone.</strong> A single dose of CJC-1295 raised growth hormone 2- to 10-fold for six days or more and IGF-1 for 9 to 11 days. Ipamorelin produces one pulse of growth hormone per dose and clears in about two hours. That is the whole human record: hormone levels, in short studies. CJC-1295's development stopped in 2006 and no efficacy trial was ever published.</p><p><strong>The one piece of diet evidence is for a different drug.</strong> In a randomized, double-blind crossover trial, eight healthy volunteers ate 18 kcal per kilogram a day for two 14-day periods. During the drug week, oral MK-677 turned nitrogen balance from -1.48 g a day on placebo to +0.31 g a day. That is eight people, seven days, and a different molecule. It is the reason people believe a secretagogue can protect muscle on a diet, and it is not evidence for these two.</p><p><strong>The tension.</strong> Ipamorelin works at the ghrelin receptor, the hunger receptor. It is described as selective and milder on appetite than MK-677, but appetite suppression is the GLP-1's entire mechanism, and nobody has measured whether one undoes the other. Raising growth hormone also lowers insulin sensitivity, which again runs against the GLP-1.</p><p>Both are prohibited in sport at all times, and both are sold only as research chemicals.",
        studied: null,
        watch: [
          "IGF-1, the only thing these are known to move in people",
          "Lean mass measured rather than assumed",
          "Fasting glucose, since raising growth hormone lowers insulin sensitivity",
          "Appetite returning, which would be the sign the two are working against each other",
          "Identity, purity and sterility of anything bought on the research market"
        ],
        note: "The mechanism is sound and the evidence stops at hormone levels. If the reason for adding anything here is to keep muscle, growth hormone itself is the layer with trials on a diet, and training with enough protein is the layer with the best evidence of all.",
        refs: [16, 306, "Murphy MG et al. MK-677, an orally active growth hormone secretagogue, reverses diet-induced catabolism. J Clin Endocrinol Metab 1998;83:320-325. PMID 9467534.", "Arora G, Conde KR, Desouza CV. Pharmacologic treatments for the preservation of lean body mass during weight loss. J Clin Med 2026;15:541. PMID 41598480.", 6, WADA],
        added: "2026-12-24", updated: "2026-12-24"
      },
      {
        id: "sana-glp", name: "SANA with a GLP-1", aka: "MVD1 with a GLP-1", group: "parts", uses: ["fatloss"],
        parts: [
          { slug: "sana", role: "Raises heat production through the creatine cycle rather than by uncoupling", ev: "human rct" },
          { slug: "tirzepatide", role: "The GLP-1 layer, and where almost all the measured weight loss comes from. Semaglutide or retatrutide stand in the same place", ev: "human rct" }
        ],
        together: "unknown",
        theory: "Raise what the body spends at rest while the GLP-1 holds intake down, without touching the adrenergic system, so no raised heart rate, tremor or lost sleep.",
        record: "<strong>The combination has never been tested.</strong></p><p><strong>SANA's own record is one phase 1 trial, and it cuts both ways.</strong> Over 15 days at 200 mg twice daily, body weight fell about 3% against no significant change on placebo, with lower insulin resistance and fructosamine. In the single-dose part of the same programme, two of three people given 800 mg developed reversible kidney tubular damage judged definitely drug-related, and the safety committee stopped dose escalation. Mild side effects were common at every multiple dose. Nothing is known past 15 days.</p><p><strong>Why the pairing needs care.</strong> A GLP-1's common side effects are vomiting and diarrhea, and they cluster while the dose is being raised. Adding a drug whose dose-limiting finding was kidney injury, at a time when someone may be short of fluid, is the specific risk here. No trial has looked at it.</p><p>SANA is a salicylate derivative and is not approved anywhere.",
        studied: null,
        watch: [
          "Kidney function and hydration, which is the specific concern in this pairing",
          "Vomiting or diarrhea from the GLP-1 that leaves you short of fluid",
          "That nothing is known about SANA past 15 days",
          "Identity, purity and sterility of anything bought on the research market"
        ],
        note: "Of the non-adrenergic thermogenics people stack with a GLP-1, SANA is the only one that has been given to people, which makes it both the best supported and the only one with a measured harm. A 3% loss over 15 days is also small beside what the GLP-1 underneath it is doing.",
        refs: [884, 6, 1, WADA],
        added: "2026-12-24", updated: "2026-12-24"
      },
      {
        id: "glp-beta3", name: "A GLP-1 with mirabegron", aka: "GLP-1 with a beta-3 agonist, brown fat stack", group: "parts", uses: ["fatloss"],
        parts: [
          { slug: "tirzepatide", role: "The GLP-1 layer, and where almost all the measured weight loss comes from. Semaglutide or retatrutide stand in the same place", ev: "human rct" },
          { slug: "mirabegron", role: "Beta-3 agonist. Switches on brown fat and raises resting energy expenditure", ev: "human rct" }
        ],
        together: "unknown",
        theory: "Beta-3 receptors sit on brown fat rather than on the heart, so the hope is to raise energy expenditure the way a stimulant would without the stimulant's cardiovascular load, with the GLP-1 holding intake down underneath.",
        record: "<strong>The combination has never been tested.</strong></p><p><strong>Mirabegron does switch on human brown fat.</strong> A single 200 mg dose activated brown fat on PET imaging and raised resting energy expenditure by about 200 kcal a day. With chronic treatment in women, brown fat volume and activity rose, HDL and insulin sensitivity improved, and resting energy expenditure rose.</p><p><strong>Body weight did not change in that chronic trial.</strong> That is the finding to hold on to: more energy spent, measured, without the weight coming off.</p><p><strong>The dose is the problem.</strong> The brown fat studies used 200 mg, four times the maximum approved dose for its actual indication, an overactive bladder. At that dose heart rate and blood pressure rose, so the selectivity that is supposed to spare the heart is not complete in practice.</p><p><strong>Blunting that does not work.</strong> In a crossover trial in eight lean men, adding the beta-1 blocker bisoprolol to mirabegron removed the unwanted cardiovascular effects and abolished the brown fat activation with them.</p><p>Mirabegron also inhibits CYP2D6, which raises blood levels of some other drugs, and GLP-1 drugs raise resting heart rate in their own trials, so the two push the same direction there.",
        studied: null,
        watch: [
          "Blood pressure and resting heart rate, which both drugs raise",
          "The other drugs you take, since mirabegron inhibits CYP2D6",
          "Urinary retention, the effect its label warns about",
          "That the chronic trial showed no weight change"
        ],
        note: "The most interesting mechanism on this page and the least to show for it. It is the best-evidenced way to switch on human brown fat, and the trial that ran it for longer found no weight change. The dose needed is four times what the drug is approved for.",
        refs: [85, 86, 87, "Dumont L et al. The effects of the beta-1 adrenergic receptor antagonist bisoprolol administration on mirabegron-stimulated human brown adipose tissue thermogenesis. Acta Physiol (Oxf) 2024;240:e14127. PMID 38502056.", 6, 8],
        added: "2026-12-24", updated: "2026-12-24"
      },
      {
        id: "glp-beta2", name: "A GLP-1 with clenbuterol or albuterol", aka: "GLP-1 with a beta-2 agonist, clen and nebivolol", group: "parts", uses: ["fatloss", "muscle"],
        parts: [
          { slug: "tirzepatide", role: "The GLP-1 layer, and where almost all the measured weight loss comes from. Semaglutide or retatrutide stand in the same place", ev: "human rct" },
          { slug: "clenbuterol", role: "Beta-2 agonist. No human trial has tested it for fat loss", ev: "contested" },
          { slug: "albuterol", role: "The shorter-acting substitute. Raised lean mass in one trial, and thickened heart walls on echo", ev: "human rct" },
          { slug: "nebivolol", role: "Beta-1 selective blocker, added to shield the heart. In rats a beta-1 blocker prevented most of clenbuterol's heart-cell death; nobody has tested nebivolol for this in people", ev: "animal" }
        ],
        together: "unknown",
        theory: "Beta-2 agonists shift livestock toward more muscle and less fat, and the hope is the same split in people while a GLP-1 holds intake down. Nebivolol, a beta-1 selective blocker, is added to split the two apart: in rats the heart damage from clenbuterol runs through beta-1 while the muscle effect runs through beta-2, so blocking beta-1 should remove the cost and leave the reason for taking it.",
        record: "<strong>The combination has never been tested, and neither has clenbuterol for fat loss in people at all.</strong> Its controlled human trials measured glucose uptake at 40 micrograms a day over two to four weeks. What is on the record instead is a review of harms in athletes: arrhythmia, heart attack and stroke case reports, along with low blood potassium, tremor and insomnia. Its effects fade with continuous use as the receptors downregulate.</p><p><strong>Albuterol is the better-measured one, and the result is mixed.</strong> Eleven weeks of high-dose oral salbutamol during resistance training added 1.8 kg of lean mass over placebo. In the same trial, echocardiography showed thicker heart walls, and the drug blocked the fitness gain from training and reduced muscle oxidative capacity.</p><p><strong>What stacking it with a GLP-1 adds.</strong> Two specific things, neither studied. GLP-1 drugs raise resting heart rate in their own trials and beta-2 agonists raise it further. And beta-2 agonists drive potassium into cells while a GLP-1 can cause vomiting and diarrhea, so two routes to low potassium run at once.</p><p><strong>On adding nebivolol, and why the animal work supports it.</strong> The case rests on a split between two receptors. In rats, a single dose of clenbuterol killed heart muscle cells, and the damage was traced to the heart's beta-1 receptors, while the growth effect in skeletal muscle came from beta-2 directly. Blocking beta-1 with bisoprolol prevented 92% of that cell death across three beta-agonists. Repeated low doses built up cumulative muscle-cell death over eight days, and two weeks of a higher dose left more collagen in the heart wall. Blocking beta-2 instead prevented 96% of clenbuterol's damage, but beta-2 is the receptor the whole stack exists to stimulate, so beta-1 is the side worth blocking.</p><p>In people, nebivolol looks well suited to that job and poorly suited to one other. In 24 healthy volunteers given a beta-2 agonist infusion, nebivolol 5 mg had no measurable effect on the fall in potassium, while bisoprolol and atenolol both blunted the heart rate far more than it did. Read that both ways: nebivolol leaves the beta-2 effects alone, which is the point, but it also does not hold the heart rate down much, so it is not a licence to run a bigger dose.</p><p><strong>What it does not cover.</strong> No trial has tested nebivolol with a beta-2 agonist for fat loss or for heart protection in people, and the rat work used injected doses far above anything a person takes. The one time a related strategy was tested in people, a beta-1 blocker with the beta-3 agonist mirabegron, blocking the cardiovascular effect abolished the fat-tissue effect as well; that was a different receptor, but it is the warning the human record has. Nebivolol is beta-1 selective only up to 10 mg, and its label says it blocks beta-2 as well at higher doses and in poor CYP2D6 metabolizers. In 12 people with mild asthma a single dose lowered FEV1 and left albuterol's bronchodilation short of where it started, and the US label says people with bronchospastic disease should generally not take a beta blocker at all. Stopping it suddenly carries its own rebound risk.",
        studied: null,
        watch: [
          "Resting heart rate and blood pressure, which both parts raise",
          "Potassium, with two routes to losing it at once",
          "Palpitations, chest pain or fainting, which are reasons to stop and get medical help",
          "That a beta blocker holding the heart rate down also hides it as a warning sign",
          "Wheeze or breathlessness, and asthma or any bronchospastic disease, which is the main reason not to add nebivolol",
          "Nebivolol's beta-1 selectivity is lost above 10 mg and in poor CYP2D6 metabolizers, and stopping it suddenly carries a rebound risk",
          "Oral beta-2 agonists are prohibited in sport",
          "Identity, purity and sterility of anything bought on the research market"
        ],
        note: "This is the heaviest cardiovascular load on the page for the thinnest evidence of fat loss, and that is the reason nebivolol belongs inside it rather than beside it. My view is that if someone is going to run clenbuterol or albuterol anyway, nebivolol is a sound harm-mitigation add-on: the rat work puts the heart damage on beta-1 and the muscle effect on beta-2, a beta-1 blocker stopped most of that damage, and nebivolol is the one that leaves beta-2 alone. Little harm comes of it in someone without asthma, a slow heart rate, heart block or decompensated heart failure, and it is a cheap, well-understood prescription drug. Two honest limits on that view: nobody has run the trial, and a drug that steadies the heart also hides the racing pulse you would otherwise read as the signal to stop. It is still a prescription, and the doctor writing it should know everything else being run.",
        refs: [450, 98, 451, 452, 453, 454, "Bystolic (nebivolol) prescribing information. US Food and Drug Administration.", "Dumont L et al. The effects of the beta-1 adrenergic receptor antagonist bisoprolol administration on mirabegron-stimulated human brown adipose tissue thermogenesis. Acta Physiol (Oxf) 2024;240:e14127. PMID 38502056.",
          "Burniston JG et al. Relative myotoxic and haemodynamic effects of the beta-agonists fenoterol and clenbuterol measured in conscious unrestrained rats. Exp Physiol 2006;91:1041-9. PMID 16973691.",
          "Burniston JG et al. beta2-Adrenergic receptor stimulation in vivo induces apoptosis in the rat heart and soleus muscle. J Appl Physiol (1985) 2005;98:1379-86. PMID 15591297.",
          "Burniston JG et al. Dose-dependent apoptotic and necrotic myocyte death induced by the beta2-adrenergic receptor agonist, clenbuterol. Muscle Nerve 2005;32:767-74. PMID 16007677.",
          "Burniston JG et al. Dose-dependent separation of the hypertrophic and myotoxic effects of the beta(2)-adrenergic receptor agonist clenbuterol in rat striated muscles. Muscle Nerve 2006;33:655-63. PMID 16411205.",
          "Nuttall SL et al. A comparison of the beta1-selectivity of three beta1-selective beta-blockers. J Clin Pharm Ther 2003;28:179-86. PMID 12795776.",
          "Cazzola M et al. Comparison of the effects of single oral doses of nebivolol and celiprolol on airways in patients with mild asthma. Chest 2000;118:1322-6. PMID 11083681.",
          "Bystolic (nebivolol) tablets prescribing information. Allergan. US FDA label via DailyMed, published 9 December 2026: https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8b8ad213-1dc8-454e-a524-075685c0e1a8", 6, 8, 99],
        added: "2026-12-24", updated: "2026-12-25"
      },
      {
        id: "piracetam-choline", name: "Piracetam with choline", group: "parts", uses: ["cognition"],
        parts: [
          { slug: "piracetam", role: "Racetam. Thought to increase acetylcholine use in the brain", ev: "contested" },
          { name: "A choline source", role: "Alpha-GPC, citicoline or choline bitartrate, added to keep supply up", ev: "anecdotal" }
        ],
        together: "animal",
        theory: "If racetams make the brain use more acetylcholine, extra choline should keep the supply up. The usual claim is that it prevents racetam headaches.",
        record: "The idea traces to a 1981 study in aged rats, where piracetam with choline improved memory more than either alone. It has not been tested in people. The headache claim comes from user reports.",
        studied: null,
        watch: [
          "Large amounts of choline cause a fishy body odor, sweating and low blood pressure"
        ],
        note: "The most repeated nootropic stack still rests on one rat study from 1981.",
        refs: ["Bartus RT et al. Profound effects of combining choline and piracetam on memory enhancement and cholinergic function in aged rats. Neurobiol Aging 1981;2:105–111."]
      },

      {
        id: "testosterone-ai", name: "Testosterone with an aromatase inhibitor", group: "pushback", uses: ["hormones", "muscle"],
        parts: [
          { slug: "testosterone", role: "Converts partly to estradiol through aromatase", ev: "human rct" },
          { slug: "anastrozole", role: "Blocks aromatase, lowering estradiol", ev: "human rct" }
        ],
        together: "human rct",
        theory: "Less estradiol should mean less water retention and less risk of breast tissue growth while testosterone is high.",
        record: "When estradiol was removed experimentally in men, with testosterone held steady, body fat rose and sexual desire and erectile function fell. In older men with low testosterone, a year of anastrozole raised testosterone but lowered spine bone density compared with placebo.",
        studied: "Anastrozole 1 mg daily in both trials, for 16 weeks alongside controlled testosterone replacement in one and for a year on its own in the other.",
        watch: [
          "Sensitive estradiol, measured rather than guessed from symptoms",
          "Joint pain, low libido, low mood and dry skin, the signs of estradiol pushed too low",
          "Bone density with long use",
          "HDL cholesterol"
        ],
        note: "Common, and the record cuts against it as a routine add-on. The trials treat estradiol as part of what testosterone does in men, not as a byproduct to remove.",
        refs: [
          "Finkelstein JS et al. Gonadal steroids and body composition, strength, and sexual function in men. N Engl J Med 2013;369:1011–1022.",
          "Burnett-Bowie SA et al. Effects of aromatase inhibition on bone mineral density and bone turnover in older men with low testosterone levels. J Clin Endocrinol Metab 2009;94:4785–4792."
        ]
      },
      {
        id: "ephedrine-caffeine", name: "Ephedrine with caffeine", aka: "EC", group: "pushback", uses: ["fatloss"],
        parts: [
          { slug: "ephedrine", role: "Releases noradrenaline and raises energy expenditure", ev: "human rct" },
          { name: "Caffeine", role: "Blocks adenosine, so ephedrine's signal lasts longer", ev: "human rct" }
        ],
        together: "human rct",
        theory: "Caffeine removes a brake on the noradrenaline signal that ephedrine starts, so the two raise energy expenditure more together than either alone.",
        record: "In a 24-week trial in 180 dieting adults with obesity, the combination produced more weight loss than ephedrine, caffeine or placebo. A later meta-analysis found modest short-term weight loss with ephedra or ephedrine, and two to three times the risk of psychiatric, autonomic and gut symptoms and palpitations. In 2004 the FDA banned dietary supplements containing ephedra alkaloids.",
        studied: "Ephedrine 20 mg with caffeine 200 mg three times daily for 24 weeks, alongside a calorie-restricted diet.",
        watch: [
          "Blood pressure and heart rate",
          "Palpitations, anxiety, insomnia and tremor",
          "Strokes, heart attacks and deaths were reported with ephedra supplements"
        ],
        note: "It is here because it works. A stack can do what it claims in a trial and still carry a risk that regulators judged unacceptable.",
        refs: [
          "Astrup A et al. The effect and safety of an ephedrine/caffeine compound compared to ephedrine, caffeine and placebo in obese subjects on an energy restricted diet. A double blind trial. Int J Obes Relat Metab Disord 1992;16:269–277.",
          "Shekelle PG et al. Efficacy and safety of ephedra and ephedrine for weight loss and athletic performance: a meta-analysis. JAMA 2003;289:1537–1545.",
          "Final rule declaring dietary supplements containing ephedrine alkaloids adulterated because they present an unreasonable risk. Federal Register 2004;69:6788–6854."
        ]
      },
      {
        id: "creatine-caffeine", name: "Creatine with caffeine", group: "pushback", uses: ["performance", "muscle"],
        parts: [
          { name: "Creatine", role: "Tops up muscle phosphocreatine for repeated sprints", ev: "human rct" },
          { name: "Caffeine", role: "Alertness and endurance", ev: "human rct" }
        ],
        together: "contested",
        theory: "Both are well supported on their own, so together they should help twice.",
        record: "In 1996, daily caffeine wiped out the gain in repeated high-intensity performance that creatine loading produced, even though muscle creatine still rose. Later studies have been mixed. Reviewers suggest the clash may depend on high daily caffeine during loading, on timing and on stomach upset, rather than on a fixed interaction.",
        studied: "Creatine 0.5 g per kg of body weight daily, with or without caffeine 5 mg per kg daily, for six days.",
        watch: [
          "Stomach upset when the two are taken together"
        ],
        note: "Not dangerous. A reminder that two effective parts can cancel each other, and the question is still open.",
        refs: [
          "Vandenberghe K et al. Caffeine counteracts the ergogenic action of muscle creatine loading. J Appl Physiol 1996;80:452–457.",
          "Trexler ET, Smith-Ryan AE. Creatine and caffeine: considerations for concurrent supplementation. Int J Sport Nutr Exerc Metab 2015;25:607–623."
        ]
      },
      {
        id: "uncoupler-glp", name: "An uncoupler stack with a GLP-1", aka: "ATX-304, BAM15 and SANA with a GLP-1", group: "parts", uses: ["fatloss"],
        parts: [
          { slug: "bam15", role: "Mitochondrial uncoupler. Raises expenditure as heat rather than through heart rate", ev: "animal" },
          { slug: "sana", role: "Drives thermogenesis through the creatine cycle rather than by uncoupling", ev: "animal" },
          { slug: "atx-304", role: "AMPK activator and mild uncoupler. Raises capacity and perfusion", ev: "animal" },
          { slug: "tirzepatide", role: "The GLP-1 layer. Holds calorie intake down against the raised expenditure", ev: "human rct" }
        ],
        together: "unknown",
        theory: "Three different routes to spending more energy at rest, none of them adrenergic, with appetite held down underneath. Uncoupling wastes the proton gradient as heat, SANA runs a futile creatine cycle, and ATX-304 keeps AMPK switched on; because none of the three touches β-receptors, the thinking is that expenditure can be raised without the heart rate, tremor and lost sleep a stimulant brings, and the GLP-1 stops the body eating the difference back.",
        record: "No trial has given any two of these together, and the three thermogenic parts are the least studied compounds in the fat-loss field. BAM15 has never been given to a human in a published study. SANA's entire human record is a 15-day phase 1 in 24 adults, where the top multiple dose was followed by about 3% weight loss and single 800 mg doses caused reversible kidney tubular damage. ATX-304 has one 28-day phase 2a in type 2 diabetes, which measured glucose and blood flow rather than body composition. Only the GLP-1 layer has a real record for fat loss, and it is the part doing the work a trial has actually measured. The mechanistic logic is sound and the three routes genuinely are separate; what is missing is any evidence about what happens when they run at once.",
        studied: null,
        watch: [
          "Core temperature, and any unexplained fever, heavy sweating or feeling overheated. Two of the three raise heat production, and in the uncoupler class that is the mechanism and the hazard at once",
          "Kidney function, which SANA's phase 1 found it can affect",
          "Hydration and heart rate, both of which a heat load raises the demand on",
          "Nausea and vomiting from the GLP-1, worst while the dose is rising",
          "Fasting glucose and lipids, since ATX-304's own trial was built around metabolic markers",
          "No human has taken BAM15 under observation, so there is no baseline for what an abnormal result on it would look like"
        ],
        note: "A cleaner idea than most combinations filed here: three separate thermogenic routes with nothing adrenergic, and a GLP-1 doing the part that has actually been measured. The caution is not the design but the evidence under it, and the uncoupler is where that is thinnest. Warmth is often described as a sign it is working; in this drug class heat is also the thing that harms people, and no human dose-response curve exists to tell the two apart.",
        refs: [6, 71, 72, 443, 884, "Reported dosing for each part is on its own entry, from js/dosing-reported.js."]
      }
    ]
  };
  A.stacks.items.forEach((s) => { s.added = s.added || today; s.updated = s.updated || s.added; });
})(window.ATLAS);
