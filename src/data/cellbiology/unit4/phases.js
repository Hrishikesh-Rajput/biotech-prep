import { node } from './node';

export default {
  id: 'cb-phases',
  title: 'G1, S, G2 and M Phases',
  summary: 'What happens in each phase and how DNA content changes.',

  what: 'G1, S, G2 and M are the four phases of the cell cycle: first growth, DNA copying, second growth and division.',

  why: 'Exam questions and laboratory methods both ask which phase a cell is in. The amount of DNA per cell is the simplest clue.',

  history: [
    { year: '1953', event: 'Howard and Pelc define the S phase using radioactive phosphorus in bean roots.' },
    { year: '1970', event: 'Rao and Johnson fuse cells in different phases and show that signals in one cell can drive another into DNA synthesis or mitosis.' },
  ],

  now: 'Phase analysis is used to study tumours, test drugs and synchronise cells for experiments.',

  how: [
    'G1: cell growth and normal work. A diploid cell has DNA content 2C.',
    'S: DNA and histones are made; centrosome duplication also takes place. DNA content rises from 2C to 4C.',
    'G2: further growth and checking. DNA content stays 4C.',
    'M: chromosomes separate and the cell divides, returning each daughter to 2C.',
    'Typical cultured human cell: G1 about 11 h, S about 8 h, G2 about 4 h, M about 1 h. Values vary.',
  ],

  production: [
    { title: 'Synchronisation', text: 'Serum starvation holds many cells in G0 or G1; thymidine block holds them at the start of S.' },
    { title: 'Labelling assays', text: 'Cells that take up BrdU or EdU are identified as being in S phase.' },
    { title: 'Transfection', text: 'Dividing cells often take up and express added genes more readily.' },
  ],

  keyPoints: ['DNA content: G1 = 2C, G2 = 4C.', 'S phase copies DNA.', 'Chromatids double but chromosome number stays the same in S.', 'Histones are mostly made in S phase.'],

  diagram: {
    width: 320,
    height: 190,
    nodes: [
      node('a', 8, 16, 96, 48, 'G1\nDNA 2C', '#1D4ED8', 'One copy of each replicated set is not yet made.', 'The cell reads genes, grows and decides whether to divide.', 'A human G1 cell has 46 chromosomes, each with one DNA molecule.', 'G1 means first gap.'),
      node('b', 112, 16, 96, 48, 'S\n2C to 4C', '#047857', 'DNA is being synthesised.', 'Replication is semi-conservative and starts at many origins.', 'BrdU is built into new DNA only in this phase.', 'S means synthesis.'),
      node('c', 216, 16, 96, 48, 'G2\nDNA 4C', '#B45309', 'DNA is fully copied.', 'The cell checks for errors and builds up the mitotic machinery.', 'A human G2 cell has 46 chromosomes and 92 chromatids.', 'G2 means second gap.'),
      node('d', 112, 120, 96, 48, 'M\n4C to 2C', '#B91C1C', 'DNA is shared between two cells.', 'Sister chromatids separate at anaphase.', 'Each human daughter receives 46 chromosomes.', 'DNA content halves only when the cell divides.'),
    ],
    edges: [{ from: 'a', to: 'b' }, { from: 'b', to: 'c' }, { from: 'c', to: 'd' }, { from: 'd', to: 'a' }],
    steps: [
      { title: 'Start', text: 'A G1 cell has 2C DNA.', highlight: ['a'] },
      { title: 'Copying', text: 'S phase doubles the DNA.', highlight: ['b'] },
      { title: 'Ready', text: 'G2 holds 4C.', highlight: ['c'] },
      { title: 'Sharing', text: 'M phase returns each daughter to 2C.', highlight: ['d'] },
    ],
  },
};
