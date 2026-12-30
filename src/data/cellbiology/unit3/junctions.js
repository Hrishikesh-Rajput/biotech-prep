export default {
  id: 'cb-junctions',
  title: 'Cell Junctions and Adhesion',
  summary: 'How cells stick together, seal gaps and talk directly.',

  what: 'Cell junctions are structures that join neighbouring cells. Cell adhesion is the sticking of cells to each other or to the matrix.',

  why: 'Tissues hold together and act as one because of junctions and adhesion molecules. Loss of adhesion is one step in the spread of cancer.',

  history: [
    { year: '1864', event: 'Giulio Bizzozero describes dense contact points between skin cells, now called desmosomes.' },
    { year: '1963', event: 'Farquhar and Palade describe the junctional complex of epithelial cells.' },
    { year: '1967', event: 'Revel and Karnovsky show the structure of gap junctions.' },
    { year: '1977', event: 'Masatoshi Takeichi identifies calcium-dependent adhesion, leading to the cadherins.' },
  ],

  now: 'Junctions are studied in drug absorption, the blood-brain barrier, skin blistering diseases and cancer metastasis.',

  how: [
    'Tight junctions seal neighbouring cells using proteins such as claudins and occludin.',
    'Adherens junctions use cadherins linked to actin filaments.',
    'Desmosomes use cadherins linked to intermediate filaments and resist pulling.',
    'Hemidesmosomes use integrins to anchor cells to the basal lamina.',
    'Gap junctions are channels made of connexins that pass ions and small molecules.',
    'Plant cells connect through plasmodesmata.',
  ],

  production: [
    { title: 'Cell culture', text: 'Trypsin and EDTA loosen adhesion so that cells can be passaged. EDTA removes the calcium that cadherins need.' },
    { title: 'Drug absorption tests', text: 'Caco-2 cell layers with tight junctions model the lining of the intestine.' },
    { title: 'Autoimmune disease', text: 'In pemphigus, antibodies against desmosome proteins cause skin blisters.' },
  ],

  keyPoints: [
    'Tight: sealing. Desmosome: strength. Gap: communication.',
    'Cadherins need calcium.',
    'Other adhesion molecules are selectins, integrins and the immunoglobulin family.',
    'Plasmodesmata are the plant route for direct exchange.',
  ],

  diagram: {
    width: 320,
    height: 200,
    nodes: [
      { id: 'tj', type: 'rect', x: 8, y: 10, w: 148, h: 44, label: 'Tight junction\nseals', color: '#1D4ED8', info: 'What it is: Stops leakage between cells.\nHow: Strands of claudin and occludin stitch membranes together.\nExample: Intestinal lining and blood-brain barrier.\nExam line: Also keeps the two cell surfaces distinct.' },
      { id: 'aj', type: 'rect', x: 164, y: 10, w: 148, h: 44, label: 'Adherens\nactin link', color: '#047857', info: 'What it is: A belt that holds cells together.\nHow: Cadherins bind across the gap and catenins link them to actin.\nExample: A belt around epithelial cells.\nExam line: Calcium dependent.' },
      { id: 'des', type: 'rect', x: 8, y: 78, w: 148, h: 44, label: 'Desmosome\nstrength', color: '#B45309', info: 'What it is: Spot welds, common in skin and heart.\nHow: Cadherins join a plaque anchored to intermediate filaments.\nExample: Skin and heart muscle.\nExam line: Spot welding.' },
      { id: 'gap', type: 'rect', x: 164, y: 78, w: 148, h: 44, label: 'Gap junction\ncommunication', color: '#6D28D9', info: 'What it is: Lets heart muscle cells contract together.\nHow: Two half channels of six connexins meet.\nExample: Electrical spread in the heart.\nExam line: Passes molecules up to about 1000 daltons.' },
      { id: 'hemi', type: 'rect', x: 60, y: 146, w: 200, h: 44, label: 'Hemidesmosome\ncell to base', color: '#B91C1C', info: 'What it is: Anchors to the basal lamina.\nHow: Integrins grip laminin in the basal lamina.\nExample: Skin attached to the layer below.\nExam line: Half in appearance, but uses integrins.' },
    ],
    edges: [],
    steps: [
      { title: 'Seal', text: 'Tight junctions block the space between cells.', highlight: ['tj'] },
      { title: 'Anchor', text: 'Adherens junctions, desmosomes and hemidesmosomes give strength.', highlight: ['aj', 'des', 'hemi'] },
      { title: 'Communicate', text: 'Gap junctions pass small molecules.', highlight: ['gap'] },
    ],
  },
};
