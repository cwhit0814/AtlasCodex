/*
 * Atlas Codex: the simple view's plain-language layer, written by hand and filled a compound at a time.
 *
 * Every compound page opens on a simple view assembled from the record: its use cases, the strength of its
 * human evidence, the leading reported dose, what to watch and the stacks it sits in. An entry here adds the
 * lines that cannot be assembled, in plain words:
 *
 *   use    one sentence on what people take it for. Practice, not a recommendation.
 *   gives  what the record shows it does, each line carrying the grade of the evidence behind it, so a plain
 *          sentence never reads stronger than its source. [text, evidence]
 *   wont   what it does not do, or has not been shown to do, each line drawn from the entry's own record.
 *
 * Nothing here may say more than the full record says. A line that needs a claim the entry does not carry
 * waits until the entry carries it. node tools/check.js checks every slug and every grade.
 */
(function (A) {
  A.simple = {
    "bpc-157": {
      use: "Taken by people trying to speed up healing of a tendon, ligament, muscle or the gut lining.",
      gives: [
        ["Faster healing of tendon, muscle and gut injuries in rats, across many injury models", "animal"],
        ["Pain relief reported in small human studies of knee and bladder pain, none with a comparison group", "human obs"]
      ],
      wont: [
        "It has not been shown to work in people: no randomized human trial has reported a result.",
        "It does not come as a checked product: vendor material is unregulated, and its purity, dose and sterility are unverified."
      ]
    },
    "tb-500": {
      use: "Taken for injury recovery and wound healing, often alongside BPC-157.",
      gives: [
        ["Faster wound healing and cell migration in animal models", "animal"],
        ["Full-length thymosin β4, a larger molecule, helped some eye and skin wounds in small human trials", "human rct"]
      ],
      wont: [
        "The fragment sold as TB-500 has never been tested in a person: every human trial used the full-length protein.",
        "The name does not tell you what is in the vial: different molecules are sold under it."
      ]
    },
    "semaglutide": {
      use: "Prescribed for type 2 diabetes and weight loss, and taken outside a prescription mainly for fat loss.",
      gives: [
        ["About 15% average body-weight loss against about 2% on placebo (STEP 1)", "human rct"],
        ["Lower blood sugar and HbA1c in type 2 diabetes", "human rct"],
        ["Fewer heart attacks, strokes and cardiovascular deaths in people with heart disease and obesity (SELECT)", "human rct"]
      ],
      wont: [
        "It does not keep the weight off once stopped: in STEP 4, people switched to placebo regained 6.9% of their body weight.",
        "Not all the weight it takes off is fat: a meaningful share of it is lean mass."
      ]
    },
    "tirzepatide": {
      use: "Prescribed for type 2 diabetes and weight loss, and taken outside a prescription mainly for fat loss.",
      gives: [
        ["15% to 21% average body-weight loss across doses, against 3% on placebo (SURMOUNT-1)", "human rct"],
        ["More weight loss than semaglutide head to head: 20.2% against 13.7% (SURMOUNT-5)", "human rct"],
        ["Fewer breathing interruptions in obstructive sleep apnea with obesity", "human rct"]
      ],
      wont: [
        "It does not keep the weight off once stopped: in SURMOUNT-4, people switched to placebo regained 14% of their body weight.",
        "Not all the weight it takes off is fat: on any large deficit, part of what is lost is lean tissue."
      ]
    },
    "retatrutide": {
      use: "Taken for fat loss ahead of any approval. It is still in phase 3 trials.",
      gives: [
        ["18% to 25% average body-weight loss across doses, against about 4% on placebo (TRIUMPH-1)", "human rct"],
        ["Large falls in liver fat", "human rct"]
      ],
      wont: [
        "It is not an approved medicine: what is sold outside trials is unregulated, and its identity, dose and sterility are unknown.",
        "Nothing is known about years of use: the longest trials ran 80 weeks."
      ]
    },
    "mk-677": {
      use: "Taken by mouth to raise growth hormone and IGF-1, mostly by people after lean mass.",
      gives: [
        ["IGF-1 raised to young-adult levels in healthy older adults", "human rct"],
        ["About 1.1 kg more fat-free mass over a year in healthy older adults", "human rct"]
      ],
      wont: [
        "It did not make people stronger: in trial after trial, the lean mass gained did not turn into strength or physical function.",
        "It is not neutral on blood sugar: fasting glucose rose and insulin sensitivity fell in its trials.",
        "It did not slow Alzheimer disease, although it raised IGF-1 throughout."
      ]
    },
    "ipamorelin": {
      use: "Injected to raise growth hormone, usually for body composition and often alongside CJC-1295.",
      gives: [
        ["A single pulse of growth hormone after each dose in healthy men", "human rct"],
        ["No rise in cortisol in animals at doses well above those that release growth hormone", "animal"]
      ],
      wont: [
        "It did not speed recovery after bowel surgery, the one use it was trialled for.",
        "Nothing is known past a week: no human study has dosed it for longer than 7 days."
      ]
    },
    "ghk-cu": {
      use: "Used on the skin in cosmetics, and injected by some, a use with no human safety data.",
      gives: [
        ["Faster closure of diabetic foot ulcers with a topical gel, in one 1994 trial", "human rct"],
        ["More collagen made by skin cells in the lab", "in vitro"]
      ],
      wont: [
        "It did not measurably improve skin after laser resurfacing on objective or blinded measures, though patients rated it higher.",
        "Injected copper peptide has not been tested for safety in people."
      ]
    },
    "cjc-1295": {
      use: "Injected to raise growth hormone and IGF-1, often paired with ipamorelin.",
      gives: [
        ["Growth hormone raised 2- to 10-fold for 6 days or more after one dose, and IGF-1 for 9 to 11 days", "human rct"],
        ["The body's own growth hormone pulses kept, with higher levels between them", "human rct"]
      ],
      wont: [
        "No outcome beyond hormone levels has been measured: development stopped in 2006 before any efficacy trial was published.",
        "The name does not settle what is in the vial: vendors often sell Modified GRF (1-29) as CJC-1295."
      ]
    },
    "testosterone": {
      use: "Prescribed for low testosterone, and run above replacement doses to build muscle. It is the base most steroid cycles are built on.",
      gives: [
        ["Fat-free mass, muscle size and strength rise with dose, with no plateau across the range studied", "human rct"],
        ["About 6 kg of fat-free mass at a high dose with training, more than training alone", "human rct"]
      ],
      wont: [
        "It does not leave your own production alone: it shuts down natural testosterone and sperm production, and after a self-run cycle sperm counts took about a year to recover.",
        "Most of a cycle's gain does not stay: of 4.4 kg of fat-free mass gained, 1.2 kg remained three months after stopping.",
        "Sexual function does not keep improving above replacement doses."
      ]
    },
    "mots-c": {
      use: "Taken as an exercise mimetic, for fat loss and endurance.",
      gives: [
        ["Better insulin sensitivity and protection from diet-induced obesity in mice", "animal"],
        ["Better physical performance in young and old mice", "animal"]
      ],
      wont: [
        "Nothing shows it does any of this in people: there is no published human trial or human safety data for MOTS-c taken as a drug."
      ]
    },
    "tesamorelin": {
      use: "Prescribed to reduce belly fat in HIV lipodystrophy, and used off-label for visceral fat loss.",
      gives: [
        ["About 15% less visceral belly fat against placebo, with the fat under the skin kept", "human rct"],
        ["Less liver fat in people with HIV and fatty liver", "human rct"]
      ],
      wont: [
        "The fat does not stay off once it is stopped: the reduction reversed after treatment ended.",
        "It is not neutral on blood sugar: fasting glucose rose in its trials."
      ]
    },
    "eloralintide": {
      use: "Taken for fat loss and appetite control, often added to tirzepatide or retatrutide. It is still in phase 3 trials.",
      gives: [
        ["About 20% average weight loss at 9 mg over 48 weeks, against 0.4% on placebo, in a phase 2 trial", "human rct"],
        ["Up to about 11% weight loss, after placebo, in 12 weeks at the top phase 1 dose", "human rct"]
      ],
      wont: [
        "It is not an approved medicine, and its phase 3 trials have not reported.",
        "Its long-term safety is unknown: the longest trial ran 48 weeks.",
        "It does not come as a checked product outside Lilly's trials: research-market vials are unregulated."
      ]
    },
    "cagrilintide": {
      use: "Taken for fat loss, alone or with semaglutide. It is still in phase 3 trials.",
      gives: [
        ["About 12% average weight loss alone, and about 20% with semaglutide, against about 3% on placebo (REDEFINE 1)", "human rct"]
      ],
      wont: [
        "It is not an approved medicine, and its long-term safety data are limited."
      ]
    },
    "kpv": {
      use: "Taken for gut inflammation, and for inflammation more generally.",
      gives: [
        ["Less inflammation in mouse models of colitis", "animal"]
      ],
      wont: [
        "It has never been tested in a person: there are no human trials and no human safety data.",
        "It does not come as a checked product: its identity and dose are unverified."
      ]
    },
    "semax": {
      use: "Taken as a nasal spray for focus and memory, and used in Russia after stroke.",
      gives: [
        ["Faster recovery after stroke, reported in Russian studies without randomization", "human obs"],
        ["More BDNF in rat brain tissue", "animal"]
      ],
      wont: [
        "Its effect on focus or memory in healthy people has not been tested: the human studies are in stroke."
      ]
    },
    "selank": {
      use: "Taken as a nasal spray for anxiety. It is registered in Russia as an anti-anxiety drug.",
      gives: [
        ["Reduced anxiety about as much as medazepam, a benzodiazepine, in a Russian trial", "human rct"],
        ["Fewer benzodiazepine side effects when added to phenazepam", "human rct"]
      ],
      wont: [
        "Its use outside anxiety disorders, such as for focus, has not been tested in people."
      ]
    },
    "masteron": {
      use: "Run in steroid cycles, almost always alongside other compounds.",
      gives: [
        ["Acts on the androgen receptor directly and makes no estrogen", "established"]
      ],
      wont: [
        "It does not leave your own production alone: it shuts down natural testosterone and sperm production.",
        "It does not come as a checked product: all current supply is illicit, with unverified concentration and sterility.",
        "Its effect on muscle has not been measured in a trial: the human record is its old use in breast cancer."
      ]
    },
    "equipoise": {
      use: "A horse steroid run in human steroid cycles.",
      gives: [
        ["Anabolic effects shown in livestock", "animal"]
      ],
      wont: [
        "It has essentially never been studied in people.",
        "It does not leave your own production alone: it shuts down natural testosterone and sperm production.",
        "It is widely reported to raise red blood cell counts markedly, and its supply is veterinary or illicit."
      ]
    },
    "anavar": {
      use: "An oral steroid taken for lean mass and strength with fewer androgenic effects, and once prescribed to regain weight after burns, surgery or trauma.",
      gives: [
        ["Less muscle wasting and faster recovery after severe burns", "human rct"],
        ["More lean mass and strength, and less fat, in older men", "human rct"]
      ],
      wont: [
        "The muscle does not stay: twelve weeks after older men stopped, their lean mass and strength gains were gone.",
        "It is not gentle on cholesterol: it lowers HDL sharply.",
        "It does not leave your own production alone: it shuts down natural testosterone and sperm production."
      ]
    },
    "anadrol": {
      use: "An oral steroid run for fast gains in weight and strength, and still prescribed in the US for some anemias.",
      gives: [
        ["More lean mass, and less trunk fat, in older men than on placebo", "human rct"],
        ["More body weight and lean mass in HIV wasting", "human rct"]
      ],
      wont: [
        "It is not easy on the liver: it carries a boxed warning for liver tumors and jaundice, and liver enzymes rose in its trials.",
        "It is not gentle on cholesterol or blood pressure: HDL falls severely, and water retention raises blood pressure.",
        "It does not leave your own production alone: it shuts down natural testosterone and sperm production."
      ]
    },
    "superdrol": {
      use: "An oral steroid once sold as a supplement, taken for fast size and strength.",
      gives: [
        ["A potent oral anabolic in early rodent tests", "animal"]
      ],
      wont: [
        "It has never been approved or tested as a medicine, and no pharmaceutical-grade source has ever existed.",
        "It is not easy on the liver: severe liver injury, sometimes with kidney failure, is recorded in many case reports.",
        "It does not leave your own production alone: it shuts down natural testosterone and sperm production."
      ]
    },
    "nandrolone": {
      use: "Run in steroid cycles for muscle and joint comfort, and prescribed for anemia and wasting.",
      gives: [
        ["More lean mass and better walking and stair-climbing in dialysis patients", "human rct"],
        ["About 3 to 4 kg of weight gain, mostly lean tissue, in HIV with immune deficiency", "human rct"],
        ["Easier joints, often credited to it, with little human evidence", "contested"]
      ],
      wont: [
        "It does not leave your own production alone: it suppresses natural testosterone and sperm production strongly.",
        "It is not free of sexual side effects: it acts on progesterone receptors, and low libido and erection problems are widely reported."
      ]
    },
    "dianabol": {
      use: "The classic oral steroid, run for fast gains in weight and strength.",
      gives: [
        ["Better lifting performance and more weight than placebo in weightlifters", "human rct"]
      ],
      wont: [
        "Much of what it adds is not muscle: in one trial the authors concluded the weight gained was not normal muscle tissue.",
        "It is not easy on the liver, blood pressure or cholesterol: all three are high risks on its record.",
        "It does not leave your own production alone: it shuts down natural testosterone and sperm production."
      ]
    },
    "halotestin": {
      use: "An oral androgen taken for strength and aggression before competition, with little muscle building.",
      gives: [
        ["A very strong androgen with weak muscle-building action", "established"]
      ],
      wont: [
        "It does not build much muscle: its effect is androgenic far more than anabolic.",
        "It is not easy on the liver: it is one of the most liver-toxic steroids.",
        "It does not leave your own production alone: it shuts down natural testosterone and sperm production."
      ]
    },
    "ment": {
      use: "An extremely potent androgen run in cycles, and studied as a male contraceptive implant.",
      gives: [
        ["Suppressed sperm production in a contraceptive implant trial, though not in every man", "human rct"]
      ],
      wont: [
        "It does not leave your own production alone: it suppresses natural testosterone strongly enough to stop sperm production.",
        "It does not stay out of estrogen: it converts to a potent estrogen.",
        "It does not come as a checked product: current supply is mostly illicit or underground."
      ]
    },
    "primobolan": {
      use: "A mild steroid run for its gentler profile.",
      gives: [
        ["Moderately anabolic, weakly androgenic, and makes no estrogen", "established"]
      ],
      wont: [
        "It is not strong: the mildness it is known for also means it is weak.",
        "What you buy is often not what it says: it is one of the most commonly faked steroids.",
        "It does not leave your own production alone: it shuts down natural testosterone and sperm production."
      ]
    },
    "proviron": {
      use: "An oral androgen taken for libido and alongside other steroids, not for muscle.",
      gives: [
        ["Binds SHBG strongly, which may raise free levels of other steroids", "established"]
      ],
      wont: [
        "It does not build muscle: it is inactivated in muscle tissue.",
        "It did not improve fertility in a WHO trial in unexplained male infertility.",
        "It is not free of suppression: natural testosterone is still suppressed at higher doses."
      ]
    },
    "trenbolone": {
      use: "A cattle steroid run in human cycles for dramatic changes in body composition.",
      gives: [
        ["A strong anabolic effect in livestock", "animal"]
      ],
      wont: [
        "It has not been studied as a drug in people: its human record is observational studies of users.",
        "It is not easy on the heart: it causes strongly unfavorable lipid changes and is linked to heart muscle changes in users.",
        "Insomnia, night sweats, anxiety and aggression are commonly reported, and natural testosterone and sperm production shut down."
      ]
    },
    "turinabol": {
      use: "An oral steroid run as a milder alternative to Dianabol.",
      gives: [
        ["Moderately anabolic, weakly androgenic, and makes no estrogen", "established"]
      ],
      wont: [
        "It is not easy on the liver: it is still a liver-toxic oral androgen.",
        "It does not clear quickly: after a single dose it stayed detectable for 10 to 45 days.",
        "It does not leave your own production alone: it shuts down natural testosterone and sperm production."
      ]
    },
    "winstrol": {
      use: "Taken orally or injected for a dry, hard look and strength.",
      gives: [
        ["Anabolic, with moderate androgenic effects", "established"]
      ],
      wont: [
        "It is not gentle on cholesterol: it cut HDL by a third and raised LDL by 29% in a trial against testosterone.",
        "It is not easy on the liver or joints: liver risk is established, and joint pain is widely reported.",
        "It does not leave your own production alone: it shuts down natural testosterone and sperm production."
      ]
    },
    "ostarine": {
      use: "The most studied SARM, taken for lean mass with less effect on the prostate than steroids.",
      gives: [
        ["About 1.3 kg more lean mass and better stair-climbing power in healthy older adults", "human rct"],
        ["About 1 to 1.5 kg more lean mass in cancer wasting", "human rct"]
      ],
      wont: [
        "It is not free of suppression: it lowers natural testosterone and HDL cholesterol with dose.",
        "What you buy is often not what it says: products often contain the wrong dose or a different SARM.",
        "It is not an approved medicine."
      ]
    },
    "lgd-4033": {
      use: "A potent SARM taken for lean mass.",
      gives: [
        ["About 1.2 kg more lean mass within three weeks in healthy young men, with no change in fat", "human rct"]
      ],
      wont: [
        "It is not free of suppression: testosterone, FSH and HDL fell with dose within 21 days, and returned to baseline after stopping.",
        "It is not proven safe for the liver: there are case reports of cholestatic liver injury with its products.",
        "What you buy is often not what it says: products are frequently mislabeled."
      ]
    },
    "rad-140": {
      use: "A SARM taken for muscle and strength, while it is in development for breast cancer.",
      gives: [
        ["Muscle building with less prostate stimulation in monkeys", "animal"]
      ],
      wont: [
        "It has not been tested for muscle in people: its only human trial is in breast cancer.",
        "It is not easy on the liver: raised liver enzymes were its commonest side effect in that trial, and there are case reports of severe liver injury.",
        "Its effect on natural testosterone has never been measured in men."
      ]
    },
    "yk-11": {
      use: "Sold as a SARM and a myostatin blocker for muscle growth.",
      gives: [
        ["Raised follistatin, a myostatin blocker, in mouse muscle cells", "in vitro"]
      ],
      wont: [
        "It has never been in a clinical trial: its muscle claims rest on cell culture.",
        "It has not been shown safe for the brain: in rats it caused oxidative stress in the hippocampus.",
        "It does not come as a checked product: no pharmaceutical source exists."
      ]
    },
    "andarine": {
      use: "An early SARM taken for lean mass and fat loss.",
      gives: [
        ["Kept bone strength and reduced body fat in female rats", "animal"]
      ],
      wont: [
        "It has never been tested in a published human trial.",
        "It is not free of side effects: a yellow tint to vision and poor night vision are widely reported by users.",
        "It does not come as a checked product: no pharmaceutical source exists."
      ]
    },
    "dihexa": {
      use: "Taken by people trying to sharpen memory, though it has only ever been tested in animals.",
      gives: [
        ["Reversed memory deficits and improved performance in aged rats in the water maze", "animal"],
        ["More synapses formed in cultured brain cells", "in vitro"]
      ],
      wont: [
        "It has not been tested in people: there is no published human safety or pharmacokinetic data.",
        "It is not shown to be safe on a pathway tied to cancer: it strengthens HGF/c-Met signaling, and that pathway is proto-oncogenic.",
        "It does not come as a checked product: vendor material is unregulated, and its purity and identity are unverified."
      ]
    },
    "piracetam": {
      use: "Taken as the original nootropic, for memory and focus.",
      gives: [
        ["Less myoclonus in progressive myoclonus epilepsy, with the largest effect at the highest dose", "human rct"],
        ["Better reading ability in children with dyslexia over 12 to 36 weeks", "human rct"]
      ],
      wont: [
        "It has not been shown to improve cognition: a Cochrane review found cognition measures did not support a benefit and did not support its use for dementia.",
        "It did not improve outcomes after acute stroke: deaths ran non-significantly higher than on placebo in pooled trials.",
        "It is not harmless with anticoagulants or kidney disease: it reduces platelet aggregation and is cleared unchanged by the kidneys."
      ]
    },
    "aniracetam": {
      use: "Taken for memory, mood and anxiety, usually as bulk powder.",
      gives: [
        ["Better psychobehavioural scores than placebo in a 6-month trial in Alzheimer-type dementia", "human rct"],
        ["Less anxiety-like behavior in rodent tests", "animal"]
      ],
      wont: [
        "It did not beat placebo in a second dementia trial: cognitive scores improved in both groups with no difference.",
        "It does not reach the blood well by mouth: almost all of a swallowed dose is broken down first.",
        "It is not a checked product: purity and identity of bulk powder are unverified."
      ]
    },
    "oxiracetam": {
      use: "Taken for memory and focus, and used as an injection in China for vascular cognitive impairment.",
      gives: [
        ["Better memory and learning in rodent models of induced amnesia and brain injury", "animal"],
        ["Higher cognitive scores than placebo after traumatic brain injury, for the L-oxiracetam arm", "human rct"]
      ],
      wont: [
        "It did not prevent cognitive decline after stroke: a Korean trial found no difference from placebo in MMSE or CDR-SB change.",
        "It is not a checked product: purity and identity of bulk powder are unverified."
      ]
    },
    "pramiracetam": {
      use: "Taken for memory and focus, as a fat-soluble racetam.",
      gives: [
        ["Partly reduced scopolamine-induced memory and attention loss in healthy volunteers", "human rct"],
        ["Raised choline uptake in the rat hippocampus", "animal"]
      ],
      wont: [
        "It has not been shown to help in Alzheimer's disease: only two of eight patients improved on replication.",
        "Its human evidence is thin: the record holds a scopolamine-challenge study and a small Alzheimer's trial.",
        "It is not a checked product: purity and identity of bulk powder are unverified."
      ]
    },
    "phenylpiracetam": {
      use: "Taken as a stimulant-like racetam for energy, focus and endurance.",
      gives: [
        ["More locomotor activity and physical endurance in rodents", "animal"],
        ["Blocked dopamine reuptake in the lab, in line with its stimulant effect", "in vitro"]
      ],
      wont: [
        "It does not keep its stimulant effect with repeated use: users widely report it fading.",
        "It does not suit use late in the day: insomnia and restlessness are reported.",
        "It is not allowed in sport: WADA prohibits it in competition as a stimulant."
      ]
    },
    "nefiracetam": {
      use: "Taken for memory and mood, a racetam that was trialled for post-stroke apathy and depression.",
      gives: [
        ["Reversed induced amnesia in rodent models", "animal"],
        ["Better apathy scores on one dose than on another dose or placebo in post-stroke depression", "human rct"]
      ],
      wont: [
        "It did not clearly treat post-stroke depression: response was over 70% in both the drug and placebo groups.",
        "It did not beat placebo for post-stroke apathy in a second trial at 12 weeks.",
        "It has not been cleared of toxicity concerns: kidney and testicular effects were reported in dogs at high doses."
      ]
    },
    "prl-8-53": {
      use: "Taken for memory, though it has been tested in people once, in 1978.",
      gives: [
        ["Clearly better recall of a word list at 24 hours and one week after a single dose in healthy volunteers", "human rct"]
      ],
      wont: [
        "It has not been replicated: the one study was run by the compound's inventor and no one has independently confirmed it.",
        "Nothing is known about repeated use: there is no safety data beyond a single-dose study.",
        "It is not a checked product: purity and identity of bulk powder are unverified."
      ]
    },
    "9-me-bc": {
      use: "Taken by people hoping to protect or grow dopamine neurons, though it has no human data.",
      gives: [
        ["More dopamine neurons in cell cultures", "in vitro"],
        ["Partly restored dopamine function in rodent toxin models of Parkinson's disease", "animal"],
        ["Better spatial learning in rats", "animal"]
      ],
      wont: [
        "It has not been tested in people: there are no human data of any kind.",
        "It is not shown to be free of neurotoxicity: some related N-methylated β-carbolines can become toxins to dopamine neurons.",
        "It does not mix safely with serotonergic drugs: it inhibits monoamine oxidase in vitro, which raises an interaction risk."
      ]
    },
    "nsi-189": {
      use: "Taken for mood and memory, an experimental drug that was tested for depression.",
      gives: [
        ["New neuron growth and a larger hippocampus in mice", "animal"],
        ["Better depression and cognition scores than placebo in a small, exploratory phase 1b trial", "human rct"]
      ],
      wont: [
        "It did not beat placebo on the main depression scale in phase 2.",
        "Nothing is known about long-term safety: there are no data beyond trials of up to 12 weeks.",
        "It is not a checked product: purity and identity of bulk powder are unverified."
      ]
    },
    "coluracetam": {
      use: "Taken for memory, though no human study has been published.",
      gives: [
        ["Raised choline uptake and eased memory deficits in rats with a toxin-induced cholinergic deficit", "animal"],
        ["Better water-maze performance after eight days of dosing in rats", "animal"]
      ],
      wont: [
        "It has not been tested in people: no published human study could be found.",
        "It did not raise choline uptake in normal rats, only in rats with a deficit.",
        "It is not neutral on blood sugar in rats: injected into the brain, it raised plasma glucose."
      ]
    },
    "fasoracetam": {
      use: "Taken for memory and focus, a racetam whose main human test was a small ADHD study.",
      gives: [
        ["Better ADHD global impression and severity scores in adolescents, in an open-label study with no comparison group", "human obs"],
        ["Reversed memory disruption from scopolamine, lesions and baclofen in rats", "animal"]
      ],
      wont: [
        "It has not been tested against placebo: its ADHD result comes from an open-label study.",
        "Its safety in people is thin: data are limited to a single-dose study in healthy men and one small ADHD study.",
        "It does not clear the same way in everyone: older men had lower clearance and higher blood levels, mainly because the kidneys cleared less."
      ]
    },
    "sunifiram": {
      use: "Taken for memory and focus, a lab compound that has never had a published human trial.",
      gives: [
        ["Prevented scopolamine-induced amnesia in mice and memory impairment in rats", "animal"],
        ["Stronger long-term potentiation in hippocampal slices", "in vitro"]
      ],
      wont: [
        "It has not been tested in people: there is no human trial and no published long-term toxicity data.",
        "It did not improve a depression-like measure in bulbectomized mice.",
        "It is not a checked product: purity and identity of bulk powder are unverified."
      ]
    },
    "unifiram": {
      use: "Taken for memory and focus, a sister compound to sunifiram with no published human study.",
      gives: [
        ["Reversed amnesia caused by an AMPA-receptor blocker in mice, without impairing motor coordination", "animal"],
        ["Raised acetylcholine release in rat brain", "animal"]
      ],
      wont: [
        "It has not been tested in people: there is no human trial and no published long-term toxicity data.",
        "It is not a checked product: purity and identity of bulk powder are unverified."
      ]
    },
    "rgpu-95": {
      use: "Taken for anxiety and mood, though it has only been studied once, in rats.",
      gives: [
        ["Less anxiety-like and depression-like behavior in rats than phenylpiracetam, with effects larger in males", "animal"]
      ],
      wont: [
        "It has not been tested in people: there are no human data of any kind.",
        "It was less anxiolytic than diazepam in the one rat study.",
        "It is not a checked product: purity and identity of bulk powder are unverified."
      ]
    },
    "flmodafinil": {
      use: "Taken for wakefulness and focus, a modafinil analog sold through online shops.",
      gives: [
        ["Broken down into two metabolites seen in urine and blood after a single dose in six volunteers", "human obs"]
      ],
      wont: [
        "It has not been tested for effect or safety: no efficacy or safety trial has been published.",
        "It is not allowed in sport: WADA prohibits it in competition, and it stays detectable for a relatively long time.",
        "It is not a checked product: identity and purity are unverified."
      ]
    },
    "cyclazodone": {
      use: "Taken as a stimulant, though almost nothing has been published on it.",
      gives: [],
      wont: [
        "It has not been tested in people: there is no published human safety data.",
        "It is not cleared of the liver risk of its relative: pemoline caused fatal liver failure and was withdrawn, and whether cyclazodone shares this is unknown.",
        "Interactions with other drugs cannot be ruled out: its N-methyl derivative is broken down mainly by CYP2A6 in lab tests."
      ]
    },
    "thozalinone": {
      use: "Taken as a stimulant, a compound last studied in the 1960s and 1970s.",
      gives: [
        ["Acted as a dopaminergic stimulant in animals", "animal"]
      ],
      wont: [
        "It has no usable safety data: the old human studies have no accessible results.",
        "It is not cleared of the liver risk of its relative: pemoline caused fatal liver failure, and no liver finding specific to thozalinone was found."
      ]
    },
    "bpap": {
      use: "Taken as an experimental brain enhancer, though all its evidence is from rodents.",
      gives: [
        ["More impulse-driven release of noradrenaline, dopamine and serotonin in rat brain", "animal"],
        ["Longer life in rats given it three times weekly", "animal"],
        ["Less cell loss after oxygen deprivation in cultured cells", "in vitro"]
      ],
      wont: [
        "It has not been tested in people: there are no human data of any kind.",
        "It does not work at any higher dose: effects follow a two-peaked curve, and a dose 100 times higher had no effect.",
        "It has not been confirmed independently: the longevity, tumor and cognition findings come from the originating group and collaborators."
      ]
    },
    "ce-123": {
      use: "Taken for focus and motivation, a modafinil analog tested only in rats.",
      gives: [
        ["Better memory and cognitive flexibility in rats", "animal"],
        ["Higher dopamine in the rat prefrontal cortex, and more motivation in aged rats", "animal"]
      ],
      wont: [
        "It has not been tested in people: there are no human data of any kind.",
        "It did not change attention or spatial learning in aged rats.",
        "It is not free of impulsivity in animals: impulsivity rose mildly in aged rats."
      ]
    },
    "kw-6356": {
      use: "Studied for Parkinson's disease motor symptoms, and not taken as a cognitive enhancer.",
      gives: [
        ["Larger falls in motor scores than placebo over 12 weeks in early untreated Parkinson's disease", "human rct"],
        ["Reversed motor disability in a marmoset model of Parkinson's", "animal"]
      ],
      wont: [
        "It is not a cognitive enhancer and is not approved.",
        "Nothing is known about long-term safety: only short trials are published.",
        "It is not free of movement side effects with levodopa: in marmosets, it increased dyskinesia alongside low-dose L-DOPA."
      ]
    },
    "tranylcypromine": {
      use: "Prescribed for depression that has not responded to other antidepressants, and taken outside a prescription as a nootropic.",
      gives: [
        ["Beat placebo in 4 controlled depression studies and matched other antidepressants in 10", "human rct"],
        ["Response matched phenelzine, at 44% against 47%", "human rct"]
      ],
      wont: [
        "It is not approved as a nootropic.",
        "It does not forgive food or drug mistakes: high-tyramine food or certain drugs can cause a hypertensive crisis, during treatment and after stopping.",
        "It does not wear off quickly: MAO inhibition can last up to 10 days after the last dose.",
        "It did not beat a drug combination in STAR*D: it gave less symptom reduction and more dropouts because of intolerance."
      ]
    },
    "alpha-gpc": {
      use: "Taken to support memory and focus, and prescribed in some countries for cognitive decline in older adults.",
      gives: [
        ["Better ADAS-Cog scores than placebo in mild to moderate Alzheimer's dementia and in amnestic mild cognitive impairment", "human rct"],
        ["Acts as a precursor of acetylcholine, the basis for using it in memory loss", "established"]
      ],
      wont: [
        "It is not free of stroke concern: in a Korean cohort of about 12 million adults, prescription was linked to more strokes, rising with more use.",
        "It has not been shown to prevent decline in healthy people: the trials were in dementia and mild cognitive impairment."
      ]
    },
    "bemethyl": {
      use: "Taken in Russia to raise physical and mental work capacity under stress.",
      gives: [
        ["Better tracking and fewer errors in operators in a simulated spaceflight and a 56-hour work study, compared with controls", "human obs"],
        ["More liver cytochrome P-450 enzymes in rats", "animal"]
      ],
      wont: [
        "It has no modern human safety trial: the old Russian-language reports do not give a full account of side effects.",
        "It may change the effect of other medicines: it induced liver enzymes in rats, though this was not shown in people.",
        "It is not free of anti-doping attention: it has been on the WADA monitoring program since 2018."
      ]
    },
    "nooglutyl": {
      use: "Taken as a Russian nootropic for memory, though no human trial was found.",
      gives: [
        ["Better memory retrieval and less anxiety in aged mice", "animal"],
        ["Prevented learning and memory problems in rats exposed to low oxygen before birth", "animal"]
      ],
      wont: [
        "It has not been tested in people: no human data of any kind were found."
      ]
    },
    "gb-115": {
      use: "Taken for anxiety, a Russian dipeptide that is not an approved drug.",
      gives: [
        ["Lower anxiety scores in 31 adults with generalized anxiety disorder, in one small study with no comparison group", "human obs"],
        ["Less anxiety-like behavior in rats and mice, with no tolerance or withdrawal signs over 30 days in rats", "animal"]
      ],
      wont: [
        "It has not been tested against placebo: the human data are one small, uncontrolled 21-day study.",
        "It is not shown to be free of dependence in people: the lack of withdrawal was seen in rats only.",
        "It is not an approved drug."
      ]
    },
    "neboglamine": {
      use: "Not taken in practice: it is an experimental drug studied for schizophrenia and memory.",
      gives: [
        ["Blocked drug-induced hyperactivity in rats, an antipsychotic-like effect", "animal"]
      ],
      wont: [
        "It has not been tested in people: no human trial results were found.",
        "Nothing is known about its safety in humans."
      ]
    },
    "isrib": {
      use: "Taken by people experimenting with memory and brain-aging, though it is a lab compound.",
      gives: [
        ["Better spatial and fear-associated learning in healthy mice", "animal"],
        ["Reversed memory loss after brain injury and in old mice", "animal"]
      ],
      wont: [
        "It has not been tested in people: there is no published human data of any kind.",
        "It switches off a pathway that protects cells under stress: that could be harmful in some settings."
      ]
    },
    "j-147": {
      use: "Taken by people experimenting with memory and brain-aging, though it is an investigational compound.",
      gives: [
        ["Rescued memory deficits in very old Alzheimer's model mice, with higher NGF and BDNF", "animal"],
        ["Matched donepezil on short-term memory in a drug-induced amnesia model in mice", "animal"]
      ],
      wont: [
        "It has not been shown to work in people: a phase 1 safety trial is registered, but no results are published.",
        "Nothing is known about its long-term safety in humans."
      ]
    },
    "cms-121": {
      use: "Taken by people experimenting with memory and brain protection, though it is an investigational compound.",
      gives: [
        ["Maintained cognitive function in several Alzheimer's mouse models", "animal"],
        ["Slowed motor decline and raised median lifespan in two Huntington's mouse models", "animal"]
      ],
      wont: [
        "It has not been shown to work in people: the only human data are an unreviewed preprint.",
        "It has no peer-reviewed human safety data."
      ]
    },
    "acd856": {
      use: "Taken by people experimenting with memory and mood, though it is an investigational compound.",
      gives: [
        ["Well tolerated in two phase 1 studies in healthy people, with no serious adverse events", "human rct"],
        ["A single dose restored cognition in 18-month-old mice to the level of young mice", "animal"]
      ],
      wont: [
        "It has not been shown to give any benefit in people: it has not been tested in patients.",
        "Nothing is known about use beyond 7 days of dosing in healthy volunteers."
      ]
    },
    "adrafinil": {
      use: "Taken for wakefulness and focus: the body converts it to modafinil.",
      gives: [
        ["Metabolised mainly to modafinil, which is thought to do the work", "human obs"],
        ["Raised motor activity in mice and locomotion in aged dogs", "animal"]
      ],
      wont: [
        "It has not been tested in a controlled human trial: none has been published.",
        "It is not a medicine anywhere now: the French regulator judged its benefit-risk balance unfavourable in 2011.",
        "It is banned in sport: WADA prohibits it in competition, and modafinil is tested for too."
      ]
    },
    "tak-653": {
      use: "Taken by people experimenting with mood and mental energy, though it is still in clinical development for depression.",
      gives: [
        ["Beat placebo on a depression scale at day 28 and day 56 for one dose in a phase 2 trial of osavampator (SAVITRI)", "human rct"],
        ["Raised motor cortex excitability in healthy volunteers, showing it reaches its target in the human brain", "human rct"],
        ["Rapid antidepressant-like effects in rodents", "animal"]
      ],
      wont: [
        "The other dose tested in the depression trial did not clearly beat placebo: it showed only a non-significant trend.",
        "Nothing is known about long-term safety in people.",
        "It does not come as a checked product: research-chemical material is unregulated."
      ]
    },
    "noopept": {
      use: "Taken for memory and focus. It is a prescription drug in Russia.",
      gives: [
        ["Better memory-test scores and verbal fluency after 2 months in stroke patients with mild cognitive impairment, compared with controls in a Russian study", "human obs"],
        ["Higher BDNF and NGF expression in the rat hippocampus", "animal"]
      ],
      wont: [
        "It has not been shown to work in a randomized trial: the human evidence is observational.",
        "It does not come as a checked product: supplies sold as research chemicals have unverified identity and dose."
      ]
    },
    "bromantane": {
      use: "Taken for fatigue and low motivation. It is a prescription drug in Russia.",
      gives: [
        ["High response rates for fatigue-type disorders in a Russian multicentre study with no control group", "human obs"],
        ["Reduced anxiety and fatigue in Russian clinical studies", "human obs"],
        ["Higher dopamine production through more tyrosine hydroxylase in animals", "animal"]
      ],
      wont: [
        "It has not been shown to beat placebo for fatigue: the large study had no control group.",
        "It is banned in sport: WADA prohibits it.",
        "It can cause insomnia if taken late."
      ]
    },
    "cerebroprotein-hydrolysate": {
      use: "Given by injection after stroke and for dementia in parts of Europe, Russia and Asia.",
      gives: [
        ["Better pooled cognitive scores in vascular dementia, though the Cochrane review graded the certainty very low", "human rct"]
      ],
      wont: [
        "It does not reduce death after stroke, and probably does not improve recovery: the Cochrane review found no clear benefit.",
        "It may cause more non-fatal serious adverse events after stroke.",
        "It cannot be taken by mouth: it needs injection or infusion, and allergic reactions are possible."
      ]
    },
    "emoxypine": {
      use: "Taken for anxiety, stroke recovery and alcohol withdrawal. It is a prescription drug in Russia.",
      gives: [
        ["Lower disability and stroke scores at the end of treatment in a stroke trial (EPICA), with similar side effects to the comparison group", "human rct"],
        ["Reduced lipid peroxidation in animals", "animal"]
      ],
      wont: [
        "It has no trial on record for anxiety or alcohol withdrawal: its one trial is in stroke.",
        "It does not come as a checked product: supplies sold as research chemicals have unverified identity and dose."
      ]
    },
    "fladrafinil": {
      use: "Taken for wakefulness and focus, as a relative of modafinil.",
      gives: [
        ["Wake-promoting in animals, and may be partly a prodrug like adrafinil", "animal"]
      ],
      wont: [
        "It has not been tested for safety or benefit in people: the only human data come from an anti-doping excretion study.",
        "It is banned in sport: WADA prohibits it in competition.",
        "It does not come as a checked product: identity and dose are unverified."
      ]
    },
    "adamax": {
      use: "Sold as a modified version of Semax.",
      wont: [
        "It has no published research: its mechanism is presumed to match Semax, but has not been studied.",
        "It has no standard structure: what is sold under the name is not characterized.",
        "Nothing is known about its safety in people."
      ]
    },
    "p-21": {
      use: "Taken by people experimenting with memory and brain-aging, though it is a lab compound.",
      gives: [
        ["More hippocampal neurogenesis and synaptic markers in mice", "animal"],
        ["Fewer cognitive deficits and less tau pathology in Alzheimer's mouse models", "animal"]
      ],
      wont: [
        "It has not been tested in people: there are no human studies.",
        "It does not come as a checked product: identity and dose are unverified."
      ]
    },
    "pe-22-28": {
      use: "Taken by people experimenting with mood, though it is a lab peptide.",
      gives: [
        ["Fast antidepressant-like effects in mice", "animal"],
        ["More hippocampal neurogenesis within days in mice", "animal"]
      ],
      wont: [
        "It has not been tested in people: there are no human studies.",
        "It does not come as a checked product: identity and dose are unverified."
      ]
    },
    "nemifitide": {
      use: "Taken by people experimenting with mood, though it is a former antidepressant candidate.",
      gives: [
        ["In a pilot depression trial, patients with higher blood levels improved more than placebo", "human rct"]
      ],
      wont: [
        "It has not been shown to beat placebo across the whole trial group: the published report does not give a positive overall result.",
        "It is not a medicine: development stopped after mixed phase 2 results.",
        "It does not come as a checked product: identity and dose are unverified."
      ]
    },
    "dnsp-11": {
      use: "Taken by people experimenting with brain protection, though it is a lab peptide.",
      gives: [
        ["Higher dopamine function and protected neurons in rodent Parkinson's models", "animal"]
      ],
      wont: [
        "It has not been tested in people: there are no human studies.",
        "It does not come as a checked product: identity and dose are unverified."
      ]
    },
    "fgl": {
      use: "Taken by people experimenting with memory, though it is a lab peptide.",
      gives: [
        ["Better memory and less inflammation in rodent models", "animal"],
        ["Well tolerated in one single-dose study in 24 healthy men: brief nasal burning and watery eyes were the only drug-related events", "human obs"]
      ],
      wont: [
        "It has not been shown to improve memory in people: human data are limited to one phase 1 safety study.",
        "It does not come as a checked product: identity and dose are unverified."
      ]
    },
    "epobis": {
      use: "Taken by people experimenting with nerve protection, though it is a lab peptide.",
      gives: [
        ["Neuroprotective and anti-inflammatory in rodent models, without raising red blood cells", "animal"]
      ],
      wont: [
        "It has not been tested in people: it has only been studied in animals.",
        "It does not come as a checked product: identity and dose are unverified."
      ]
    },
    "taltirelin": {
      use: "Approved in Japan for spinocerebellar degeneration.",
      gives: [
        ["Slightly better ataxia scores than placebo over 24 weeks in spinocerebellar degeneration, with gains in stance and speech", "human rct"],
        ["Acts on the brain's TRH receptor, raising acetylcholine and dopamine release", "established"]
      ],
      wont: [
        "It has not been shown to improve most other outcomes: no other secondary outcome differed from placebo at 24 weeks in the Korean trial.",
        "It can raise TSH, though less than TRH does.",
        "It does not come as a checked product: supplies sold as research chemicals have unverified identity and dose."
      ]
    },
    "gabapentin": {
      use: "Prescribed for nerve pain after shingles and in diabetes, and as an add-on for seizures. Often taken off-label for anxiety, sleep and restless legs.",
      gives: [
        ["Pain at least halved in about 32% with shingles pain and 38% with diabetic nerve pain, against 17% and 21% on placebo", "human rct"],
        ["More deep sleep, and less time awake after falling asleep", "human rct"],
        ["Fewer heavy drinking days in alcohol dependence, mainly in people who came in with withdrawal symptoms", "human rct"]
      ],
      wont: [
        "It is not a GABA drug, despite the name: it does not touch GABA receptors, so it is not a stand-in for phenibut or baclofen.",
        "It is not safe to stop suddenly: seizures, insomnia, nausea and anxiety have followed, even after a slow taper.",
        "It is not safe with opioids or other sedatives: the combination has caused fatal breathing failure.",
        "It does not keep working proportionally as the dose rises: absorption saturates, so much of a large dose is never absorbed.",
        "It has no evidence for muscle or performance: no human study in healthy people was found."
      ]
    },
    "pregabalin": {
      use: "Prescribed for nerve pain, fibromyalgia and seizures, and in the UK and EU for generalised anxiety disorder. The US label has no anxiety indication.",
      gives: [
        ["A modest but consistent reduction in anxiety across 8 trials in 2,299 people, behind lorazepam in a head-to-head", "human rct"],
        ["Pain at least halved in about 32% with shingles pain against 13% on placebo", "human rct"],
        ["Substantial relief in 22 to 24% with fibromyalgia against 14% on placebo", "human rct"],
        ["More deep sleep in healthy volunteers, with impaired ratings the next morning", "human rct"]
      ],
      wont: [
        "It is not a mild medicine: it is a controlled substance in the US and the UK, and recreational users rated 450 mg about as likeable as 30 mg of diazepam.",
        "It is not safe to stop suddenly, and dependence can follow ordinary doses and short-term use.",
        "It is not safe with opioids or other sedatives: the combination has caused fatal breathing failure.",
        "It did not work for sciatica or HIV nerve pain: both trials were null, and the sciatica trial favoured placebo.",
        "It does not come without weight gain: about one in six gain 7% or more of their body weight."
      ]
    },
    "baclofen": {
      use: "Prescribed for muscle spasms and stiffness in multiple sclerosis and spinal cord disease. Also taken to cut down drinking, and to come off phenibut or GHB.",
      gives: [
        ["Fewer spasms and less stiffness in spinal cord disease, without more strength or better walking", "human rct"],
        ["A lower risk of relapse to drinking, by about 13% across 12 trials, though some trials, including one with 320 people, found no benefit", "human rct"],
        ["Relief from persistent hiccups after a stroke, in one trial of 30 people", "human rct"]
      ],
      wont: [
        "It is not safe to stop suddenly: hallucinations and seizures have followed.",
        "It does not suit weak kidneys: it builds up and can cause confusion or coma at ordinary doses.",
        "It is not a proven way off phenibut: there are only case reports, and one person had a seizure on it.",
        "It has not been shown to build muscle: the brief growth hormone rise after a dose is a lab finding."
      ]
    },
    "phenibut": {
      use: "Taken for anxiety and sleep. It began as a Soviet-era drug.",
      gives: [
        ["Acts on GABA-B receptors, like baclofen but weaker", "established"]
      ],
      wont: [
        "It has no trial evidence on record for anxiety or sleep: the human evidence is poison-centre and case reports.",
        "It does not stay safe with repeated use: tolerance and dependence develop quickly, and withdrawal can include psychosis and need hospital care.",
        "Overdose can depress breathing and cause coma, especially with alcohol or other depressants."
      ]
    },
    "picamilon": {
      use: "Taken for calm and for blood flow to the brain. It is a prescription drug in Russia.",
      gives: [
        ["Better memory-test scores, neurological scores and sleep over time in chronic cerebral ischemia, in a study without a placebo arm", "human obs"]
      ],
      wont: [
        "It has not been shown to deliver GABA to the brain: the evidence is limited.",
        "It has not been shown to work in a placebo-controlled trial.",
        "It is not a lawful supplement ingredient in the US, according to the FDA."
      ]
    },
    "methylene-blue": {
      use: "Approved as an antidote for methemoglobinemia, and taken outside that use for energy and cognition.",
      gives: [
        ["Better depression and anxiety scores in a trial in residual bipolar symptoms", "human rct"],
        ["More brain activity on fMRI during memory tasks, with 7% more correct responses in memory retrieval", "human rct"],
        ["Blocks MAO-A at clinically relevant doses", "established"]
      ],
      wont: [
        "It does not mix safely with antidepressants: a boxed warning covers serious or fatal serotonin syndrome with SSRIs, SNRIs, MAOIs and opioids.",
        "It can cause hemolysis in people with G6PD deficiency.",
        "It has not been shown to improve cognition in the bipolar trial: effects on cognition were not significant.",
        "It does not come as a checked product from every source: aquarium or industrial grades may contain heavy metals."
      ]
    },
    "oxytocin": {
      use: "Approved to induce labor, and taken as a nasal spray outside that use for social ease and anxiety.",
      gives: [
        ["Causes uterine contraction and milk ejection through the oxytocin receptor", "established"],
        ["A small effect on theory of mind in neurodevelopmental disorders, in a meta-analysis", "human rct"]
      ],
      wont: [
        "It has not been shown to improve social behavior reliably: in the SOARS-B autism trial, social withdrawal scores improved about the same on oxytocin and placebo.",
        "It does not clearly improve emotion recognition or empathy: a meta-analysis found no significant effect on either.",
        "At high doses it can cause low sodium, because it has an antidiuretic effect."
      ]
    },
    "dsip": {
      use: "Taken for sleep, as a peptide named for inducing deep sleep in rabbits.",
      gives: [
        ["Higher sleep efficiency and shorter time to fall asleep in one chronic insomnia trial, though the effects were weak", "human rct"]
      ],
      wont: [
        "It has not been shown to help sleep reliably: human sleep studies have been inconsistent.",
        "It does not clearly add slow-wave or REM sleep: neither changed in the Uruguay insomnia trial.",
        "It does not come as a checked product: identity and dose are unverified."
      ]
    },
    "caffeine": {
      use: "Taken for alertness and endurance. It is the most used psychoactive drug in the world.",
      gives: [
        ["Better alertness and attention", "human rct"],
        ["Better aerobic endurance, muscle strength, power and speed, with larger effects on aerobic than anaerobic exercise", "human rct"],
        ["Blocks adenosine receptors, which carry the sleep pressure that builds through the day", "established"]
      ],
      wont: [
        "It does not leave sleep alone: it disrupted sleep even when taken 6 hours before bed.",
        "It does not stop causing withdrawal: headache, tiredness and low mood follow when regular use stops.",
        "It is not safe to measure out as pure powder: concentrated powders and liquids make a dangerous overdose easy by mistake."
      ]
    },
    "growth-hormone": {
      use: "Prescribed for growth hormone deficiency and growth disorders, and taken outside a prescription for body composition and performance.",
      gives: [
        ["More lean mass and less fat in healthy adults, though much of the lean gain is water and connective tissue rather than muscle protein", "human rct"],
        ["About 2 kg more lean body mass in healthy adults across a systematic review", "human rct"]
      ],
      wont: [
        "It has not been shown to make healthy people stronger: the trials found no gain in strength or exercise capacity.",
        "It does not come without side effects: swelling, joint pain and carpal tunnel symptoms are common, and it lowers insulin sensitivity.",
        "Gray-market product is unreliable: it is often counterfeit, underdosed or degraded by poor storage."
      ]
    },
    "ghrp-2": {
      use: "Injected to raise growth hormone, mostly by people after body composition changes.",
      gives: [
        ["A strong growth hormone release after a dose, used in Japan as a diagnostic test for GH deficiency", "human rct"],
        ["About 36% more food eaten at a buffet meal in healthy men, with every participant eating more", "human rct"]
      ],
      wont: [
        "It is not selective: it also raises cortisol and prolactin, and raises hunger.",
        "Nothing is known past 5 days: no human study has dosed it for longer.",
        "It has not been shown to build muscle or burn fat in people: the trials measured hormone release, not body composition."
      ]
    },
    "ghrp-6": {
      use: "Injected to raise growth hormone and appetite, often by people trying to eat more or gain mass.",
      gives: [
        ["A dose-dependent release of growth hormone that peaked at 45 minutes and was gone by 210 minutes", "human rct"],
        ["Strong hunger shortly after dosing, the effect it is best known for", "contested"]
      ],
      wont: [
        "It has not been tested with repeated dosing in people: every published human study gave single intravenous doses.",
        "It does not release growth hormone alone: cortisol and prolactin rise too.",
        "The hunger effect has no direct controlled measurement: the closest figure is for GHRP-2, not this peptide."
      ]
    },
    "hexarelin": {
      use: "Injected to raise growth hormone, by people after the strongest response from a secretagogue.",
      gives: [
        ["About twice the growth hormone release of an equal dose of GHRH after a single intravenous dose", "human rct"],
        ["Higher heart output in people having bypass surgery after a single intravenous dose", "human rct"]
      ],
      wont: [
        "The response does not last: in a 16-week trial the growth hormone response fell by about 45%, and recovered four weeks after stopping.",
        "It did not raise IGF-1 over 16 weeks of twice-daily dosing.",
        "Whether its effect on the heart is good or harmful over time has never been tested."
      ]
    },
    "sermorelin": {
      use: "Injected to raise growth hormone, mostly by older adults after an anti-aging effect.",
      gives: [
        ["Faster growth in children with growth hormone deficiency, which is why it was once approved", "human rct"],
        ["Higher nighttime growth hormone in older adults", "human rct"]
      ],
      wont: [
        "It has not been shown to change body composition in older adults beyond skin thickness and, in men only, lean mass.",
        "Its IGF-1 rise does not last: in one study it drifted back toward baseline by 16 weeks.",
        "It is no longer an approved product: present-day material comes from compounding pharmacies."
      ]
    },
    "igf-1-lr3": {
      use: "Injected by people after muscle growth, as a longer-lasting form of IGF-1 made for cell culture.",
      gives: [
        ["Strong IGF-1 receptor activation in the lab, with little neutralization by binding proteins", "in vitro"]
      ],
      wont: [
        "It has not been tested in people: the human data come from the approved natural IGF-1, not this analog.",
        "It does not reliably spare muscle: in food-restricted rats it did not conserve muscle protein, and in adult rats it raised protein breakdown.",
        "It is not safe on blood sugar: it can cause dangerous low blood sugar."
      ]
    },
    "igf-1-des": {
      use: "Injected before training by people after muscle growth, as a short, potent form of IGF-1.",
      gives: [
        ["About 10 times the potency of IGF-1 in some cell assays, because binding proteins do not hold it back", "in vitro"]
      ],
      wont: [
        "Nothing is known about it in people: no human has been given it in any published study.",
        "It does not come as a verified product: it is a research reagent with unchecked identity and dose.",
        "It can cause low blood sugar, which is the most immediate hazard."
      ]
    },
    "mgf": {
      use: "Injected by people after muscle repair and growth, based on a peptide from a muscle-made form of IGF-1.",
      gives: [
        ["Muscle stem cell activation, reported in early studies and not confirmed by independent work", "contested"]
      ],
      wont: [
        "It has not been shown to do anything: an independent replication found the synthetic peptide inactive in muscle cell and heart cell assays, while mature IGF-1 worked.",
        "Nothing is known about it in people: there are no human data.",
        "It does not come as a verified product: its identity is unconfirmed."
      ]
    },
    "hgh-frag-176-191": {
      use: "Injected, often before fasted exercise, by people trying to lose fat.",
      gives: [
        ["Faster fat breakdown in obese rodents, without a rise in IGF-1", "animal"]
      ],
      wont: [
        "It has not been shown to cause weight loss: its close relative AOD-9604 failed its phase 2b weight-loss trial.",
        "The plain fragment has never been given to people in a published study.",
        "It does not come as a regulated product: it is sold as a research peptide."
      ]
    },
    "mod-grf-1-29": {
      use: "Injected to raise growth hormone, usually alongside a growth hormone releasing peptide.",
      gives: [
        ["Growth hormone release from the pituitary in animals, as native GHRH does", "animal"]
      ],
      wont: [
        "It has not been given to people in any published study.",
        "It does not last as long as CJC-1295: without the DAC group it lacks the multi-day half-life.",
        "It does not come as a verified product: identity, purity and sterility are unchecked."
      ]
    },
    "mk-777": {
      use: "Taken by mouth to raise growth hormone, sold as an analog of capromorelin.",
      gives: [
        ["Higher GH, IGF-1 and lean mass over a year in older adults, shown for capromorelin and not for this product", "human rct"]
      ],
      wont: [
        "It is not a known compound: no study, structure or registry entry exists for MK-777, so what is in the capsule is unverified.",
        "Capromorelin is not neutral on blood sugar: it caused small rises in fasting glucose, HbA1c and insulin resistance.",
        "It does not come as a regulated product: purity and sterility are unchecked."
      ]
    },
    "gw501516": {
      use: "Taken to burn more fat and raise endurance, though it is banned in sport and was abandoned as a drug.",
      gives: [
        ["Lower triglycerides, LDL and liver fat, and higher HDL, in small human studies", "human rct"],
        ["Greater running endurance in mice when combined with exercise", "animal"]
      ],
      wont: [
        "It is not safe over time: it caused cancers in multiple organs in two-year rodent studies, which ended its development.",
        "It has not been shown to build endurance in people: the endurance results are from mice.",
        "It does not come as a verified product: identity, purity and dose are unchecked."
      ]
    },
    "slu-pp-332": {
      use: "Taken as an exercise mimetic, to gain endurance and lose fat without training.",
      gives: [
        ["More running endurance and more oxidative muscle fibers in mice", "animal"],
        ["Less fat mass and better insulin sensitivity in obese mice", "animal"]
      ],
      wont: [
        "It has never been tested in people: there are no human safety or pharmacokinetic data.",
        "It has not been shown to be absorbed by mouth: the animal studies used injection.",
        "It does not come as a verified product: identity, purity and dose are unchecked."
      ]
    },
    "bam15": {
      use: "Taken by people trying to lose fat, as a mitochondrial uncoupler.",
      gives: [
        ["Reversal of diet-induced obesity and insulin resistance in mice, with no drop in food intake or lean mass", "animal"],
        ["Cells burning more fuel for the same energy in the lab", "in vitro"]
      ],
      wont: [
        "It has never been tested in people: there are no human safety data, and no human dose exists.",
        "It has not been shown safe from overheating in people: uncouplers as a class can cause fatal overheating, and it was only tested for this in mice.",
        "It does not come as a verified product: identity, purity and dose are unchecked."
      ]
    },
    "atx-304": {
      use: "Taken by mouth to lower blood sugar and improve metabolic health, by people drawn to AMPK activators.",
      gives: [
        ["Lower fasting glucose, lower blood pressure and better small-vessel blood flow than placebo, in type 2 diabetes on metformin", "human rct"],
        ["Better glucose uptake and insulin sensitivity in diabetic mice", "animal"]
      ],
      wont: [
        "It has not been tested beyond 28 days, in one early trial of people with type 2 diabetes.",
        "Its effect on the heart is unknown: activating AMPK throughout the body could affect it.",
        "It does not come as a verified product: identity, purity and dose are unchecked."
      ]
    },
    "mazdutide": {
      use: "Prescribed in China for weight management, and taken outside a prescription mainly for fat loss.",
      gives: [
        ["Roughly 11% to 14% average weight loss, well above placebo (GLORY-1)", "human rct"],
        ["Lower HbA1c and weight in type 2 diabetes, against placebo", "human rct"]
      ],
      wont: [
        "It is not free of side effects: nausea, diarrhea and vomiting were the most common, and heart rate rose modestly.",
        "Its extra glucagon effect on energy use and liver fat is a proposal: the record does not show it was measured."
      ]
    },
    "survodutide": {
      use: "Taken for fat loss ahead of any approval. It is in phase 3 trials for obesity and fatty liver disease.",
      gives: [
        ["12.2% to 13.0% average weight loss against 5.4% on placebo (SYNCHRONIZE-1)", "human rct"],
        ["A drop of at least 30% in liver fat in 84.2% of people against 24.3% on placebo (SYNCHRONIZE-MASLD)", "human rct"]
      ],
      wont: [
        "It is not an approved medicine: it is still in phase 3 trials.",
        "It is hard on the gut: stomach effects affected 80.9% and 89.7% of people at the two doses, against 47.9% on placebo.",
        "It raises heart rate."
      ]
    },
    "orforglipron": {
      use: "Taken by mouth for fat loss ahead of any approval. It is a daily pill in phase 3 trials.",
      gives: [
        ["7.5% to 11.2% average weight loss across doses, against 2.1% on placebo (ATTAIN-1)", "human rct"],
        ["Lower HbA1c and weight than placebo in type 2 diabetes (ACHIEVE-1)", "human rct"]
      ],
      wont: [
        "It is not an approved medicine: it is still in phase 3 trials.",
        "Nothing is known about long-term safety: outcome trials are ongoing.",
        "It is not easy on the gut: more people stopped for side effects than on placebo."
      ]
    },
    "aicar": {
      use: "Taken by people after endurance and fat loss, based on a famous mouse study.",
      gives: [
        ["More running endurance in sedentary mice", "animal"],
        ["More glucose uptake in muscle in healthy men, confirming the mechanism works in human muscle", "human rct"]
      ],
      wont: [
        "It did not help in the one large human trial: RED-CABG, in heart bypass surgery, was stopped for futility.",
        "It has not been shown to work by mouth: every human study used intravenous infusion.",
        "It is banned in sport and raises uric acid."
      ]
    },
    "sr-9009": {
      use: "Taken by people after endurance and fat loss, or to shift a sleep schedule, as a circadian-clock modulator.",
      gives: [
        ["More energy expenditure and endurance in mice", "animal"]
      ],
      wont: [
        "It has never been tested in people: there are no human data.",
        "It is poorly absorbed by mouth, so oral products likely deliver little.",
        "Some of its effects did not need its supposed target: they persisted in cells lacking Rev-erb."
      ]
    },
    "metformin": {
      use: "Prescribed first for type 2 diabetes, and taken outside a prescription by people interested in anti-aging.",
      gives: [
        ["31% fewer cases of diabetes than placebo in people with prediabetes (Diabetes Prevention Program)", "human rct"],
        ["Lower liver glucose output, the way it treats diabetes", "established"]
      ],
      wont: [
        "It has not been shown to slow aging: the trial meant to test this has not reported.",
        "It may blunt training: in older adults it reduced gains in muscle mass in one trial, and gains in insulin sensitivity and fitness in another.",
        "It does not come without costs: long-term use lowers vitamin B12, and it often upsets the gut."
      ]
    },
    "berberine": {
      use: "Taken as a supplement to lower blood sugar and cholesterol, and sometimes for weight loss.",
      gives: [
        ["Modest falls in HbA1c, fasting glucose, triglycerides and LDL in type 2 diabetes, pooled across small trials", "human rct"],
        ["Blood sugar lowering similar to metformin in one trial of newly diagnosed type 2 diabetes", "human rct"]
      ],
      wont: [
        "It is not a weight loss drug: the nickname \"nature's Ozempic\" overstates its effect on weight.",
        "It is not safe alongside many drugs: it inhibits CYP2D6, CYP3A4 and P-glycoprotein, which raises their levels.",
        "Nothing is known about long-term use: most trials ran 1 to 3 months."
      ]
    },
    "liraglutide": {
      use: "Prescribed for type 2 diabetes and weight loss, and taken outside a prescription mainly for fat loss.",
      gives: [
        ["8.4 kg average weight loss against 2.8 kg on placebo (SCALE)", "human rct"],
        ["Fewer cardiovascular events in type 2 diabetes: 13.0% against 14.9% (LEADER)", "human rct"],
        ["Diabetes diagnosed in 2% against 6% over three years in people with prediabetes", "human rct"]
      ],
      wont: [
        "It does not match the weekly drugs: it produces less weight loss than semaglutide or tirzepatide.",
        "It does not keep the weight off once stopped: in adolescents, BMI rose faster in the liraglutide group after stopping.",
        "It is not easy on the gut: nausea, diarrhea and vomiting are the most common effects, and gallstones were more frequent than on placebo."
      ]
    },
    "sana": {
      use: "Taken by people trying to lose fat through a heat-producing pathway that does not uncouple mitochondria.",
      gives: [
        ["More energy expenditure in mouse fat, and less weight gain and liver fat in mice on a high-fat diet", "animal"],
        ["About 3% weight loss over 15 days in overweight adults in a phase 1 safety trial, against no significant change on placebo", "human rct"]
      ],
      wont: [
        "It is not safe at higher single doses: the highest tested caused reversible kidney tubular damage, and dose escalation was stopped there.",
        "Nothing is known past 15 days of use.",
        "It has not been tested for weight loss as a goal: its only human study was a phase 1 safety trial."
      ]
    },
    "1-3-dmaa": {
      use: "Taken in pre-workout and fat burner products as a stimulant.",
      gives: [
        ["Raised norepinephrine signaling, which drives its stimulant and blood-pressure effects", "in vitro"],
        ["Narrowed blood vessels, which was the basis of its original use as a nasal decongestant", "established"]
      ],
      wont: [
        "It has not been shown to cause meaningful fat loss: there is no controlled evidence for it.",
        "It is not legal in US supplements: the FDA considers it illegal after reports of strokes, heart problems and deaths.",
        "It does not come as a clean product: supplements containing it were repeatedly found to hold other undeclared stimulants."
      ]
    },
    "1-4-dmaa": {
      use: "Found in supplements that appeared after 1,3-DMAA was banned, sold as a stimulant.",
      wont: [
        "Nothing is known about its safety in people: it has never been studied in humans.",
        "It is not a lawful dietary ingredient in the US, and it was never approved for human consumption.",
        "Its effects are only assumed to resemble 1,3-DMAA: its action on norepinephrine signaling has not been measured."
      ]
    },
    "clenbuterol": {
      use: "Taken for fat loss, though it is approved as an asthma drug in some countries.",
      gives: [
        ["More muscle and less fat in cattle, pigs and rodents, which is the basis for its use for fat loss", "animal"],
        ["Better insulin-stimulated glucose uptake in muscle and glucose disposal in short trials in people", "human rct"]
      ],
      wont: [
        "It has not been shown to cause fat loss in people: the controlled human trials measured glucose uptake, not fat, and ran 2 to 4 weeks.",
        "Its effects fade with continuous use: β2 receptors downregulate.",
        "It is not free of serious downsides: it raises heart rate and blood pressure and can drive blood potassium dangerously low."
      ]
    },
    "albuterol": {
      use: "The standard asthma rescue inhaler, sometimes taken by mouth as a milder, shorter-acting substitute for clenbuterol.",
      gives: [
        ["Higher resting energy expenditure and fat oxidation for a short time, with only a small effect on body fat over time", "human rct"],
        ["More lean mass than placebo during resistance training with high oral doses (1.8 kg more)", "human rct"]
      ],
      wont: [
        "It has not been shown to help fat loss in healthy people: the evidence is weak.",
        "It does not help endurance: high-dose oral use blocked the fitness gain from training and reduced muscle oxidative capacity.",
        "It is not clear it is safe for the heart at high oral doses: echocardiography showed thicker heart walls after 11 weeks, though cardiac MRI showed no difference."
      ]
    },
    "mirabegron": {
      use: "Prescribed for overactive bladder, and taken outside a prescription to switch on brown fat for fat loss.",
      gives: [
        ["Activated brown fat and raised resting energy expenditure in adults", "human rct"],
        ["More brown fat, higher HDL and better insulin sensitivity after four weeks in women", "human rct"]
      ],
      wont: [
        "It has not been shown to cause weight loss: body weight did not change significantly in the chronic trial.",
        "It does not act without cost to the heart: it raises blood pressure and heart rate, more so at the doses used in brown fat studies.",
        "The brown fat doses are not the approved ones: they are two to four times the approved maximum."
      ]
    },
    "gc-1": {
      use: "Taken by people who want thyroid hormone's fat-burning and cholesterol-lowering effects without its strain on the heart.",
      gives: [
        ["Lower LDL cholesterol in phase 1 studies", "human rct"],
        ["Higher energy expenditure and less fat in rodents, without the heart effects of T3 at matched doses", "animal"]
      ],
      wont: [
        "Nothing is known about its effects in people for fat loss: no human trial of GC-1 has been published.",
        "It does not leave your own thyroid alone: it suppresses TSH and the body's own thyroid hormone production.",
        "It is not purely liver-selective: heart and bone effects through THR-α become possible at high doses.",
        "It does not come as a checked product: research-chemical material is unregulated."
      ]
    },
    "resmetirom": {
      use: "Prescribed for fatty liver disease with liver scarring. It is not taken for weight loss.",
      gives: [
        ["Resolved NASH without worsening fibrosis in about 26% and 30% of the two dose groups against about 10% on placebo (MAESTRO-NASH)", "human rct"],
        ["Lower LDL cholesterol, through more liver fat breakdown and LDL clearance", "human rct"]
      ],
      wont: [
        "It does not help with weight: it has no meaningful effect on body weight.",
        "It does not come without side effects: diarrhea and nausea are the most common, mostly early in treatment.",
        "It does not mix freely with other drugs: it interacts with statins and CYP2C8 inhibitors such as gemfibrozil."
      ]
    },
    "t3": {
      use: "Prescribed for hypothyroidism, and taken off-label for fat loss because it raises metabolic rate.",
      gives: [
        ["Higher resting energy expenditure, though much of the extra weight lost in people with normal thyroid function is lean mass", "human rct"]
      ],
      wont: [
        "It is not meant for weight loss: its label carries a boxed warning against use for obesity or weight loss.",
        "It does not spare muscle: excess thyroid hormone breaks down muscle protein and speeds bone loss.",
        "It does not leave your own thyroid alone: it suppresses the body's own production, and recovery after stopping can take weeks.",
        "It does not spare the heart: it can cause rapid heart rate, palpitations and atrial fibrillation."
      ]
    },
    "dnp": {
      use: "Taken for rapid fat loss, although it is an industrial chemical banned for human use in 1938.",
      gives: [
        ["Rapid weight loss in 1930s clinical use, alongside serious toxicity", "human obs"],
        ["Burns food energy as heat by letting protons leak across the mitochondrial membrane", "established"]
      ],
      wont: [
        "It does not have a safe margin: fatal doses overlap with doses taken for weight loss.",
        "It has no antidote: overheating can progress to multi-organ failure and death.",
        "It has not been made safe by time: deaths continue to be reported, with 62 published deaths counted to 2011."
      ]
    },
    "yohimbine": {
      use: "Taken for fat loss, by people who want to block the receptors that brake fat breakdown.",
      gives: [
        ["More fat breakdown in the fasted state, since insulin from a meal blunts the effect", "human rct"],
        ["Body fat down from 9.3% to 7.1% in trained soccer players, with no change in muscle mass or performance", "human rct"]
      ],
      wont: [
        "It has not been shown to work in more than a few small studies: the fat loss evidence is limited.",
        "It does not work well after a meal: insulin blunts its fat-breakdown effect.",
        "It does not come without side effects: anxiety, panic and higher blood pressure and heart rate are common, and it is dangerous with MAO inhibitors and stimulants."
      ]
    },
    "ephedrine": {
      use: "Taken with caffeine for fat loss and appetite suppression, and approved as a drug.",
      gives: [
        ["About 0.9 kg per month more weight loss than placebo, across a meta-analysis of ephedra and ephedrine", "human rct"],
        ["Higher energy expenditure and lower appetite, with caffeine amplifying the effect", "human rct"]
      ],
      wont: [
        "It does not give large weight loss: the extra loss over placebo was modest.",
        "It does not come without risk: across 50 trials, psychiatric, autonomic and gastrointestinal symptoms and palpitations were 2.2 to 3.6 times as likely as on placebo.",
        "It is not allowed in ephedra supplements in the US: they were banned in 2004 after reports of strokes and heart attacks."
      ]
    },
    "aod-9604": {
      use: "Taken for fat loss as a growth hormone fragment sold by research-chemical vendors.",
      gives: [
        ["Faster fat breakdown and less fat in obese rodents", "animal"],
        ["No rise in IGF-1 and no impairment of carbohydrate metabolism, unlike intact growth hormone, across six trials", "human rct"]
      ],
      wont: [
        "It has not been shown to cause weight loss: it did not beat placebo in the phase 2b trial, and development for obesity ended.",
        "The injection sold today has not been tested: every human trial gave it orally or intravenously.",
        "It does not come as a checked product: the FDA placed it on its list of bulk substances with identified significant safety risks in 2023."
      ]
    },
    "5-amino-1mq": {
      use: "Taken for fat loss by people trying to block the enzyme NNMT, which is overactive in fat tissue in obesity.",
      gives: [
        ["Lower body weight, smaller fat cells and lower cholesterol in obese mice, with no change in food intake", "animal"]
      ],
      wont: [
        "It has never been tested in people: there are no human data of any kind, on benefit or safety.",
        "It does not have a known marker to track its effect or harm: no human has been dosed in a published study.",
        "It does not come as a checked product: it is only available as an unregulated research chemical."
      ]
    },
    "tesofensine": {
      use: "Taken for weight loss ahead of any approval. It was developed from drugs tested for Parkinson's and Alzheimer's.",
      gives: [
        ["9.2% to 10.6% average weight loss at the two higher doses, against 2.0% on diet and placebo, in a 24-week phase 2 trial (TIPO-1)", "human rct"],
        ["Weight loss mostly by reduced appetite and food intake", "human rct"]
      ],
      wont: [
        "It is not an approved medicine: it is still investigational.",
        "It does not come without side effects: heart rate rises with dose, and dry mouth, insomnia, nausea and mood changes were common.",
        "It does not come as a checked product: research-chemical material is unregulated."
      ]
    },
    "l-carnitine": {
      use: "Taken as a supplement for fat loss and exercise, and approved as a treatment for carnitine deficiency.",
      gives: [
        ["A small weight loss, mainly in older or overweight adults, in meta-analyses", "human rct"]
      ],
      wont: [
        "It has not been shown to help fat loss in healthy people: the evidence is weak.",
        "It does not keep adding to weight loss over time: the effect fell as the duration of use rose in a meta-analysis.",
        "It does not come without side effects: high oral doses cause nausea and a fishy body odor."
      ]
    },
    "anastrozole": {
      use: "Prescribed for breast cancer, and taken off-label to hold down estrogen on a testosterone or steroid cycle.",
      gives: [
        ["Lower estradiol, by about a third in older men with low testosterone", "human rct"],
        ["A higher testosterone-to-estradiol ratio in infertile men, with sperm concentration up in a small group", "human obs"]
      ],
      wont: [
        "It does not prevent or treat gynecomastia: it did not do so in two controlled trials, and tamoxifen did better.",
        "It does not protect bone: spine bone density fell on anastrozole in older men over a year.",
        "It does not stay safe when overused: too much suppression causes joint pain, low libido, low mood and a worse lipid profile."
      ]
    },
    "exemestane": {
      use: "Prescribed for breast cancer, and taken off-label to manage estrogen.",
      gives: [
        ["Lower estradiol (38% and 32% in young men) with testosterone up about 60%", "human rct"],
        ["65% fewer invasive breast cancers in women (MAP.3)", "human rct"]
      ],
      wont: [
        "It does not stop working when you stop taking it: it disables the enzyme permanently, so the effect outlasts the last dose.",
        "It does not come without risk when overused: too much suppression causes joint pain, low libido, low mood and lower bone density."
      ]
    },
    "letrozole": {
      use: "Prescribed for breast cancer and used for ovulation induction, and taken off-label to cut estrogen.",
      gives: [
        ["Estradiol down 46% in young men and 62% in older men, with testosterone up 146% and 99%", "human rct"],
        ["More live births than clomiphene for ovulation in PCOS (27.5% against 19.1%)", "human rct"]
      ],
      wont: [
        "It does not leave room for error: it suppresses estradiol by more than 95%, so crashing estrogen is easy.",
        "It does not come without side effects: low-estrogen symptoms such as joint pain, low libido and low mood arrive faster than with weaker inhibitors, and bone density falls with long use."
      ]
    },
    "tamoxifen": {
      use: "Prescribed for breast cancer, and taken off-label by men for gynecomastia and to restart natural testosterone after a cycle.",
      gives: [
        ["Gynecomastia in 10% on tamoxifen against 73% on placebo when given to prevent it from an antiandrogen", "human rct"],
        ["Higher LH, FSH and testosterone in men, by blocking estrogen feedback", "human rct"]
      ],
      wont: [
        "It does not raise free testosterone: in one trial total testosterone rose, but free testosterone did not change because SHBG rose.",
        "It does not clear established gynecomastia fully: the reduction was partial.",
        "It does not come without risk: it raises the risk of blood clots, and strong CYP2D6 inhibitors blunt it."
      ]
    },
    "raloxifene": {
      use: "Prescribed for osteoporosis, and taken off-label by men for established gynecomastia.",
      gives: [
        ["Larger reductions in pubertal gynecomastia than tamoxifen in one small retrospective study: a reduction of more than half in 86% against 41%", "human obs"],
        ["Higher LH, FSH and total testosterone in healthy older men", "human rct"]
      ],
      wont: [
        "It has not been proven for gynecomastia: the evidence is one small retrospective study.",
        "It does not come without risk: it raises the risk of blood clots, and PSA rose 17% in older men in a 3-month trial."
      ]
    },
    "enclomiphene": {
      use: "Taken by men to raise their own testosterone while keeping sperm production.",
      gives: [
        ["Testosterone raised into the normal range with sperm concentration maintained, where topical testosterone lowered it (phase 3)", "human rct"],
        ["Higher LH and FSH, and higher sperm counts in men coming off testosterone gel", "human rct"]
      ],
      wont: [
        "It is not an approved medicine: the FDA declined it and the EMA rejected it.",
        "It does not keep testosterone up after you stop: levels fell back to pretreatment values a month after stopping.",
        "It does not come without side effects: visual disturbances and mood changes are reported with clomiphene, and clot risk is a class concern."
      ]
    },
    "hcg": {
      use: "Taken during testosterone or steroid use to keep the testes producing testosterone and preserve size and fertility.",
      gives: [
        ["Intratesticular testosterone kept up alongside testosterone, in line with the hCG dose", "human rct"],
        ["Normal testosterone in all men with isolated hypogonadotropic hypogonadism, and sperm in 14 of 22", "human obs"]
      ],
      wont: [
        "It does not aid weight loss: there is no evidence for it, and the FDA has warned against this use.",
        "It does not work equally for everyone: sperm count normalized in all men whose hypogonadism began after puberty, but in only 1 of 15 whose began before.",
        "It does not come without side effects: it raises testicular estradiol, and gynecomastia can occur."
      ]
    },
    "hmg": {
      use: "Used with hCG in men to restore sperm production when hCG alone is not enough.",
      gives: [
        ["Sperm count normalized in 5 of 7 men without undescended testes when added to hCG, but only 1 of 7 with them", "human obs"],
        ["Sperm in 75% of men on gonadotropin therapy overall, with better results from hCG plus FSH", "human obs"]
      ],
      wont: [
        "It does not work quickly: the median time to any sperm was 5.5 months, and to 20 million/mL 29 months.",
        "It is not approved for men in the US: the US Menopur label covers women only.",
        "It is not cheap or simple: it is expensive and must be reconstituted and injected."
      ]
    },
    "kisspeptin": {
      use: "Studied for raising LH and testosterone through the brain's reproductive switch. It is sold by research-chemical vendors.",
      gives: [
        ["Higher LH, FSH and testosterone in men, with a plasma half-life of about 28 minutes", "human rct"],
        ["Eggs matured at every dose when used to trigger egg maturation in IVF", "human obs"]
      ],
      wont: [
        "It does not keep working under continuous use: with continuous infusion, gonadotropins fell back to placebo levels by day 5.",
        "It is not an approved drug.",
        "It does not come as a checked product: vendor peptides are unregulated."
      ]
    },
    "clomiphene": {
      use: "A fertility drug for women that men take off-label to raise their own testosterone, including after a steroid cycle.",
      gives: [
        ["Testosterone up from 247 to 504 ng/dL, similar to gel and lower than injections", "human obs"],
        ["Higher testosterone, LH and FSH against placebo across SERMs in male hypogonadism, by about 274 ng/dL", "human rct"],
        ["Less rise in hematocrit than testosterone (0.6% against 3.0%), and less polycythemia", "human obs"]
      ],
      wont: [
        "It does not leave quickly: zuclomiphene stays detectable for more than a month after a single dose.",
        "It does not come without side effects: vision blurring, spots and lingering afterimages, mood swings and raised liver enzymes are reported.",
        "It is not approved for men: its label covers ovulation induction in women."
      ]
    },
    "epitalon": {
      use: "Taken by people trying to slow aging, on the strength of research from Russia.",
      gives: [
        ["Longer lifespan in rodents and fruit flies, mostly reported by a single research group", "animal"],
        ["Telomerase activity and telomere lengthening in human cells in a dish", "in vitro"]
      ],
      wont: [
        "It has not been shown to slow aging in people: most human claims come from epithalamin, a bovine pineal extract, not the synthetic peptide.",
        "It did not change average lifespan in a mouse study: only the longest-lived tenth lived longer.",
        "Nothing is known about its safety in people: there are no independent controlled human safety data."
      ]
    },
    "foxo4-dri": {
      use: "Taken by people trying to clear aged, non-dividing cells, though it has only been tested in animals.",
      gives: [
        ["Death of senescent cells, by freeing p53 from FOXO4, in animal studies", "animal"],
        ["Better fitness, fur and kidney function in aged and accelerated-aging mice", "animal"]
      ],
      wont: [
        "It has not been tested in people: there are no published human safety data.",
        "It has not been shown to spare normal cells: interfering with p53 in healthy cells is a theoretical risk.",
        "It does not come as a checked product: it is sold as an unregulated research peptide, and its identity and dose are unverified."
      ]
    },
    "humanin": {
      use: "Taken by people interested in longevity and metabolic health, on the strength of animal and cell work.",
      gives: [
        ["Blocked cell-death signaling in cells in a dish", "in vitro"],
        ["Better insulin sensitivity in rodents", "animal"],
        ["Higher blood levels in children of centenarians, which shows an association only", "human obs"]
      ],
      wont: [
        "It has not been shown to help anyone live longer or healthier: the human findings are observational.",
        "Nothing is known about its safety in people: there are no published human safety data."
      ]
    },
    "ss-31": {
      use: "Prescribed for Barth syndrome, a rare mitochondrial disease. It is also taken off-label for general mitochondrial support.",
      gives: [
        ["Better walking distance and symptom scores in Barth syndrome after 36 weeks open-label, though the randomized part missed both of its main goals (TAZPOWER)", "human rct"],
        ["Binds cardiolipin and steadies the inner mitochondrial membrane, in lab studies", "in vitro"]
      ],
      wont: [
        "It did not meet its main goals in primary mitochondrial myopathy (MMPOWER-3) or in heart failure (PROGRESS-HF).",
        "It does not come without risks: injection-site reactions are common, and serious allergic reactions have been reported.",
        "It has not been shown to work outside Barth syndrome."
      ]
    },
    "nad-plus": {
      use: "Taken, or infused, by people trying to restore a coenzyme whose levels fall with age.",
      gives: [
        ["Raised blood NAD+ levels from the precursors NR and NMN, with small or absent effects on function", "human rct"]
      ],
      wont: [
        "It has not been shown to improve muscle, grip strength or walking speed: a 2025 meta-analysis of randomized trials found no effect of NMN or NR in adults over 60.",
        "IV NAD+ has no controlled human trial of benefit or safety: in one pilot, infused NAD+ was cleared rapidly and completely.",
        "Rapid IV infusion causes chest tightness, nausea and cramping."
      ]
    },
    "sirolimus": {
      use: "Prescribed to prevent transplant rejection, and taken off-label in low weekly doses by people chasing longer life.",
      gives: [
        ["Longer median and maximum lifespan in genetically diverse mice, even when started late", "animal"],
        ["About 20% better antibody response to a flu vaccine in older adults, seen with the related drug everolimus", "human rct"],
        ["A steady lung function instead of a decline in lymphangioleiomyomatosis (MILES)", "human rct"]
      ],
      wont: [
        "It has not been shown to extend life in people: the one completed trial of weekly dosing (PEARL) missed its primary outcome.",
        "It does not come without serious downsides: it suppresses immunity, and the label's boxed warning covers serious infection and cancers.",
        "It did not change glucose tolerance, cognition or physical performance in adults aged 70 to 95."
      ]
    },
    "acarbose": {
      use: "Prescribed for type 2 diabetes to flatten the blood sugar rise after meals, and taken by people interested in longevity.",
      gives: [
        ["Fewer people developing diabetes: 32% against 42% on placebo (STOP-NIDDM)", "human rct"],
        ["Longer median lifespan in male mice, by 22%, and in females, by 5%", "animal"]
      ],
      wont: [
        "It did not reduce heart events: in ACE, major cardiovascular events were 14% against 15%.",
        "It has not been shown to extend life in people.",
        "It does not come without gut side effects: gas, diarrhea and abdominal pain are very common and the main reason people stop."
      ]
    },
    "nmn": {
      use: "Taken to raise NAD+ levels in the hope of slowing aging.",
      gives: [
        ["Raised blood NAD+ in a dose-dependent way", "human rct"],
        ["Better muscle insulin sensitivity in women with prediabetes, in one trial", "human rct"]
      ],
      wont: [
        "It has not been shown to change health outcomes: effects on function are small, inconsistent or untested, and body composition did not change in older men.",
        "Nothing is known about long-term safety: trials last weeks to a few months."
      ]
    },
    "nicotinamide-riboside": {
      use: "Taken to raise NAD+ levels in the hope of slowing aging.",
      gives: [
        ["Reliably raised blood NAD+, with adverse events no different from placebo", "human rct"],
        ["Higher muscle NAD+ metabolites and lower inflammatory cytokines in aged men, without a change in mitochondrial function", "human rct"]
      ],
      wont: [
        "It did not improve insulin sensitivity, energy expenditure or body composition in obese, insulin-resistant men.",
        "Nothing is known about long-term safety: trials last up to about 12 weeks."
      ]
    },
    "bremelanotide": {
      use: "Prescribed for low sexual desire in premenopausal women, and taken off-label for libido.",
      gives: [
        ["Better desire and less distress about low desire than placebo in two phase 3 trials (RECONNECT)", "human rct"],
        ["A larger erectile response than sildenafil alone, when used with low-dose sildenafil in men", "human rct"]
      ],
      wont: [
        "It did not significantly raise the number of satisfying sexual events in the phase 3 trials.",
        "It does not come without side effects: nausea affected about 40% of users, and it raises blood pressure briefly after each dose.",
        "Darkening of the face, gums or breasts may not reverse."
      ]
    },
    "melanotan-1": {
      use: "Used for tanning without sun. It is prescribed as an implant for a rare light-sensitivity disorder.",
      gives: [
        ["More time in direct sunlight without pain in erythropoietic protoporphyria, with better quality of life", "human rct"],
        ["Skin darkening in a dose-related way in the first human tanning study", "human rct"]
      ],
      wont: [
        "The injectable sold online is not the approved implant: it is a different, unregulated product.",
        "It does not leave moles alone: it darkens them, and skin checks are advised.",
        "Nausea and headache are common after dosing."
      ]
    },
    "melanotan-2": {
      use: "Taken by injection for tanning and for sex drive. It was never approved.",
      gives: [
        ["Erections in men with erectile dysfunction: 8 of 10 with a psychogenic cause", "human rct"],
        ["Skin darkening, through the MC1R receptor", "human rct"]
      ],
      wont: [
        "It does not leave moles alone: it causes new and changing moles, and there are case reports of melanoma, though causation is unproven.",
        "It does not come as a checked product: it is sold as an unregulated research peptide, and its identity and dose are unverified.",
        "Nausea and flushing are very common, and priapism is rare but possible."
      ]
    },
    "thymosin-alpha-1": {
      use: "Taken to support the immune system. It is approved as thymalfasin in a number of countries, for chronic hepatitis B.",
      gives: [
        ["More people clearing hepatitis B virus at 18 months with 26 weeks of treatment: 40.6% against 9.4% of controls", "human rct"],
        ["Promotes T-cell maturation in animal studies", "animal"]
      ],
      wont: [
        "It did not lower deaths in sepsis: there was no significant difference in 28-day mortality (TESTS).",
        "It has not been shown to work for hepatitis B: a phase 3 trial against placebo did not confirm earlier reports, and a 2026 Cochrane review rated the evidence low to very low.",
        "The research-peptide material is not Zadaxin: its identity, dose and sterility are unverified."
      ]
    },
    "ll-37": {
      use: "Taken by injection by people hoping to fight infection and speed healing.",
      gives: [
        ["Disrupts bacterial membranes and biofilms in a dish", "in vitro"],
        ["Better healing of venous leg ulcers at lower concentrations in an early trial, when applied to the ulcer", "human rct"]
      ],
      wont: [
        "It did not improve healing in the full population of the larger phase 2b leg ulcer trial (HEAL LL-37).",
        "It has not been tested by injection: every human trial applied it to ulcers on the skin.",
        "It does not only calm inflammation: elevated LL-37 drives inflammation in rosacea and psoriasis, and it is toxic to human cells at higher concentrations."
      ]
    },
    "vip": {
      use: "Used by injection for erectile dysfunction with phentolamine, and taken by nasal spray by people trying to calm inflammation.",
      gives: [
        ["Erections suitable for intercourse in 66% to 75% when injected with phentolamine, against 12% to 18% on placebo", "human rct"],
        ["Vasodilation, smooth muscle relaxation and anti-inflammatory effects through VPAC receptors", "established"]
      ],
      wont: [
        "It did not help in COVID-19 respiratory failure: the largest IV trial (TESICO) was stopped for futility.",
        "It does not come without side effects: flushing accompanied 40% of injections, and low blood pressure and a fast heart rate are expected.",
        "A prolonged erection is possible with injection into the penis."
      ]
    },
    "pnc-27": {
      use: "Taken by people hoping to treat cancer, on the strength of lab results.",
      gives: [
        ["Binds HDM-2 on cancer cell membranes and forms pores that kill the cell, in cells in a dish", "in vitro"]
      ],
      wont: [
        "It has not been tested in people: there are no human trials and no published human safety data.",
        "It has not been shown to treat cancer: using unproven peptides instead of proven treatment can be fatal.",
        "It does not come as a checked product: its identity and dose are unverified."
      ]
    },
    "tri-blend-topical": {
      use: "Applied to the scalp by people trying to regrow hair, combining minoxidil, RU-58841 and finasteride in one solution.",
      gives: [
        ["Each of the approved ingredients has regrown or held hair in trials: minoxidil 5% beat 2% and placebo, and finasteride beat placebo", "human rct"]
      ],
      wont: [
        "The combination has never been tested: no trial has tried minoxidil, RU-58841 and finasteride together.",
        "Nothing is known about RU-58841 in people: it has no human safety, pharmacokinetic or long-term data.",
        "It is not safe for everyone to handle: it must not be handled by anyone who is or may become pregnant, and minoxidil is highly toxic to cats."
      ]
    },
    "finasteride": {
      use: "Prescribed for male pattern hair loss and an enlarged prostate, and taken to keep hair.",
      gives: [
        ["More hair and no visible progression in most men, held over five years, while men on placebo kept losing hair", "human rct"],
        ["Lower scalp and blood DHT, the hormone that shrinks susceptible follicles", "human rct"]
      ],
      wont: [
        "It does not keep the hair once stopped: men who stopped treatment lose it again.",
        "It does not come without sexual side effects: they appeared in about 2% to 4% in trials and usually resolved on stopping, though some men report symptoms that persisted.",
        "It halves PSA readings, which matters for prostate cancer screening."
      ]
    },
    "dutasteride": {
      use: "Prescribed for an enlarged prostate, and taken off-label for hair loss.",
      gives: [
        ["More hairs than finasteride in a head-to-head trial", "human rct"],
        ["Over 90% lower serum DHT", "human rct"]
      ],
      wont: [
        "It is not approved for hair in most countries: it is approved for hair only in Japan and South Korea.",
        "It does not wear off quickly: its long half-life means effects and side effects persist for months after stopping.",
        "It does not avoid the side effects of finasteride: sexual effects are similar, and men are told not to donate blood for 6 months after use."
      ]
    },
    "minoxidil": {
      use: "Applied to the scalp for hair loss, and taken in low-dose tablets off-label for the same reason.",
      gives: [
        ["About 45% more regrowth from 5% than from 2% at 48 weeks", "human rct"],
        ["Longer growth phase and larger follicles", "human rct"]
      ],
      wont: [
        "It did not clearly beat the topical form: oral and topical minoxidil did not differ significantly in hair density.",
        "It does not come without trade-offs: shedding in the first months is expected, and oral use can cause fluid retention and a fast heart rate.",
        "It is highly toxic to cats, even from residue on skin or bedding."
      ]
    },
    "ketoconazole": {
      use: "Used as a shampoo for dandruff, and by people hoping to thicken hair in pattern hair loss.",
      gives: [
        ["Hair density, hair size and the share of growing hairs improved about as much as with minoxidil in one trial", "human rct"],
        ["Reduces scalp yeast and inflammation", "established"]
      ],
      wont: [
        "It has not been shown to block androgens on the scalp: whether the topical form has a meaningful anti-androgen effect is uncertain.",
        "It does not carry the same risk by every route: oral ketoconazole can cause severe liver injury and adrenal problems.",
        "It can dry and irritate the scalp."
      ]
    },
    "clascoterone": {
      use: "Applied to the skin for acne, and followed with interest by people hoping a stronger solution will treat hair loss.",
      gives: [
        ["Treatment success of 18.4% and 20.3% against 9.0% and 6.5% on vehicle in two acne trials", "human rct"],
        ["Competes with DHT at the androgen receptor in the skin", "human rct"]
      ],
      wont: [
        "It is not approved for hair loss: the higher-strength solution is still in trials.",
        "The hair-loss results reported so far come from the company, not from independent analysis.",
        "It can suppress the HPA axis in some people under maximal use."
      ]
    },
    "pyrilutamide": {
      use: "Applied to the scalp by people trying to stop hair loss, ahead of any approval.",
      gives: [
        ["Higher target-area hair count than placebo at 24 weeks in a pivotal phase 2/3 trial, as reported by the company", "human rct"]
      ],
      wont: [
        "It has not clearly beaten placebo: in the first phase 3 trial, the gain over placebo was not statistically significant at any visit.",
        "It is not an approved medicine: what is sold is unregulated, and its identity and dose are unverified.",
        "It can irritate the scalp."
      ]
    },
    "topilutamide": {
      use: "Applied to the scalp by people trying to stop hair loss. It is registered as a cosmetic in the Czech Republic.",
      gives: [
        ["A higher share of hairs in the growth phase: from 76% to 85% at 3 months and 87% at 9 months, with no change on placebo (fluridil)", "human rct"]
      ],
      wont: [
        "It has not been shown to grow more hair: the one trial measured the share of growth-phase hairs, not hair count.",
        "Little is known beyond one small trial.",
        "It can irritate the scalp."
      ]
    },
    "ru-58841": {
      use: "Applied to the scalp by people trying to stop hair loss, though it never finished human trials.",
      gives: [
        ["Prevented and partly reversed balding in stumptail macaques", "animal"]
      ],
      wont: [
        "It has not been tested in people: there are no human safety or absorption data.",
        "Whether it enters the bloodstream is unknown: users report low libido and fatigue, which has never been studied.",
        "It does not come as a checked product: its identity and dose are unverified."
      ]
    },
    "pp405": {
      use: "Applied to the scalp by people trying to wake dormant follicles, ahead of any approval.",
      gives: [
        ["Activated hair growth in mice by shifting stem cell metabolism", "animal"],
        ["A hair-density rise above 20% in 31% of men with more advanced hair loss at week 8, against none on placebo, as reported by the company", "human rct"]
      ],
      wont: [
        "It has not been tested in people for long: only early-stage human data exist.",
        "It does not come as a checked product: its identity and dose are unverified."
      ]
    },
    "sm04554": {
      use: "Applied to the scalp by people trying to stop hair loss, though development appears to have stopped.",
      gives: [],
      wont: [
        "It has not been shown to grow hair: neither of its two controlled trials beat vehicle or placebo.",
        "Its cancer risk is not settled: Wnt signaling is linked to cancer, and low local exposure limits but does not rule out the risk.",
        "It does not come as a checked product: its identity and dose are unverified."
      ]
    },
    "ptd-dbm": {
      use: "Applied to the scalp by people trying to regrow hair, on the strength of mouse studies.",
      gives: [
        ["Hair regrowth, and new hair follicles after wounds, in mice", "animal"]
      ],
      wont: [
        "It has not been tested in people: there are no human trials and no published human safety data.",
        "It does not come as a checked product: its identity and dose are unverified."
      ]
    },
    "ahk-cu": {
      use: "Used in hair and skin cosmetics by people hoping to support hair growth.",
      gives: [
        ["Growth of hair follicle cells, with fewer dying, in a dish", "in vitro"]
      ],
      wont: [
        "It has not been shown to grow hair in people: human evidence is minimal.",
        "It does not come as a checked product: its identity and dose are unverified."
      ]
    },
    "snap-8": {
      use: "Applied to the skin as a cosmetic by people hoping to soften expression lines.",
      gives: [
        ["Less neurotransmitter release in cell assays", "in vitro"],
        ["Better under-eye wrinkles and elasticity from a microneedle patch that combined it with other actives", "human rct"]
      ],
      wont: [
        "It has not been shown to work like Botox: the evidence for that claim is modest.",
        "It has not been tested alone in people: the human trial used a patch with other actives."
      ]
    },
    "ghk": {
      use: "Taken or applied by people interested in skin repair, though the human data are for the copper form.",
      gives: [
        ["Attracts repair cells, damps inflammation and raises collagen and elastin synthesis, in lab studies of GHK and GHK-Cu", "in vitro"]
      ],
      wont: [
        "It has not been tested in people without copper: the human trials used topical GHK-Cu.",
        "Nothing is known about it as a nasal spray: that route has never been studied.",
        "It does not come as a checked product: its identity, purity and sterility are unverified."
      ]
    },
    "ace-031": {
      use: "Taken by people hoping to build muscle by blocking myostatin, though development was stopped.",
      gives: [
        ["More lean mass and thigh muscle volume after one dose in healthy postmenopausal women", "human rct"]
      ],
      wont: [
        "It has not been shown to improve function: in boys with muscular dystrophy, the only efficacy signals were non-significant trends.",
        "It was stopped for safety: it caused nosebleeds, gum bleeding and spider-like blood vessels.",
        "Products sold under this name are unlikely to be the genuine fusion protein."
      ]
    },
    "ecdysterone": {
      use: "Taken as a plant-based muscle builder.",
      gives: [
        ["More muscle mass and bench press strength than placebo in strength-trained young men, in one German trial", "human rct"],
        ["Larger muscle fibers in rodents", "animal"]
      ],
      wont: [
        "It has not been shown to work twice: the one positive trial has not been reproduced, and a 12-week trial of a commercial product found no difference between groups.",
        "Its supplements often hold far less than the label says: that trial found under 1% of the claimed content.",
        "Nothing is known about long-term safety."
      ]
    },
    "meldonium": {
      use: "Used as a heart drug, and taken by some athletes for stamina.",
      gives: [
        ["Longer exercise time in stable angina at the highest dose tested, though the lower doses were not significant (MILSS I)", "human rct"],
        ["Blocks carnitine synthesis and shifts cells toward glucose metabolism", "established"]
      ],
      wont: [
        "It is not permitted in sport: WADA prohibits it, and it stays detectable in urine for months.",
        "It has not been shown to improve athletic performance: its only trial was in people with angina."
      ]
    },
    "creatine": {
      use: "Taken to add strength and lean mass alongside training.",
      gives: [
        ["Small but significant gains in strength and in lean mass with resistance training", "human rct"],
        ["Higher muscle creatine and phosphocreatine, which rebuild ATP in short, intense efforts", "established"],
        ["Possible gains in short-term memory and reasoning, more in vegetarians", "contested"]
      ],
      wont: [
        "It does not improve running or swimming: those did not improve in a meta-analysis.",
        "Some of the early weight gain is water, not muscle.",
        "It does not show kidney damage by raising creatinine: it makes a standard eGFR look worse without harming the kidney."
      ]
    },
    "ara-290": {
      use: "Taken by injection for nerve pain and nerve repair, though it is still in early trials.",
      gives: [
        ["Better neuropathic symptoms and more corneal nerve fibers in sarcoidosis small fiber neuropathy", "human rct"],
        ["Better HbA1c, lipids and neuropathic symptom scores in type 2 diabetes with painful neuropathy", "human rct"]
      ],
      wont: [
        "It has not been shown to work beyond small trials: in the dose-finding trial only one dose raised nerve fiber area, and pain improved in all groups, including placebo.",
        "It does not come as a checked product: its identity and dose are unverified."
      ]
    },
    "b7-33": {
      use: "Taken by people hoping to reduce scarring and fibrosis, on the strength of animal studies.",
      gives: [
        ["Less fibrosis in the heart and lung of rodents", "animal"]
      ],
      wont: [
        "It has not been tested in people: there are no published human safety data.",
        "It does not come as a checked product: its identity and dose are unverified."
      ]
    },
    "teriparatide": {
      use: "Prescribed to build new bone in osteoporosis, and sometimes promoted off-label for height.",
      gives: [
        ["About 65% to 69% fewer new vertebral fractures in postmenopausal osteoporosis, with more spine bone density", "human rct"],
        ["Fewer new vertebral fractures than risedronate in severe osteoporosis: 5.4% against 12.0% (VERO)", "human rct"]
      ],
      wont: [
        "It does not suit open growth plates: the label contraindicates it, and rats developed osteosarcoma.",
        "It has not been shown to add height.",
        "It can raise blood calcium, and the raised calcium can make digoxin toxic."
      ]
    },
    "bronchogen": {
      use: "Taken as a short peptide bioregulator by people hoping to support the lining of the airways.",
      gives: [
        ["Changed gene expression in bronchial lining cells grown in culture", "in vitro"]
      ],
      wont: [
        "It has not been shown to help the lungs in a person: the record holds no human trial result.",
        "It does not have independent human safety data: nearly all studies come from one institute in St. Petersburg.",
        "It does not come as a checked product: sellers are unregulated, and identity and dose are unverified."
      ]
    },
    "chonluten": {
      use: "Taken as a short peptide bioregulator by people hoping to support the lung and stomach lining.",
      gives: [
        ["Changed gene expression in bronchial and stomach lining cells grown in culture", "in vitro"]
      ],
      wont: [
        "It has not been shown to help the lungs or stomach in a person: the record holds no human trial result.",
        "It does not have independent human safety data: nearly all studies come from one institute in St. Petersburg.",
        "It does not come as a checked product: sellers are unregulated, and identity and dose are unverified."
      ]
    },
    "cardiogen": {
      use: "Taken as a short peptide bioregulator by people hoping to support heart tissue repair.",
      gives: [
        ["Changed gene expression in heart muscle cells grown in culture", "in vitro"]
      ],
      wont: [
        "It has not been shown to repair heart tissue in a person: the record holds no human trial result.",
        "It does not have independent human safety data: nearly all studies come from one institute in St. Petersburg.",
        "It does not come as a checked product: sellers are unregulated, and identity and dose are unverified."
      ]
    },
    "cortagen": {
      use: "Taken as a short peptide bioregulator by people hoping to support memory, stress resilience and brain function.",
      gives: [
        ["Changed gene expression in brain cortex cells grown in culture", "in vitro"]
      ],
      wont: [
        "It has not been shown to improve memory or stress resilience in a person: the record holds no human trial result.",
        "It does not have independent human safety data: nearly all studies come from one institute in St. Petersburg.",
        "It does not come as a checked product: sellers are unregulated, and identity and dose are unverified."
      ]
    },
    "crystagen": {
      use: "Taken as a short peptide bioregulator by people hoping to support immune function.",
      gives: [
        ["Changed gene expression in immune system cells grown in culture", "in vitro"]
      ],
      wont: [
        "It has not been shown to improve immune function in a person: the record holds no human trial result.",
        "It does not have independent human safety data: nearly all studies come from one institute in St. Petersburg.",
        "It does not come as a checked product: sellers are unregulated, and identity and dose are unverified."
      ]
    },
    "livagen": {
      use: "Taken as a short peptide bioregulator by people hoping to support liver function.",
      gives: [
        ["Changed gene expression in liver cells grown in culture", "in vitro"]
      ],
      wont: [
        "It has not been shown to help the liver in a person: the record holds no human trial result.",
        "It does not have independent human safety data: nearly all studies come from one institute in St. Petersburg.",
        "It does not come as a checked product: sellers are unregulated, and identity and dose are unverified."
      ]
    },
    "ovagen": {
      use: "Taken as a short peptide bioregulator by people hoping to support the liver and digestive tract.",
      gives: [
        ["Changed gene expression in liver and digestive tract cells grown in culture", "in vitro"]
      ],
      wont: [
        "It has not been shown to help the liver or gut in a person: the record holds no human trial result.",
        "It does not have independent human safety data: nearly all studies come from one institute in St. Petersburg.",
        "It does not come as a checked product: sellers are unregulated, and identity and dose are unverified."
      ]
    },
    "pinealon": {
      use: "Taken as a short peptide bioregulator by people hoping to protect neurons and steady the body clock.",
      gives: [
        ["Changed gene expression in brain and pineal gland cells grown in culture", "in vitro"],
        ["Slower biological aging by the authors' own indices in a small uncontrolled Russian study of older adults", "human obs"]
      ],
      wont: [
        "It has not been shown to protect the brain in a controlled trial: the only human study was small.",
        "That same study found a fall in blood stem cells (CD34+) and pro-oxidant activity, which the authors read as suppressed blood cell production.",
        "It does not come as a checked product: sellers are unregulated, and identity and dose are unverified."
      ]
    },
    "cartalax": {
      use: "Taken as a short peptide bioregulator by people hoping to support cartilage and slow joint aging.",
      gives: [
        ["Moved markers of cell aging back toward normal in human cartilage cells in culture", "in vitro"],
        ["Raised cartilage genes, including type II collagen, in aging human stem cells in culture", "in vitro"]
      ],
      wont: [
        "It has not been shown to help a joint in a person: the record holds no human trial result.",
        "The name does not tell you what is in the vial: some sellers list the sequence of epitalon, not the one studied as cartalax.",
        "It does not have independent human safety data: nearly all studies come from one institute in St. Petersburg."
      ]
    },
    "prostamax": {
      use: "Taken as a short peptide bioregulator by people hoping to support prostate health.",
      gives: [
        ["Changed gene expression in prostate cells grown in culture", "in vitro"]
      ],
      wont: [
        "It has not been shown to help the prostate in a person: the record holds no human trial result.",
        "It does not have independent human safety data: nearly all studies come from one institute in St. Petersburg.",
        "It does not come as a checked product: sellers are unregulated, and identity and dose are unverified."
      ]
    },
    "testagen": {
      use: "Taken as a short peptide bioregulator by people hoping to support testicular function.",
      gives: [
        ["Changed gene expression in testis cells grown in culture", "in vitro"]
      ],
      wont: [
        "It has not been shown to raise testosterone: there is no controlled evidence that it does.",
        "It does not have independent human safety data: nearly all studies come from one institute in St. Petersburg.",
        "It does not come as a checked product: sellers are unregulated, and identity and dose are unverified."
      ]
    },
    "vesugen": {
      use: "Taken as a short peptide bioregulator by people hoping to support blood vessel health.",
      gives: [
        ["Changed gene expression in blood vessel wall cells grown in culture", "in vitro"],
        ["A stronger effect on biological-age indices than Pinealon, by the authors' own measures in a small uncontrolled Russian study", "human obs"]
      ],
      wont: [
        "It has not been shown to help blood vessels in a person: the record holds no controlled human trial.",
        "The only human study also found a fall in blood stem cells (CD34+) and pro-oxidant activity.",
        "It does not come as a checked product: sellers are unregulated, and identity and dose are unverified."
      ]
    },
    "vilon": {
      use: "Taken as the shortest of the short peptide bioregulators by people hoping to support the thymus and immune function.",
      gives: [
        ["Changed gene expression in thymus and immune system cells grown in culture", "in vitro"],
        ["Fewer laboratory signs of low-grade clotting in type 1 diabetes, as the authors report it, with a weaker effect in older patients with severe disease", "contested"]
      ],
      wont: [
        "It has not been shown to improve immune function in a person: the record holds no human trial of that.",
        "It does not have independent human safety data: nearly all studies come from one institute in St. Petersburg.",
        "It does not come as a checked product: sellers are unregulated, and identity and dose are unverified."
      ]
    },
    "thymalin": {
      use: "Prescribed in Russia as an immune modulator, and taken elsewhere as a thymus extract for immune support.",
      gives: [
        ["Changed gene expression in thymus and immune system cells grown in culture", "in vitro"],
        ["Faster fall in inflammation markers and faster T-cell recovery when added to standard COVID-19 treatment, in an uncontrolled human study", "human obs"],
        ["Lower mortality and fewer respiratory infections in older adults against controls, as the authors report it", "contested"]
      ],
      wont: [
        "It has not been shown to lengthen life: the mortality result comes from one group and is contested.",
        "It does not have independent human safety data: nearly all studies come from one institute in St. Petersburg.",
        "It does not come as a checked product when bought as a research peptide: identity and dose are unverified."
      ]
    },
    "rosuvastatin": {
      use: "Prescribed to lower LDL cholesterol and to cut heart attacks and strokes.",
      gives: [
        ["About 44% fewer major cardiovascular events in people with normal LDL but raised inflammation markers (JUPITER)", "human rct"],
        ["Fewer cardiovascular events in people at intermediate risk without heart disease: 3.7% against 4.8% (HOPE-3)", "human rct"]
      ],
      wont: [
        "It does not help everyone whose LDL it lowers: in heart failure (CORONA) and hemodialysis (AURORA), LDL fell but the main outcome did not change.",
        "It does not come without downsides: muscle aches, a small rise in new diabetes and more cataract surgery in one large trial."
      ]
    },
    "pitavastatin": {
      use: "Prescribed to lower LDL cholesterol, and chosen by some for its few drug interactions.",
      gives: [
        ["About 35% fewer major cardiovascular events in people with HIV (REPRIEVE)", "human rct"],
        ["Fewer events and fewer deaths on the higher dose than the lower dose in coronary disease (REAL-CAD)", "human rct"]
      ],
      wont: [
        "It does not come without downsides: new diabetes was more common on it in a large trial, and muscle aches occur.",
        "It is a moderate-intensity statin, not the strongest one."
      ]
    },
    "ezetimibe": {
      use: "Prescribed to lower LDL cholesterol, usually added to a statin.",
      gives: [
        ["Lower LDL by about 20% by blocking cholesterol absorption in the gut", "established"],
        ["A modest fall in cardiovascular events when added to a statin: 32.7% against 34.7% (IMPROVE-IT)", "human rct"],
        ["Fewer major events in chronic kidney disease: 11.3% against 13.4% (SHARP)", "human rct"]
      ],
      wont: [
        "It does not cut events by much on its own terms: the gain in IMPROVE-IT was two percentage points.",
        "It is not a replacement for a statin: it is usually added to one."
      ]
    },
    "telmisartan": {
      use: "Prescribed for high blood pressure, and used by some people on cycle to control it.",
      gives: [
        ["Lower blood pressure by blocking angiotensin II", "established"],
        ["The same cardiovascular results as ramipril, with less cough and angioedema (ONTARGET)", "human rct"],
        ["Partial activation of PPAR-γ, unusual among drugs of its class, which may help insulin sensitivity", "in vitro"]
      ],
      wont: [
        "It does not add benefit when combined with an ACE inhibitor: in ONTARGET it brought more low blood pressure, fainting and kidney problems.",
        "It did not cut recurrent stroke after an ischemic stroke (PRoFESS).",
        "It is not safe in pregnancy: it is contraindicated."
      ]
    },
    "nebivolol": {
      use: "Prescribed to lower blood pressure and heart rate, and used in heart failure.",
      gives: [
        ["Lower blood pressure and heart rate by blocking the β1 receptor", "established"],
        ["Fewer deaths or heart hospital admissions in older people with heart failure: 31.1% against 35.3% (SENIORS)", "human rct"],
        ["Blood vessel widening through nitric oxide", "human rct"]
      ],
      wont: [
        "It does not tolerate sudden stopping: stopping suddenly can cause a rebound high heart rate.",
        "It does not come without side effects: fatigue, dizziness and a slow heart rate."
      ]
    },
    "propranolol": {
      use: "Prescribed for blood pressure and migraine prevention, and taken off-label for performance anxiety.",
      gives: [
        ["Removal of the physical symptoms of stage fright in musicians, such as dry mouth", "human rct"],
        ["Fewer deaths after a heart attack: 7.2% against 9.8% (BHAT)", "human rct"],
        ["Short-term benefit in migraine prevention, though most trials were of poor quality", "human rct"]
      ],
      wont: [
        "It has not been shown to treat anxiety disorders: a meta-analysis found no effect on PTSD and judged the evidence too weak for routine use.",
        "It is not safe for people with asthma: it can trigger bronchospasm.",
        "It does not warn you of low blood sugar: it hides the warning signs."
      ]
    },
    "ondansetron": {
      use: "Taken for nausea and vomiting, including nausea from GLP-1 drugs, though that use is off-label.",
      gives: [
        ["Less vomiting in children with gastroenteritis: 14% against 35%", "human rct"],
        ["About 26% less postoperative nausea and vomiting", "human rct"]
      ],
      wont: [
        "It does not shorten the illness: in children with gastroenteritis, hospital admission and return visits did not change.",
        "It does not suit every combination: it prolongs the QT interval, and the risk adds up with other QT-prolonging drugs.",
        "It does not come without side effects: constipation and headache are common."
      ]
    },
    "tropisetron": {
      use: "Taken for nausea, and tried by some people trying to quit nicotine.",
      gives: [
        ["Prevention of nausea by blocking the serotonin 5-HT3 receptor", "established"],
        ["Better cognitive scores and sensory gating than placebo in small trials in schizophrenia", "human rct"],
        ["Partial activation of the α7 nicotinic receptor", "in vitro"]
      ],
      wont: [
        "It has not been shown to help people quit nicotine: no trial has tested it for quitting, and it has little activity at the receptor that drives nicotine reward.",
        "It does not suit every combination: it prolongs the QT interval, and bupropion, fluoxetine and paroxetine can raise its exposure several-fold.",
        "It does not come as a checked product outside the nausea label: bought as research powder, its purity and identity are unverified."
      ]
    },
    "naltrexone": {
      use: "Prescribed for alcohol and opioid dependence, and taken off-label for cravings, compulsions and, at very low doses, pain.",
      gives: [
        ["Less relapse to heavy drinking: 23% against 54% on placebo", "human rct"],
        ["More weeks free of opioids on the monthly injection: 90% against 35%", "human rct"],
        ["Fewer gambling urges and less gambling behavior than placebo", "human rct"]
      ],
      wont: [
        "It has not been shown to help people quit smoking: a Cochrane review found no rise in long-term quit rates.",
        "It has not been settled for low-dose use: trials in fibromyalgia and depression are small and disagree.",
        "It does not combine with opioids: it triggers sudden, severe withdrawal, and tolerance lost on it can make a usual opioid dose fatal."
      ]
    },
    "sildenafil": {
      use: "Prescribed for erectile dysfunction and pulmonary hypertension, and taken before training for a pump.",
      gives: [
        ["More successful intercourse attempts: 69% against 22% on placebo", "human rct"],
        ["Longer six-minute walk distance in pulmonary arterial hypertension, by 45 to 50 m over placebo (SUPER-1)", "human rct"]
      ],
      wont: [
        "It has not been shown to help heart failure with preserved ejection fraction (RELAX).",
        "It does not combine with nitrates: the drop in blood pressure can be dangerous.",
        "It is not safe for fetal growth problems in pregnancy: a trial was stopped over possible pulmonary hypertension in newborns."
      ]
    },
    "tadalafil": {
      use: "Prescribed for erectile dysfunction and for urinary symptoms of an enlarged prostate.",
      gives: [
        ["More successful intercourse attempts: 75%, with 81% reporting better erections against 35% on placebo", "human rct"],
        ["A larger fall in the prostate symptom score than placebo on daily dosing", "human rct"],
        ["Fewer cases of clinical failure in pulmonary arterial hypertension when started with ambrisentan: 18% against 31% (AMBITION)", "human rct"]
      ],
      wont: [
        "It does not combine with nitrates: it is dangerous with them.",
        "It does not come without side effects: headache and indigestion were the most common, and back and muscle pain are more common than with sildenafil."
      ]
    },
    "dapoxetine": {
      use: "Taken on demand, before sex, to delay ejaculation.",
      gives: [
        ["Longer time to ejaculation: from about 0.9 minutes to 3.32 minutes on the higher dose, against 1.75 on placebo", "human rct"],
        ["An effect from the first dose", "human rct"]
      ],
      wont: [
        "It does not delay ejaculation by much: the gain over placebo is a minute or two.",
        "It does not come without side effects: nausea is dose-related, and fainting can occur, especially with alcohol or dehydration.",
        "It is not approved in the US: it is approved in many other countries."
      ]
    },
    "trazodone": {
      use: "Taken at low doses as a sleep aid, though it is an antidepressant.",
      gives: [
        ["42.5 more minutes of sleep a night in Alzheimer's disease, without daytime sleepiness or a change in cognition", "human rct"],
        ["Sedation through blocking 5-HT2A and histamine receptors", "established"]
      ],
      wont: [
        "It has not been shown to be a good sleep drug for most people: a Cochrane review rated the evidence for antidepressants in insomnia as low quality.",
        "It does not come without risks: next-day grogginess is common, and priapism is rare but urgent.",
        "It is not safer for falls than a benzodiazepine: in nursing homes, the fall-injury risk was about the same."
      ]
    },
    "doxepin": {
      use: "Taken at very low doses to stay asleep through the night.",
      gives: [
        ["Less time awake after falling asleep and more total sleep, with no signs of rebound on stopping", "human rct"],
        ["Gains in older adults that lasted to night 85, with no next-day residue or memory impairment", "human rct"]
      ],
      wont: [
        "It does not help much with falling asleep: those effects were smaller and less consistent.",
        "It does not act this cleanly at higher doses: antidepressant doses bring anticholinergic and cardiac side effects."
      ]
    },
    "pramipexole": {
      use: "Prescribed for Parkinson's disease and restless legs, and used off-label to lower prolactin on cycle.",
      gives: [
        ["Better restless legs symptom scores on all doses than placebo", "human rct"],
        ["A larger fall in depression scores than placebo in treatment-resistant depression (PAX-D)", "human rct"],
        ["Lower prolactin through D2 receptor activation", "established"]
      ],
      wont: [
        "It is not the standard prolactin drug: cabergoline is.",
        "It does not come without serious risks: compulsive gambling, shopping, eating and hypersexuality are well documented, and sudden sleep onset is a driving risk.",
        "It is not well tolerated by everyone: in depression, one in five stopped because of side effects."
      ]
    },
    "vitamin-b12": {
      use: "Taken to correct low B12, and by some people hoping for more energy.",
      gives: [
        ["Correction of deficiency, with blood counts and nerve findings improving equally fast by mouth as by injection", "human rct"],
        ["Required for red blood cell formation and myelin", "established"]
      ],
      wont: [
        "It does not boost energy in people with normal levels.",
        "It does not need an injection for most deficiency: oral B12 was not meaningfully different from injection in restoring blood levels, though the evidence was low quality.",
        "It is not safe in Leber's hereditary optic neuropathy: cyanocobalamin brought severe, rapid optic atrophy."
      ]
    },
    "glutathione": {
      use: "Taken by mouth or by IV for antioxidant support and for skin lightening.",
      gives: [
        ["Blood glutathione 30% to 35% higher at 6 months on the high oral dose, back to baseline after stopping", "human rct"],
        ["A lower melanin index at 2 of 6 skin sites against placebo", "human rct"]
      ],
      wont: [
        "It has not been shown to help Parkinson's disease: IV glutathione did not differ from placebo.",
        "It does not have settled long-term safety: for skin lightening, long-term safety is not established, and regulators have warned about IV use.",
        "It has not been settled for skin pigment: small trials are inconsistent."
      ]
    },
    "cabergoline": {
      use: "Prescribed to lower prolactin, and taken off-label by steroid users against prolactin effects they blame on nandrolone or trenbolone.",
      gives: [
        ["Stable normal prolactin in 83% against 59% on bromocriptine, with fewer stopping for side effects", "human rct"],
        ["Lower prolactin by activating D2 receptors on pituitary cells", "established"]
      ],
      wont: [
        "It is not harmless to the heart at high doses: valve thickening and leakage were clearest at the doses once used in Parkinson's disease.",
        "It has not been shown to be free of valve effects at prolactin-lowering doses: tricuspid regurgitation was more common, though no patient had symptoms.",
        "It does not come without impulse-control risks: compulsive gambling, hypersexuality, shopping and binge eating have been reported."
      ]
    },
    "ashwagandha": {
      use: "Taken for stress and sleep, and by some people for strength and testosterone.",
      gives: [
        ["Lower stress scores and serum cortisol than placebo in stressed adults", "human rct"],
        ["Larger strength and muscle gains than placebo in one trial in untrained young men", "human rct"],
        ["Small testosterone rises in men in some trials", "human rct"]
      ],
      wont: [
        "It did not change fatigue, vigor or sexual well-being in aging overweight men, though hormones rose.",
        "It does not rest on large trials for strength and testosterone: they are a few small ones.",
        "It does not come without liver and thyroid risks: it has caused liver injury with jaundice, and may raise thyroid hormone."
      ]
    },
    "tongkat-ali": {
      use: "Taken to raise testosterone.",
      gives: [
        ["Higher total testosterone in pooled small trials, clearest in men with low levels", "human rct"],
        ["Lower salivary cortisol and higher salivary testosterone in moderately stressed adults", "human rct"]
      ],
      wont: [
        "It has not been tested for long: trials last weeks, and longer use is unstudied.",
        "It does not rest on large trials: they are few, short and small.",
        "It does not come without downsides: hemoglobin, hematocrit and red cell count rose slightly in older men."
      ]
    },
    "dhea": {
      use: "Taken as an over-the-counter hormone precursor, mostly for aging-related decline.",
      gives: [
        ["Blood DHEA-S back at young-adult levels in older adults", "human rct"],
        ["Better well-being, mood and sexual interest in women with adrenal insufficiency", "human rct"],
        ["Better vaginal tissue, with serum steroids staying normal, when used intravaginally", "human rct"]
      ],
      wont: [
        "It did not improve body composition, aerobic capacity, strength, insulin sensitivity or quality of life in older adults in a year-long trial.",
        "It does not come without androgen effects in women: acne, oily skin and unwanted hair growth.",
        "It is not allowed in tested sport: it is prohibited at all times."
      ]
    },
    "melatonin": {
      use: "Taken to fall asleep faster and to shift the body clock.",
      gives: [
        ["Falling asleep about 7 minutes faster on average", "human rct"],
        ["A body clock moved earlier by evening use and later by morning use", "established"]
      ],
      wont: [
        "It does not work by hours: total sleep was only about 8 minutes longer in a meta-analysis.",
        "It does not come as a checked product: more than 71% of supplements were outside 10% of their labeled amount.",
        "Nothing is known about long-term effects in children on puberty and development."
      ]
    },
    "nicotine": {
      use: "Taken as a patch, gum, lozenge, pouch or vape, for quitting smoking or for a mild stimulant lift in attention.",
      gives: [
        ["Small to moderate gains in fine motor speed, alerting and orienting attention, and short-term and working memory (meta-analysis of 41 controlled studies)", "human rct"],
        ["Remission of active ulcerative colitis in 17 of 35 patients on a patch, against 9 of 37 on placebo", "human rct"]
      ],
      wont: [
        "It is not free of dependence risk: it is highly addictive when delivered quickly and often.",
        "It did not slow Parkinson's disease: symptom scores worsened somewhat more with nicotine than with placebo.",
        "It has not been shown safe at sustained high intake: it raises heart rate and blood pressure in proportion to dose."
      ]
    },
    "varenicline": {
      use: "Prescribed to quit smoking: it eases craving and withdrawal and makes nicotine less rewarding.",
      gives: [
        ["More than double the long-term quit rate of placebo (risk ratio 2.32), and better than bupropion and single-form nicotine replacement", "human rct"],
        ["Continuous abstinence over weeks 9 to 12 of 44%, against 30% on bupropion and 18% on placebo", "human rct"]
      ],
      wont: [
        "It does not work without side effects: nausea affects about 30% of users.",
        "It did not raise serious psychiatric events against placebo in EAGLES, but serious adverse events were reported slightly more often than with placebo in pooled trials."
      ]
    },
    "cytisine": {
      use: "Taken to quit smoking. It works the same way as varenicline and has been used for this in Eastern Europe since the 1960s.",
      gives: [
        ["Sustained 12-month abstinence of 8.4%, against 2.4% on placebo", "human rct"],
        ["Continuous abstinence at one month of 40%, against 31% on nicotine replacement", "human rct"]
      ],
      wont: [
        "It does not have an easy schedule: the traditional course needs dosing up to six times a day, and missed doses are common.",
        "It is not free of side effects: nausea, stomach upset, dry mouth and abnormal dreams are reported, though generally milder than with varenicline."
      ]
    },
    "bupropion": {
      use: "Prescribed for depression and to quit smoking, and used off-label for ADHD.",
      gives: [
        ["Better quit rates than placebo: 30% against 18% continuous abstinence at weeks 9 to 12", "human rct"],
        ["Improved ADHD symptoms in 76% of adults, against 37% on placebo", "human rct"]
      ],
      wont: [
        "It did not match varenicline for quitting smoking: it was less effective in the head-to-head trial.",
        "It does not leave other drugs alone: it strongly blocks CYP2D6, which raises levels of amphetamine, atomoxetine and many others.",
        "It is not free of seizure risk: the risk is dose-related, about 0.1% to 0.4%."
      ]
    },
    "amphetamine": {
      use: "Prescribed for ADHD and narcolepsy, and taken outside a prescription for focus and energy.",
      gives: [
        ["The largest effect on clinician-rated symptoms of any ADHD drug class in adults (network meta-analysis)", "human rct"],
        ["Small effects on inhibitory control and short-term memory in people without ADHD", "human rct"]
      ],
      wont: [
        "It does not make healthy people much sharper: effects on memory and inhibition are small, and much of the perceived benefit is in motivation and confidence.",
        "It is not safe at high doses or by snorting or injecting: these cause hypertension, arrhythmia, hyperthermia and psychosis.",
        "It does not combine freely with MAO inhibitors, which are contraindicated within 14 days, or with bupropion, which raises its levels."
      ]
    },
    "lisdexamfetamine": {
      use: "Prescribed for ADHD and binge eating disorder, as a long-acting form of dextroamphetamine.",
      gives: [
        ["Fewer binge days in binge eating disorder at the higher doses, with 4-week binge cessation of 42% and 50% against 21% on placebo", "human rct"],
        ["Relapse in 3.7% who stayed on it, against 32.1% switched to placebo", "human rct"],
        ["ADHD scores falling 16 to 19 points, against 8.2 on placebo", "human rct"]
      ],
      wont: [
        "It does not give a faster or stronger effect by snorting or injecting: this produced no more effect than swallowing.",
        "It is not safer than other amphetamines in other respects: it has the same interactions and the same heart, sleep and appetite effects."
      ]
    },
    "methylphenidate": {
      use: "Prescribed for ADHD, and the first choice for children in most guidelines.",
      gives: [
        ["Better control of core ADHD symptoms than behavioral treatment alone or community care (MTA)", "human rct"],
        ["Effective in children, adolescents and adults, though somewhat less than amphetamines in adults", "human rct"]
      ],
      wont: [
        "It does not carry no risk of misuse: it is Schedule II in the US.",
        "It does not combine with MAO inhibitors, which are contraindicated within 14 days.",
        "It does not mix cleanly with alcohol: alcohol raises its levels and can make extended-release forms release faster."
      ]
    },
    "atomoxetine": {
      use: "Prescribed for ADHD as a non-stimulant that is not a controlled substance.",
      gives: [
        ["Better control of inattentive and hyperactive-impulsive symptoms than placebo in adults, in two identical trials", "human rct"]
      ],
      wont: [
        "It does not work quickly: full effect can take 4 weeks or more.",
        "It is not well matched with bupropion, fluoxetine or paroxetine: they raise its levels about 5 to 10 times.",
        "It carries a boxed warning for suicidal thinking in children and adolescents."
      ]
    },
    "viloxazine": {
      use: "Prescribed for ADHD in children and adults as a once-daily non-stimulant.",
      gives: [
        ["ADHD scores improved from week 1 in children aged 6 to 11", "human rct"],
        ["ADHD scores falling 15.5 points in adults, against 11.7 on placebo", "human rct"]
      ],
      wont: [
        "It does not leave caffeine alone: it blocks caffeine clearance and markedly raises levels.",
        "It must not be taken with tizanidine or theophylline: it is contraindicated with both.",
        "It carries a boxed warning for suicidal thoughts and behavior."
      ]
    },
    "guanfacine": {
      use: "Prescribed for ADHD in children and adolescents, alone or added to a stimulant.",
      gives: [
        ["ADHD scores falling 16 to 19 points across doses, against 8.5 on placebo", "human rct"]
      ],
      wont: [
        "It does not stimulate: it sedates, and sleepiness is among the most common side effects.",
        "It cannot be stopped suddenly: blood pressure can rebound, so it is tapered.",
        "It lowers blood pressure and heart rate, and dizziness and fainting are possible."
      ]
    },
    "modafinil": {
      use: "Prescribed for narcolepsy, sleep apnea and shift-work sleepiness, and taken off-label to sharpen thinking.",
      gives: [
        ["Better attention, executive function and learning on complex tasks in rested adults", "human rct"]
      ],
      wont: [
        "It did not clearly help simple tasks: effects there were inconsistent.",
        "It was not better than placebo for adult ADHD in network meta-analysis, and was less well tolerated.",
        "It reduces the effectiveness of hormonal contraception during use and for a month afterwards.",
        "It does not come as a checked product when bought online: quality is unverified."
      ]
    },
    "glow": {
      use: "Injected by people who want skin, recovery and anti-aging effects from one vial of three peptides.",
      gives: [
        ["BPC-157 repaired tissue and grew blood vessels in rodent injury models", "animal"],
        ["GHK-Cu raised collagen and glycosaminoglycan synthesis in skin cells", "in vitro"]
      ],
      wont: [
        "The blend has not been shown to work: no study has tested these ingredients together.",
        "No ingredient has controlled human data in the injected form sold here.",
        "It does not come as a checked product: identity, ratio and sterility are unverified."
      ]
    },
    "klow": {
      use: "Injected by people who want skin, recovery and anti-inflammatory effects from one vial of four peptides.",
      gives: [
        ["KPV reduced inflammation in mouse colitis models", "animal"]
      ],
      wont: [
        "The blend has not been shown to work: no study has tested these ingredients together.",
        "KPV has never been given to a human.",
        "It does not come as a checked product: the ratio is not standardized across vendors and sterility is unverified."
      ]
    },
    "grow": {
      use: "Injected by people who want growth and recovery effects from one vial of IGF-1 LR3 and two growth hormone releasers.",
      gives: [
        ["Ipamorelin released growth hormone through the ghrelin receptor", "human rct"],
        ["CJC-1295 with DAC raised growth hormone and IGF-1 for days", "human rct"]
      ],
      wont: [
        "The blend has not been shown to work: no study has tested these ingredients together.",
        "IGF-1 LR3 has never been given to humans.",
        "It is not neutral on blood sugar: raising growth hormone lowers insulin sensitivity and can raise fasting glucose."
      ]
    },
    "glow-3": {
      use: "Injected by people who want skin and anti-aging effects from one vial of four peptides.",
      gives: [
        ["KPV reduced inflammation in mouse colitis models", "animal"],
        ["GHK-Cu raised collagen and glycosaminoglycan synthesis in skin cells", "in vitro"]
      ],
      wont: [
        "The blend has not been shown to work: no study has tested these ingredients together.",
        "SNAP-8 and GHK-Cu were studied on the skin, not by injection.",
        "Epithalon's claimed anti-aging effects come from one research school and are contested."
      ]
    },
    "ipamorelin-cjc": {
      use: "Injected to raise growth hormone, using one vial that pairs two releasers.",
      gives: [
        ["Ipamorelin released growth hormone through the ghrelin receptor", "human rct"],
        ["CJC-1295 with DAC raised growth hormone and IGF-1 for days", "human rct"]
      ],
      wont: [
        "The pair has not been shown to work better together: no study has tested them in combination.",
        "One vial cannot time both: CJC-1295 with DAC acts for days and ipamorelin for hours.",
        "It is not neutral on blood sugar: raising growth hormone lowers insulin sensitivity."
      ]
    },
    "ipamorelin-tesamorelin": {
      use: "Injected to raise growth hormone, using one vial that pairs ipamorelin with tesamorelin.",
      gives: [
        ["Tesamorelin raised growth hormone and IGF-1 and reduced visceral fat in phase 3 trials", "human rct"],
        ["Ipamorelin released growth hormone through the ghrelin receptor", "human rct"]
      ],
      wont: [
        "The pair has not been shown to work better together: no study has tested them in combination.",
        "It is not neutral on blood sugar: tesamorelin can raise blood glucose.",
        "It does not come as a checked product: identity, ratio and sterility are unverified."
      ]
    },
    "cag-mots-c": {
      use: "Injected by people after weight loss and metabolic effects, using one vial of cagrilintide and MOTS-c.",
      gives: [
        ["Cagrilintide reduces appetite, in trials of weekly dosing alone and with semaglutide", "human rct"],
        ["MOTS-c improved insulin sensitivity and exercise capacity in mice", "animal"]
      ],
      wont: [
        "The pair has not been shown to work: no study has tested the two together.",
        "MOTS-c has never been tested as a treatment in humans.",
        "Cagrilintide causes nausea, vomiting and constipation, mostly while the dose is being raised."
      ]
    },
    "wolverine": {
      use: "Taken by people trying to speed up injury recovery, using BPC-157 and TB-500 in one vial or nasal spray.",
      gives: [
        ["BPC-157 repaired tissue and grew blood vessels in rodent injury models", "animal"],
        ["TB-500 helped cell migration and wound repair in animal models", "animal"]
      ],
      wont: [
        "The combination has not been shown to work: its only study, in rats, found no benefit over either peptide alone.",
        "Neither ingredient has controlled human data in the form sold here.",
        "It does not come as a checked product: identity, ratio and sterility are unverified."
      ]
    },
    "semax-selank": {
      use: "Sprayed into the nose by people after focus and calm, combining two Russian peptides.",
      gives: [
        ["Semax was studied for stroke recovery in Russia, with rises in BDNF, in studies without a comparison group", "human obs"],
        ["Selank was studied as an add-on for anxiety disorders in Russia", "human rct"]
      ],
      wont: [
        "The pair has not been shown to work: no study has tested them together.",
        "Their human data are small Russian studies, several unblinded.",
        "It does not come as a checked product: identity, ratio and sterility are unverified."
      ]
    },
    "selank-semax-dihexa": {
      use: "Sprayed into the nose by people after focus and memory, adding dihexa to the semax and selank spray.",
      gives: [
        ["Dihexa improved memory in rodent models", "animal"]
      ],
      wont: [
        "The blend has not been shown to work: no study has tested these ingredients together.",
        "Dihexa has no human data at all, by any route.",
        "It is not free of a theoretical cancer concern: dihexa potentiates HGF/c-Met, a pathway that drives some cancers."
      ]
    },
    "oxy-pt": {
      use: "Sprayed into the nose by people after libido and bonding, combining oxytocin with PT-141.",
      gives: [
        ["Bremelanotide is approved as an as-needed injection for low sexual desire in premenopausal women", "human rct"],
        ["Oxytocin was studied as a nasal spray for social function, with mixed results", "human rct"]
      ],
      wont: [
        "The pair has not been shown to work: no study has tested them together.",
        "Bremelanotide caused nausea in about 40% of users in phase 3, and raises blood pressure briefly after each dose.",
        "It does not come as a checked product: identity, ratio and sterility are unverified."
      ]
    },
    "tri-amino": {
      use: "Injected before training as a \"pump\" enhancer.",
      gives: [
        ["Arginine is what the body makes nitric oxide from, and citrulline raises arginine more reliably by mouth", "human rct"]
      ],
      wont: [
        "Injecting these amino acids for a pump has never been studied: the evidence is for oral citrulline, and it is modest.",
        "Oral citrulline did not improve endurance in a controlled trial.",
        "It does not come as a checked product: it is a non-pharmaceutical injectable, with unverified identity, ratio and sterility."
      ]
    },
    "scar-cream": {
      use: "A compounded prescription cream applied to raised scars.",
      gives: [
        ["Its silicone flattens and prevents raised scars, on the evidence of trials of silicone alone", "human rct"],
        ["Its steroid reduces the inflammation and excess collagen in raised scars", "established"]
      ],
      wont: [
        "The combination itself has not been tested: it is not an approved product, and the evidence is for its ingredients.",
        "It is not for sunken acne scars: the steroid can make them worse by thinning the skin.",
        "Its numbing agent eases itching and discomfort but does not change the scar."
      ]
    },
    "throne-ghk-soap": {
      use: "A face and body soap bar with a copper peptide and charcoal, sold for cleansing, acne and skin aging.",
      wont: [
        "It has not been studied: there are no independent studies of this product.",
        "A rinse-off soap leaves little time for the copper peptide to act: its evidence is in leave-on products.",
        "Its amounts are not published, so it cannot be compared with the studies of its ingredients."
      ]
    },
    "throne-thr001": {
      use: "A facial cleanser, the first step of Throne's three-product routine, sold for cleansing, acne and skin aging.",
      gives: [
        ["Its niacinamide improved acne about as much as clindamycin in a trial of niacinamide alone", "human rct"]
      ],
      wont: [
        "The product itself has not been studied: there are no independent studies of it.",
        "Its amounts are not published, so it cannot be compared with the studies of its ingredients.",
        "Its exfoliant acids can dry or sting, more so alongside other acids or retinoids."
      ]
    },
    "throne-thr002": {
      use: "An under-eye cream with six cosmetic peptides and caffeine, sold for puffiness, fine lines and tired-looking eyes.",
      gives: [
        ["Two of its peptides, Argireline and SNAP-8, reduced wrinkles in trials of other products", "human rct"]
      ],
      wont: [
        "The product itself has not been studied: there are no independent studies of it.",
        "Its amounts are not published, so it cannot be compared with the studies of its ingredients."
      ]
    },
    "throne-thr004": {
      use: "A facial moisturizer, the last step of Throne's routine, sold for hydration and skin aging.",
      gives: [
        ["Its niacinamide improved fine lines, blotchiness and elasticity in a trial of niacinamide alone", "human rct"]
      ],
      wont: [
        "The product itself has not been studied: there are no independent studies of it.",
        "Its amounts are not published, so it cannot be compared with the studies of its ingredients."
      ]
    },
    "throne-ghk-serum": {
      use: "A leave-on facial serum with a copper peptide and niacinamide, sold for skin aging.",
      gives: [
        ["Its niacinamide matches the strength that improved fine lines, blotchiness and elasticity in a controlled trial", "human rct"],
        ["Its copper peptide raises collagen made by skin cells in the lab", "in vitro"]
      ],
      wont: [
        "The copper peptide did not measurably improve skin after laser resurfacing on objective or blinded measures.",
        "The product itself has not been studied, and its published ingredient list names no preservative."
      ]
    },
    "throne-ghk-hair-serum": {
      use: "A leave-in scalp serum with a copper peptide, sold for hair.",
      gives: [
        ["Its copper peptide lengthened human hair follicles in culture", "in vitro"]
      ],
      wont: [
        "It has not been shown to help hair loss in people: no human trial of the copper peptide for hair was found.",
        "It does not contain what its name promises: zinc thymulin is not in its published ingredient list.",
        "Its published ingredient list names no preservative."
      ]
    },
    "throne-ptd-dbm-serum": {
      use: "A scalp serum sold for hair regrowth.",
      gives: [
        ["Its peptide, PTD-DBM, sped up hair regrowth in mice", "animal"],
        ["Its methyl vanillate raised hair counts in one small uncontrolled study in women", "human obs"]
      ],
      wont: [
        "The product itself has never been studied, and PTD-DBM has never been tested in people.",
        "Its amounts are not published, and its ingredient list names no preservative."
      ]
    },
    "throne-bpc": {
      use: "A once-daily BPC-157 capsule, sold as a supplement for repair.",
      gives: [
        ["BPC-157 repairs tissue in rodent injury models, including when given by mouth", "animal"]
      ],
      wont: [
        "It has not been shown to work in people: BPC-157 has no published controlled human trial, and none tested this capsule.",
        "The one registered trial of oral BPC-157 tablets, started in 2015, has never reported results.",
        "It is banned in sport: WADA prohibits BPC-157 at all times."
      ]
    },
    "throne-one": {
      use: "A motorized microneedling pen for home use on skin and scalp.",
      gives: [
        ["Microneedling softened atrophic acne scars in every trial included in a review, done in clinics", "human rct"],
        ["Microneedling with minoxidil grew more hair than minoxidil alone in a randomized trial", "human rct"]
      ],
      wont: [
        "The clinic results do not carry over safely on their own: home use adds infection and depth risks, and too deep a setting can scar.",
        "Products applied afterwards reach deeper skin than they were made for.",
        "Throne does not say whether the pen is FDA-cleared."
      ]
    },
    "bac-water": {
      use: "Used to dissolve or dilute a powdered peptide or drug before injecting it. It is not taken for any effect of its own.",
      gives: [
        ["Its preservative, benzyl alcohol, stops bacteria growing, so one vial can be entered many times", "established"]
      ],
      wont: [
        "It does not make a non-sterile product sterile: it only keeps bacteria from growing in the water itself.",
        "It is not for newborns: benzyl alcohol is toxic to them.",
        "It does not suit every drug: some are incompatible with benzyl alcohol, and water from research vendors may not be the labelled USP product."
      ]
    }
  };
})(window.ATLAS);
