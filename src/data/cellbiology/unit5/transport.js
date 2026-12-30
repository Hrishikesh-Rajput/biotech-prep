import { node } from '../unit4/node';

export default {
  id: 'cb-trafficking',
  title: 'Intracellular Transport',
  summary: 'Vesicles, tracks and motors inside the cell.',

  what: 'Intracellular transport is the movement of vesicles, organelles and molecules from one part of a cell to another.',

  why: 'Cells are too large and crowded for diffusion to deliver everything. Faults in transport are linked to nerve disease.',

  history: [
    { year: '1967', event: 'Jamieson and Palade use pulse-chase experiments to follow secretory proteins.' },
    { year: '1985', event: 'Kinesin is identified as a motor protein.' },
    { year: '2013', event: 'Rothman, Schekman and Südhof receive the Nobel Prize for vesicle traffic.' },
  ],

  now: 'Vesicle and motor biology is used in drug delivery and in the study of neurodegeneration.',

  how: [
    'A vesicle buds from a donor membrane with the help of coat proteins.',
    'COPII carries material from ER to Golgi; COPI returns it; clathrin works at the trans Golgi and plasma membrane.',
    'Motor proteins walk along cytoskeletal tracks using ATP.',
    'Kinesin mostly moves towards the plus end and dynein towards the minus end of microtubules.',
    'Rab proteins help the vesicle find its target and SNAREs drive fusion.',
  ],

  production: [
    { title: 'Secretion yield', text: 'Improving vesicle traffic can raise the output of a production cell line.' },
    { title: 'Drug delivery', text: 'Carriers are designed to escape endosomes and release their load.' },
    { title: 'Toxins as tools', text: 'Botulinum toxin blocks vesicle fusion and is used medically.' },
  ],

  keyPoints: ['Bud, move, tether, fuse.', 'COPII forward, COPI back.', 'Kinesin and dynein on microtubules; myosin on actin.', 'SNAREs give fusion.'],

  diagram: {
    width: 320,
    height: 215,
    nodes: [
      node('bud', 60, 8, 200, 34, 'Budding', '#047857', 'A vesicle forms and takes up cargo.', 'Coat proteins curve the membrane.', 'COPII vesicles leaving the ER.', 'Coats: COPI, COPII, clathrin.'),
      node('mov', 60, 64, 200, 34, 'Movement', '#1D4ED8', 'The vesicle is carried along a track.', 'A motor protein steps using ATP.', 'Transmitter vesicles travel down axons.', 'Kinesin out, dynein back, in an axon.'),
      node('tet', 60, 120, 200, 34, 'Tethering', '#B45309', 'The vesicle is caught at the right membrane.', 'Rab proteins and tethers recognise each other.', 'Different Rabs mark different organelles.', 'Rab gives the address.'),
      node('fus', 60, 176, 200, 34, 'Fusion', '#B91C1C', 'Membranes merge and cargo is delivered.', 'v-SNAREs and t-SNAREs zip together.', 'Release at a nerve ending.', 'SNAREs drive fusion.'),
    ],
    edges: [{ from: 'bud', to: 'mov' }, { from: 'mov', to: 'tet' }, { from: 'tet', to: 'fus' }],
    steps: [
      { title: 'Bud', text: 'A vesicle forms.', highlight: ['bud'] },
      { title: 'Travel', text: 'Motors carry it.', highlight: ['mov'] },
      { title: 'Recognise', text: 'It is tethered.', highlight: ['tet'] },
      { title: 'Deliver', text: 'It fuses.', highlight: ['fus'] },
    ],
  },
};
