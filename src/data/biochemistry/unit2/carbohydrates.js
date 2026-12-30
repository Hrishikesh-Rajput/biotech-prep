import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bc-carbohydrates",
  title: "Carbohydrates and Sugar Isomerism",
  summary: "Mono-, di- and polysaccharides, their isomers, rings and glycosidic bonds.",
  what: "Carbohydrates are polyhydroxy aldehydes or ketones with the general formula (CH₂O)n, and they are the most abundant biomolecules on Earth. They serve as fuel (glucose), storage (starch, glycogen), structure (cellulose, chitin) and cell-surface signals. Monosaccharides are single sugars: aldoses carry an aldehyde (glucose) and ketoses a ketone (fructose); by carbon number they are trioses, pentoses (ribose) and hexoses. Isomers have the same formula but different structure: D and L forms are mirror images (enantiomers); epimers differ at one chiral carbon (glucose and galactose differ at C-4, glucose and mannose at C-2); anomers (α and β) differ at the new chiral carbon made when the ring closes. A molecule with n chiral carbons has 2ⁿ stereoisomers. In water glucose forms a six-membered pyranose ring and fructose and ribose form five-membered furanose rings; α and β forms interconvert through the open chain (mutarotation), giving about 36 % α and 64 % β glucose. Disaccharides are joined by glycosidic bonds: maltose is Glc α(1→4) Glc, lactose is Gal β(1→4) Glc and sucrose is Glc α(1→2) Fru β. Sucrose is non-reducing because both anomeric carbons are used in the bond. Polysaccharides: starch (amylose with α1→4 bonds; amylopectin with α1→6 branches) and glycogen (α, highly branched) store energy, while cellulose (β1→4, glucose) and chitin (β1→4, N-acetylglucosamine) give strength.",
  why: "Carbohydrates supply most of the energy of the cell and form the structure of plants, fungi and insects.",
  history: [
    {"year":"1891","event":"Emil Fischer works out the configuration of glucose."},
    {"year":"1902","event":"Fischer receives the Nobel Prize for his work on sugar and purine synthesis."},
    {"year":"1926","event":"Walter Haworth proposes the ring (Haworth) formula for sugars."},
  ],
  now: "Glucose and fructose syrups, bioethanol from cellulose and glycan-based drugs and vaccines are major products of carbohydrate science.",
  how: [
    "Draw the open chain and number the carbons from the carbonyl end; mark the chiral carbons.",
    "The carbonyl reacts with an OH on the same molecule to close a ring: glucose C-1 with C-5 gives a pyranose, fructose C-2 with C-5 gives a furanose.",
    "The new OH at the anomeric carbon points down (α) or up (β) in the Haworth formula; the two forms interconvert (mutarotation).",
    "Two sugars join by condensation: the anomeric OH of one reacts with an OH of the other, losing water to make a glycosidic bond named like α(1→4).",
    "Many units join to make chains: α(1→4) with α(1→6) branches gives starch and glycogen, and β(1→4) gives cellulose.",
    "Test for sugars: Molisch (all, purple ring), Benedict (reducing sugars, red precipitate), Seliwanoff (ketoses, red), iodine (starch blue-black, glycogen red-brown).",
  ],
  production: [
    {"title":"Health and diagnosis","text":"Blood glucose and glycated haemoglobin (HbA1c) are used to monitor diabetes; lactose intolerance is lactase deficiency."},
    {"title":"Industry","text":"Amylase and glucose isomerase turn starch into glucose and fructose syrups; cellulose is used for paper and bioethanol; chitosan for wound dressings."},
    {"title":"Medicine and blood groups","text":"Dextran is a plasma expander, and ABO blood groups are decided by the terminal sugars of cell-surface glycans."},
  ],
  keyPoints: [
    "(CH₂O)n; aldose and ketose; trioses, pentoses and hexoses; glucose is an aldohexose and fructose a ketohexose.",
    "Enantiomers (D and L), epimers (one centre), anomers (α and β), 2ⁿ stereoisomers.",
    "Glucose forms a pyranose ring, fructose and ribose form furanose rings; mutarotation gives 36 % α and 64 % β.",
    "Sucrose is non-reducing; maltose and lactose are reducing; lactose is Gal β(1→4) Glc.",
    "Starch and glycogen are α-glucose stores (glycogen more branched); cellulose and chitin are β-linked structural polymers.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Monosaccharides", '#3B82F6', "Single sugars, aldose or ketose.", "Glucose, fructose, ribose.", "Glucose C₆H₁₂O₆.", "Classify by carbon number."),
      node('n1', 170, 20, 130, 60, "Isomerism", '#EF4444', "Same formula, different structure.", "D/L, epimers, anomers.", "Glucose and galactose are epimers.", "2ⁿ stereoisomers."),
      node('n2', 20, 110, 130, 60, "Ring, mutarotation", '#F59E0B', "Cyclic hemiacetal forms.", "α and β interconvert in water.", "36 % α and 64 % β glucose.", "Pyranose and furanose."),
      node('n3', 170, 110, 130, 60, "Disaccharides", '#10B981', "Two sugars, glycosidic bond.", "Condensation with loss of water.", "Maltose, lactose, sucrose.", "Sucrose non-reducing."),
      node('n4', 20, 200, 130, 60, "Storage glucans", '#8B5CF6', "Starch and glycogen.", "α(1→4) chains, α(1→6) branches.", "Plants and animals.", "Glycogen is more branched."),
      node('n5', 170, 200, 130, 60, "Structural glycans", '#3B82F6', "Cellulose and chitin.", "β(1→4) linked chains.", "Plant wall, insect shell.", "Humans lack cellulase."),
    ],
    edges: [],
    steps: [
      { title: "Monosaccharides", text: "Single sugars, aldose or ketose. Glucose, fructose, ribose.", highlight: ['n0'] },
      { title: "Isomerism", text: "Same formula, different structure. D/L, epimers, anomers.", highlight: ['n1'] },
      { title: "Ring, mutarotation", text: "Cyclic hemiacetal forms. α and β interconvert in water.", highlight: ['n2'] },
      { title: "Disaccharides", text: "Two sugars, glycosidic bond. Condensation with loss of water.", highlight: ['n3'] },
      { title: "Storage glucans", text: "Starch and glycogen. α(1→4) chains, α(1→6) branches.", highlight: ['n4'] },
      { title: "Structural glycans", text: "Cellulose and chitin. β(1→4) linked chains.", highlight: ['n5'] },
    ],
  },
};
