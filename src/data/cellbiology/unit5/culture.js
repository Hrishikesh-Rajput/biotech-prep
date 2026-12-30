import { node } from '../unit4/node';

export default {
  id: 'cb-culture',
  title: 'Introduction to Cell Culture',
  summary: 'Growing cells outside the body.',

  what: 'Cell culture is the growth of cells in a controlled, sterile environment outside the living organism.',

  why: 'It provides cells for research, drug testing, vaccine and antibody production and tissue engineering.',

  history: [
    { year: '1907', event: 'Ross Harrison grows nerve fibres in a drop of lymph.' },
    { year: '1951', event: 'The HeLa cell line is established from cells taken without the patient\'s consent.' },
    { year: '1955', event: 'Harry Eagle develops a defined culture medium.' },
    { year: '1961', event: 'Hayflick and Moorhead show that normal human cells divide a limited number of times.' },
  ],

  now: 'Used in pharmaceutical manufacturing, diagnostics, toxicity testing and regenerative medicine.',

  how: [
    'Primary culture is taken directly from tissue.',
    'A cell line is obtained by subculturing; some are finite and some continuous.',
    'Media supply glucose, amino acids, vitamins, salts and often serum.',
    'Mammalian cells are usually kept at 37°C, about 5% CO2 and pH 7.2 to 7.4.',
    'Adherent cells grow on a surface; suspension cells float.',
    'Aseptic technique in a biosafety cabinet prevents contamination.',
  ],

  production: [
    { title: 'Vaccines', text: 'Vero cells are used to grow viruses for some vaccines.' },
    { title: 'Antibodies', text: 'CHO cells are the most common mammalian host.' },
    { title: 'Testing', text: 'Cultured cells reduce some uses of animals in toxicity tests.' },
  ],

  keyPoints: ['Sterility is essential.', 'Passaging moves cells to fresh medium.', 'Cryopreservation uses DMSO and liquid nitrogen.', 'Mycoplasma contamination is hard to see and must be tested for.'],

  diagram: {
    width: 320,
    height: 215,
    nodes: [
      node('tis', 60, 8, 200, 34, 'Tissue sample', '#B91C1C', 'The starting material.', 'It is cut and treated with enzymes to free the cells.', 'Skin biopsy.', 'Consent and ethics approval are required for human tissue.'),
      node('pri', 60, 64, 200, 34, 'Primary culture', '#B45309', 'First growth outside the body.', 'Cells attach and begin to divide.', 'Fibroblasts growing from a biopsy.', 'Closest to the original tissue.'),
      node('pas', 60, 120, 200, 34, 'Passaging', '#047857', 'Crowded cells are split into new vessels.', 'Trypsin detaches adherent cells.', 'Splitting at about 80% confluence.', 'Each split is one passage.'),
      node('bank', 60, 176, 200, 34, 'Cell line and storage', '#1D4ED8', 'Cells are kept for later use.', 'Frozen slowly with a cryoprotectant.', 'HeLa, Vero and CHO lines.', 'Freeze slowly, thaw quickly.'),
    ],
    edges: [{ from: 'tis', to: 'pri' }, { from: 'pri', to: 'pas' }, { from: 'pas', to: 'bank' }],
    steps: [
      { title: 'Collect', text: 'Tissue.', highlight: ['tis'] },
      { title: 'First growth', text: 'Primary culture.', highlight: ['pri'] },
      { title: 'Expand', text: 'Passaging.', highlight: ['pas'] },
      { title: 'Keep', text: 'Banking.', highlight: ['bank'] },
    ],
  },
};
