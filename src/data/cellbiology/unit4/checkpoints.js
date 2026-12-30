import { node } from './node';

export default {
  id: 'cb-checkpoints',
  title: 'Regulation and Checkpoints',
  summary: 'Cyclins, kinases and the points where the cycle can stop.',

  what: 'A checkpoint is a control point where the cell cycle stops until conditions are right.',

  why: 'Checkpoints stop damaged cells from dividing. When they fail, mutations pile up and cancer can develop.',

  history: [
    { year: '1971', event: 'Masui and Markert describe a maturation promoting factor (MPF) in frog eggs.' },
    { year: '1970s', event: 'Hartwell and Nurse identify cell division cycle genes in yeasts.' },
    { year: '1982', event: 'Tim Hunt discovers cyclins in sea urchin eggs.' },
    { year: '1989', event: 'Hartwell and Weinert set out the idea of cell cycle checkpoints.' },
  ],

  now: 'CDK4/6 inhibitors are used to treat some breast cancers, and p53 status is studied in many tumours.',

  how: [
    'Cyclin-dependent kinases (CDKs) are active only when bound to a cyclin.',
    'Cyclin levels rise and fall; CDK levels stay fairly steady.',
    'Cyclin D with CDK4/6 and cyclin E with CDK2 drive G1 to S; cyclin A works in S and G2; cyclin B with CDK1 drives mitosis.',
    'G1/S checkpoint: cell size, nutrients, growth signals and DNA damage are checked.',
    'G2/M checkpoint: DNA must be fully copied and undamaged.',
    'Spindle assembly checkpoint: every kinetochore must be attached before anaphase.',
  ],

  production: [
    { title: 'Targeted drugs', text: 'Palbociclib blocks CDK4/6 and holds cancer cells in G1.' },
    { title: 'Cell line engineering', text: 'Production cells can be slowed in G1 so that they make more protein.' },
    { title: 'Cancer testing', text: 'Mutations in TP53 and RB1 are looked for in tumour samples.' },
  ],

  keyPoints: ['CDK needs cyclin.', 'MPF is cyclin B with CDK1.', 'p53 pauses the cycle after DNA damage, partly through p21.', 'APC/C starts anaphase.'],

  diagram: {
    width: 320,
    height: 190,
    nodes: [
      node('g1s', 40, 8, 240, 40, 'G1/S checkpoint', '#1D4ED8', 'The cell decides whether to commit to division.', 'Cyclin-CDKs add phosphate to the Rb protein, which releases the E2F transcription factor.', 'Without growth factors, cultured cells stop before this point.', 'It is also called the restriction point in mammals, though some books treat the two separately.'),
      node('g2m', 40, 76, 240, 40, 'G2/M checkpoint', '#B45309', 'Entry to mitosis is blocked until DNA is ready.', 'Damage signals keep cyclin B-CDK1 inactive.', 'Irradiated cells pause in G2.', 'MPF triggers the G2 to M change.'),
      node('sac', 40, 144, 240, 40, 'Spindle checkpoint', '#B91C1C', 'Anaphase waits until all chromosomes are attached.', 'Unattached kinetochores inhibit APC/C. When freed, APC/C leads to destruction of securin and release of separase, which cuts cohesin.', 'Colchicine prevents attachment, so cells arrest at metaphase.', 'Errors here cause aneuploidy.'),
    ],
    edges: [{ from: 'g1s', to: 'g2m' }, { from: 'g2m', to: 'sac' }],
    steps: [
      { title: 'First gate', text: 'Should the cell divide at all?', highlight: ['g1s'] },
      { title: 'Second gate', text: 'Is the DNA complete and undamaged?', highlight: ['g2m'] },
      { title: 'Third gate', text: 'Is every chromosome attached?', highlight: ['sac'] },
    ],
  },
};
