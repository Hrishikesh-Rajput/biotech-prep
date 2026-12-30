export default {
  id: 'cb-er',
  title: 'Endoplasmic Reticulum (Rough and Smooth)',
  summary: 'The membrane network that makes proteins and lipids.',

  what: 'The endoplasmic reticulum is a network of membrane tubes and sacs that makes proteins (rough ER) and lipids (smooth ER).',

  why: 'The ER is where secreted proteins, membrane proteins and many lipids begin. Its ability to fold proteins correctly limits how much therapeutic protein a cultured cell can make.',

  history: [
    { year: '1945', event: 'Keith Porter, Albert Claude and Ernest Fullam see a lace-like network in cultured cells with the electron microscope.' },
    { year: '1953', event: 'Porter uses the name "endoplasmic reticulum".' },
    { year: '1975', event: 'Günter Blobel and Bernhard Dobberstein give experimental support for the signal hypothesis of protein targeting.' },
    { year: '1999', event: 'Blobel receives the Nobel Prize for showing that proteins carry signals that direct them in the cell.' },
  ],

  now: 'ER function is studied in diabetes, neurodegeneration and protein folding diseases, and it is engineered in production cell lines.',

  how: [
    'A signal sequence on a new protein is recognised by the signal recognition particle, which brings the ribosome to the ER membrane.',
    'The growing protein passes into the ER lumen or is inserted into the membrane.',
    'Chaperones help it fold, disulphide bonds form and sugar chains are often added (N-linked glycosylation).',
    'Correctly folded proteins leave in vesicles for the Golgi; badly folded ones are removed and degraded.',
    'Smooth ER makes lipids and steroids, detoxifies drugs (especially in liver cells) and stores calcium.',
    'In muscle cells the specialised smooth ER is called the sarcoplasmic reticulum.',
  ],

  production: [
    { title: 'Therapeutic protein production', text: 'CHO cells use their ER to fold and begin glycosylating antibodies.' },
    { title: 'Drug metabolism testing', text: 'Liver microsomes, small vesicles formed from broken ER, are used to study how drugs are broken down.' },
    { title: 'Protein folding disease', text: 'In the common form of cystic fibrosis, a misfolded CFTR protein is held in the ER and degraded.' },
  ],

  keyPoints: [
    'Rough ER has ribosomes: protein synthesis and folding.',
    'Smooth ER has none: lipids, detoxification, calcium storage.',
    'ER is continuous with the outer nuclear membrane.',
    'Misfolded proteins trigger the unfolded protein response.',
  ],

  diagram: {
    width: 320,
    height: 255,
    nodes: [
      { id: 'rib', type: 'rect', x: 60, y: 8, w: 200, h: 36, label: 'Ribosome starts protein', color: '#1E293B', info: 'What it is: Translation begins in the cytosol.\nHow: The ribosome reads mRNA in the cytosol first.\nExample: Insulin chains begin here.\nExam line: All translation starts on free ribosomes.' },
      { id: 'srp', type: 'rect', x: 60, y: 60, w: 200, h: 36, label: 'Signal sequence + SRP', color: '#1D4ED8', info: 'What it is: The signal recognition particle takes the ribosome to the ER.\nHow: SRP pauses translation and docks on its receptor.\nExample: Secreted antibodies carry such a signal.\nExam line: Signal hypothesis: Blobel.' },
      { id: 'lum', type: 'rect', x: 60, y: 112, w: 200, h: 36, label: 'Enters rough ER', color: '#047857', info: 'What it is: The chain moves through a translocon channel.\nHow: A channel called Sec61 opens for the chain.\nExample: Digestive enzymes of the pancreas.\nExam line: Co-translational translocation.' },
      { id: 'fold', type: 'rect', x: 60, y: 164, w: 200, h: 36, label: 'Folding and sugar adding', color: '#047857', info: 'What it is: Chaperones check the shape.\nHow: Chaperones such as BiP and calnexin hold the protein while it folds.\nExample: Disulphide bonds in antibodies.\nExam line: N-linked glycosylation begins here.' },
      { id: 'ves', type: 'rect', x: 60, y: 216, w: 200, h: 34, label: 'Vesicle to Golgi', color: '#B45309', info: 'What it is: Only properly folded proteins normally move on.\nHow: COPII coats bud the vesicle from the ER.\nExample: Collagen precursors leaving the ER.\nExam line: COPII goes forward, COPI returns.' },
    ],
    edges: [
      { from: 'rib', to: 'srp' },
      { from: 'srp', to: 'lum' },
      { from: 'lum', to: 'fold' },
      { from: 'fold', to: 'ves' },
    ],
    steps: [
      { title: 'Start', text: 'A free ribosome begins translating the mRNA.', highlight: ['rib'] },
      { title: 'Targeting', text: 'The signal sequence directs the ribosome to the ER.', highlight: ['srp'] },
      { title: 'Entry', text: 'The protein is threaded into the ER.', highlight: ['lum'] },
      { title: 'Quality control', text: 'The protein is folded, modified and checked.', highlight: ['fold'] },
      { title: 'Departure', text: 'A vesicle carries it to the Golgi apparatus.', highlight: ['ves'] },
    ],
  },
};
