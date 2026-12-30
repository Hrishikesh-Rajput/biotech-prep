export default {
  id: 'cb-mito-chloro',
  title: 'Mitochondria and Chloroplasts',
  summary: 'The two energy-converting organelles.',

  why: 'Mitochondria release usable energy from food and chloroplasts capture energy from light. Together they power nearly all complex life, and they matter for disease, crop yield and the study of evolution.',

  history: [
    { year: '1883', event: 'A. F. W. Schimper describes chloroplasts as bodies that divide and are inherited.' },
    { year: '1898', event: 'Carl Benda introduces the name "mitochondrion".' },
    { year: '1961', event: 'Peter Mitchell proposes the chemiosmotic theory of ATP synthesis (Nobel Prize 1978).' },
    { year: '1967', event: 'Lynn Margulis strengthens the endosymbiotic theory.' },
    { year: '1997', event: 'Paul Boyer and John Walker share a Nobel Prize for explaining how ATP synthase works.' },
  ],

  now: 'They are studied in mitochondrial disease, ageing, herbicide design and crop improvement. Chloroplast DNA can be engineered to make large amounts of a protein in plants.',

  how: [
    'Both have two membranes, their own circular DNA and 70S ribosomes, and both divide by a fission-like process.',
    'Mitochondrion: the inner membrane folds into cristae that carry the electron transport chain and ATP synthase.',
    'The mitochondrial matrix holds the enzymes of the Krebs cycle.',
    'Chloroplast: thylakoid membranes, stacked into grana, carry out the light reactions.',
    'The stroma of the chloroplast is where the Calvin cycle fixes carbon dioxide into sugar.',
    'Both use a proton gradient across a membrane to drive ATP synthase.',
  ],

  production: [
    { title: 'Mitochondrial DNA testing', text: 'Used in tracing maternal ancestry and identifying old or damaged remains.' },
    { title: 'Herbicides', text: 'Several herbicides, such as atrazine, block photosynthetic electron transport.' },
    { title: 'Chloroplast engineering', text: 'Genes placed in chloroplast DNA can give high protein yields and are usually not spread by pollen in many crops.' },
  ],

  keyPoints: [
    'Mitochondria: aerobic respiration and ATP. Chloroplasts: photosynthesis.',
    'Cristae increase surface area in mitochondria; thylakoids do so in chloroplasts.',
    'Both have 70S ribosomes and circular DNA.',
    'Mitochondrial DNA is usually inherited from the mother in humans.',
  ],

  diagram: {
    width: 320,
    height: 215,
    nodes: [
      { id: 'mh', type: 'rect', x: 10, y: 8, w: 140, h: 32, label: 'Mitochondrion', color: '#BE185D', info: 'Releases energy from food molecules.' },
      { id: 'ch', type: 'rect', x: 170, y: 8, w: 140, h: 32, label: 'Chloroplast', color: '#15803D', info: 'Captures light energy and makes sugar.' },
      { id: 'mat', type: 'rect', x: 10, y: 58, w: 140, h: 38, label: 'Matrix:\nKrebs cycle', color: '#9D174D', info: 'Fuel is oxidised and electron carriers are loaded.' },
      { id: 'cri', type: 'rect', x: 10, y: 114, w: 140, h: 38, label: 'Cristae: electron\ntransport', color: '#9D174D', info: 'Electron flow pumps protons into the intermembrane space.' },
      { id: 'atp', type: 'rect', x: 10, y: 170, w: 140, h: 38, label: 'ATP', color: '#B45309', info: 'Protons flow back through ATP synthase, making ATP.' },
      { id: 'thy', type: 'rect', x: 170, y: 58, w: 140, h: 38, label: 'Thylakoid: light\nreactions', color: '#166534', info: 'Water is split, oxygen released, ATP and NADPH made.' },
      { id: 'str', type: 'rect', x: 170, y: 114, w: 140, h: 38, label: 'Stroma:\nCalvin cycle', color: '#166534', info: 'ATP and NADPH are used to fix carbon dioxide.' },
      { id: 'sug', type: 'rect', x: 170, y: 170, w: 140, h: 38, label: 'Sugar', color: '#B45309', info: 'The product used to build glucose, sucrose and starch.' },
    ],
    edges: [
      { from: 'mat', to: 'cri' },
      { from: 'cri', to: 'atp' },
      { from: 'thy', to: 'str' },
      { from: 'str', to: 'sug' },
    ],
    steps: [
      { title: 'Fuel is broken down', text: 'The Krebs cycle in the matrix loads electron carriers.', highlight: ['mat'] },
      { title: 'ATP is made', text: 'The cristae pump protons and ATP synthase uses them.', highlight: ['cri', 'atp'] },
      { title: 'Light is captured', text: 'Thylakoids make ATP and NADPH from light and water.', highlight: ['thy'] },
      { title: 'Sugar is built', text: 'The stroma uses them to fix carbon dioxide.', highlight: ['str', 'sug'] },
    ],
  },
};
