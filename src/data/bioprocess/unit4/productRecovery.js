import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-product-recovery",
  title: "Product Recovery and Purification",
  summary: "Extraction, precipitation, membranes and chromatography.",
  what: "Once the broth is clear, the product is concentrated and purified. Solvent extraction moves the product from the water into another liquid; the partition coefficient K = C_solvent / C_water (at equilibrium) shows how well it moves. Penicillin is a classic case: at pH about 2.5 it is un-ionised and goes into amyl or butyl acetate, then it is back-extracted into water at about pH 7 to 7.5. Aqueous two-phase systems (ATPS) use two water-rich layers, such as polyethylene glycol (PEG) and dextran or PEG and phosphate, to separate proteins gently. Precipitation lowers protein solubility: ammonium sulphate salting out is cheap, stabilises proteins and is used in cuts such as 0 to 30 and 30 to 60 percent saturation; ethanol, acetone, PEG and pH near the isoelectric point also work. Membrane processes are driven by pressure or concentration: microfiltration (about 0.1 to 10 micrometre, removes cells), ultrafiltration (molecular weight cut-off about 1 to 1000 kDa, concentrates proteins and removes small molecules), dialysis (small molecules cross a membrane by diffusion, used for desalting) and reverse osmosis (very high pressure, rejects salts, used for water). Chromatography gives the high purity: ion exchange (charge; DEAE is an anion exchanger and CM a cation exchanger), gel filtration (size; large molecules come out first), affinity (specific binding, such as His-tag on Ni-NTA or antibody on Protein A) and hydrophobic interaction chromatography, HIC (binds at high salt and is eluted by lowering salt).",
  why: "Purification decides product quality and safety, and it is often the largest part of the cost.",
  history: [
    {"year":"1888","event":"Hofmeister studies salting out of proteins; ammonium sulphate precipitation grows from this."},
    {"year":"1903","event":"Mikhail Tswett describes chromatography by separating plant pigments on a column."},
    {"year":"1960s","event":"Loeb and Sourirajan make the asymmetric cellulose acetate membrane that made reverse osmosis practical."},
  ],
  now: "Protein A affinity and tangential-flow ultrafiltration are standard in every monoclonal antibody plant.",
  how: [
    "Concentrate and capture: precipitate with ammonium sulphate or extract with solvent or ATPS to cut volume and remove bulk impurities.",
    "Solvent extraction: single-stage fraction extracted = K R / (1 + K R), where R = V_solvent / V_water. Worked example: K = 4 and equal volumes (R = 1) gives 4 / 5 = 0.8, so 80 percent is extracted in one stage; a second stage lifts it to 96 percent.",
    "Use membranes: microfiltration clarifies, ultrafiltration concentrates, diafiltration (adding buffer while filtering) exchanges buffer, dialysis desalts small samples, reverse osmosis makes pure water.",
    "Run chromatography in order: capture by ion exchange or affinity, intermediate step by HIC, final polishing by gel filtration.",
    "Load the sample, wash away unbound material, elute the product (salt or pH gradient for ion exchange, imidazole for His-tag, falling salt for HIC), then collect fractions and assay them.",
  ],
  production: [
    {"title":"Antibiotics","text":"Penicillin is extracted into butyl acetate at low pH and returned to water at neutral pH."},
    {"title":"Biopharmaceuticals","text":"Monoclonal antibodies are captured on Protein A and polished by ion exchange."},
    {"title":"Enzymes and water","text":"Ultrafiltration concentrates industrial enzymes and reverse osmosis supplies pure water."},
  ],
  keyPoints: [
    "Partition coefficient K = C_extract / C_raffinate; fraction extracted = K R / (1 + K R).",
    "Ammonium sulphate salting out: cheap, safe for proteins, high solubility; used at percent saturation cuts.",
    "Pore size order: microfiltration larger than ultrafiltration larger than reverse osmosis; dialysis uses diffusion, not pressure.",
    "Ion exchange by charge, gel filtration by size (big first), affinity by specific binding, HIC by hydrophobicity at high salt.",
    "ATPS uses PEG with dextran or phosphate; both layers are mostly water, so proteins stay active.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Solvent extraction", '#3B82F6', "Product moves into a solvent.", "K = C solvent / C water.", "Penicillin in butyl acetate.", "Give pH logic."),
      node('n1', 170, 20, 130, 60, "ATPS", '#EF4444', "Two water layers.", "PEG with dextran or salt.", "Protein partition.", "Gentle for enzymes."),
      node('n2', 20, 110, 130, 60, "Salting out", '#F59E0B', "Salt lowers solubility.", "Add ammonium sulphate to saturation cut.", "0 to 30 then 30 to 60 percent.", "Know why salt is chosen."),
      node('n3', 170, 110, 130, 60, "Membranes", '#10B981', "Filter by size or pressure.", "MF, UF, dialysis, RO.", "Antibody concentration.", "Order the pore sizes."),
      node('n4', 20, 200, 130, 60, "Ion exchange", '#8B5CF6', "Binds by charge.", "DEAE anion, CM cation; salt elutes.", "Capture step.", "Say pH versus pI."),
      node('n5', 170, 200, 130, 60, "Gel and affinity", '#3B82F6', "Size or specific binding.", "Large elutes first; ligand binds.", "Protein A for IgG.", "HIC: high salt binds."),
    ],
    edges: [],
    steps: [
      { title: "Solvent extraction", text: "Product moves into a solvent. K = C solvent / C water.", highlight: ['n0'] },
      { title: "ATPS", text: "Two water layers. PEG with dextran or salt.", highlight: ['n1'] },
      { title: "Salting out", text: "Salt lowers solubility. Add ammonium sulphate to saturation cut.", highlight: ['n2'] },
      { title: "Membranes", text: "Filter by size or pressure. MF, UF, dialysis, RO.", highlight: ['n3'] },
      { title: "Ion exchange", text: "Binds by charge. DEAE anion, CM cation; salt elutes.", highlight: ['n4'] },
      { title: "Gel and affinity", text: "Size or specific binding. Large elutes first; ligand binds.", highlight: ['n5'] },
    ],
  },
};
