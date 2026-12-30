export default {
  id: 'cb-endo-exo',
  title: 'Endocytosis and Exocytosis',
  summary: 'Moving large materials in and out using vesicles.',

  why: 'Proteins, particles and whole bacteria are too large for channels and pumps. Vesicles carry them, which is how immune cells eat microbes, nerves release transmitters and cells secrete antibodies.',

  history: [
    { year: '1882', event: 'Élie Metchnikoff studies phagocytosis (Nobel Prize 1908).' },
    { year: '1931', event: 'Warren Lewis describes pinocytosis, or cell drinking.' },
    { year: '1963', event: 'Christian de Duve introduces the terms endocytosis and exocytosis.' },
    { year: '1975', event: 'Barbara Pearse purifies the coat protein clathrin.' },
    { year: '1985', event: 'Brown and Goldstein receive the Nobel Prize for work on LDL receptor uptake.' },
  ],

  now: 'These routes are used to deliver drugs and genes into cells and to secrete protein medicines into culture medium.',

  how: [
    'Phagocytosis: the membrane surrounds a large particle and forms a phagosome.',
    'Pinocytosis: small droplets of fluid are taken in.',
    'Receptor-mediated endocytosis: specific molecules bind receptors that gather in clathrin-coated pits.',
    'The vesicle delivers its load to endosomes and often lysosomes; many receptors are recycled.',
    'Exocytosis: a vesicle fuses with the plasma membrane and releases its contents.',
    'Constitutive secretion runs all the time; regulated secretion waits for a signal such as a rise in Ca2+.',
  ],

  production: [
    { title: 'Lipid nanoparticle delivery', text: 'mRNA vaccine particles enter cells by endocytosis.' },
    { title: 'Recombinant secretion', text: 'Production cells release antibodies by exocytosis.' },
    { title: 'Familial hypercholesterolaemia', text: 'Faulty LDL receptors reduce cholesterol uptake and raise its level in blood.' },
  ],

  keyPoints: [
    'Both need energy and membrane fusion.',
    'Endocytosis takes in; exocytosis releases.',
    'Clathrin coats many endocytic vesicles.',
    'SNARE proteins drive vesicle fusion.',
  ],

  diagram: {
    width: 320,
    height: 200,
    nodes: [
      { id: 'eh', type: 'rect', x: 10, y: 8, w: 140, h: 32, label: 'Endocytosis', color: '#047857', info: 'Into the cell.' },
      { id: 'xh', type: 'rect', x: 170, y: 8, w: 140, h: 32, label: 'Exocytosis', color: '#B45309', info: 'Out of the cell.' },
      { id: 'bind', type: 'rect', x: 10, y: 58, w: 140, h: 36, label: 'Cargo binds', color: '#065F46', info: 'Often to a receptor.' },
      { id: 'pit', type: 'rect', x: 10, y: 108, w: 140, h: 36, label: 'Membrane folds in', color: '#065F46', info: 'A pit or cup forms.' },
      { id: 'ves', type: 'rect', x: 10, y: 158, w: 140, h: 36, label: 'Vesicle inside', color: '#065F46', info: 'It pinches off with help from dynamin in many cases.' },
      { id: 'gv', type: 'rect', x: 170, y: 158, w: 140, h: 36, label: 'Golgi vesicle', color: '#92400E', info: 'Carries products to the surface.' },
      { id: 'fus', type: 'rect', x: 170, y: 108, w: 140, h: 36, label: 'Fuses with membrane', color: '#92400E', info: 'SNARE proteins pull the membranes together.' },
      { id: 'rel', type: 'rect', x: 170, y: 58, w: 140, h: 36, label: 'Contents released', color: '#92400E', info: 'Hormones, enzymes or transmitters leave.' },
    ],
    edges: [
      { from: 'bind', to: 'pit' },
      { from: 'pit', to: 'ves' },
      { from: 'gv', to: 'fus' },
      { from: 'fus', to: 'rel' },
    ],
    steps: [
      { title: 'Uptake', text: 'Cargo binds and the membrane folds inward.', highlight: ['bind', 'pit'] },
      { title: 'Internalised', text: 'A vesicle forms inside the cell.', highlight: ['ves'] },
      { title: 'Secretion', text: 'A vesicle travels up and fuses.', highlight: ['gv', 'fus'] },
      { title: 'Release', text: 'The contents go outside.', highlight: ['rel'] },
    ],
  },
};
