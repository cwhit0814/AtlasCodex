/*
 * Atlas Codex: pharmacokinetics for each compound, keyed by entry slug.
 *   evidence: the strongest source behind the numbers (same badge values as elsewhere)
 *   rows:     [label, value] pairs. Use "Not established" rather than guessing
 *   note:     optional caveat shown under the table
 *   refs:     reference ids from the references lists
 * Loaded after the entry files. It attaches `pk` to each matching entry.
 */
(function (A) {
  const NE = "Not established in humans";
  const PK = {
    /* ------------------------------------------------------------ metabolic */
    semaglutide: { evidence: "human rct", refs: [76], rows: [
      ["Route", "Subcutaneous injection (weekly) or oral tablet (daily)"],
      ["Bioavailability", "About 89% subcutaneous; about 0.4–1% oral"],
      ["Time to peak", "1–3 days subcutaneous; about 1 hour oral"],
      ["Half-life", "About 1 week (roughly 165 hours)"],
      ["Steady state", "4–5 weeks of weekly dosing"],
      ["Metabolism", "Proteolytic cleavage of the peptide and β-oxidation of the fatty-acid side chain"],
      ["Excretion", "Urine and feces as metabolites; about 3% excreted unchanged in urine"] ],
      note: "The oral tablet has to be taken fasting with a small sip of water, because its absorption enhancer (SNAC) only works in an empty stomach." },
    tirzepatide: { evidence: "human rct", refs: [77], rows: [
      ["Route", "Subcutaneous injection (weekly)"],
      ["Bioavailability", "About 80%"],
      ["Time to peak", "8–72 hours"],
      ["Half-life", "About 5 days"],
      ["Steady state", "About 4 weeks of weekly dosing"],
      ["Metabolism", "Proteolytic cleavage, β-oxidation of the C20 fatty diacid and amide hydrolysis"],
      ["Excretion", "Urine and feces as metabolites"] ] },
    retatrutide: { evidence: "human rct", refs: [8], rows: [
      ["Route", "Subcutaneous injection (weekly)"],
      ["Bioavailability", "Not published"],
      ["Half-life", "About 6 days in early-phase studies"],
      ["Metabolism", "Expected to follow other acylated peptides: proteolysis and fatty-acid β-oxidation"],
      ["Excretion", "Not published"] ],
      note: "Full pharmacokinetic data will come with regulatory filings. These values are from early clinical studies." },
    "gw501516": { evidence: "human rct", refs: [65], rows: [
      ["Route", "Oral"],
      ["Bioavailability", "Orally active; absolute bioavailability not published"],
      ["Half-life", "Roughly 16–24 hours, which supports once-daily dosing"],
      ["Metabolism", "Hepatic; detectable sulfoxide and sulfone metabolites are used in doping tests"],
      ["Excretion", "Mainly as metabolites"] ],
      note: "Anti-doping labs target the sulfone metabolites because the parent compound clears quickly from urine." },
    "slu-pp-332": { evidence: "animal", refs: [68], rows: [
      ["Route", "Intraperitoneal injection in mouse studies"],
      ["Bioavailability", "Oral bioavailability not reported"],
      ["Half-life", NE],
      ["Metabolism", NE],
      ["Excretion", NE] ],
      note: "Oral capsules sold online assume oral absorption that has never been demonstrated." },
    bam15: { evidence: "animal", refs: [71], rows: [
      ["Route", "Oral (mixed into food or given by gavage) in mouse studies"],
      ["Bioavailability", "Orally bioavailable in mice"],
      ["Half-life", "About 1.7 hours in mice"],
      ["Metabolism", NE],
      ["Excretion", NE] ],
      note: "The short half-life is one reason mouse studies gave it continuously in food. Human values are unknown." },
    "atx-304": { evidence: "human rct", refs: [72], rows: [
      ["Route", "Oral"],
      ["Dosing interval", "Once daily in clinical studies"],
      ["Half-life", "Not published"],
      ["Metabolism", "Not published"],
      ["Excretion", "Not published"] ] },

    /* ------------------------------------------------------------ repair / skin */
    "bpc-157": { evidence: "animal", refs: [73], rows: [
      ["Route", "Injection (subcutaneous or intramuscular) or oral in animal studies"],
      ["Bioavailability", "Low after intramuscular injection in rats, moderate in dogs. Oral bioavailability not established"],
      ["Half-life", "Under 30 minutes in plasma in rats and dogs"],
      ["Metabolism", "Broken down rapidly into smaller peptides and amino acids"],
      ["Excretion", "Mainly urine and bile as metabolites"] ],
      note: "Effects reported in animals last far longer than the measured plasma half-life, a gap that has never been explained." },
    "tb-500": { evidence: "animal", refs: [4228, 4229, 610], rows: [
      ["Route", "Subcutaneous or intramuscular injection (informal use)"],
      ["Bioavailability", NE],
      ["Half-life", NE],
      ["Metabolism", "Broken down to short fragments: Ac-LK was the main urinary metabolite in rats, Ac-LKK detectable up to 72 hours"],
      ["Excretion", "Not established in humans; parent and fragments found in rat and horse urine"] ],
      note: "Full-length thymosin beta-4 has been dosed intravenously in human trials (half-life rises with dose), but those data do not transfer to the short fragment sold as TB-500." },
    "ghk-cu": { evidence: "in vitro", refs: [13], rows: [
      ["Route", "Topical (cosmetics); injection in informal use"],
      ["Skin penetration", "Limited through intact skin; improved by penetration enhancers and microneedling"],
      ["Half-life", "Not established; small peptides like this are typically degraded in plasma within minutes"],
      ["Metabolism", "Peptidase cleavage; copper released and handled by normal copper transport"],
      ["Excretion", NE] ] },
    "tri-blend-topical": { evidence: "human rct", refs: [31, 33, 82], rows: [
      ["Route", "Topical scalp solution"],
      ["Minoxidil", "About 1–2% of a topical dose reaches the bloodstream. Activated in the follicle by sulfotransferase. Oral half-life about 4 hours"],
      ["Finasteride", "Topical use gives plasma levels far below oral dosing, but enough to lower serum DHT. Oral half-life 5–6 hours (longer in older men)"],
      ["RU-58841", "Human pharmacokinetics never published. Designed to act locally, but systemic absorption is not ruled out"],
      ["Excretion", "Minoxidil mainly in urine as glucuronide; finasteride in urine and feces as metabolites"] ],
      note: "Absorption rises with larger volumes, broken or inflamed skin, and occlusion such as caps worn after application." },

    /* ------------------------------------------------------------ gh axis */
    "growth-hormone": { evidence: "established", refs: [81], rows: [
      ["Route", "Subcutaneous injection (daily, or weekly for long-acting forms)"],
      ["Bioavailability", "About 70–80% subcutaneous"],
      ["Time to peak", "About 4–6 hours subcutaneous"],
      ["Half-life", "About 2–3 hours subcutaneous; about 20 minutes intravenous"],
      ["Metabolism", "Proteolysis in the liver and kidneys"],
      ["Excretion", "Very little intact GH appears in urine"] ],
      note: "IGF-1, which carries much of GH's effect, stays raised for about a day after a single dose." },
    ipamorelin: { evidence: "human rct", refs: [74], rows: [
      ["Route", "Intravenous in human studies; subcutaneous in informal use"],
      ["Bioavailability", "Not established subcutaneously in humans"],
      ["Half-life", "About 2 hours intravenous"],
      ["GH response", "GH peaks about 40 minutes after an IV dose, as a single pulse"],
      ["Excretion", "Mainly renal"] ] },
    "cjc-1295": { evidence: "human rct", refs: [16], rows: [
      ["Route", "Subcutaneous injection"],
      ["Half-life", "About 5.8–8.1 days (DAC version)"],
      ["Duration of effect", "GH raised for 6 or more days and IGF-1 for 9–11 days after one dose"],
      ["Mechanism of extension", "Covalent binding to serum albumin"],
      ["Excretion", NE] ],
      note: "\"CJC-1295 without DAC\" (Modified GRF 1-29) has a half-life of about 30 minutes. These values do not apply to it." },

    /* ------------------------------------------------------------ longevity / immune / melanocortin */
    epitalon: { evidence: "unknown", refs: [4230], rows: [
      ["Route", "Injection or intranasal in informal use"],
      ["Bioavailability", "Not established; oral effects do not show intact peptide reaches the blood"],
      ["Half-life", "Not established"],
      ["Metabolism", "Not established"],
      ["Excretion", "Not established"],
      ["Human data", "No human pharmacokinetic data"] ] },
    "mots-c": { evidence: "animal", refs: [20], rows: [
      ["Route", "Intraperitoneal injection in mouse studies"],
      ["Bioavailability", NE],
      ["Half-life", NE],
      ["Endogenous levels", "Circulates naturally in human plasma and rises with exercise"],
      ["Excretion", NE] ] },
    "thymosin-alpha-1": { evidence: "human obs", refs: [4231, 4232], rows: [
      ["Route", "Subcutaneous injection"],
      ["Time to peak", "Within 2 hours"],
      ["Half-life", "About 2 hours; blood levels back to baseline within 24 hours"],
      ["Metabolism", "Not established in the sources checked"],
      ["Excretion", "Not established in the sources checked"] ] },
    bremelanotide: { evidence: "human rct", refs: [24], rows: [
      ["Route", "Subcutaneous autoinjector, as needed"],
      ["Bioavailability", "About 100% subcutaneous"],
      ["Time to peak", "About 1 hour"],
      ["Half-life", "About 2.7 hours"],
      ["Metabolism", "Hydrolysis of peptide bonds"],
      ["Excretion", "About 65% in urine and 23% in feces"] ],
      note: "The label limits use to one dose per 24 hours and eight doses per month." },

    /* ------------------------------------------------------------ nootropics */
    selank: { evidence: "established", refs: [4141], rows: [
      ["Route", "Intranasal"],
      ["Bioavailability", "About 93% by the nasal route"],
      ["Time to peak", "Appears in blood within about 30 seconds"],
      ["Half-life", "Blood levels fall away within about 5 minutes"],
      ["Metabolism", "Broken down quickly by tissue peptidases; no metabolites were detected after nasal use"],
      ["Brain penetration", "Yes; reaches brain tissue and spreads to organs"],
      ["Excretion", "Neither the drug nor its metabolites were found in urine"] ],
      note: "The label does not say which species or study its numbers come from, and I found no independent human data." },
    semax: { evidence: "animal", refs: [19], rows: [
      ["Route", "Intranasal"],
      ["Bioavailability", "Reaches the brain after intranasal dosing in animals"],
      ["Half-life", "Minutes in blood; effects on BDNF last many hours"],
      ["Metabolism", "Peptidase cleavage; Pro-Gly-Pro fragments may be active"],
      ["Excretion", NE] ] },
    dihexa: { evidence: "animal", refs: [28], rows: [
      ["Route", "Oral or intraperitoneal in rat studies"],
      ["Bioavailability", "Orally active and crosses the blood–brain barrier in rats"],
      ["Half-life", NE],
      ["Metabolism", NE],
      ["Excretion", NE] ] },
    piracetam: { evidence: "established", refs: [51, 80], rows: [
      ["Route", "Oral or intravenous"],
      ["Bioavailability", "About 100% oral"],
      ["Time to peak", "About 1 hour"],
      ["Half-life", "About 5 hours in plasma; about 8.5 hours in cerebrospinal fluid"],
      ["Metabolism", "Not metabolized"],
      ["Excretion", "Almost entirely unchanged in urine. Dose adjustment is needed in kidney impairment"] ] },
    aniracetam: { evidence: "human obs", refs: [4117, 4118, 4119, 4120], rows: [
      ["Route", "Oral"],
      ["Bioavailability", "Very low as the parent drug (about 0.2% reached the bloodstream in an early report); a 400 mg dose gave peaks of only about 9 ng/mL"],
      ["Time to peak", "About 0.4 hours for the parent drug"],
      ["Half-life", "About 0.5 hours for the parent drug"],
      ["Metabolism", "Extensive first-pass metabolism; N-anisoyl-GABA is the main metabolite in humans, with p-anisic acid and 2-pyrrolidinone also formed in rats"],
      ["Excretion", "Mainly urine, as metabolites"] ],
      note: "Because so little parent drug survives, its metabolites probably account for much of any effect after oral dosing." },
    oxiracetam: { evidence: "human obs", refs: [4121, 4122, 4123, 4124], rows: [
      ["Route", "Oral or intravenous"],
      ["Bioavailability", "High: about 84% of an oral dose was recovered unchanged in urine within 24 hours (small elderly study)"],
      ["Time to peak", "About 1 to 3 hours; food delays it"],
      ["Half-life", "About 8 hours in healthy adults, about 12 hours in older people, and 11 to 68 hours in kidney impairment"],
      ["Metabolism", "Little or none"],
      ["Excretion", "Mainly unchanged in urine (in a study of the pure S form, about 55% in urine and 36% in feces)"] ] },
    pramiracetam: { evidence: "human obs", refs: [4125, 4126], rows: [
      ["Route", "Oral"],
      ["Time to peak", "About 2 to 3 hours"],
      ["Half-life", "About 4.5 to 6.5 hours (varies widely between people, 2 to 8 hours)"],
      ["Metabolism", "Not well characterized"],
      ["Excretion", "Partly kidney; renal clearance is roughly 40 to 60% of total clearance"] ] },
    phenylpiracetam: { evidence: "established", refs: [4127], rows: [
      ["Route", "Oral"],
      ["Bioavailability", "About 100%"],
      ["Time to peak", "About 1 hour"],
      ["Half-life", "About 3 to 5 hours"],
      ["Metabolism", "Not metabolized"],
      ["Brain penetration", "Yes; crosses the blood-brain barrier readily"],
      ["Excretion", "Unchanged, about 40% in urine and the remainder in bile and sweat"] ] },
    nefiracetam: { evidence: "human obs", refs: [4128, 4129, 4130], rows: [
      ["Route", "Oral"],
      ["Time to peak", "About 1.5 to 2 hours; food delays absorption"],
      ["Half-life", "About 3 to 5 hours"],
      ["Metabolism", "Liver; hydroxylation of the pyrrolidine ring and ring opening, giving three main metabolites"],
      ["Excretion", "Mainly urine, largely as metabolites; only about 5% is unchanged, and almost none appears in feces"] ] },
    "prl-8-53": { evidence: "unknown", refs: [4400], rows: [
      ["Route", "Oral; the only human study (1978) gave low oral doses, but its abstract states no figure"],
      ["Bioavailability", NE],
      ["Half-life", "No pharmacokinetic study in any species was found"],
      ["Metabolism", "Not established; no metabolism study was found"],
      ["Excretion", "Not established"] ],
      note: "The single published human study (1978) measured verbal learning and retention, not blood levels." },
    "9-me-bc": { evidence: "unknown", refs: [4401, 4402], rows: [
      ["Route", "Not established; studied only in cell cultures and rats, with no human study found"],
      ["Bioavailability", "Not established in any species"],
      ["Half-life", "No pharmacokinetic study in any species was found"],
      ["Metabolism", "Not established"],
      ["Excretion", "Not established"] ],
      note: "The published work (a 2011 review and a 2012 rat study) describes effects on dopamine neurons and memory, with no blood or brain concentrations." },
    "nsi-189": { evidence: "human rct", refs: [62], rows: [
      ["Route", "Oral"],
      ["Half-life", "Roughly 17–20 hours, which supports once-daily dosing"],
      ["Metabolism", "Not published"],
      ["Excretion", "Not published"] ] },

    /* ------------------------------------------------------------ nootropics added 2026-10-21 */
    coluracetam: { evidence: "animal", refs: [4403], rows: [
      ["Route", "Oral in rat studies (1 and 3 mg/kg); no human use has been published"],
      ["Bioavailability", "Not established in any species"],
      ["Half-life", "Not established; no plasma study was found"],
      ["Brain penetration", "Measured in rat brain; not detectable 24 hours after the last of 8 daily oral doses"],
      ["Metabolism", "Not established"],
      ["Excretion", "Not established"] ],
      note: "The brain measurement comes from a behavioural study; the abstract gives no concentrations or earlier time points." },
    fasoracetam: { evidence: "human obs", refs: [3010, 3011], rows: [
      ["Route", "Oral tablet in the human studies"],
      ["Bioavailability", NE],
      ["Time to peak", "About 1.3 hours in young men and 2.1 hours in elderly men, after one 100 mg dose"],
      ["Peak level", "2.13 µg/mL in young men and 3.06 µg/mL in elderly men, after one 100 mg dose"],
      ["Total exposure (AUC)", "14.4 µg·h/mL in young men and 24.6 µg·h/mL in elderly men, after one 100 mg dose"],
      ["Half-life", "No figure in the abstract; it tended to be longer in elderly men"],
      ["Metabolism", NE],
      ["Excretion", "Cleared largely by the kidneys. Total clearance was lower in elderly men, mainly from reduced renal clearance, and renal clearance tracked creatinine clearance"] ],
      note: "The human data are one single-dose study in 14 healthy men and the pharmacokinetic phase of a 30-adolescent ADHD study. Elderly men reached higher blood levels at the same dose." },
    sunifiram: { evidence: "unknown", refs: [4404, 4405, 4406], rows: [
      ["Route", "Intraperitoneal injection and oral dosing in mice, intraperitoneal in rats; no human use has been published"],
      ["Bioavailability", "Not established in any species"],
      ["Half-life", "No pharmacokinetic study in any species was found"],
      ["Metabolism", "Not established"],
      ["Excretion", "Not established"] ],
      note: "Its discoverer notes that only a few preclinical studies exist and long-term toxicity is unknown." },
    unifiram: { evidence: "unknown", refs: [4407, 4408, 4406], rows: [
      ["Route", "Intraperitoneal injection in mouse studies; no human use has been published"],
      ["Bioavailability", "Not established in any species"],
      ["Half-life", "No pharmacokinetic study in any species was found"],
      ["Metabolism", "Not established"],
      ["Excretion", "Not established"] ],
      note: "Its discoverer notes that only a few preclinical studies exist and long-term toxicity is unknown." },
    "rgpu-95": { evidence: "unknown", refs: [4409], rows: [
      ["Route", "Not established; studied only in rats, and the abstract does not state the route"],
      ["Bioavailability", "Not established in any species"],
      ["Half-life", "No pharmacokinetic study in any species was found"],
      ["Metabolism", "Not established"],
      ["Excretion", "Not established"] ],
      note: "The only paper found is a 2010 Russian behavioural study comparing it with Fenotropil in rats." },
    flmodafinil: { evidence: "human obs", refs: [3100], rows: [
      ["Route", "Oral, as a single 20 mg dose in the only human study"],
      ["Bioavailability", NE],
      ["Peak level in blood", "45 to 98 ng/mL after 20 mg (dried blood spot samples, six volunteers)"],
      ["Peak level in urine", "191 to 891 ng/mL after 20 mg"],
      ["Half-life", NE],
      ["Metabolism", "Flmodafinil acid and flmodafinil sulfone were detected. Fladrafinil acts as a prodrug for flmodafinil, so the same metabolites appear after it, with a short delay to the flmodafinil peak"],
      ["Excretion", "Detected in urine; the authors describe the detection windows of the drug and its metabolites as relatively long"] ],
      note: "The study was designed for sports drug testing. It was not a full pharmacokinetic study, and it gave no half-life." },
    cyclazodone: { evidence: "unknown", refs: [4410], rows: [
      ["Route", "Not established"],
      ["Bioavailability", NE],
      ["Half-life", "No pharmacokinetic study in any species was found"],
      ["Metabolism", "Not established for cyclazodone itself"],
      ["Excretion", "Not established"] ],
      note: "A 2026 laboratory study of its N-methyl derivative (not cyclazodone) found one metabolite formed by N-demethylation, mainly through CYP2A6, and low-to-moderate plasma protein binding. Those results should not be applied to cyclazodone." },
    thozalinone: { evidence: "unknown", refs: [4411, 4412, 4413], rows: [
      ["Route", "Not established"],
      ["Bioavailability", NE],
      ["Half-life", "No pharmacokinetic study in any species was found"],
      ["Metabolism", "Not established"],
      ["Excretion", "Not established"] ],
      note: "Human trials date from the 1960s and 1970s and report effects only. A 1982 analytical paper describes a urine test for it (by chemical conversion to a breakdown product) but gives no excretion figures." },
    bpap: { evidence: "animal", refs: [3113], rows: [
      ["Route", "Subcutaneous, intraperitoneal and oral in rat studies; no human use has been published"],
      ["Bioavailability", "Well absorbed after oral dosing in rats (radiolabelled compound). Human value not established"],
      ["Time to peak", "30 to 60 minutes in rats; a second peak at about 4 hours pointed to recirculation through the bile"],
      ["Half-life", "5.5 to 5.8 hours in rats. Not established in humans"],
      ["Metabolism", NE],
      ["Excretion", "In rats, more than 90% was recovered in excreta within 72 hours, mostly in urine and secondarily in stool"] ],
      note: "All figures are from rats, from the research group that developed the compound. They cannot be converted to a human dose or half-life." },
    "ce-123": { evidence: "animal", refs: [4414], rows: [
      ["Route", "Intravenous infusion in the rat pharmacokinetic study; no human use has been published"],
      ["Bioavailability", "Not established (no oral or human data)"],
      ["Half-life", "Not measured in a living animal; about 39 minutes in human liver microsomes in the lab"],
      ["Protein binding", "About 75% bound in rat plasma (25% free)"],
      ["Brain penetration", "Crosses the blood-brain barrier in rats; unbound brain-to-plasma ratio about 0.5 (R-modafinil about 0.1)"],
      ["Metabolism", "Hydroxylated by human liver microsomes in the lab (one main metabolite); about 9 times faster than R-modafinil"],
      ["Excretion", "Not established"] ],
      note: "These results are for the S-enantiomer, (S)-CE-123, in rats and in vitro." },
    "kw-6356": { evidence: "human rct", refs: [3126, 3131], rows: [
      ["Route", "Oral, once daily in the clinical studies"],
      ["Bioavailability", "Not published in the abstracts read"],
      ["Dose proportionality", "Linear after single doses up to 60 mg"],
      ["Half-life", "18.4 to 43.1 hours after single doses of 1 to 60 mg"],
      ["Metabolism", "A pharmacokinetic model fitted to healthy volunteers and Parkinson's patients includes an active metabolite, M6"],
      ["Excretion", "Not published in the abstracts read"] ],
      note: "Safety and pharmacokinetics did not clearly differ between healthy Japanese and White volunteers. In the population model, food status altered the absorption rate, and no covariate changed exposure in a clinically meaningful way." },
    tranylcypromine: { evidence: "established", refs: [3200], rows: [
      ["Route", "Oral tablet"],
      ["Bioavailability", "Not given in the label"],
      ["Half-life", "Not given in the label. It states the drug is eliminated within 24 hours"],
      ["Metabolism", "Not given in the label"],
      ["Excretion", "The label calls excretion rapid"],
      ["Duration of effect", "Enzyme inhibition outlasts the drug: monoamine oxidase activity takes 3 to 5 days to recover, and the label says inhibition may persist up to 10 days after the last dose"] ],
      note: "The effect is irreversible enzyme blockade, so the blood half-life says little about how long the drug acts. Interaction and diet limits follow the enzyme recovery, not the blood level." },
    "alpha-gpc": { evidence: "established", refs: [3900], rows: [
      ["Route", "Oral capsules and solution, or intramuscular and intravenous injection, in the Italian label"],
      ["Bioavailability", "In rats, dogs and monkeys given labelled drug, gastrointestinal absorption was rapid and complete. No human figure is given"],
      ["Distribution", "In the same animal studies it reached tissues and the brain quickly, with more brain availability than labelled choline"],
      ["Half-life", NE],
      ["Metabolism", "Described as a carrier of choline and a precursor of phosphatidylcholine. No human metabolism data given"],
      ["Excretion", "In the animal studies, only the kidneys excreted it, about 10% of the radioactivity over 96 hours"] ],
      note: "The Italian label's pharmacokinetic paragraph describes animal studies only." },
    bemethyl: { evidence: "animal", refs: [3209], rows: [
      ["Route", "Oral in the rat study; the human reports do not state it in their abstracts"],
      ["Bioavailability", NE],
      ["Half-life", NE],
      ["Metabolism", "In rats given a single oral dose of 330 mg/kg, nine metabolites were found in 24-hour urine. The most abundant was a benzimidazole-acetylcysteine conjugate, a detoxification product"],
      ["Excretion", "Urinary metabolites in rats. Not established in humans"] ],
      note: "The dose in the rat study is far above any human amount and is given only to show the metabolic route." },
    nooglutyl: { evidence: "animal", refs: [4415], rows: [
      ["Route", "Intravenous bolus (calcium salt) in the rat and rabbit studies; no human data"],
      ["Bioavailability", "Not established"],
      ["Half-life", "About 0.7 hours in rats and 2.3 hours in rabbits; about 4 hours in humans is a prediction by scaling, not a measurement"],
      ["Metabolism", "Not established"],
      ["Excretion", "Not established"] ],
      note: "Levels fell in two phases; in rats the behaviour was dose-proportional at 20 to 100 mg/kg but not at 500 mg/kg." },
    "gb-115": { evidence: "animal", refs: [4416, 4417, 3217], rows: [
      ["Route", "Oral; 1 mg tablets in a 31-patient anxiety trial"],
      ["Bioavailability", "In rats a micronized form was absorbed better than the crystalline powder; no absolute figure is given in the abstracts; not established in humans"],
      ["Half-life", "Not stated in the published abstracts; not established in humans"],
      ["Metabolism", "Not established"],
      ["Excretion", "Not established"] ],
      note: "The human trial (21 days, effective dose 6 mg a day) reports effects and safety, not blood levels. Two rat studies compared oral formulations; full numbers are in the papers, not the abstracts." },
    neboglamine: { evidence: "unknown", refs: [4418, 4419], rows: [
      ["Route", "Oral in rat studies; no human use has been published"],
      ["Bioavailability", "Not established in any species"],
      ["Half-life", "No pharmacokinetic study in any species was found"],
      ["Metabolism", "Not established"],
      ["Excretion", "Not established"] ],
      note: "Papers found (1996 to 2010) are behavioural and neurochemical studies in rodents." },
    isrib: { evidence: "animal", refs: [4147], rows: [
      ["Route", "Injection (intraperitoneal) in mouse studies; no human use published"],
      ["Bioavailability", NE],
      ["Half-life", "About 8 hours in mouse plasma; not established in humans"],
      ["Metabolism", "Not established"],
      ["Brain penetration", "Yes in mice; crosses the blood-brain barrier and equilibrates quickly"],
      ["Excretion", "Not established"] ] },
    "j-147": { evidence: "animal", refs: [4144, 4145], rows: [
      ["Route", "Oral in mouse studies; no human data published (a phase 1 trial is registered)"],
      ["Bioavailability", "About 28% in mice; not established in humans"],
      ["Half-life", "About 1.5 hours in mouse plasma and 2.5 hours in mouse brain; not established in humans"],
      ["Metabolism", "Oxidative metabolites in human and mouse liver microsomes; not converted to aromatic amines or hydrazines (lab study)"],
      ["Brain penetration", "Yes in mice; brain level about half the blood level"],
      ["Excretion", "Not established"] ] },
    "cms-121": { evidence: "human rct", refs: [4146], rows: [
      ["Route", "Oral, taken with food in the phase 1 study"],
      ["Bioavailability", "Not reported; exposure was about 50% higher after food"],
      ["Half-life", "Longer in older adults than in young adults (values not given in the abstract)"],
      ["Metabolism", "Several metabolites; the C2 metabolite makes up most of the circulating drug-related material"],
      ["Excretion", "Urinary excretion of metabolites was minimal, so urine is not a major route"] ],
      note: "These data are from an unreviewed preprint of a phase 1 trial in healthy volunteers." },
    acd856: { evidence: "human rct", refs: [3333, 3334], rows: [
      ["Route", "Oral solution in the multiple-dose study; oral and intravenous microdose in the single-dose study"],
      ["Bioavailability", "Almost complete after oral dosing, measured against an intravenous microdose"],
      ["Time to peak", "30 to 45 minutes at steady state. Food lowered and delayed the peak but changed half-life and total exposure little"],
      ["Half-life", "About 20 hours"],
      ["Steady state", "Reached before day 6 of once-daily dosing, with accumulation ratios of about 1.6 for peak and 1.9 for total exposure"],
      ["Dose proportionality", "Exposure rose in proportion to dose"],
      ["Distribution", "Found in cerebrospinal fluid at steady state, increasing with dose"],
      ["Metabolism", "Metabolites in urine and plasma were similar, and matched those seen in animal toxicology studies"],
      ["Excretion", "No unchanged drug was found in urine"] ],
      note: "Data are from healthy adults given up to 150 mg once, or 10 to 90 mg daily for 7 days." },
    adrafinil: { evidence: "human obs", refs: [3400], rows: [
      ["Route", "Oral"],
      ["Bioavailability", NE],
      ["Half-life", NE],
      ["Metabolism", "Metabolised mainly to modafinil. Both were found in hair after one volunteer took a single 200 mg dose"],
      ["Excretion", NE] ],
      note: "The human evidence is a forensic report with one volunteer, not a pharmacokinetic study." },

    /* ------------------------------------------------------------ aas */
    testosterone: { evidence: "established", refs: [78], rows: [
      ["Route", "Intramuscular or subcutaneous injection, transdermal gel, oral undecanoate"],
      ["Half-life by form", "Free testosterone: minutes. Enanthate: about 4–5 days. Cypionate: about 8 days. Undecanoate injection: weeks (dosed every 10–12 weeks)"],
      ["Gel absorption", "About 10% of the applied dose is absorbed through the skin"],
      ["Oral", "Unmodified testosterone is mostly destroyed by first-pass liver metabolism. Oral undecanoate is absorbed through the lymphatic system and must be taken with food"],
      ["Metabolism", "Liver, to androsterone and etiocholanolone. Converted to estradiol by aromatase and to DHT by 5α-reductase"],
      ["Excretion", "About 90% in urine as glucuronide and sulfate conjugates"] ],
      note: "An ester only controls how slowly testosterone is released from the injection site. Once freed, the hormone is identical whatever the ester." },
    masteron: { evidence: "human obs", refs: [4162], rows: [
      ["Route", "Intramuscular injection (propionate or enanthate esters)"],
      ["Half-life", "Not established; no human pharmacokinetic study has been published"],
      ["Metabolism", "Liver; main urinary metabolite is 3α-hydroxy-2α-methyl-5α-androstan-17-one"],
      ["Excretion", "Urine as glucuronide and sulfate conjugates"],
      ["Detection window", "Urine: up to 29 days (glucuronide marker) or 24 days (sulfate marker) in excretion studies"] ],
      note: "The only human data are doping-control excretion studies; the earlier ester half-life estimates have no source and were removed." },
    equipoise: { evidence: "animal", refs: [4163, 4164], rows: [
      ["Route", "Intramuscular injection"],
      ["Half-life", "Not established; no human or published pharmacokinetic half-life for the undecylenate ester"],
      ["Metabolism", "Liver; mainly 5β-reduction and conjugation (oral boldenone in men)"],
      ["Excretion", "Urine, over 95% as stable conjugates (oral boldenone in men)"],
      ["Detection window", "Calves: boldenone sulfate measurable in urine for 30 days after one intramuscular boldenone undecylenate injection; no equivalent human study"] ],
      note: "Human data are for oral boldenone, not the injected undecylenate; the injectable detection window is from calves." },
    anavar: { evidence: "established", refs: [79], rows: [
      ["Route", "Oral"],
      ["Bioavailability", "About 97%"],
      ["Time to peak", "About 1 hour"],
      ["Half-life", "About 9–10 hours; longer in older adults"],
      ["Metabolism", "Unusually limited for an oral steroid"],
      ["Excretion", "About 28% excreted unchanged in urine"] ],
      note: "Its relatively small reliance on liver metabolism is part of why it is milder on the liver than other 17α-alkylated steroids." },
    anadrol: { evidence: "human obs", refs: [4165, 4166, 4167], rows: [
      ["Route", "Oral"],
      ["Time to peak", "About 3.5 hours after a 50 mg dose"],
      ["Half-life", "Not stated on the FDA label; no verified published figure"],
      ["Metabolism", "Liver; includes ring-opened (seco) acid metabolites"],
      ["Excretion", "Urine as metabolites"] ],
      note: "The FDA label for Anadrol-50 has no pharmacokinetic section; the 8–9 hour half-life that circulates online could not be traced to a source and was removed." },
    superdrol: { evidence: "human obs", refs: [4168], rows: [
      ["Route", "Oral"],
      ["Half-life", NE],
      ["Metabolism", "Liver; at least 15 metabolites (hydroxylated, glucuronide and sulfate conjugates) found in one volunteer"],
      ["Excretion", "Urine as metabolites"],
      ["Detection window", "Urine: best marker (a glucuronide) detectable up to 10 days in one volunteer"] ],
      note: "Evidence is a single-volunteer doping-control study; no pharmacokinetic study exists." },
  };

  Object.entries(PK).forEach(([slug, pk]) => {
    const e = A.entries.find((x) => x.slug === slug);
    if (e) e.pk = pk;
  });

  Object.assign(A.references, {
    73: "He L et al. Pharmacokinetics, distribution, metabolism, and excretion of body-protective compound 157, a potential drug for treating various wounds, in rats and dogs. Front Pharmacol 2022;13:1026182.",
    74: "Gobburu JV et al. Pharmacokinetic-pharmacodynamic modeling of ipamorelin, a growth hormone releasing peptide, in human volunteers. Pharm Res 1999;16:1412–1416.",
    76: "Ozempic and Rybelsus (semaglutide) prescribing information. US FDA.",
    77: "Mounjaro (tirzepatide) prescribing information. US FDA.",
    78: "Depo-Testosterone (testosterone cypionate) and AndroGel (testosterone gel) prescribing information. US FDA.",
    79: "Oxandrin (oxandrolone) prescribing information. US FDA.",
    80: "Nootropil (piracetam) summary of product characteristics. UCB.",
    81: "Genotropin (somatropin) prescribing information. US FDA.",
    82: "Propecia (finasteride) prescribing information. US FDA."
  });
})(window.ATLAS);
