import { node } from './node';

export default {
  id: 'cb-cancer',
  title: 'Cancer',
  summary: 'Uncontrolled division, invasion and spread.',

  what: 'Cancer is a disease in which cells divide without control and can invade other tissues.',

  why: 'Cancer is a major cause of death and a central target of biotechnology, from antibody drugs to cell therapy.',

  history: [
    { year: '1775', event: 'Percivall Pott links soot to cancer in chimney sweeps.' },
    { year: '1911', event: 'Peyton Rous shows that a virus can cause tumours in chickens (Nobel Prize 1966).' },
    { year: '1971', event: 'Alfred Knudson proposes the two-hit hypothesis for tumour suppressor genes.' },
    { year: '1976', event: 'Bishop, Varmus and colleagues show that a viral cancer gene has a normal cellular counterpart.' },
    { year: '2000', event: 'Hanahan and Weinberg describe the hallmarks of cancer.' },
  ],

  now: 'Tumours are increasingly tested for gene changes so that treatment can be matched to the patient.',

  how: [
    'Mutations build up in genes that control division, repair and death.',
    'Proto-oncogenes promote growth; an activating change makes them oncogenes.',
    'Tumour suppressor genes restrain growth; both copies usually have to be lost or disabled.',
    'Benign tumours stay in place; malignant tumours invade and can spread (metastasis).',
    'Tumours recruit new blood vessels (angiogenesis).',
  ],

  production: [
    { title: 'Monoclonal antibodies', text: 'Trastuzumab targets the HER2 protein in some breast cancers.' },
    { title: 'CAR-T therapy', text: 'A patient\'s T cells are engineered to attack certain blood cancers.' },
    { title: 'Vaccines', text: 'HPV and hepatitis B vaccines lower the risk of cancers caused by these viruses.' },
  ],

  keyPoints: ['Cancer usually needs several mutations.', 'Oncogene: gain of function. Tumour suppressor: loss of function.', 'TP53 is among the most often mutated genes.', 'Cancer cells often have active telomerase.'],

  diagram: {
    width: 320,
    height: 215,
    nodes: [
      node('mut', 60, 8, 200, 34, 'DNA mutations', '#475569', 'Changes collect in one cell line.', 'They come from copying errors, chemicals, radiation or viruses.', 'Tobacco smoke causes many mutations in lung cells.', 'Cancer is usually a multistep process.'),
      node('onc', 8, 66, 148, 44, 'Oncogene\nswitched on', '#B91C1C', 'A growth signal is stuck on.', 'Point mutation, gene amplification or translocation.', 'RAS mutations; the BCR-ABL fusion.', 'One altered copy can be enough to act.'),
      node('tsg', 164, 66, 148, 44, 'Suppressor\nlost', '#B45309', 'A brake is removed.', 'Deletion, mutation or silencing of both copies.', 'RB1 and TP53.', 'Knudson: two hits.'),
      node('tum', 60, 134, 200, 34, 'Tumour', '#6D28D9', 'A mass of dividing cells forms.', 'Cells ignore contact inhibition and avoid apoptosis.', 'A benign mole compared with a malignant melanoma.', 'Benign does not invade.'),
      node('met', 60, 180, 200, 32, 'Metastasis', '#1D4ED8', 'Cells spread to distant sites.', 'They lose adhesion, digest matrix and travel in blood or lymph.', 'Breast cancer spreading to bone.', 'Metastasis causes most cancer deaths.'),
    ],
    edges: [{ from: 'mut', to: 'onc' }, { from: 'mut', to: 'tsg' }, { from: 'onc', to: 'tum' }, { from: 'tsg', to: 'tum' }, { from: 'tum', to: 'met' }],
    steps: [
      { title: 'Damage', text: 'Mutations collect.', highlight: ['mut'] },
      { title: 'Lost control', text: 'Accelerator on, brake off.', highlight: ['onc', 'tsg'] },
      { title: 'Growth', text: 'A tumour forms.', highlight: ['tum'] },
      { title: 'Spread', text: 'Malignant cells travel.', highlight: ['met'] },
    ],
  },
};
