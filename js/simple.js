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
    }
  };
})(window.ATLAS);
