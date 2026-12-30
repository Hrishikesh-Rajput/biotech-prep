import { node } from '../unit4/node';

export default {
  id: 'cb-stem',
  title: 'Stem Cells and Differentiation',
  summary: 'Unspecialised cells and how they specialise.',

  what: 'A stem cell is an unspecialised cell that can make more of itself and can turn into specialised cells. Differentiation is that process of becoming specialised.',

  why: 'Stem cells renew tissues and offer ways to model disease, test drugs and repair damage.',

  history: [
    { year: '1961', event: 'Till and McCulloch give evidence for blood stem cells in mice.' },
    { year: '1962', event: 'John Gurdon shows that the nucleus of a specialised frog cell can direct development.' },
    { year: '1981', event: 'Embryonic stem cells are grown from mice.' },
    { year: '1998', event: 'James Thomson\'s group derives human embryonic stem cell lines.' },
    { year: '2006', event: 'Shinya Yamanaka creates induced pluripotent stem cells (Nobel Prize 2012 with Gurdon).' },
  ],

  now: 'Bone marrow transplantation is established. Many other stem cell treatments are still being tested, and unproven clinics are a concern.',

  how: [
    'Stem cells self-renew and can differentiate.',
    'Totipotent cells can form a whole organism including extra-embryonic tissues.',
    'Pluripotent cells can form all body cell types.',
    'Multipotent cells form a limited family, such as blood cells.',
    'Differentiation changes which genes are active; in most cells the DNA itself is unchanged.',
  ],

  production: [
    { title: 'Transplantation', text: 'Blood-forming stem cells treat leukaemia and some blood disorders.' },
    { title: 'Disease models', text: 'Patient-derived iPSCs are turned into heart or nerve cells for drug testing.' },
    { title: 'Plant tissue culture', text: 'Callus and meristems regenerate whole plants.' },
  ],

  keyPoints: ['Two properties: self-renewal and differentiation.', 'Totipotent, pluripotent, multipotent, unipotent.', 'iPSCs are reprogrammed adult cells.', 'Embryonic stem cell work raises ethical questions.'],

  diagram: {
    width: 320,
    height: 215,
    nodes: [
      node('toti', 60, 8, 200, 34, 'Totipotent', '#B91C1C', 'Can make every cell, including placenta.', 'All genes remain available.', 'The fertilised egg.', 'Highest potency.'),
      node('pluri', 60, 64, 200, 34, 'Pluripotent', '#B45309', 'Can make all cells of the body.', 'A set of factors keeps the genes for this state active.', 'Inner cell mass cells and iPSCs.', 'Cannot by itself make a whole organism with placenta.'),
      node('multi', 60, 120, 200, 34, 'Multipotent', '#047857', 'Makes several related cell types.', 'Choices have already been narrowed.', 'Haematopoietic stem cells.', 'Most adult stem cells.'),
      node('diff', 60, 176, 200, 34, 'Specialised cell', '#1D4ED8', 'Has a particular job.', 'Only the needed genes stay active.', 'Red cell, neuron, muscle fibre.', 'Differentiation.'),
    ],
    edges: [{ from: 'toti', to: 'pluri' }, { from: 'pluri', to: 'multi' }, { from: 'multi', to: 'diff' }],
    steps: [
      { title: 'Everything', text: 'Totipotent.', highlight: ['toti'] },
      { title: 'All body cells', text: 'Pluripotent.', highlight: ['pluri'] },
      { title: 'A family', text: 'Multipotent.', highlight: ['multi'] },
      { title: 'One job', text: 'Specialised.', highlight: ['diff'] },
    ],
  },
};
