"""Atlas Codex: builds the 3D structure file for every compound entry that names a PubChem compound.

    node tools/mol-list.js         # list the compounds, from the entry data
    python tools/mol.py            # fill in what is missing
    python tools/mol.py --force    # rebuild every file

Two sources, and each file records which one it came from in a line the viewer reads:

  experimental=pubchem   PubChem's own computed 3D conformer, downloaded once. PubChem does not
                         compute one for molecules above about 50 heavy atoms, which rules out
                         most peptides.
  experimental=computed  Generated here with RDKit (ETKDG, then an MMFF or UFF minimisation) from
                         the compound's SMILES. A flexible molecule has many shapes; this is one
                         low-energy one, not a measured structure, and the page says so.

Output: mol/<slug>.sdf, plus mol/index.json listing each slug, its source and its atom count.
Needs rdkit (pip install rdkit); the download needs nothing but the standard library.
"""
import json, os, ssl, sys, time, urllib.parse, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "mol")
PUG = "https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/%s/%s"
UA = {"User-Agent": "atlas-codex-structure-build/1.0"}
FORCE = "--force" in sys.argv


def get(url, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=40) as r:
                return r.read().decode("utf-8", "replace")
        except Exception as e:
            if i == tries - 1:
                return None
            time.sleep(1.5 * (i + 1))
    return None


def ref(name):
    """An entry names its PubChem record by name, or by CID where PubChem does not index it
    under its own name (retatrutide is filed as "Retatrutide (sodium salt)")."""
    if name.startswith("cid:") and name[4:].isdigit():
        return "cid/" + name[4:]
    return "name/" + urllib.parse.quote(name)


def pubchem_3d(name):
    return get(PUG % (ref(name), "record/SDF?record_type=3d"))


def pubchem_smiles(name):
    for prop in ("SMILES", "CanonicalSMILES"):
        txt = get(PUG % (ref(name), "property/%s/TXT" % prop))
        if txt and not txt.startswith("Status:"):
            return txt.strip().splitlines()[0].strip()
    return None


def embed(smiles):
    """One low-energy conformer from SMILES. Returns the SDF text, or None."""
    from rdkit import Chem, RDLogger
    from rdkit.Chem import AllChem
    RDLogger.DisableLog("rdApp.*")
    m = Chem.MolFromSmiles(smiles)
    if m is None:
        return None
    m = Chem.AddHs(m)
    p = AllChem.ETKDGv3()
    p.randomSeed = 20261223          # same input gives the same file every build
    p.useRandomCoords = True
    p.maxIterations = 2000
    if AllChem.EmbedMolecule(m, p) != 0:
        p.useRandomCoords = True
        p.enforceChirality = False
        if AllChem.EmbedMolecule(m, p) != 0:
            return None
    try:
        if AllChem.MMFFHasAllMoleculeParams(m):
            AllChem.MMFFOptimizeMolecule(m, maxIters=2000)
        else:
            AllChem.UFFOptimizeMolecule(m, maxIters=2000)
    except Exception:
        pass
    return Chem.MolToMolBlock(m)


def heavy_atoms(sdf):
    try:
        n = int(sdf.splitlines()[3][0:3])
        return n
    except Exception:
        return 0


def main():
    os.makedirs(OUT, exist_ok=True)
    src = os.path.join(ROOT, "tools", "mol-list.json")
    if not os.path.exists(src):
        sys.exit("tools/mol-list.json is missing. Run: node tools/mol-list.js")
    items = json.load(open(src, encoding="utf8"))
    index = {}
    idx_path = os.path.join(OUT, "index.json")
    if os.path.exists(idx_path) and not FORCE:
        index = json.load(open(idx_path, encoding="utf8"))
    made = fetched = computed = failed = 0
    for it in items:
        slug, name = it["slug"], it["pubchem"]
        path = os.path.join(OUT, slug + ".sdf")
        if os.path.exists(path) and slug in index and not FORCE:
            continue
        sdf = pubchem_3d(name)
        source = "pubchem"
        if not sdf or "$$$$" not in sdf:
            smiles = it.get("smiles") or pubchem_smiles(name)
            if not smiles:
                print("  no smiles:", slug); failed += 1; continue
            sdf = embed(smiles)
            source = "computed"
            if not sdf:
                print("  embed failed:", slug); failed += 1; continue
            sdf = sdf.rstrip() + "\n$$$$\n"
        body = "> <ATLAS_SOURCE>\n%s\n\n%s" % (source, sdf)
        open(path, "w", encoding="utf8", newline="\n").write(sdf)
        index[slug] = {"source": source, "atoms": heavy_atoms(sdf), "name": name}
        made += 1
        if source == "pubchem":
            fetched += 1
        else:
            computed += 1
        print("  %-28s %s (%d atoms)" % (slug, source, index[slug]["atoms"]))
        time.sleep(0.25)
    json.dump(index, open(idx_path, "w", encoding="utf8"), indent=1, sort_keys=True)
    print("wrote %d file(s): %d from PubChem, %d computed, %d failed. %d in index."
          % (made, fetched, computed, failed, len(index)))


if __name__ == "__main__":
    main()
