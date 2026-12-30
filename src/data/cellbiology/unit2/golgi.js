export default {
  id: 'cb-golgi',
  title: 'Golgi Apparatus',
  summary: 'The modifying, sorting and packaging station.',

  why: 'Proteins and lipids from the ER must be finished and sent to the right place. The Golgi does both, and the sugar patterns it builds affect how well protein medicines work.',

  history: [
    { year: '1898', event: 'Camillo Golgi sees an internal net-like structure in nerve cells using a silver stain.' },
    { year: '1950s', event: 'Electron microscopy confirms that it is a real organelle and not a staining artefact.' },
    { year: '1974', event: 'George Palade shares the Nobel Prize, including work on the secretory pathway.' },
    { year: '2013', event: 'Rothman, Schekman and Südhof receive the Nobel Prize for explaining vesicle traffic.' },
  ],

  now: 'Golgi processing is controlled during the manufacture of antibodies and other glycoproteins, and faults in it cause congenital disorders of glycosylation.',

  how: [
    'The organelle is a stack of flattened sacs called cisternae.',
    'Vesicles from the ER arrive at the cis face.',
    'As material passes through the medial and trans regions, enzymes trim and add sugars (glycosylation) and add other chemical tags.',
    'At the trans-Golgi network, cargo is sorted into vesicles for the plasma membrane, secretion or lysosomes.',
    'Lysosomal enzymes are tagged with mannose 6-phosphate so that they reach lysosomes.',
    'In plants the Golgi stacks (dictyosomes) also make wall polysaccharides such as pectin and hemicellulose.',
  ],

  production: [
    { title: 'Glycoengineering', text: 'Cell lines are selected or modified to give antibodies the desired sugar pattern.' },
    { title: 'Secretion of products', text: 'Secreted proteins are easier to purify because they collect in the culture medium.' },
    { title: 'Diagnosis', text: 'Abnormal sugar patterns on blood proteins help detect glycosylation disorders.' },
  ],

  keyPoints: [
    'cis face receives, trans face ships.',
    'Functions: modify, sort, package.',
    'Mannose 6-phosphate sends enzymes to lysosomes.',
    'Textbooks describe two models of transport through the stack: cisternal maturation and vesicular transport. Evidence strongly supports maturation in yeast, and both may operate elsewhere.',
  ],

  diagram: {
    width: 320,
    height: 255,
    nodes: [
      { id: 'er', type: 'rect', x: 80, y: 8, w: 160, h: 34, label: 'From rough ER', color: '#047857', info: 'Transport vesicles bring new proteins.' },
      { id: 'cis', type: 'rect', x: 80, y: 60, w: 160, h: 34, label: 'cis Golgi', color: '#92400E', info: 'Receiving side.' },
      { id: 'med', type: 'rect', x: 80, y: 112, w: 160, h: 34, label: 'medial Golgi', color: '#92400E', info: 'Sugar chains are trimmed and extended.' },
      { id: 'trn', type: 'rect', x: 80, y: 164, w: 160, h: 34, label: 'trans Golgi network', color: '#92400E', info: 'Sorting and packing.' },
      { id: 'lys', type: 'rect', x: 8, y: 216, w: 96, h: 34, label: 'Lysosome', color: '#B91C1C', info: 'Receives digestive enzymes.' },
      { id: 'mem', type: 'rect', x: 112, y: 216, w: 96, h: 34, label: 'Membrane', color: '#6D28D9', info: 'Receives new lipids and proteins.' },
      { id: 'sec', type: 'rect', x: 216, y: 216, w: 96, h: 34, label: 'Secretion', color: '#1D4ED8', info: 'Products released outside the cell.' },
    ],
    edges: [
      { from: 'er', to: 'cis' },
      { from: 'cis', to: 'med' },
      { from: 'med', to: 'trn' },
      { from: 'trn', to: 'lys' },
      { from: 'trn', to: 'mem' },
      { from: 'trn', to: 'sec' },
    ],
    steps: [
      { title: 'Arrival', text: 'Cargo from the ER reaches the cis face.', highlight: ['er', 'cis'] },
      { title: 'Processing', text: 'Enzymes modify the cargo as it moves through.', highlight: ['med'] },
      { title: 'Sorting', text: 'The trans network separates cargo by destination.', highlight: ['trn'] },
      { title: 'Delivery', text: 'Vesicles go to lysosomes, the membrane or outside.', highlight: ['lys', 'mem', 'sec'] },
    ],
  },
};
