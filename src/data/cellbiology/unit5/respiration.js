import { node } from '../unit4/node';

export default {
  id: 'cb-respiration',
  title: 'Cellular Respiration',
  summary: 'Releasing the energy of glucose as ATP.',

  what: 'Cellular respiration is the process by which a cell breaks down food molecules to make ATP.',

  why: 'ATP powers almost all cell work. Fermentation industries depend on controlling how cells use sugar with or without oxygen.',

  history: [
    { year: '1937', event: 'Hans Krebs describes the citric acid cycle (Nobel Prize 1953).' },
    { year: '1940', event: 'The steps of glycolysis are largely worked out by Embden, Meyerhof, Parnas and others.' },
    { year: '1961', event: 'Peter Mitchell proposes chemiosmosis.' },
    { year: '1997', event: 'Boyer and Walker share a Nobel Prize for ATP synthase.' },
  ],

  now: 'Used to design fermentations, study metabolic disease and monitor oxygen demand in bioreactors.',

  how: [
    'Glycolysis in the cytosol splits glucose into two pyruvate, with a net 2 ATP and 2 NADH.',
    'In mitochondria each pyruvate becomes acetyl CoA, releasing CO2.',
    'The Krebs cycle in the matrix gives NADH, FADH2, a little ATP or GTP, and CO2.',
    'The electron transport chain on the inner membrane pumps protons, and oxygen accepts the electrons to form water.',
    'ATP synthase uses the proton gradient to make most of the ATP.',
    'Without oxygen, fermentation regenerates NAD+ and gives lactate or ethanol and CO2.',
  ],

  production: [
    { title: 'Alcohol and bread', text: 'Yeast fermentation gives ethanol and carbon dioxide.' },
    { title: 'Dairy', text: 'Lactic acid bacteria make curd and cheese.' },
    { title: 'Bioreactor aeration', text: 'Oxygen supply decides how much cell mass and product are obtained.' },
  ],

  keyPoints: ['Glycolysis: cytosol. Krebs: matrix. ETC: inner membrane.', 'Total about 30 to 32 ATP per glucose; older books say 36 to 38.', 'Oxygen is the final electron acceptor.', 'Fermentation gives only the 2 ATP of glycolysis.'],

  diagram: {
    width: 320,
    height: 215,
    nodes: [
      node('gly', 60, 8, 200, 34, 'Glycolysis', '#1D4ED8', 'Glucose becomes two pyruvate.', 'Ten enzyme steps in the cytosol, needing no oxygen.', 'Red blood cells rely on it entirely.', 'Net 2 ATP and 2 NADH.'),
      node('ace', 60, 64, 200, 34, 'Acetyl CoA', '#6D28D9', 'Pyruvate loses a carbon and joins coenzyme A.', 'Pyruvate dehydrogenase does this in the matrix.', 'Thiamine is needed as a cofactor.', '2 CO2 and 2 NADH per glucose.'),
      node('kre', 60, 120, 200, 34, 'Krebs cycle', '#B45309', 'Acetyl groups are fully oxidised.', 'Electrons are loaded on NAD+ and FAD.', 'Also gives building blocks for amino acids.', 'Per glucose: 6 NADH, 2 FADH2, 2 ATP or GTP, 4 CO2.'),
      node('etc', 60, 176, 200, 34, 'Electron transport', '#047857', 'Most ATP is produced.', 'A proton gradient turns ATP synthase.', 'Cyanide stops it by blocking complex IV.', 'Oxidative phosphorylation.'),
    ],
    edges: [{ from: 'gly', to: 'ace' }, { from: 'ace', to: 'kre' }, { from: 'kre', to: 'etc' }],
    steps: [
      { title: 'Split', text: 'In the cytosol.', highlight: ['gly'] },
      { title: 'Prepare', text: 'Entering the mitochondrion.', highlight: ['ace'] },
      { title: 'Oxidise', text: 'In the matrix.', highlight: ['kre'] },
      { title: 'Harvest', text: 'On the inner membrane.', highlight: ['etc'] },
    ],
  },
};
