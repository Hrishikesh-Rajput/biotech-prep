import { node } from './node';

export default {
  id: 'cb-mit-mei',
  title: 'Mitosis vs Meiosis',
  summary: 'The differences most often asked in exams.',

  what: 'Mitosis makes two identical cells; meiosis makes four different cells with half the chromosomes.',

  why: 'Comparing the two shows why body growth keeps cells identical while sexual reproduction creates difference.',

  history: [
    { year: '1882', event: 'Flemming describes mitosis.' },
    { year: '1883', event: 'Van Beneden reports halving of chromosome number in gametes.' },
    { year: '1902', event: 'Sutton and Boveri connect chromosome behaviour with Mendel\'s laws.' },
  ],

  now: 'The difference explains why errors in body cells can lead to tumours, while errors in gamete formation can cause inherited chromosome disorders.',

  how: [
    'Mitosis: one division. Meiosis: two divisions.',
    'Mitosis gives two cells; meiosis gives four.',
    'Mitosis keeps the chromosome number; meiosis halves it.',
    'Pairing and regular crossing over happen in meiosis but not normally in mitosis.',
    'Mitosis occurs in body (somatic) cells and also germ-line stem cells; meiosis only in germ cells or spore mother cells.',
  ],

  production: [
    { title: 'Cloning and tissue culture', text: 'Use mitosis to keep a chosen genotype unchanged.' },
    { title: 'Breeding programmes', text: 'Use meiosis to create new combinations.' },
    { title: 'Genetic counselling', text: 'Non-disjunction in meiosis can cause trisomy 21 (Down syndrome).' },
  ],

  keyPoints: ['Identical versus varied.', '2n to 2n versus 2n to n.', 'Anaphase of mitosis separates chromatids; anaphase I separates homologues.', 'Non-disjunction is failure to separate.'],

  diagram: {
    width: 320,
    height: 190,
    nodes: [
      node('mh', 10, 8, 140, 34, 'Mitosis', '#1D4ED8', 'A single division that copies the parent cell.', 'Sister chromatids separate once.', 'Skin renewal.', 'Equational division.'),
      node('eh', 170, 8, 140, 34, 'Meiosis', '#6D28D9', 'Two divisions that make gametes or spores.', 'Homologues separate first, then chromatids.', 'Pollen formation in the anther.', 'Reductional then equational.'),
      node('m2', 10, 76, 140, 44, '2 cells\n2n', '#1E40AF', 'Daughters have the same chromosome number as the parent.', 'One S phase is followed by one division.', 'A human cell gives two cells with 46 chromosomes.', 'Diploid number is maintained.'),
      node('e4', 170, 76, 140, 44, '4 cells\nn', '#5B21B6', 'Daughters have half the chromosome number.', 'One S phase is followed by two divisions.', 'Human gametes have 23 chromosomes.', 'Fertilisation restores 2n.'),
      node('mv', 10, 140, 140, 40, 'Identical', '#047857', 'No planned genetic mixing.', 'Differences arise mainly from mutation.', 'A clone of plants from tissue culture.', 'Good for keeping traits.'),
      node('ev', 170, 140, 140, 40, 'Varied', '#B45309', 'Each cell has a new combination.', 'Crossing over and independent assortment.', 'Siblings differ from one another.', 'Basis of variation for evolution.'),
    ],
    edges: [{ from: 'mh', to: 'm2' }, { from: 'm2', to: 'mv' }, { from: 'eh', to: 'e4' }, { from: 'e4', to: 'ev' }],
    steps: [
      { title: 'Divisions', text: 'One against two.', highlight: ['mh', 'eh'] },
      { title: 'Products', text: 'Two diploid against four haploid.', highlight: ['m2', 'e4'] },
      { title: 'Variation', text: 'Identical against varied.', highlight: ['mv', 'ev'] },
    ],
  },
};
