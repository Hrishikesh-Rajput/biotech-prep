export default {
  id: 'cb-passive',
  title: 'Passive Transport and Facilitated Diffusion',
  summary: 'Movement down a gradient without spending ATP.',

  why: 'Oxygen, carbon dioxide, water, ions and sugars must cross membranes all the time. Much of this needs no energy from the cell, only a difference in concentration or charge.',

  history: [
    { year: '1855', event: 'Adolf Fick states the laws of diffusion.' },
    { year: '1952', event: 'W. F. Widdas proposes a carrier model for glucose transport.' },
    { year: '1976', event: 'Neher and Sakmann record currents through single ion channels (Nobel Prize 1991).' },
    { year: '1998', event: 'Roderick MacKinnon\'s group solves the structure of a potassium channel (Nobel Prize 2003).' },
  ],

  now: 'Ion channel and transporter knowledge is used in drug discovery, diabetes research and dialysis membrane design.',

  how: [
    'Simple diffusion: small non-polar molecules such as O2 and CO2 pass straight through the bilayer.',
    'The net movement is from higher to lower concentration until equilibrium.',
    'Facilitated diffusion: ions and polar molecules need a channel or carrier protein.',
    'Channels form a water-filled pore that may open with voltage, a ligand or stretch.',
    'Carriers bind the molecule and change shape, for example the GLUT glucose transporters.',
    'Carrier transport is specific and can be saturated; simple diffusion rises in proportion to the gradient.',
  ],

  production: [
    { title: 'Dialysis', text: 'Waste passes from blood to the dialysis fluid down its concentration gradient.' },
    { title: 'Local anaesthetics', text: 'Drugs such as lidocaine block sodium channels in nerves.' },
    { title: 'Protein purification', text: 'Dialysis bags remove salt from protein samples.' },
  ],

  keyPoints: [
    'No ATP is used.',
    'Movement is down the electrochemical gradient.',
    'Facilitated diffusion needs a protein and can be saturated.',
    'Channels are generally much faster than carriers.',
  ],

  diagram: {
    width: 320,
    height: 200,
    nodes: [
      { id: 'hi', type: 'rect', x: 60, y: 8, w: 200, h: 34, label: 'High concentration', color: '#B91C1C', info: 'The side the molecules move from.' },
      { id: 'sim', type: 'rect', x: 8, y: 80, w: 96, h: 40, label: 'Lipid\nbilayer', color: '#047857', info: 'Simple diffusion of O2, CO2 and other small non-polar molecules.' },
      { id: 'ch', type: 'rect', x: 112, y: 80, w: 96, h: 40, label: 'Channel', color: '#1D4ED8', info: 'Pore for ions or water.' },
      { id: 'car', type: 'rect', x: 216, y: 80, w: 96, h: 40, label: 'Carrier', color: '#6D28D9', info: 'Changes shape to move sugars or amino acids.' },
      { id: 'lo', type: 'rect', x: 60, y: 158, w: 200, h: 34, label: 'Low concentration', color: '#B45309', info: 'The side the molecules move to.' },
    ],
    edges: [
      { from: 'hi', to: 'sim' },
      { from: 'hi', to: 'ch' },
      { from: 'hi', to: 'car' },
      { from: 'sim', to: 'lo' },
      { from: 'ch', to: 'lo' },
      { from: 'car', to: 'lo' },
    ],
    steps: [
      { title: 'The gradient', text: 'A difference in concentration drives movement.', highlight: ['hi', 'lo'] },
      { title: 'Simple diffusion', text: 'Small non-polar molecules cross the lipids.', highlight: ['sim'] },
      { title: 'Facilitated diffusion', text: 'Channels and carriers help the rest.', highlight: ['ch', 'car'] },
    ],
  },
};
