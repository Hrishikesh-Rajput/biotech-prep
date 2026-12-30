export default {
  id: 'cb-wall-ecm',
  title: 'Cell Wall and Extracellular Matrix',
  summary: 'The supporting material outside the plasma membrane.',

  why: 'Cells need support outside the membrane. Plant, fungal and bacterial cells build walls, while animal cells secrete an extracellular matrix (ECM). Walls are targets of antibiotics, and the matrix is central to tissue engineering.',

  history: [
    { year: '1665', event: 'Robert Hooke sees cell walls in cork.' },
    { year: '1838', event: 'Anselme Payen isolates cellulose from plant material.' },
    { year: '1884', event: 'Hans Christian Gram develops the stain that later distinguishes two main types of bacterial wall.' },
    { year: '1954', event: 'G. N. Ramachandran and Gopinath Kartha propose the triple helix structure of collagen.' },
    { year: '1986', event: 'The name "integrin" is introduced for receptors that link the matrix to the cytoskeleton.' },
  ],

  now: 'Cell wall knowledge guides antibiotic design, biofuel production from cellulose and protoplast work in plants. ECM proteins are used to coat culture dishes and build tissue scaffolds.',

  how: [
    'The plant primary wall is made of cellulose microfibrils in a matrix of hemicellulose and pectin.',
    'The middle lamella, rich in pectin, glues neighbouring plant cells together.',
    'Some plant cells add a secondary wall, often strengthened with lignin.',
    'Bacterial walls contain peptidoglycan; fungal walls contain chitin and glucans.',
    'Animal ECM is mainly collagen, elastin, proteoglycans and adhesive proteins such as fibronectin and laminin.',
    'Integrins in the plasma membrane connect the ECM to the cytoskeleton and carry signals.',
  ],

  production: [
    { title: 'Antibiotics', text: 'Penicillin blocks the cross-linking of peptidoglycan, so growing bacteria burst.' },
    { title: 'Protoplast technology', text: 'Cellulase and pectinase remove plant walls so that cells can be fused or given new DNA.' },
    { title: 'Tissue engineering', text: 'Collagen and other matrix materials form scaffolds on which cells grow into tissue.' },
  ],

  keyPoints: [
    'Plant wall: cellulose. Bacterial wall: peptidoglycan. Fungal wall: chitin.',
    'Animal cells have no wall but have an extracellular matrix.',
    'Collagen is the most abundant protein in mammals.',
    'Integrins link the matrix to the cytoskeleton.',
  ],

  diagram: {
    width: 320,
    height: 205,
    nodes: [
      { id: 'ph', type: 'rect', x: 10, y: 8, w: 140, h: 32, label: 'Plant cell', color: '#15803D', info: 'Layers from outside to inside.' },
      { id: 'ah', type: 'rect', x: 170, y: 8, w: 140, h: 32, label: 'Animal cell', color: '#BE185D', info: 'Matrix outside, receptors in the membrane.' },
      { id: 'ml', type: 'rect', x: 10, y: 54, w: 140, h: 38, label: 'Middle lamella', color: '#166534', info: 'Pectin-rich layer shared by neighbouring cells.' },
      { id: 'pw', type: 'rect', x: 10, y: 106, w: 140, h: 38, label: 'Primary wall', color: '#166534', info: 'Cellulose, hemicellulose and pectin. Flexible enough for growth.' },
      { id: 'sw', type: 'rect', x: 10, y: 158, w: 140, h: 38, label: 'Secondary wall\n(some cells)', color: '#166534', info: 'Laid inside the primary wall, often with lignin, for strength.' },
      { id: 'ecm', type: 'rect', x: 170, y: 54, w: 140, h: 38, label: 'Collagen and\nproteoglycans', color: '#9D174D', info: 'Fibres give tensile strength; proteoglycans hold water.' },
      { id: 'fib', type: 'rect', x: 170, y: 106, w: 140, h: 38, label: 'Fibronectin,\nlaminin', color: '#9D174D', info: 'Adhesive proteins that help attach cells to the matrix.' },
      { id: 'intg', type: 'rect', x: 170, y: 158, w: 140, h: 38, label: 'Integrin', color: '#9D174D', info: 'Membrane receptor linking the matrix to the cytoskeleton.' },
    ],
    edges: [],
    steps: [
      { title: 'Between plant cells', text: 'The middle lamella forms first and joins the two cells.', highlight: ['ml'] },
      { title: 'Plant wall layers', text: 'Each cell adds a primary wall, and some add a secondary wall inside it.', highlight: ['pw', 'sw'] },
      { title: 'Animal matrix', text: 'Animal cells secrete fibres and adhesive proteins.', highlight: ['ecm', 'fib'] },
      { title: 'The link inward', text: 'Integrins connect the outside matrix to the inside of the cell.', highlight: ['intg'] },
    ],
  },
};
