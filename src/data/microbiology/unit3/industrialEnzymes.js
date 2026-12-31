import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-industrial-enzymes",
  title: "Amylase, Protease, Lipase and Immobilization",
  summary: "Microbial enzyme production, recovery and the five methods of immobilizing enzymes or cells.",
  what: "Industrial enzymes are made by microbes in bulk and used outside the cell. Alpha-amylase comes from Bacillus licheniformis, B. amyloliquefaciens (heat stable) or Aspergillus oryzae and cuts internal alpha-1,4 bonds of starch to dextrins, maltose and glucose. Protease comes from B. licheniformis (alkaline subtilisin), B. subtilis or fungi and cuts peptide bonds; lipase comes from Candida rugosa, Candida antarctica, Rhizomucor miehei, Aspergillus niger or Pseudomonas and splits fats into free fatty acids and glycerol (and can reverse in low water to make esters). The enzymes are extracellular proteins; there is no long pathway but gene induction by starch, protein or oil, repression by glucose, and secretion with a signal peptide. Media use starch, soy meal, peptone or oil with Ca2+ and aeration at 30-37 C for 2-4 days. Recovery removes cells, concentrates by ultrafiltration, precipitates or spray-dries with stabilizers and granulates. Immobilization fixes an enzyme or cell so that it can be reused, by adsorption, covalent binding, entrapment, encapsulation or cross-linking.",
  why: "Enzymes replace harsh chemicals in many industries, and immobilization makes them reusable.",
  history: [
    {"year":"1894","event":"Jokichi Takamine patents Takadiastase, a fungal amylase preparation."},
    {"year":"1960s","event":"Bacillus protease is added to detergents."},
    {"year":"1970s","event":"Immobilized glucose isomerase starts high-fructose corn syrup production."},
  ],
  now: "Enzymes are produced by engineered microbes and are common in detergents, food and fuels.",
  how: [
    "Amylase: ferment Bacillus or Aspergillus on starch with soy meal and Ca2+, 30-37 C, pH 6-7, aerobic, 2-4 days; starch induces the gene and glucose represses it.",
    "Protease: ferment Bacillus on soy meal or casein with limited glucose at pH 7-10; the pre-pro-enzyme is secreted and the pro-peptide is cleaved; production starts at late log phase.",
    "Lipase: grow Candida or Rhizomucor with 1-2 percent oil and an emulsifier, aerobic, 28-37 C; the enzyme is activated at the oil-water interface (lid opens).",
    "Recovery of all three: flocculate and centrifuge or filter cells, ultrafiltration to concentrate, precipitate with ammonium sulphate or solvent, add stabilizers and spray-dry or granulate.",
    "Immobilization: choose adsorption, covalent binding, entrapment, encapsulation or cross-linking, then pack in a column for continuous use.",
  ],
  production: [
    {"title":"Enzyme uses","text":"Amylase in HFCS, baking, brewing and textiles; protease in detergents, leather and cheese; lipase in detergents, dairy flavour and biodiesel."},
    {"title":"Immobilized systems","text":"Glucose isomerase for high-fructose syrup, penicillin G acylase on epoxy resin for 6-APA, aminoacylase on DEAE-Sephadex, lactase for lactose-free milk, alginate yeast for ethanol."},
    {"title":"Advantages and limits","text":"Reuse, continuous reactors, stability and enzyme-free product; but loss of activity, support cost and slow substrate diffusion."},
  ],
  keyPoints: [
    "Enzymes are extracellular; induced by starch, protein or oil and repressed by glucose.",
    "Amylase needs Ca2+ and uses heat-stable Bacillus; protease is the largest detergent enzyme.",
    "Lipase works at the oil-water interface and can make esters in low water.",
    "Immobilization: adsorption, covalent binding, entrapment, encapsulation, cross-linking.",
    "Recovery: remove cells, ultrafiltration, precipitate or dry, stabilize, granulate.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 20, 20, 130, 60, "Amylase", '#3B82F6', "B. licheniformis, A. oryzae; starch plus Ca2+.", "Cuts alpha-1,4 bonds to dextrins.", "Used for HFCS syrup.", "Glucose represses."),
      node('n1', 170, 20, 130, 60, "Protease", '#EF4444', "B. licheniformis subtilisin.", "Soy or casein, pH 9-10.", "Detergents, leather, cheese.", "Late log phase."),
      node('n2', 20, 110, 130, 60, "Lipase", '#F59E0B', "Candida rugosa, R. miehei.", "Oil inducer with emulsifier.", "Detergent, dairy, biodiesel.", "Lid opens at interface."),
      node('n3', 170, 110, 130, 60, "Adsorption", '#10B981', "Weak bonds to resin or carbon.", "Simple and cheap.", "Leaks with pH change.", "DEAE-cellulose."),
      node('n4', 20, 200, 130, 60, "Covalent binding", '#8B5CF6', "Bonds to epoxy or CNBr support.", "Very stable, no leaching.", "Penicillin acylase on epoxy resin.", "May lower activity."),
      node('n5', 170, 200, 130, 60, "Entrapment", '#3B82F6', "Held in gel lattice.", "Calcium alginate, carrageenan.", "Yeast cells for ethanol.", "Large substrates limited."),
      node('n6', 20, 290, 130, 60, "Encapsulation", '#EF4444', "Inside a semi-permeable membrane.", "Microcapsule or hollow fibre.", "Enzyme protected.", "Only small molecules cross."),
      node('n7', 170, 290, 130, 60, "Cross-linking", '#F59E0B', "Glutaraldehyde links enzymes.", "No carrier needed.", "Forms CLEAs.", "Soft, less active."),
    ],
    edges: [],
    steps: [
      { title: "Amylase", text: "B. licheniformis, A. oryzae; starch plus Ca2+. Cuts alpha-1,4 bonds to dextrins.", highlight: ['n0'] },
      { title: "Protease", text: "B. licheniformis subtilisin. Soy or casein, pH 9-10.", highlight: ['n1'] },
      { title: "Lipase", text: "Candida rugosa, R. miehei. Oil inducer with emulsifier.", highlight: ['n2'] },
      { title: "Adsorption", text: "Weak bonds to resin or carbon. Simple and cheap.", highlight: ['n3'] },
      { title: "Covalent binding", text: "Bonds to epoxy or CNBr support. Very stable, no leaching.", highlight: ['n4'] },
      { title: "Entrapment", text: "Held in gel lattice. Calcium alginate, carrageenan.", highlight: ['n5'] },
      { title: "Encapsulation", text: "Inside a semi-permeable membrane. Microcapsule or hollow fibre.", highlight: ['n6'] },
      { title: "Cross-linking", text: "Glutaraldehyde links enzymes. No carrier needed.", highlight: ['n7'] },
    ],
  },
};
