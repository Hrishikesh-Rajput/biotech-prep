import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-non-aqueous-green",
  title: "Non-Aqueous Enzymology, Nanobiocatalysis and Green Chemistry",
  summary: "Enzymes in organic solvents, nanocatalysts, green chemistry, market and regulation.",
  what: "Many enzymes work in organic solvents, as shown by Klibanov in the 1980s with lipases, as long as they keep a thin essential layer of water around them. Such media dissolve poorly soluble substrates, shift the balance from hydrolysis to synthesis (esterification, transesterification, peptide synthesis), reduce water-dependent side reactions and often raise the thermal stability of the enzyme. Hydrophobic solvents with a high log P (above about 4) strip less water and so keep the enzyme more active. Enzymes can be used as powders, immobilized, in reverse micelles, in ionic liquids or in supercritical carbon dioxide. Nanobiocatalysis fixes enzymes on nanoparticles, nanofibres, nanotubes or magnetic beads, which give high surface area and easy recovery. Green chemistry (the 12 principles of Anastas and Warner) favours biocatalysis because it is mild, selective and low in waste, which is measured by the E-factor, kg waste per kg product. The industrial enzyme market is worth several billion US dollars a year, led by detergents, food, feed and bioethanol, and food enzymes are controlled by agencies like the US FDA (GRAS status), EFSA in Europe and JECFA of FAO and WHO.",
  why: "These ideas let enzymes make drugs and chemicals that water cannot dissolve, with less waste and cost.",
  history: [
    {"year":"1984","event":"Zaks and Klibanov show that enzymes are active in nearly anhydrous organic solvents."},
    {"year":"1998","event":"Anastas and Warner publish the 12 principles of green chemistry."},
    {"year":"2010","event":"An engineered transaminase is used to make the diabetes drug sitagliptin."},
  ],
  now: "Directed evolution, which won the 2018 Nobel Prize in Chemistry for Frances Arnold, supplies enzymes that work in solvents and at high temperature.",
  how: [
    "Choose a hydrophobic solvent of high log P and keep the water activity just enough for the enzyme.",
    "Use the enzyme as a powder or immobilized on a support, or in reverse micelles, so it does not dissolve.",
    "Add the substrates, such as an acid and an alcohol, and run the reaction at mild temperature.",
    "Remove the water formed, for example with molecular sieves, to push the equilibrium towards the ester.",
    "Filter or magnetically remove the enzyme for reuse and recover the product.",
  ],
  production: [
    {"title":"Pharma","text":"Chiral alcohols, esters and amides are made with high selectivity by lipases and transaminases."},
    {"title":"Green industry","text":"Enzymes replace metal catalysts and strong acids and give lower waste and energy use."},
    {"title":"Market and rules","text":"Large firms sell enzymes for detergents, food, feed and fuel, and rules require safe strains, purity and allergy control."},
  ],
  keyPoints: [
    "Enzymes need a thin layer of essential water even in organic solvents.",
    "Solvents with log P above about 4 are generally the best for enzyme activity.",
    "Low water shifts the equilibrium from hydrolysis to synthesis.",
    "The E-factor is the kg of waste produced per kg of product.",
    "Food enzymes are regulated by FDA (GRAS), EFSA and JECFA; dust of enzyme can cause occupational allergy, so granules are used.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Organic solvent", '#3B82F6', "Dissolves hydrophobic substrates.", "Keep the essential water layer.", "Hexane or toluene.", "High log P is best."),
      node('n1', 50, 74, 220, 40, "Enzyme form", '#EF4444', "Powder, immobilized, reverse micelle or ionic liquid.", "Prevents the enzyme dissolving.", "Lipase on beads.", "Allows reuse."),
      node('n2', 50, 138, 220, 40, "Synthesis", '#F59E0B', "Esterification and transesterification.", "Low water favours synthesis.", "Ester flavours.", "Equilibrium shift."),
      node('n3', 50, 202, 220, 40, "Nanobiocatalyst", '#10B981', "Enzyme on nanoparticle or nanotube.", "High surface area, magnetic recovery.", "Lipase on iron oxide.", "Easy reuse."),
      node('n4', 50, 266, 220, 40, "Green and regulated", '#8B5CF6', "Low waste, mild, safe.", "Follow the 12 principles and agency rules.", "Transaminase in sitagliptin.", "Low E-factor."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Organic solvent", text: "Dissolves hydrophobic substrates. Keep the essential water layer.", highlight: ['n0'] },
      { title: "Enzyme form", text: "Powder, immobilized, reverse micelle or ionic liquid. Prevents the enzyme dissolving.", highlight: ['n1'] },
      { title: "Synthesis", text: "Esterification and transesterification. Low water favours synthesis.", highlight: ['n2'] },
      { title: "Nanobiocatalyst", text: "Enzyme on nanoparticle or nanotube. High surface area, magnetic recovery.", highlight: ['n3'] },
      { title: "Green and regulated", text: "Low waste, mild, safe. Follow the 12 principles and agency rules.", highlight: ['n4'] },
    ],
  },
};
