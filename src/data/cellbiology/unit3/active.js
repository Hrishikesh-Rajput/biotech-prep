export default {
  id: 'cb-active',
  title: 'Active Transport',
  summary: 'Pumping substances against their gradient using energy.',

  why: 'Cells must hold some substances at very different levels inside and outside. This powers nerve signals, nutrient uptake and kidney function, and it helps some cancer cells and bacteria pump out drugs.',

  history: [
    { year: '1957', event: 'Jens Skou identifies the sodium-potassium ATPase (Nobel Prize 1997).' },
    { year: '1960', event: 'Robert Crane proposes sodium-glucose cotransport in the intestine.' },
    { year: '1961', event: 'Peter Mitchell proposes that proton gradients drive ATP synthesis.' },
    { year: '1976', event: 'Juliano and Ling describe P-glycoprotein, a pump linked to drug resistance.' },
  ],

  now: 'Pumps are targets of medicines for stomach acidity and heart disease, and are studied in antibiotic and cancer drug resistance.',

  how: [
    'Primary active transport uses ATP directly.',
    'The Na+/K+ pump moves 3 Na+ out and 2 K+ in for each ATP.',
    'Because more positive charge leaves than enters, the pump helps keep the inside negative.',
    'Secondary active transport uses the gradient made by a primary pump.',
    'Symport moves two substances in the same direction, such as Na+ and glucose.',
    'Antiport moves them in opposite directions, such as Na+ in and Ca2+ out.',
  ],

  production: [
    { title: 'Acid reducers', text: 'Omeprazole and related drugs block the H+/K+ pump of the stomach.' },
    { title: 'Heart medicine', text: 'Digoxin inhibits the Na+/K+ pump in heart muscle.' },
    { title: 'Oral rehydration solution', text: 'Salt with glucose uses sodium-glucose cotransport to improve water absorption.' },
  ],

  keyPoints: [
    'Moves substances against the gradient.',
    'Needs a carrier protein and energy.',
    'Na+/K+ pump: 3 out, 2 in, 1 ATP.',
    'Uniport, symport and antiport describe the number and direction of substances.',
  ],

  diagram: {
    width: 320,
    height: 245,
    nodes: [
      { id: 'bind', type: 'rect', x: 60, y: 8, w: 200, h: 34, label: '3 Na+ bind inside', color: '#1D4ED8', info: 'The pump is open to the cytoplasm.' },
      { id: 'phos', type: 'rect', x: 60, y: 58, w: 200, h: 34, label: 'ATP phosphorylates pump', color: '#B45309', info: 'ATP gives a phosphate group to the pump.' },
      { id: 'out', type: 'rect', x: 60, y: 108, w: 200, h: 34, label: '3 Na+ released outside', color: '#1D4ED8', info: 'The shape change lowers the grip on sodium.' },
      { id: 'kbind', type: 'rect', x: 60, y: 158, w: 200, h: 34, label: '2 K+ bind outside', color: '#047857', info: 'Potassium binding releases the phosphate.' },
      { id: 'in', type: 'rect', x: 60, y: 208, w: 200, h: 34, label: '2 K+ released inside', color: '#047857', info: 'The pump returns to its first shape.' },
    ],
    edges: [
      { from: 'bind', to: 'phos' },
      { from: 'phos', to: 'out' },
      { from: 'out', to: 'kbind' },
      { from: 'kbind', to: 'in' },
    ],
    steps: [
      { title: 'Load sodium', text: 'Three sodium ions bind from inside.', highlight: ['bind'] },
      { title: 'Spend ATP', text: 'The pump is phosphorylated.', highlight: ['phos'] },
      { title: 'Release sodium', text: 'Sodium leaves to the outside.', highlight: ['out'] },
      { title: 'Load potassium', text: 'Two potassium ions bind from outside.', highlight: ['kbind'] },
      { title: 'Release potassium', text: 'Potassium enters and the cycle repeats.', highlight: ['in'] },
    ],
  },
};
