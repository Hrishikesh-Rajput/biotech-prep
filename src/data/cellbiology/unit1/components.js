export default {
  id: 'cb-components',
  title: 'Cellular Components: Structure and Function',
  summary: 'A first overview of the main parts of a eukaryotic cell and what each does.',

  why: 'A cell works like a tiny factory with specialised departments. This overview is your map for the whole course, because each organelle is studied in detail in Unit 2.',

  history: [
    { year: '1831', event: 'Robert Brown identifies the nucleus.' },
    { year: '1898', event: 'Camillo Golgi describes the Golgi apparatus.' },
    { year: '1949', event: 'Christian de Duve and colleagues begin the work that leads to the discovery of lysosomes (1955).' },
    { year: '1955', event: 'George Palade observes ribosomes using the electron microscope.' },
    { year: '1974', event: 'Palade, Claude and de Duve receive the Nobel Prize for the structural and functional organisation of the cell.' },
  ],

  now: 'Understanding organelles explains many diseases, such as mitochondrial disorders and lysosomal storage diseases, and helps target drugs and engineer cells to produce proteins.',

  how: [
    'Plasma membrane: selective barrier that controls what enters and leaves.',
    'Nucleus: stores DNA and controls gene expression.',
    'Ribosomes: build proteins from amino acids using mRNA.',
    'Rough ER: makes and folds proteins for secretion and membranes. Smooth ER: makes lipids and detoxifies.',
    'Golgi apparatus: modifies, sorts and packages proteins and lipids.',
    'Lysosomes: digest worn-out parts and foreign material.',
    'Mitochondria: produce most of the cell\'s ATP.',
    'Cytoskeleton: gives shape, moves organelles and enables cell movement.',
  ],

  production: [
    { title: 'Protein production', text: 'Cells with a well-developed ER and Golgi, such as CHO cells, are chosen to make secreted therapeutic proteins.' },
    { title: 'Disease diagnosis', text: 'Lysosomal storage diseases are diagnosed by measuring the activity of specific lysosomal enzymes.' },
    { title: 'Enzyme replacement therapy', text: 'Made-in-the-lab enzymes are given to patients who lack a working lysosomal enzyme.' },
  ],

  keyPoints: [
    'Nucleus: DNA. Ribosome: protein. Mitochondria: ATP.',
    'Rough ER and Golgi form the protein processing and secretion line.',
    'Lysosomes digest; the cytoskeleton gives shape and movement.',
  ],

  diagram: {
    width: 320,
    height: 200,
    nodes: [
      { id: 'nuc', type: 'circle', x: 50, y: 50, r: 38, label: 'Nucleus', color: '#3B82F6', info: 'Stores DNA and sends out mRNA instructions.' },
      { id: 'rer', type: 'circle', x: 160, y: 50, r: 38, label: 'Rough\nER', color: '#10B981', info: 'Ribosomes on its surface make proteins that enter the ER for folding.' },
      { id: 'gol', type: 'circle', x: 270, y: 50, r: 38, label: 'Golgi', color: '#F59E0B', info: 'Modifies, sorts and packages proteins into vesicles.' },
      { id: 'lys', type: 'circle', x: 270, y: 150, r: 38, label: 'Lysosome', color: '#EF4444', info: 'Contains digestive enzymes. Also, vesicles from the Golgi can carry proteins to the cell surface.' },
      { id: 'pm', type: 'circle', x: 160, y: 150, r: 38, label: 'Plasma\nmembrane', color: '#8B5CF6', info: 'Secretory vesicles fuse here to release proteins outside the cell.' },
      { id: 'mit', type: 'circle', x: 50, y: 150, r: 38, label: 'Mito-\nchondria', color: '#EC4899', info: 'Produce ATP, the energy that powers all these steps.' },
    ],
    edges: [
      { from: 'nuc', to: 'rer' },
      { from: 'rer', to: 'gol' },
      { from: 'gol', to: 'lys' },
      { from: 'gol', to: 'pm' },
    ],
    steps: [
      { title: 'Instructions', text: 'The nucleus holds the DNA; mRNA copies leave for the cytoplasm.', highlight: ['nuc'] },
      { title: 'Protein synthesis', text: 'Ribosomes on the rough ER build proteins into the ER.', highlight: ['rer'] },
      { title: 'Processing', text: 'The Golgi modifies and sorts the proteins into vesicles.', highlight: ['gol'] },
      { title: 'Destinations', text: 'Vesicles go to lysosomes or to the plasma membrane for secretion.', highlight: ['lys', 'pm'] },
      { title: 'Energy supply', text: 'Mitochondria supply the ATP for all these activities.', highlight: ['mit'] },
    ],
  },
};