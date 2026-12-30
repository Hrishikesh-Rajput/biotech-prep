export default {
  id: 'cb-receptors',
  title: 'Receptors and Signal Transduction',
  summary: 'How a signal outside becomes a response inside.',

  what: 'A receptor is a protein that binds a signal molecule. Signal transduction is the chain of steps that turns this binding into a response.',

  why: 'Receptors are among the most important drug targets. Understanding the chain of events after binding explains how a few molecules can change the behaviour of a whole cell.',

  history: [
    { year: '1905', event: 'John Langley proposes a "receptive substance" on cells.' },
    { year: '1950s', event: 'Fischer and Krebs show that adding phosphate switches an enzyme on or off (Nobel Prize 1992).' },
    { year: '1958', event: 'Sutherland and colleagues identify cyclic AMP.' },
    { year: '1994', event: 'Gilman and Rodbell receive the Nobel Prize for G proteins.' },
    { year: '2012', event: 'Lefkowitz and Kobilka receive the Nobel Prize for G-protein-coupled receptors.' },
  ],

  now: 'A large share of medicines act on G-protein-coupled receptors, and kinase inhibitors are widely used against cancer.',

  how: [
    'Surface receptors bind water-soluble ligands that cannot cross the membrane.',
    'Intracellular receptors bind small hydrophobic ligands such as steroid hormones, and often control genes directly.',
    'The main surface types are G-protein-coupled, enzyme-linked (such as receptor tyrosine kinases) and ligand-gated ion channels.',
    'In the cAMP pathway the receptor activates a G protein, which activates adenylyl cyclase.',
    'cAMP, a second messenger, activates protein kinase A, which phosphorylates target proteins.',
    'Each stage can activate many molecules, so the signal is amplified.',
  ],

  production: [
    { title: 'Beta blockers', text: 'They block beta-adrenergic receptors to slow the heart and lower blood pressure.' },
    { title: 'Kinase inhibitors', text: 'Imatinib blocks an abnormal kinase in chronic myeloid leukaemia.' },
    { title: 'Drug screening', text: 'Engineered cell lines report receptor activity by changes in light or colour.' },
  ],

  keyPoints: [
    'Ligand binding changes the shape of the receptor.',
    'Second messengers include cAMP, Ca2+, IP3 and DAG.',
    'Kinases add phosphate; phosphatases remove it.',
    'Cholera toxin keeps a G protein switched on.',
  ],

  diagram: {
    width: 320,
    height: 295,
    nodes: [
      { id: 'lig', type: 'rect', x: 60, y: 8, w: 200, h: 34, label: 'Ligand binds receptor', color: '#1D4ED8', info: 'What it is: For example adrenaline and its receptor.\nHow: The binding site fits the ligand\'s shape and the receptor changes form.\nExample: Adrenaline on a liver cell.\nExam line: Ligand does not enter the cell.' },
      { id: 'g', type: 'rect', x: 60, y: 58, w: 200, h: 34, label: 'G protein activated', color: '#047857', info: 'What it is: The alpha subunit swaps GDP for GTP.\nHow: The receptor makes the alpha subunit release GDP and take GTP.\nExample: Gs stimulates and Gi inhibits the cyclase.\nExam line: Heterotrimeric: alpha, beta, gamma.' },
      { id: 'ac', type: 'rect', x: 60, y: 108, w: 200, h: 34, label: 'Adenylyl cyclase', color: '#B45309', info: 'What it is: Makes cAMP from ATP.\nHow: The active alpha subunit binds and switches the enzyme on.\nExample: Cholera toxin keeps Gs active.\nExam line: Membrane-bound enzyme.' },
      { id: 'camp', type: 'rect', x: 60, y: 158, w: 200, h: 34, label: 'cAMP rises', color: '#B91C1C', info: 'What it is: The second messenger.\nHow: Many molecules are made and spread in the cytosol.\nExample: Caffeine slows its breakdown at high doses.\nExam line: Second messenger.' },
      { id: 'pka', type: 'rect', x: 60, y: 208, w: 200, h: 34, label: 'Protein kinase A', color: '#6D28D9', info: 'What it is: Phosphorylates other proteins.\nHow: cAMP binds regulatory subunits and frees catalytic ones.\nExample: Activates enzymes of glycogen breakdown.\nExam line: Adds phosphate to serine or threonine.' },
      { id: 'res', type: 'rect', x: 60, y: 258, w: 200, h: 34, label: 'Cell response', color: '#475569', info: 'What it is: In liver, glycogen is broken down.\nHow: Changed proteins alter metabolism or gene activity.\nExample: Glucose released from liver.\nExam line: Amplification.' },
    ],
    edges: [
      { from: 'lig', to: 'g' },
      { from: 'g', to: 'ac' },
      { from: 'ac', to: 'camp' },
      { from: 'camp', to: 'pka' },
      { from: 'pka', to: 'res' },
    ],
    steps: [
      { title: 'Reception', text: 'The ligand binds outside the cell.', highlight: ['lig'] },
      { title: 'Relay', text: 'A G protein passes the message on.', highlight: ['g', 'ac'] },
      { title: 'Amplification', text: 'Many cAMP molecules are made.', highlight: ['camp'] },
      { title: 'Action', text: 'Kinases change protein activity.', highlight: ['pka', 'res'] },
    ],
  },
};
