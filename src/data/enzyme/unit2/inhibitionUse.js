import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-inhibition-use",
  title: "Enzyme Inhibition in Drugs and Process Control",
  summary: "Competitive, uncompetitive and non-competitive inhibition, their plots and their use in medicine and in industry.",
  what: "An inhibitor lowers enzyme activity. Reversible inhibitors bind by weak bonds and can be removed; irreversible inhibitors bind covalently. A competitive inhibitor resembles the substrate and binds the active site, so it raises the apparent Km, Km(app) = Km(1 + [I]/Ki), while Vmax stays the same; a high substrate level overcomes it. An uncompetitive inhibitor binds only the ES complex and lowers both Vmax and Km by the factor (1 + [I]/Ki'), giving parallel lines on the double-reciprocal plot. A non-competitive (mixed with Ki = Ki') inhibitor binds E and ES equally at a site away from the active site: Vmax falls to Vmax/(1 + [I]/Ki) and Km is unchanged, so the lines meet on the x-axis; mixed inhibition changes both. Ki is the dissociation constant of the inhibitor and a small Ki means a strong inhibitor. In technology inhibition is both a problem and a tool: product inhibition and substrate inhibition limit reactors, while inhibitors are the basis of most enzyme-targeted drugs.",
  why: "Inhibition explains why reactors slow down and is the working principle of many drugs, pesticides and preservatives.",
  history: [
    {"year":"1940","event":"Woods and Fildes show that sulfonamides compete with p-aminobenzoic acid."},
    {"year":"1976","event":"Akira Endo isolates compactin, the first statin lead compound."},
    {"year":"1981","event":"Captopril, designed on the active site of ACE, is approved as an antihypertensive."},
  ],
  now: "Structure-based design gives HIV protease and kinase inhibitors, and engineered enzymes are made resistant to product inhibition.",
  how: [
    "Run the assay with several fixed inhibitor concentrations [I] and a range of [S].",
    "Draw Lineweaver-Burk lines: competitive lines meet on the y-axis, non-competitive lines meet on the x-axis, uncompetitive lines are parallel.",
    "Competitive: Vmax same, Km(app) = Km(1 + [I]/Ki). Worked example: Km = 2 mM, [I] = 10 µM, Ki = 5 µM gives Km(app) = 2 x (1 + 2) = 6 mM.",
    "Non-competitive: Km same, Vmax(app) = Vmax/(1 + [I]/Ki). With Vmax = 100 and [I]/Ki = 1, Vmax(app) = 50.",
    "Uncompetitive: both Km and Vmax divided by (1 + [I]/Ki'); with [I]/Ki' = 1 both are halved and the ratio Km/Vmax stays the same.",
    "Process control: remove the product (membrane, second enzyme), keep [S] below the level of substrate inhibition, or feed substrate gradually (fed-batch).",
  ],
  production: [
    {"title":"Drugs","text":"Statins compete with HMG-CoA for HMG-CoA reductase, captopril blocks ACE, methotrexate blocks DHFR, sulfonamides compete with PABA, allopurinol inhibits xanthine oxidase, penicillin inactivates transpeptidase."},
    {"title":"Antidote therapy","text":"Ethanol or fomepizole competes with methanol and ethylene glycol for alcohol dehydrogenase and stops formation of toxic products."},
    {"title":"Process control","text":"Galactose inhibits lactase and cellobiose inhibits cellulase, so beta-glucosidase is added to remove cellobiose; Ca2+ inhibits glucose isomerase while Mg2+ activates it."},
  ],
  keyPoints: [
    "Competitive: Km up, Vmax same, lines meet on y-axis, overcome by more substrate.",
    "Non-competitive: Vmax down, Km same, lines meet on x-axis, not overcome by substrate.",
    "Uncompetitive: Km and Vmax both down, parallel lines, binds only ES.",
    "Km(app) = Km(1 + [I]/Ki) for competitive; small Ki means strong inhibitor.",
    "Product and substrate inhibition limit reactor yield; irreversible inhibitors (penicillin, DFP) bind covalently.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Competitive", '#3B82F6', "Inhibitor binds active site.", "Km(app) = Km(1 + [I]/Ki).", "Statins, methotrexate.", "Vmax same, Km up."),
      node('n1', 170, 20, 130, 60, "Uncompetitive", '#EF4444', "Binds only ES complex.", "Both Km and Vmax fall.", "Lithium on inositol monophosphatase.", "Parallel lines."),
      node('n2', 20, 110, 130, 60, "Non-competitive", '#F59E0B', "Binds E and ES at another site.", "Vmax(app) = Vmax/(1 + [I]/Ki).", "Heavy metals such as Pb.", "Km same, Vmax down."),
      node('n3', 170, 110, 130, 60, "Irreversible", '#10B981', "Covalent, permanent.", "Reacts with a residue of the active site.", "Penicillin, DFP, aspirin on COX.", "Activity does not return on dilution."),
      node('n4', 20, 200, 130, 60, "Product inhibition", '#8B5CF6', "Product competes for the active site.", "Remove product or add a helper enzyme.", "Cellobiose on cellulase.", "Limits reactor yield."),
    ],
    edges: [],
    steps: [
      { title: "Competitive", text: "Inhibitor binds active site. Km(app) = Km(1 + [I]/Ki).", highlight: ['n0'] },
      { title: "Uncompetitive", text: "Binds only ES complex. Both Km and Vmax fall.", highlight: ['n1'] },
      { title: "Non-competitive", text: "Binds E and ES at another site. Vmax(app) = Vmax/(1 + [I]/Ki).", highlight: ['n2'] },
      { title: "Irreversible", text: "Covalent, permanent. Reacts with a residue of the active site.", highlight: ['n3'] },
      { title: "Product inhibition", text: "Product competes for the active site. Remove product or add a helper enzyme.", highlight: ['n4'] },
    ],
  },
};
