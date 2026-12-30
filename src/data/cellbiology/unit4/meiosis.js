import { node } from './node';

export default {
  id: 'cb-meiosis',
  title: 'Meiosis',
  summary: 'Two divisions that halve the chromosome number and mix genes.',

  what: 'Meiosis is a special division that produces four cells with half the parent chromosome number.',

  why: 'Meiosis makes gametes and spores, keeps the chromosome number steady across generations and creates variation. Plant and animal breeding depend on it.',

  history: [
    { year: '1883', event: 'Edouard van Beneden shows that eggs and sperm of a roundworm carry half the usual number of chromosomes.' },
    { year: '1905', event: 'Farmer and Moore introduce the term now spelled "meiosis".' },
    { year: '1909', event: 'F. A. Janssens describes chiasmata and links them to exchange between chromosomes.' },
    { year: '1931', event: 'Creighton and McClintock show in maize that crossing over is a physical exchange.' },
  ],

  now: 'Meiosis is used in plant breeding, doubled haploid production, genetic mapping and fertility studies.',

  how: [
    'DNA is copied once, followed by two divisions.',
    'Prophase I: leptotene, zygotene, pachytene, diplotene and diakinesis. Homologues pair and crossing over occurs.',
    'Metaphase I: homologous pairs line up at the equator.',
    'Anaphase I: homologues separate; sister chromatids stay together.',
    'Meiosis II resembles mitosis: sister chromatids separate.',
    'The result is four haploid cells that differ genetically.',
  ],

  production: [
    { title: 'Plant breeding', text: 'Recombination brings useful traits together in new varieties.' },
    { title: 'Doubled haploids', text: 'Anther or microspore culture gives haploid plants whose chromosomes are then doubled to make pure lines.' },
    { title: 'Genetic mapping', text: 'How often genes recombine indicates how far apart they are.' },
  ],

  keyPoints: ['One replication, two divisions, four haploid cells.', 'Meiosis I is reductional; meiosis II is equational.', 'Crossing over happens in pachytene.', 'Sources of variation: crossing over, independent assortment and, after meiosis, random fertilisation.'],

  diagram: {
    width: 320,
    height: 205,
    nodes: [
      node('p1', 60, 8, 200, 34, 'Prophase I', '#6D28D9', 'Homologous chromosomes pair and exchange segments.', 'The synaptonemal complex holds them together while DNA is broken and rejoined.', 'Human oocytes pause in this stage for years.', 'Zygotene: pairing. Pachytene: crossing over. Diplotene: chiasmata seen.'),
      node('m1', 60, 60, 200, 34, 'Meiosis I', '#B91C1C', 'Homologues separate into two cells.', 'Each pair lines up in a random orientation.', 'With 23 pairs, humans have 2^23 possible combinations before crossing over.', 'This is the reduction division.'),
      node('m2', 60, 112, 200, 34, 'Meiosis II', '#1D4ED8', 'Sister chromatids separate.', 'A spindle forms again without another S phase.', 'It occurs in both daughter cells of meiosis I.', 'No DNA replication between the two divisions.'),
      node('res', 60, 164, 200, 34, '4 haploid cells', '#047857', 'Each cell has one set of chromosomes.', 'Cytokinesis follows the divisions.', 'Males make four sperm; females make one large egg and small polar bodies.', 'Four cells, haploid and not identical.'),
    ],
    edges: [{ from: 'p1', to: 'm1' }, { from: 'm1', to: 'm2' }, { from: 'm2', to: 'res' }],
    steps: [
      { title: 'Pair and swap', text: 'Prophase I.', highlight: ['p1'] },
      { title: 'First division', text: 'Homologues part.', highlight: ['m1'] },
      { title: 'Second division', text: 'Chromatids part.', highlight: ['m2'] },
      { title: 'Result', text: 'Four different haploid cells.', highlight: ['res'] },
    ],
  },
};
