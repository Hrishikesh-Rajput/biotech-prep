export default {
  id: 'cb-size-shape',
  title: 'Cell Size, Shape and Organization',
  summary: 'Why cells are small, why they take different shapes and how they build organisms.',

  what: 'Cell size is how large a cell is, cell shape is its form, and cell organization is how cells are arranged to build an organism.',

  why: 'Cell size and shape are tied to function. Understanding the surface-area-to-volume limit explains why cells stay small, and shape explains why a neuron, a red blood cell and a muscle fibre each work the way they do.',

  history: [
    { year: '1674', event: 'Leeuwenhoek estimates the size of microscopic organisms for the first time.' },
    { year: '1873', event: 'Ernst Abbe explains the resolution limit of light microscopes, which tells us the smallest structures they can show.' },
    { year: '1931', event: 'The electron microscope makes much smaller structures visible.' },
    { year: '2014', event: 'The Nobel Prize in Chemistry goes to Betzig, Hell and Moerner for super-resolution fluorescence microscopy.' },
  ],

  now: 'Cell size and shape are measured in routine blood tests, in microscopy-based diagnosis and in flow cytometry. They also guide how cells are grown in bioreactors.',

  how: [
    'Cell sizes are measured in micrometres (µm): 1 µm = one thousandth of a millimetre.',
    'Typical sizes: virus about 20–300 nm, bacterium 1–5 µm, human red blood cell about 7–8 µm, typical eukaryotic cell 10–100 µm, human egg about 120 µm.',
    'Some cells are very large or long: a neuron\'s axon can reach about a metre, and the yolk of an ostrich egg is a single huge cell.',
    'Why cells stay small: for a sphere, surface area increases with r² but volume with r³, so surface area to volume ratio (3/r) falls as the cell grows. A small cell exchanges materials efficiently.',
    'Shape fits function: biconcave RBCs for oxygen exchange, long branched neurons for signalling, flat squamous cells for lining, rod-shaped bacilli and round cocci in bacteria.',
    'Levels of organisation: cell → tissue → organ → organ system → organism.',
    'Organisms may be unicellular (amoeba, bacteria), colonial (Volvox) or multicellular (plants, animals).',
  ],

  production: [
    { title: 'Complete blood count', text: 'Haematology analysers measure red cell size (MCV) and number, helping detect anaemia.' },
    { title: 'Flow cytometry', text: 'Cells are sorted and counted using light scatter that depends on size and internal complexity.' },
    { title: 'Bioreactor design', text: 'Cell size and fragility decide the stirring speed, and large animal cells are often grown on microcarrier beads to give them surface to attach to.' },
  ],

  keyPoints: [
    'Surface area to volume ratio falls as the cell gets bigger (3/r for a sphere).',
    'Most cells are 1–100 µm across.',
    'Shape reflects function.',
    'Organisation: cell → tissue → organ → organ system → organism.',
  ],

  diagram: {
    width: 320,
    height: 290,
    nodes: [
      { id: 'virus', type: 'rect', x: 50, y: 8, w: 220, h: 40, label: 'Virus\n20–300 nm', color: '#EF4444', info: 'What it is: Viruses are not cells, but they are included here for scale.\nHow: They are measured with an electron microscope.\nExample: Influenza virus is about 100 nm.\nExam line: 1000 nm = 1 um.' },
      { id: 'bact', type: 'rect', x: 50, y: 66, w: 220, h: 40, label: 'Bacterium\n1–5 µm', color: '#F59E0B', info: 'What it is: E. coli is about 2 µm long.\nHow: Small size gives a large surface for its volume, so uptake is fast.\nExample: E. coli.\nExam line: Mycoplasma is among the smallest cells.' },
      { id: 'rbc', type: 'rect', x: 50, y: 124, w: 220, h: 40, label: 'Red blood cell\n~7–8 µm', color: '#EC4899', info: 'What it is: A flexible biconcave disc without a nucleus in mature mammals.\nHow: The disc shape shortens the distance for oxygen to travel.\nExample: Used as a ruler when viewing blood smears.\nExam line: Biconcave, no nucleus in mammals.' },
      { id: 'euk', type: 'rect', x: 50, y: 182, w: 220, h: 40, label: 'Typical eukaryotic cell\n10–100 µm', color: '#10B981', info: 'What it is: Most plant and animal cells fall in this range.\nHow: Compartments and transport allow a larger size.\nExample: Liver cell, about 20 to 30 um.\nExam line: Larger than bacteria by about ten times in diameter.' },
      { id: 'egg', type: 'rect', x: 50, y: 240, w: 220, h: 40, label: 'Human egg\n~120 µm', color: '#3B82F6', info: 'What it is: The largest human cell, just visible to the naked eye.\nHow: It stores material for early development.\nExample: The ostrich egg yolk is a far larger single cell.\nExam line: Largest human cell.' },
    ],
    edges: [
      { from: 'virus', to: 'bact' },
      { from: 'bact', to: 'rbc' },
      { from: 'rbc', to: 'euk' },
      { from: 'euk', to: 'egg' },
    ],
    steps: [
      { title: 'Smallest', text: 'Viruses are far smaller than cells.', highlight: ['virus'] },
      { title: 'Prokaryotes', text: 'Bacteria are mostly 1–5 µm.', highlight: ['bact'] },
      { title: 'A familiar cell', text: 'Red blood cells are about 7–8 µm across.', highlight: ['rbc'] },
      { title: 'Eukaryotes', text: 'Most eukaryotic cells measure 10–100 µm.', highlight: ['euk'] },
      { title: 'Large cells', text: 'The human egg is around 120 µm, visible as a tiny speck.', highlight: ['egg'] },
    ],
  },
};