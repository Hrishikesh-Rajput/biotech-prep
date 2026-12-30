export default {
  id: 'cb-signalling',
  title: 'Cell Signalling',
  summary: 'How cells send messages to one another.',

  why: 'Growth, immunity, metabolism and development depend on cells communicating. When signalling goes wrong the result can be cancer or diabetes.',

  history: [
    { year: '1905', event: 'Ernest Starling introduces the word "hormone".' },
    { year: '1950s', event: 'Rita Levi-Montalcini and Stanley Cohen discover nerve growth factor (Nobel Prize 1986).' },
    { year: '1971', event: 'Earl Sutherland receives the Nobel Prize for work on hormone action and cyclic AMP.' },
    { year: '1998', event: 'Furchgott, Ignarro and Murad receive the Nobel Prize for nitric oxide as a signal.' },
  ],

  now: 'Signalling knowledge underlies targeted cancer drugs, hormone therapy and the growth factors added to cell culture media.',

  how: [
    'A signalling cell releases a ligand and a target cell with a matching receptor responds.',
    'Autocrine: the cell signals itself.',
    'Paracrine: the signal acts on nearby cells.',
    'Endocrine: hormones travel in the blood to distant cells.',
    'Synaptic: a neuron releases a transmitter across a narrow gap.',
    'Juxtacrine: cells signal by direct contact.',
    'The stages are reception, transduction, response and termination.',
  ],

  production: [
    { title: 'Cell culture media', text: 'Growth factors and serum supply the signals that let animal cells divide.' },
    { title: 'Insulin therapy', text: 'Recombinant insulin replaces a missing or insufficient signal in diabetes.' },
    { title: 'Plant hormones', text: 'Auxins and cytokinins direct shoot and root growth in tissue culture.' },
  ],

  keyPoints: [
    'A signal acts only on cells with the right receptor.',
    'Types differ mainly by the distance travelled.',
    'Signals must be switched off as well as on.',
    'Bacteria communicate by quorum sensing.',
  ],

  diagram: {
    width: 320,
    height: 190,
    nodes: [
      { id: 'cell', type: 'rect', x: 80, y: 8, w: 160, h: 36, label: 'Signalling cell', color: '#1D4ED8', info: 'Releases or displays the signal.' },
      { id: 'auto', type: 'rect', x: 8, y: 76, w: 96, h: 40, label: 'Autocrine', color: '#047857', info: 'Acts on itself.' },
      { id: 'para', type: 'rect', x: 112, y: 76, w: 96, h: 40, label: 'Paracrine', color: '#B45309', info: 'Acts on neighbours.' },
      { id: 'endo', type: 'rect', x: 216, y: 76, w: 96, h: 40, label: 'Endocrine', color: '#B91C1C', info: 'Acts far away through the blood.' },
      { id: 'syn', type: 'rect', x: 60, y: 140, w: 96, h: 40, label: 'Synaptic', color: '#6D28D9', info: 'Fast and very local.' },
      { id: 'juxta', type: 'rect', x: 164, y: 140, w: 96, h: 40, label: 'Contact', color: '#475569', info: 'Membrane-bound signal meets its receptor.' },
    ],
    edges: [],
    steps: [
      { title: 'Close range', text: 'Autocrine and paracrine signals stay nearby.', highlight: ['auto', 'para'] },
      { title: 'Long range', text: 'Endocrine signals travel in the blood.', highlight: ['endo'] },
      { title: 'Special routes', text: 'Synapses and direct contact.', highlight: ['syn', 'juxta'] },
    ],
  },
};
