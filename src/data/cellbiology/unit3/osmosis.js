export default {
  id: 'cb-osmosis',
  title: 'Osmosis and Diffusion',
  summary: 'How water moves and what it does to cells.',

  what: 'Diffusion is the spreading of particles from high to low concentration. Osmosis is the movement of water across a selectively permeable membrane towards more solute.',

  why: 'Water movement decides whether a cell swells, shrinks or stays firm. It matters for culture media, intravenous fluids, food preservation and how plants stand upright.',

  history: [
    { year: '1748', event: 'Jean-Antoine Nollet observes water passing through an animal bladder membrane.' },
    { year: '1877', event: 'Wilhelm Pfeffer measures osmotic pressure with artificial semipermeable membranes.' },
    { year: '1887', event: 'J. H. van \'t Hoff relates osmotic pressure to concentration.' },
    { year: '1992', event: 'Peter Agre\'s group identifies the first aquaporin water channel (Nobel Prize 2003).' },
  ],

  now: 'Osmosis is used in saline drips, culture media preparation, water purification by reverse osmosis and food preservation.',

  how: [
    'Diffusion is the net movement of particles from high to low concentration.',
    'Osmosis is the net movement of water across a selectively permeable membrane towards the side with more dissolved solute.',
    'Hypotonic surroundings: water enters. Animal cells may burst; plant cells become turgid.',
    'Isotonic surroundings: no net movement.',
    'Hypertonic surroundings: water leaves. Animal cells shrink (crenation); plant cells undergo plasmolysis.',
    'Aquaporins let water cross much faster than through lipids alone.',
  ],

  production: [
    { title: 'Intravenous fluids', text: '0.9% sodium chloride is nearly isotonic with blood.' },
    { title: 'Food preservation', text: 'Much salt or sugar draws water out of microbes and slows their growth.' },
    { title: 'Reverse osmosis', text: 'Pressure forces water through a membrane and leaves salts behind.' },
  ],

  keyPoints: [
    'Osmosis is diffusion of water across a membrane.',
    'Hypotonic: cell swells. Hypertonic: cell shrinks.',
    'Water potential of pure water is zero and solutes lower it.',
    'Turgor pressure supports plant cells.',
  ],

  diagram: {
    width: 320,
    height: 180,
    nodes: [
      { id: 'hypo', type: 'rect', x: 8, y: 10, w: 96, h: 40, label: 'Hypotonic', color: '#1D4ED8', info: 'What it is: Less solute outside than inside.\nHow: Water moves in because solute is higher inside.\nExample: Fresh water.\nExam line: Hypo means lower.' },
      { id: 'iso', type: 'rect', x: 112, y: 10, w: 96, h: 40, label: 'Isotonic', color: '#047857', info: 'What it is: Same effective solute level on both sides.\nHow: Water enters and leaves at equal rates.\nExample: 0.9% saline for red cells.\nExam line: Iso means same.' },
      { id: 'hyper', type: 'rect', x: 216, y: 10, w: 96, h: 40, label: 'Hypertonic', color: '#B91C1C', info: 'What it is: More solute outside than inside.\nHow: Water moves out because solute is higher outside.\nExample: Sea water.\nExam line: Hyper means higher.' },
      { id: 'a1', type: 'rect', x: 8, y: 70, w: 96, h: 44, label: 'Animal:\nbursts', color: '#1E40AF', info: 'What it is: Red blood cells burst: haemolysis.\nHow: No wall limits the swelling.\nExample: Red cells in distilled water.\nExam line: Haemolysis.' },
      { id: 'a2', type: 'rect', x: 112, y: 70, w: 96, h: 44, label: 'Animal:\nnormal', color: '#065F46', info: 'What it is: No net gain or loss of water.\nHow: Volume stays steady.\nExample: Red cells in plasma.\nExam line: Normal shape.' },
      { id: 'a3', type: 'rect', x: 216, y: 70, w: 96, h: 44, label: 'Animal:\ncrenates', color: '#991B1B', info: 'What it is: The cell shrivels.\nHow: The membrane wrinkles as volume falls.\nExample: Red cells in strong salt.\nExam line: Crenation.' },
      { id: 'p1', type: 'rect', x: 8, y: 126, w: 96, h: 44, label: 'Plant:\nturgid', color: '#1E40AF', info: 'What it is: The wall stops it bursting.\nHow: Wall pressure balances water entry.\nExample: Crisp lettuce after soaking.\nExam line: Turgid is the healthy state for plants.' },
      { id: 'p2', type: 'rect', x: 112, y: 126, w: 96, h: 44, label: 'Plant:\nflaccid', color: '#065F46', info: 'What it is: Not firm, so the plant may droop.\nHow: There is no pressure against the wall.\nExample: A plant just beginning to wilt.\nExam line: Flaccid.' },
      { id: 'p3', type: 'rect', x: 216, y: 126, w: 96, h: 44, label: 'Plant:\nplasmolysed', color: '#991B1B', info: 'What it is: The membrane pulls away from the wall.\nHow: The protoplast shrinks from the wall.\nExample: Onion peel in strong sugar solution.\nExam line: Plasmolysis can be reversed if water returns soon.' },
    ],
    edges: [],
    steps: [
      { title: 'Hypotonic', text: 'Water enters the cell.', highlight: ['hypo', 'a1', 'p1'] },
      { title: 'Isotonic', text: 'There is no net movement.', highlight: ['iso', 'a2', 'p2'] },
      { title: 'Hypertonic', text: 'Water leaves the cell.', highlight: ['hyper', 'a3', 'p3'] },
    ],
  },
};
