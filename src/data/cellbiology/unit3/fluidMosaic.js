export default {
  id: 'cb-fluid-mosaic',
  title: 'Fluid Mosaic Model',
  summary: 'Why the membrane moves like a fluid and why its two faces differ.',

  what: 'The fluid mosaic model describes the membrane as a fluid layer of lipids with proteins scattered in it.',

  why: 'Transport and signalling both depend on proteins that can move and meet inside the membrane. The model explains how this happens and why cells must control membrane fluidity.',

  history: [
    { year: '1970', event: 'Frye and Edidin fuse mouse and human cells and see their membrane proteins mix.' },
    { year: '1972', event: 'Singer and Nicolson propose the fluid mosaic model.' },
    { year: '1972', event: 'Mark Bretscher describes the unequal distribution of lipids between the two layers.' },
    { year: '1997', event: 'Simons and Ikonen put forward the lipid raft hypothesis.' },
  ],

  now: 'The model guides liposome design, drug delivery, cryopreservation of cells and the study of how viruses enter cells.',

  how: [
    'Lipids move sideways rapidly and rotate; flipping from one layer to the other is rare without enzymes.',
    'Flippases, floppases and scramblases move lipids between the layers.',
    'Unsaturated fatty acid tails and shorter tails increase fluidity.',
    'Cholesterol buffers fluidity: it restrains movement at high temperature and prevents tight packing at low temperature.',
    'The two faces differ: sugar chains face outwards, and phosphatidylserine is normally kept on the inner face.',
    'Some proteins are held in place by the cytoskeleton, the matrix or neighbouring cells.',
  ],

  production: [
    { title: 'Cryopreservation', text: 'Protective agents and controlled cooling help cell membranes survive freezing.' },
    { title: 'Fermentation', text: 'Microbes change their fatty acids with temperature, which affects how well industrial strains grow.' },
    { title: 'Apoptosis assay', text: 'Annexin V binds phosphatidylserine that appears on the outside of dying cells.' },
  ],

  keyPoints: [
    'Fluid: lipids and proteins can move in the plane of the membrane.',
    'Mosaic: proteins are scattered through the bilayer.',
    'Asymmetric: the two layers have different compositions.',
    'Lipid rafts are still debated in their size and lifetime.',
  ],

  diagram: {
    width: 320,
    height: 190,
    nodes: [
      { id: 'lat', type: 'rect', x: 8, y: 12, w: 148, h: 44, label: 'Sideways movement\n(fast)', color: '#047857', info: 'What it is: A lipid can swap places with its neighbours very often.\nHow: Molecules jostle and change places in the same layer.\nExample: Recovery after photobleaching (FRAP) measures it.\nExam line: Lateral diffusion.' },
      { id: 'flip', type: 'rect', x: 164, y: 12, w: 148, h: 44, label: 'Flip-flop\n(rare unaided)', color: '#B91C1C', info: 'What it is: The polar head must cross the oily core, so enzymes help.\nHow: Flippases and scramblases use or allow this movement.\nExample: Phosphatidylserine appears outside in dying cells.\nExam line: Rare without enzymes.' },
      { id: 'unsat', type: 'rect', x: 8, y: 76, w: 148, h: 44, label: 'Unsaturated tails\nmore fluid', color: '#1D4ED8', info: 'What it is: Kinks in the tails stop close packing.\nHow: Double bonds bend the tails.\nExample: Cold-adapted fish have more unsaturated lipids.\nExam line: More unsaturation, more fluid.' },
      { id: 'chol', type: 'rect', x: 164, y: 76, w: 148, h: 44, label: 'Cholesterol\nbuffers', color: '#B45309', info: 'What it is: Steadies fluidity over a range of temperatures.\nHow: Its rigid rings sit beside the fatty acid tails.\nExample: Animal membranes.\nExam line: Fluidity buffer.' },
      { id: 'asym', type: 'rect', x: 60, y: 140, w: 200, h: 44, label: 'Two faces differ\n(asymmetry)', color: '#6D28D9', info: 'What it is: Important for recognition and signalling.\nHow: Lipids are placed and kept on particular sides.\nExample: Sugar chains only outside.\nExam line: Asymmetry is kept using energy.' },
    ],
    edges: [],
    steps: [
      { title: 'Movement', text: 'Sideways movement is common; flip-flop is rare.', highlight: ['lat', 'flip'] },
      { title: 'Control of fluidity', text: 'Tail type and cholesterol set how fluid the membrane is.', highlight: ['unsat', 'chol'] },
      { title: 'Asymmetry', text: 'Inner and outer layers are not the same.', highlight: ['asym'] },
    ],
  },
};
