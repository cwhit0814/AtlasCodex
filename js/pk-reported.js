/*
 * Atlas Codex: reported pharmacokinetics. How long a named source says a compound lasts, kept apart
 * from the `pk` tables on the entries, which hold only what a label or a published study measured.
 *
 * Keyed by entry slug, each one a list of blocks, one block per source, so two sources that disagree
 * are both on the page rather than one overwriting the other.
 *   { source: { name, href, year }, confidence, rows: [[label, value]], note }
 *   confidence: "wide" many independent reports agree | "some" a handful of consistent reports
 *             | "thin" one source, or reports that disagree | "none" nothing reported
 *
 * This layer exists because half-lives circulate for compounds nobody has measured. A figure belongs
 * here only when a named, linkable source states it. It is never a substitute for the measured row:
 * where the record has a number, the number stays in `pk` and this prints beneath it. Where the record
 * has none, the `pk` row says so and this records what is said instead, which does not close the gap.
 *
 * Figures no source will stand behind do not go here. Twenty compounds lost a half-life on 2026-12-11
 * because no label, study or named source could be found for it; those tables name the gap and stop.
 * An orphaned number is not a reported number.
 *
 * tools/check.js refuses a block that carries rows without a grade and a named source, rows under
 * confidence "none", a malformed row, a slug with no entry, or two blocks from the same source.
 */
(function (A) {
  const TAT = { name: "Tanner Tattered, FAQ", href: "https://docs.google.com/document/d/12Lw3X20BPpSpd4iEiEad2FR-NF6r4GMs_Srw7zj1W4M/", year: "2026" };

  A.pkReported = {
    "igf-1-lr3": [{ source: TAT, confidence: "thin",
      rows: [["How long it lasts", "Described as long-acting: active all day, so the time of the injection matters little"]],
      note: "A statement about how the compound is used, not a measurement. No half-life for LR3 has been published in people, and rat data show it clears faster than ordinary IGF-1, not slower." }],
    "igf-1-des": [{ source: TAT, confidence: "thin",
      rows: [["How long it lasts", "Described as short-acting: useful for about 30 minutes, which is why it is injected right before training"]],
      note: "A statement about how the compound is used, not a measurement. No half-life for DES has been published." }],
    ment: [{ source: TAT, confidence: "thin",
      rows: [["Acetate", "1 to 2 days"], ["Enanthate", "4 to 5 days"], ["Decanoate", "6 to 12 days"]],
      note: "Ester figures, which describe how long the depot keeps releasing rather than how long the steroid itself lasts. The measured half-life of the free steroid is about 40 minutes." }],
    nandrolone: [{ source: TAT, confidence: "thin",
      rows: [["Decanoate", "10 to 14 days"]],
      note: "Given as the figure to count five half-lives from before starting a recovery drug. It is longer than the 7 to 12 days measured in the published study." }]
  };
})(window.ATLAS);
