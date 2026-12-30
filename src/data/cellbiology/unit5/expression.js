import { node } from '../unit4/node';

export default {
  id: 'cb-expression',
  title: 'Transcription and Translation',
  summary: 'From gene to protein.',

  what: 'Transcription is making an RNA copy of a gene. Translation is making a protein by reading the messenger RNA.',

  why: 'This is how genetic information does its work. Recombinant protein production, mRNA vaccines and many antibiotics depend on it.',

  history: [
    { year: '1958', event: 'Francis Crick states the central dogma of molecular biology.' },
    { year: '1961', event: 'Jacob and Monod propose messenger RNA, and Nirenberg and Matthaei decode the first codon.' },
    { year: '1970', event: 'Temin and Baltimore discover reverse transcriptase.' },
    { year: '1977', event: 'Sharp and Roberts find that many genes are interrupted by introns.' },
  ],

  now: 'Gene expression is measured for diagnosis and research, and is engineered in production organisms.',

  how: [
    'RNA polymerase binds a promoter and builds RNA from the template strand.',
    'RNA uses uracil in place of thymine.',
    'In eukaryotes the pre-mRNA receives a 5\' cap and a poly-A tail and introns are spliced out.',
    'The ribosome reads codons of three bases, starting at AUG.',
    'tRNA brings the matching amino acid using its anticodon.',
    'Translation ends at UAA, UAG or UGA.',
  ],

  production: [
    { title: 'Recombinant proteins', text: 'Insulin and growth hormone are made by expressing human genes in other cells.' },
    { title: 'mRNA vaccines', text: 'Delivered mRNA is translated by the body\'s own ribosomes.' },
    { title: 'RT-PCR', text: 'Reverse transcriptase copies RNA into DNA for testing.' },
  ],

  keyPoints: ['DNA to RNA to protein.', '64 codons: 61 for amino acids and 3 stop.', 'The code is degenerate and nearly universal.', 'In bacteria, translation can begin while transcription continues.'],

  diagram: {
    width: 320,
    height: 210,
    nodes: [
      node('dna', 60, 8, 200, 34, 'DNA (gene)', '#1D4ED8', 'The gene stores the instruction.', 'A promoter marks where copying starts.', 'The insulin gene on human chromosome 11.', 'The template strand is read 3\' to 5\'.'),
      node('pre', 60, 60, 200, 34, 'Pre-mRNA', '#6D28D9', 'RNA polymerase II makes a primary copy.', 'Ribonucleotides pair with the template.', 'It still contains introns.', 'Transcription occurs in the nucleus in eukaryotes.'),
      node('mrna', 60, 112, 200, 34, 'Mature mRNA', '#047857', 'The message is processed and exported.', 'Capping, splicing and polyadenylation.', 'One gene can give several mRNAs by alternative splicing.', 'Exons are kept, introns removed.'),
      node('pro', 60, 164, 200, 34, 'Protein', '#B45309', 'Ribosomes join amino acids in order.', 'Codons pair with tRNA anticodons.', 'Haemoglobin in red cell precursors.', 'Translation occurs on ribosomes.'),
    ],
    edges: [{ from: 'dna', to: 'pre' }, { from: 'pre', to: 'mrna' }, { from: 'mrna', to: 'pro' }],
    steps: [
      { title: 'Gene', text: 'Stored information.', highlight: ['dna'] },
      { title: 'Transcription', text: 'RNA is made.', highlight: ['pre'] },
      { title: 'Processing', text: 'The message is finished.', highlight: ['mrna'] },
      { title: 'Translation', text: 'Protein is made.', highlight: ['pro'] },
    ],
  },
};
