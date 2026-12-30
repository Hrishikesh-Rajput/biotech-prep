import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bc-lipids-membranes",
  title: "Lipids and Biological Membranes",
  summary: "Fatty acids, phospholipids, sterols, the fluid mosaic membrane and transport across it.",
  what: "Lipids are biomolecules that dissolve in organic solvents and are poorly soluble in water. Fatty acids are long carboxylic acids (mostly 12-24 carbons, even numbered, such as palmitic C16 and stearic C18); saturated ones have no double bond and unsaturated ones have cis double bonds that kink the chain. Linoleic (ω-6) and linolenic (ω-3) acids are essential. Triacylglycerols (glycerol plus three fatty acids) store energy at 9 kcal/g, against 4 kcal/g for carbohydrate. Phospholipids have glycerol, two fatty acids, phosphate and a head group (such as choline in phosphatidylcholine), or are built on sphingosine (sphingomyelin); they are amphipathic, so in water they form a bilayer with tails inside. Sterols have four fused rings; cholesterol has a 3-OH, a C5=C6 double bond and a branched tail, regulates fluidity, and is the precursor of steroid hormones, bile acids and vitamin D. The fluid mosaic model (Singer and Nicolson, 1972) shows a fluid bilayer with integral and peripheral proteins and a glycocalyx of sugars on the outside. Passive transport needs no energy: simple diffusion, facilitated diffusion through channels or carriers (GLUT). Active transport moves solutes against a gradient: primary active transport uses ATP (Na⁺/K⁺ ATPase pumps 3 Na⁺ out and 2 K⁺ in), and secondary active transport uses a gradient (symport such as SGLT1 or antiport).",
  why: "Lipids store energy, build every cell membrane and act as hormones, and membrane transport decides what enters and leaves the cell.",
  history: [
    {"year":"1925","event":"Gorter and Grendel show that red cell lipids can cover twice the cell surface, suggesting a bilayer."},
    {"year":"1972","event":"Singer and Nicolson propose the fluid mosaic model."},
    {"year":"1997","event":"Simons and Ikonen propose lipid rafts."},
  ],
  now: "Liposomes and lipid nanoparticles carry mRNA vaccines and drugs into cells.",
  how: [
    "A fatty acid joins glycerol by ester bonds to make a triacylglycerol, or two fatty acids plus phosphate and a head group make a phospholipid.",
    "In water the amphipathic phospholipids turn their tails away from water, forming a bilayer (hydrophobic effect).",
    "Cholesterol sits between the phospholipids, making the membrane less fluid when warm and keeping it fluid when cold.",
    "Small non-polar molecules (O₂, CO₂) cross by simple diffusion; ions and polar molecules need channels or carriers.",
    "Primary active transport uses ATP: Na⁺/K⁺ ATPase moves 3 Na⁺ out and 2 K⁺ in per ATP, creating the gradient.",
    "Secondary active transport couples uphill movement of a solute to downhill movement of Na⁺: symport (same direction) or antiport (opposite).",
  ],
  production: [
    {"title":"Cardiovascular health","text":"LDL cholesterol and trans fats promote atherosclerosis; statins block HMG-CoA reductase; ω-3 acids protect."},
    {"title":"Transport drugs","text":"Digoxin blocks Na⁺/K⁺ ATPase; omeprazole blocks the gastric proton pump; oral rehydration uses Na⁺-glucose symport (SGLT1)."},
    {"title":"Disease and industry","text":"Cystic fibrosis is a defective CFTR chloride channel; premature babies lack lung surfactant; lecithin, soaps and biodiesel are lipid products."},
  ],
  keyPoints: [
    "Saturated fatty acids are straight; cis-unsaturated ones are kinked; linoleic and linolenic acids are essential.",
    "Triacylglycerol is glycerol with three fatty acids by ester bonds and yields 9 kcal/g.",
    "Phospholipid: glycerol, two fatty acids, phosphate and head group; amphipathic, forms bilayers.",
    "Cholesterol: four rings, 3-OH and tail; modulates fluidity; precursor of hormones, bile acids and vitamin D.",
    "Passive: diffusion, channels, carriers. Active: primary (Na⁺/K⁺ ATPase, 3 Na⁺ out and 2 K⁺ in) and secondary (symport, antiport).",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Fatty acids", '#3B82F6', "Carboxylic acid with long tail.", "Saturated or cis-unsaturated.", "Palmitic C16, linoleic.", "ω-3 and ω-6 are essential."),
      node('n1', 170, 20, 130, 60, "Phospholipids", '#EF4444', "Glycerol, 2 fatty acids, phosphate.", "Polar head, non-polar tails.", "Phosphatidylcholine.", "Amphipathic, form bilayer."),
      node('n2', 20, 110, 130, 60, "Cholesterol", '#F59E0B', "Sterol with four rings.", "Sits between phospholipids.", "Makes bile acids, vitamin D.", "Controls fluidity."),
      node('n3', 170, 110, 130, 60, "Fluid mosaic", '#10B981', "Lipid bilayer with proteins.", "Integral and peripheral proteins.", "Singer and Nicolson 1972.", "Lateral movement is fast."),
      node('n4', 20, 200, 130, 60, "Passive transport", '#8B5CF6', "No energy, down gradient.", "Diffusion, channel, carrier.", "GLUT glucose carrier.", "Facilitated needs a protein."),
      node('n5', 170, 200, 130, 60, "Active transport", '#3B82F6', "Against gradient, needs energy.", "ATP pump or ion gradient.", "Na⁺/K⁺ ATPase.", "3 Na⁺ out, 2 K⁺ in."),
    ],
    edges: [],
    steps: [
      { title: "Fatty acids", text: "Carboxylic acid with long tail. Saturated or cis-unsaturated.", highlight: ['n0'] },
      { title: "Phospholipids", text: "Glycerol, 2 fatty acids, phosphate. Polar head, non-polar tails.", highlight: ['n1'] },
      { title: "Cholesterol", text: "Sterol with four rings. Sits between phospholipids.", highlight: ['n2'] },
      { title: "Fluid mosaic", text: "Lipid bilayer with proteins. Integral and peripheral proteins.", highlight: ['n3'] },
      { title: "Passive transport", text: "No energy, down gradient. Diffusion, channel, carrier.", highlight: ['n4'] },
      { title: "Active transport", text: "Against gradient, needs energy. ATP pump or ion gradient.", highlight: ['n5'] },
    ],
  },
};
