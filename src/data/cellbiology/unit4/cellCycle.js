import { node } from './node';

export default {
  id: 'cb-cycle',
  title: 'Cell Cycle Overview',
  summary: 'The ordered events by which one cell becomes two.',

  what: 'The cell cycle is the series of stages a cell passes through to grow, copy its DNA and divide.',

  why: 'Growth, healing and reproduction depend on cells copying themselves accurately. Cell culture, cancer treatment and fermentation all depend on how fast and how faithfully cells divide.',

  history: [
    { year: '1882', event: 'Walther Flemming publishes a detailed account of mitosis.' },
    { year: '1951', event: 'HeLa cells, taken from Henrietta Lacks without consent, become the first widely grown human cell line.' },
    { year: '1953', event: 'Howard and Pelc show that DNA is copied during a distinct part of interphase, leading to the G1, S and G2 scheme.' },
    { year: '2001', event: 'Hartwell, Hunt and Nurse receive the Nobel Prize for key regulators of the cell cycle.' },
  ],

  now: 'The cell cycle is measured in cancer diagnosis, drug testing and bioprocess monitoring, often by flow cytometry.',

  how: [
    'The cycle has two main parts: interphase and the M phase.',
    'Interphase consists of G1, S and G2.',
    'The M phase consists of mitosis (nuclear division) and cytokinesis (division of the cytoplasm).',
    'Cells may leave G1 and rest in G0.',
    'A typical cultured human cell takes about 24 hours; yeast can take about 90 minutes.',
  ],

  production: [
    { title: 'Cell culture', text: 'Doubling time decides when cells are passaged or harvested.' },
    { title: 'Chemotherapy', text: 'Many drugs act mainly on dividing cells.' },
    { title: 'Flow cytometry', text: 'Staining DNA shows what fraction of cells is in each phase.' },
  ],

  keyPoints: ['Order: G1, S, G2, M.', 'Interphase takes most of the time.', 'G0 is a resting state outside the cycle.', 'Phase times differ between cell types.'],

  diagram: {
    width: 320,
    height: 210,
    nodes: [
      node('g1', 60, 8, 200, 34, 'G1: growth', '#1D4ED8', 'The cell grows and makes proteins and organelles.', 'Growth signals raise cyclin D, which helps the cell commit to division.', 'Liver cells stay near this stage until injury.', 'G1 is usually the most variable phase in length.'),
      node('s', 60, 60, 200, 34, 'S: DNA copied', '#047857', 'Every chromosome is replicated.', 'DNA polymerases copy from many origins; each chromosome ends with two sister chromatids.', 'DNA content of a diploid cell goes from 2C to 4C.', 'Chromosome number does not double in S phase.'),
      node('g2', 60, 112, 200, 34, 'G2: preparation', '#B45309', 'The cell grows further and checks its DNA.', 'Cyclin B builds up and repair systems fix damage.', 'Radiation-damaged cells often pause here.', 'G2 lies between DNA synthesis and mitosis.'),
      node('m', 60, 164, 200, 34, 'M: division', '#B91C1C', 'The nucleus and then the cytoplasm divide.', 'A spindle separates sister chromatids into two equal sets.', 'Onion root tips show many dividing cells.', 'M phase is the shortest main phase.'),
    ],
    edges: [{ from: 'g1', to: 's' }, { from: 's', to: 'g2' }, { from: 'g2', to: 'm' }],
    steps: [
      { title: 'G1', text: 'The cell grows.', highlight: ['g1'] },
      { title: 'S', text: 'DNA is copied.', highlight: ['s'] },
      { title: 'G2', text: 'The cell gets ready.', highlight: ['g2'] },
      { title: 'M', text: 'The cell divides.', highlight: ['m'] },
    ],
  },
};
