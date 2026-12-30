export default {
  id: 'cb-cytoskeleton',
  title: 'Cytoskeleton',
  summary: 'Microtubules, microfilaments and intermediate filaments.',

  why: 'The cytoskeleton gives a cell shape, moves organelles and chromosomes, and lets cells crawl and divide. Several important cancer drugs act on it.',

  history: [
    { year: '1903', event: 'Nikolai Koltsov proposes that a framework inside cells determines their shape.' },
    { year: '1942', event: 'Brunó Straub identifies actin in muscle.' },
    { year: '1963', event: 'Microtubules are described in detail in plant and animal cells.' },
    { year: '1968', event: 'Intermediate filaments are recognised as a separate class in muscle cells.' },
    { year: '1985', event: 'Kinesin, a motor protein that moves along microtubules, is identified.' },
  ],

  now: 'The cytoskeleton is studied in cancer therapy, cell movement, nerve disease, skin disorders and the diagnosis of tumour origin.',

  how: [
    'Microtubules are hollow tubes about 25 nm across, built from alpha and beta tubulin, usually with 13 protofilaments.',
    'They form the mitotic spindle, cilia and flagella, and act as tracks for kinesin and dynein.',
    'Microfilaments are about 7 nm across, made of actin. With myosin they produce contraction and cytokinesis.',
    'Intermediate filaments are about 10 nm across, made of proteins such as keratin, vimentin and lamins, and resist stretching.',
    'Microtubules and actin filaments have plus and minus ends and grow and shrink; intermediate filaments are not polar.',
  ],

  production: [
    { title: 'Cancer drugs', text: 'Paclitaxel stabilises microtubules and vincristine prevents their assembly, so dividing cells stall.' },
    { title: 'Tumour typing', text: 'Staining for keratin or vimentin helps pathologists work out which tissue a tumour came from.' },
    { title: 'Plant breeding', text: 'Colchicine blocks spindle microtubules and is used to double chromosome numbers in plants.' },
  ],

  keyPoints: [
    'Size order: microfilament (7 nm) < intermediate filament (10 nm) < microtubule (25 nm).',
    'Microtubule: tubulin. Microfilament: actin. Intermediate filament: keratin and others.',
    'Cilia and flagella of eukaryotes have a 9 + 2 microtubule arrangement in the motile form.',
    'Bacterial flagella are built from flagellin and are unrelated in structure.',
  ],

  diagram: {
    width: 320,
    height: 190,
    nodes: [
      { id: 'mf', type: 'circle', x: 55, y: 45, r: 36, label: 'Actin\n7 nm', color: '#B91C1C', info: 'Microfilaments: muscle contraction, crawling, cytokinesis in animal cells.' },
      { id: 'if', type: 'circle', x: 160, y: 45, r: 40, label: 'Interm.\n10 nm', color: '#6D28D9', info: 'Intermediate filaments: mechanical strength.' },
      { id: 'mt', type: 'circle', x: 265, y: 45, r: 44, label: 'Micro-\ntubule\n25 nm', color: '#1D4ED8', info: 'Hollow tubes: spindle, cilia, transport tracks.' },
      { id: 'mfu', type: 'rect', x: 8, y: 120, w: 96, h: 56, label: 'Movement\nand\ndivision', color: '#991B1B', info: 'Works with the motor protein myosin.' },
      { id: 'ifu', type: 'rect', x: 112, y: 120, w: 96, h: 56, label: 'Strength\nand\nsupport', color: '#5B21B6', info: 'Keratin in skin and lamins in the nucleus are examples.' },
      { id: 'mtu', type: 'rect', x: 216, y: 120, w: 96, h: 56, label: 'Transport\nand\nspindle', color: '#1E40AF', info: 'Works with the motor proteins kinesin and dynein.' },
    ],
    edges: [
      { from: 'mf', to: 'mfu' },
      { from: 'if', to: 'ifu' },
      { from: 'mt', to: 'mtu' },
    ],
    steps: [
      { title: 'Microfilaments', text: 'The thinnest fibres, used for movement.', highlight: ['mf', 'mfu'] },
      { title: 'Intermediate filaments', text: 'Rope-like fibres that resist pulling.', highlight: ['if', 'ifu'] },
      { title: 'Microtubules', text: 'The widest, hollow fibres that act as tracks.', highlight: ['mt', 'mtu'] },
    ],
  },
};
