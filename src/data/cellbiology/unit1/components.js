export default {
  id: 'cb-components',
  title: 'Cellular Components: Structure and Function',
  summary: 'A first overview of the main parts of a eukaryotic cell and what each does.',

  what: 'Cellular components are the parts of a cell, each with its own structure and job, such as the membrane, nucleus and mitochondria.',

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
      { id: 'nuc', type: 'circle', x: 50, y: 50, r: 38, label: 'Nucleus', color: '#3B82F6', info: 'What it is: Stores DNA and sends out mRNA instructions.\nHow: Genes are transcribed to mRNA, which leaves through pores.\nExample: The nucleus of a cheek cell stained with methylene blue.\nExam line: Control centre of the cell.' },
      { id: 'rer', type: 'circle', x: 160, y: 50, r: 38, label: 'Rough\nER', color: '#10B981', info: 'What it is: Ribosomes on its surface make proteins that enter the ER for folding.\nHow: A signal sequence brings the ribosome to the ER membrane.\nExample: Plentiful in pancreas cells.\nExam line: Rough because of ribosomes.' },
      { id: 'gol', type: 'circle', x: 270, y: 50, r: 38, label: 'Golgi', color: '#F59E0B', info: 'What it is: Modifies, sorts and packages proteins into vesicles.\nHow: Sugars are trimmed and added as cargo passes from cis to trans.\nExample: Mucus-secreting goblet cells.\nExam line: Post office of the cell.' },
      { id: 'lys', type: 'circle', x: 270, y: 150, r: 38, label: 'Lysosome', color: '#EF4444', info: 'What it is: Contains digestive enzymes. Also, vesicles from the Golgi can carry proteins to the cell surface.\nHow: Acid hydrolases digest material at low pH.\nExample: White blood cells digesting bacteria.\nExam line: Named by de Duve.' },
      { id: 'pm', type: 'circle', x: 160, y: 150, r: 38, label: 'Plasma\nmembrane', color: '#8B5CF6', info: 'What it is: Secretory vesicles fuse here to release proteins outside the cell.\nHow: The vesicle membrane joins it during exocytosis.\nExample: Insulin release from beta cells.\nExam line: Selectively permeable bilayer.' },
      { id: 'mit', type: 'circle', x: 50, y: 150, r: 38, label: 'Mito-\nchondria', color: '#EC4899', info: 'What it is: Produce ATP, the energy that powers all these steps.\nHow: The electron transport chain pumps protons that drive ATP synthase.\nExample: Heart muscle is packed with them.\nExam line: Powerhouse of the cell.' },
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