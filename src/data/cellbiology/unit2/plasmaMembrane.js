export default {
  id: 'cb-membrane',
  title: 'Plasma Membrane',
  summary: 'The thin, selective boundary of every cell.',

  why: 'The plasma membrane decides what enters and leaves a cell, receives signals and keeps the inside different from the outside. Many medicines act on membrane proteins, and membranes must be broken or crossed to extract DNA, deliver genes or harvest products.',

  history: [
    { year: '1895', event: 'Charles Ernest Overton concludes from permeability experiments that the cell boundary has a lipid nature.' },
    { year: '1925', event: 'Gorter and Grendel propose that red blood cell membranes contain a lipid bilayer.' },
    { year: '1935', event: 'Davson and Danielli suggest a lipid bilayer coated with protein on both sides.' },
    { year: '1959', event: 'J. David Robertson proposes the "unit membrane" concept from electron microscope images.' },
    { year: '1972', event: 'S. J. Singer and Garth Nicolson propose the fluid mosaic model.' },
  ],

  now: 'Membrane biology is used in drug design, liposome and lipid nanoparticle delivery (as in mRNA vaccines), water and protein filtration, and biosensors.',

  how: [
    'Phospholipids form a bilayer: water-loving heads face outwards and water-fearing tails face each other.',
    'Integral proteins are embedded in the bilayer; many span it completely and act as channels, carriers or receptors.',
    'Peripheral proteins are loosely attached to the surface.',
    'Cholesterol, found in animal cell membranes, reduces fluidity at high temperature and prevents tight packing at low temperature.',
    'Carbohydrates on glycoproteins and glycolipids face the outside and help in cell recognition.',
    'Lipids and many proteins move sideways within the layer, so the membrane behaves as a fluid.',
  ],

  production: [
    { title: 'Liposomes and lipid nanoparticles', text: 'Artificial lipid vesicles carry drugs or mRNA into cells.' },
    { title: 'Drug targets', text: 'A large share of approved drugs act on membrane proteins such as receptors and ion channels.' },
    { title: 'Cell lysis in biotechnology', text: 'Detergents dissolve membranes to release DNA and proteins during extraction.' },
  ],

  keyPoints: [
    'Fluid mosaic model: Singer and Nicolson, 1972.',
    'Phospholipid bilayer with integral and peripheral proteins.',
    'Membrane thickness is usually quoted as about 7 to 10 nm.',
    'The membrane is selectively permeable.',
  ],

  diagram: {
    width: 320,
    height: 200,
    nodes: [
      { id: 'sugar', type: 'rect', x: 85, y: 6, w: 150, h: 34, label: 'Carbohydrate chain', color: '#7C3AED', info: 'Sugar chains on proteins and lipids face outside and help cells recognise each other.' },
      { id: 'head1', type: 'rect', x: 8, y: 56, w: 196, h: 28, label: 'Hydrophilic heads', color: '#0369A1', info: 'Phosphate heads of the outer layer face the watery surroundings.' },
      { id: 'tail', type: 'rect', x: 8, y: 92, w: 196, h: 28, label: 'Hydrophobic tails', color: '#B45309', info: 'Fatty acid tails hide from water in the middle of the bilayer.' },
      { id: 'head2', type: 'rect', x: 8, y: 128, w: 196, h: 28, label: 'Hydrophilic heads', color: '#0369A1', info: 'Heads of the inner layer face the cytoplasm.' },
      { id: 'prot', type: 'rect', x: 216, y: 56, w: 96, h: 100, label: 'Integral\nprotein', color: '#BE185D', info: 'Spans the bilayer and may work as a channel, carrier or receptor.' },
      { id: 'peri', type: 'rect', x: 85, y: 166, w: 150, h: 28, label: 'Peripheral protein', color: '#047857', info: 'Attached to the surface, often on the cytoplasmic side.' },
    ],
    edges: [],
    steps: [
      { title: 'The bilayer', text: 'Two layers of phospholipids form the basic sheet.', highlight: ['head1', 'tail', 'head2'] },
      { title: 'Proteins in the mosaic', text: 'Integral proteins sit inside the bilayer; peripheral proteins sit on it.', highlight: ['prot', 'peri'] },
      { title: 'Cell identity', text: 'Sugar chains on the outer face act as recognition tags.', highlight: ['sugar'] },
    ],
  },
};
