import { node } from '../unit4/node';

export default {
  id: 'cb-applications',
  title: 'Applications in Biotechnology',
  summary: 'Putting cells to work.',

  what: 'Cell-based biotechnology is the use of living cells, or parts of them, to make useful products and services.',

  why: 'This is where the rest of the course is applied: medicines, vaccines, crops, enzymes and environmental clean-up.',

  history: [
    { year: '1973', event: 'Cohen and Boyer transfer recombinant DNA into bacteria.' },
    { year: '1975', event: 'Köhler and Milstein make monoclonal antibodies (Nobel Prize 1984).' },
    { year: '1982', event: 'Human insulin made by bacteria is approved.' },
    { year: '2012', event: 'Doudna and Charpentier describe programmable CRISPR-Cas9 cutting (Nobel Prize 2020).' },
  ],

  now: 'Cells are used in the pharmaceutical, food, farm, energy and waste treatment sectors.',

  how: [
    'Choose a cell suited to the product: bacterium, yeast, plant or animal cell.',
    'Introduce or select the desired genes.',
    'Grow the cells under controlled conditions.',
    'Harvest the product or the cells.',
    'Purify and test before use.',
  ],

  production: [
    { title: 'Medicines', text: 'Insulin, monoclonal antibodies and vaccines.' },
    { title: 'Agriculture', text: 'Insect-resistant Bt crops and tissue-cultured planting material.' },
    { title: 'Environment', text: 'Microbes treat sewage and help clean oil spills.' },
  ],

  keyPoints: ['Upstream: cell growth. Downstream: recovery and purification.', 'Host choice depends on the product.', 'Sterility and quality testing matter.', 'Biosafety and ethics rules apply.'],

  diagram: {
    width: 320,
    height: 215,
    nodes: [
      node('gene', 60, 8, 200, 34, 'Gene and host cell', '#6D28D9', 'The product and producer are chosen.', 'The gene is placed in a vector and put into the host.', 'Human insulin gene in E. coli or yeast.', 'Recombinant DNA technology.'),
      node('up', 60, 64, 200, 34, 'Growth in bioreactor', '#047857', 'Cells multiply and make the product.', 'Temperature, pH, oxygen and nutrients are controlled.', 'CHO cells in large tanks.', 'Upstream processing.'),
      node('down', 60, 120, 200, 34, 'Purification', '#B45309', 'The product is separated from everything else.', 'Centrifugation, filtration and chromatography.', 'Protein A columns for antibodies.', 'Downstream processing.'),
      node('use', 60, 176, 200, 34, 'Tested product', '#1D4ED8', 'It is checked and released.', 'Purity, activity and safety tests.', 'A vaccine batch.', 'Quality control comes before use.'),
    ],
    edges: [{ from: 'gene', to: 'up' }, { from: 'up', to: 'down' }, { from: 'down', to: 'use' }],
    steps: [
      { title: 'Design', text: 'Gene and host.', highlight: ['gene'] },
      { title: 'Grow', text: 'Upstream.', highlight: ['up'] },
      { title: 'Recover', text: 'Downstream.', highlight: ['down'] },
      { title: 'Release', text: 'After testing.', highlight: ['use'] },
    ],
  },
};
