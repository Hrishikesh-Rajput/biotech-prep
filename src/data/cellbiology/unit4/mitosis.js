import { node } from './node';

export default {
  id: 'cb-mitosis',
  title: 'Mitosis',
  summary: 'One nucleus becomes two identical nuclei.',

  what: 'Mitosis is the division of a nucleus into two nuclei with the same number and kind of chromosomes.',

  why: 'Mitosis gives growth, repair and asexual reproduction, and keeps the chromosome number constant. It is also the stage seen in chromosome analysis.',

  history: [
    { year: '1875', event: 'Eduard Strasburger describes nuclear division in plant cells.' },
    { year: '1882', event: 'Walther Flemming describes the stages in animal cells and uses the term "mitosis".' },
    { year: '1888', event: 'Waldeyer introduces the word "chromosome".' },
  ],

  now: 'Mitotic cells are used for karyotyping, and the mitotic count helps grade tumours.',

  how: [
    'Prophase: chromosomes condense and the spindle begins to form.',
    'Prometaphase: the nuclear envelope breaks down and spindle fibres attach at kinetochores. Some books include it in prophase.',
    'Metaphase: chromosomes line up at the equator.',
    'Anaphase: sister chromatids separate and move to opposite poles.',
    'Telophase: nuclear envelopes re-form and chromosomes loosen.',
    'Cytokinesis: a cleavage furrow (animals) or a cell plate (plants) divides the cytoplasm.',
  ],

  production: [
    { title: 'Karyotyping', text: 'Cells are held at metaphase, where chromosomes are easiest to see.' },
    { title: 'Micropropagation', text: 'Plant tissue culture relies on repeated mitosis to make identical plants.' },
    { title: 'Stem cell expansion', text: 'Cells are multiplied in culture before use.' },
  ],

  keyPoints: ['PMAT: prophase, metaphase, anaphase, telophase.', 'Two genetically identical daughters, barring mutation.', 'Chromosome number is unchanged.', 'Metaphase is best for counting chromosomes.'],

  diagram: {
    width: 320,
    height: 245,
    nodes: [
      node('pro', 60, 8, 200, 34, 'Prophase', '#6D28D9', 'Chromatin condenses into visible chromosomes.', 'Condensins fold the DNA; centrosomes move apart and the nucleolus disappears.', 'Each chromosome appears as two sister chromatids.', 'Longest stage of mitosis in most cells.'),
      node('meta', 60, 58, 200, 34, 'Metaphase', '#1D4ED8', 'Chromosomes align on the metaphase plate.', 'Pulls from both poles balance each other.', 'Colchicine-treated cells are collected near this stage.', 'Chromosomes are shortest and clearest about here.'),
      node('ana', 60, 108, 200, 34, 'Anaphase', '#B91C1C', 'Sister chromatids separate.', 'Separase cuts cohesin and kinetochore microtubules shorten.', 'V-shaped chromosomes move to the poles.', 'Each separated chromatid is now called a chromosome.'),
      node('telo', 60, 158, 200, 34, 'Telophase', '#047857', 'Two new nuclei form.', 'The envelope and nucleolus reappear.', 'It looks like prophase in reverse.', 'Nuclear division is complete here.'),
      node('cyto', 60, 208, 200, 34, 'Cytokinesis', '#B45309', 'The cytoplasm divides.', 'Actin and myosin pinch animal cells; plant cells build a cell plate from Golgi vesicles.', 'Skeletal muscle and some fungi have nuclear division without it.', 'Furrow in animals, plate in plants.'),
    ],
    edges: [{ from: 'pro', to: 'meta' }, { from: 'meta', to: 'ana' }, { from: 'ana', to: 'telo' }, { from: 'telo', to: 'cyto' }],
    steps: [
      { title: 'Condense', text: 'Prophase.', highlight: ['pro'] },
      { title: 'Line up', text: 'Metaphase.', highlight: ['meta'] },
      { title: 'Separate', text: 'Anaphase.', highlight: ['ana'] },
      { title: 'Re-form', text: 'Telophase.', highlight: ['telo'] },
      { title: 'Split', text: 'Cytokinesis.', highlight: ['cyto'] },
    ],
  },
};
