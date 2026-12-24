# mol

One 3D structure per compound entry, served to the viewer behind the **3D** button on a
compound's structure plate. Built by `tools/mol.py`; do not hand-edit.

- `<slug>.sdf` — the model. All 168 entries that name a PubChem compound have one.
- `index.json` — per slug: `source`, heavy-atom count, and the PubChem name it was built from.

Two sources, and the page says which:

- **pubchem** (138) — PubChem's own computed 3D conformer, downloaded once.
- **computed** (30) — generated here with RDKit (ETKDG, then an MMFF or UFF minimisation) from the
  compound's SMILES, because PubChem computes no 3D structure above about 50 heavy atoms, which
  rules out most peptides. A flexible peptide has many shapes and this is one low-energy one, not a
  measured structure. The entry page says so in plain words wherever one of these is shown.

Neither kind is an experimental structure: no crystallography, no NMR.

An entry usually names its PubChem record by name. Where PubChem holds the compound but does not
index it under its own name, the entry gives a CID instead: retatrutide is filed as
"Retatrutide (sodium salt)", so its entry reads `pubchem: "cid:171934787"`.

To rebuild after adding or renaming an entry:

    node tools/mol-list.js     # list the compounds, from the entry data
    python tools/mol.py        # fill in what is missing (--force rebuilds every file)

`tools/mol.py` needs `rdkit` (`pip install rdkit`) only for the computed ones.
