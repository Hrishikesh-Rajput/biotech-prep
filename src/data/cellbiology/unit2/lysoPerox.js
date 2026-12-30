export default {
  id: 'cb-lyso-perox',
  title: 'Lysosomes and Peroxisomes',
  summary: 'Digestion and oxidation inside sealed compartments.',

  why: 'Some cell reactions would be harmful if they happened in the open cytoplasm. Lysosomes keep digestive enzymes apart, and peroxisomes keep hydrogen peroxide chemistry apart. Faults in either cause serious inherited disease.',

  history: [
    { year: '1954', event: 'J. Rhodin describes small "microbodies" in kidney cells.' },
    { year: '1955', event: 'Christian de Duve and colleagues identify and name the lysosome.' },
    { year: '1960s', event: 'De Duve and colleagues characterise microbodies biochemically and call them peroxisomes.' },
    { year: '1991', event: 'An enzyme replacement therapy for Gaucher disease is approved in the United States.' },
    { year: '2016', event: 'Yoshinori Ohsumi receives the Nobel Prize for discoveries about autophagy.' },
  ],

  now: 'These organelles are central to enzyme replacement therapy, research on ageing and neurodegeneration, and the delivery of antibody-drug conjugates.',

  how: [
    'Lysosomes contain acid hydrolases that work best at about pH 4.5 to 5.',
    'Proton pumps in the lysosomal membrane keep the inside acidic.',
    'They digest material taken in by endocytosis and phagocytosis, and worn-out organelles by autophagy.',
    'Peroxisomes contain oxidases that produce hydrogen peroxide and catalase that breaks it down.',
    'Peroxisomes break down very long chain fatty acids and help detoxify substances in the liver.',
    'In germinating seeds, specialised peroxisomes called glyoxysomes help turn stored fat into sugar.',
  ],

  production: [
    { title: 'Enzyme replacement therapy', text: 'Recombinant enzymes treat lysosomal storage diseases such as Gaucher and Pompe disease.' },
    { title: 'Antibody-drug conjugates', text: 'Many of these cancer drugs release their toxic part after reaching a lysosome.' },
    { title: 'Catalase', text: 'Industrial catalase, mostly from microbes and animal liver, removes leftover hydrogen peroxide, for example in textile processing.' },
  ],

  keyPoints: [
    'Lysosome: acidic, hydrolytic enzymes, single membrane.',
    'Peroxisome: oxidation and catalase, single membrane.',
    'Lysosomal enzymes come through the Golgi; most peroxisomal proteins are imported from the cytosol.',
    'Plant vacuoles carry out many lysosome-like jobs.',
  ],

  diagram: {
    width: 320,
    height: 215,
    nodes: [
      { id: 'lh', type: 'rect', x: 10, y: 8, w: 140, h: 32, label: 'Lysosome', color: '#B91C1C', info: 'The digestive compartment.' },
      { id: 'ph', type: 'rect', x: 170, y: 8, w: 140, h: 32, label: 'Peroxisome', color: '#0E7490', info: 'The oxidation compartment.' },
      { id: 'in', type: 'rect', x: 10, y: 58, w: 140, h: 38, label: 'Food, microbes,\nold organelles', color: '#475569', info: 'Arrive by endocytosis, phagocytosis or autophagy.' },
      { id: 'dig', type: 'rect', x: 10, y: 114, w: 140, h: 38, label: 'Acid hydrolases\ndigest (pH ~5)', color: '#991B1B', info: 'Break proteins, lipids, sugars and nucleic acids.' },
      { id: 'rec', type: 'rect', x: 10, y: 170, w: 140, h: 38, label: 'Small molecules\nreused', color: '#047857', info: 'Return to the cytosol as raw material.' },
      { id: 'sub', type: 'rect', x: 170, y: 58, w: 140, h: 38, label: 'Very long chain\nfatty acids', color: '#475569', info: 'Too long to be handled first by mitochondria.' },
      { id: 'ox', type: 'rect', x: 170, y: 114, w: 140, h: 38, label: 'Oxidation makes\nH2O2', color: '#155E75', info: 'Hydrogen peroxide is reactive and harmful.' },
      { id: 'cat', type: 'rect', x: 170, y: 170, w: 140, h: 38, label: 'Catalase: water\nand oxygen', color: '#047857', info: '2 H2O2 gives 2 H2O and O2.' },
    ],
    edges: [
      { from: 'in', to: 'dig' },
      { from: 'dig', to: 'rec' },
      { from: 'sub', to: 'ox' },
      { from: 'ox', to: 'cat' },
    ],
    steps: [
      { title: 'Delivery', text: 'Material to be digested reaches the lysosome.', highlight: ['lh', 'in'] },
      { title: 'Digestion and recycling', text: 'Hydrolases break it down and the pieces are reused.', highlight: ['dig', 'rec'] },
      { title: 'Oxidation', text: 'Peroxisomes oxidise fatty acids, producing H2O2.', highlight: ['ph', 'sub', 'ox'] },
      { title: 'Safe removal', text: 'Catalase destroys the hydrogen peroxide.', highlight: ['cat'] },
    ],
  },
};
