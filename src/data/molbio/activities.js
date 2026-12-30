import { el, ci, pa, C } from './draw';

export const strandBuilder = {
  type: 'strandBuilder',
  title: 'Build the matching strand',
  strands: ['ATGCGTACGT', 'GGCATTACGA', 'TACGCGATAT'],
};

export const spliceLab = {
  type: 'spliceLab',
  title: 'Splice the pre-mRNA',
  parts: [
    { name: 'Exon 1', seq: 'AUGGCC' },
    { name: 'Intron 1', seq: 'GU…AG', intron: true },
    { name: 'Exon 2', seq: 'UUCGAA' },
    { name: 'Intron 2', seq: 'GU…AG', intron: true },
    { name: 'Exon 3', seq: 'GGAUAA' },
  ],
};

// Start of the human beta-globin coding sequence, with a stop codon added to keep it short.
export const mutationLab = {
  type: 'mutationLab',
  title: 'Mutate a gene',
  dna: 'ATGGTGCACCTGACTCCTGAGGAGAAGTAA',
  examples: [
    { label: 'Original', dna: 'ATGGTGCACCTGACTCCTGAGGAGAAGTAA' },
    { label: 'Sickle cell', dna: 'ATGGTGCACCTGACTCCTGTGGAGAAGTAA' },
    { label: 'Silent', dna: 'ATGGTGCACCTGACTCCTGAAGAGAAGTAA' },
    { label: 'Nonsense', dna: 'ATGGTGCACCTGACTCCTTAGGAGAAGTAA' },
    { label: 'Delete a base', dna: 'ATGGTGACCTGACTCCTGAGGAGAAGTAA' },
  ],
};

export const lacSwitch = { type: 'lacSwitch', title: 'Switch the lac operon' };

// Replication fork stages. The fork moves to the right, so the opened strands are on the left.
const old = (d) => pa(d, C.blue, 5);
const made = (d) => pa(d, C.red, 4);
const closed = old('M20 92 H300 M20 108 H300');
const open = old('M20 30 L150 92 H300 M20 170 L150 108 H300');
const helicase = ci(152, 100, 17, C.lamber, C.amber);
const primers = pa('M25 45 L50 57 M90 145 L115 133', C.green, 5);
const stage = (name, shapes, text) => ({ name, shapes, text });

export const forkStages = {
  type: 'stageSlider',
  title: 'Replication fork slider',
  stages: [
    stage('Closed helix', [closed, el(230, 100, 20, 22, C.lviolet, C.violet)], 'The double strand before copying. Topoisomerase works ahead to relieve twisting.'),
    stage('Unwinding', [open, helicase], 'Helicase separates the strands and single-strand binding proteins hold them apart.'),
    stage('Priming', [open, helicase, primers], 'Primase lays down short RNA primers, because DNA polymerase cannot start a chain.'),
    stage('Extension', [open, helicase, primers, made('M50 57 L140 100 M90 145 L30 173')], 'DNA polymerase adds nucleotides 5′ to 3′. One strand grows towards the fork, the other away from it.'),
    stage('Primer replacement', [open, helicase, made('M25 45 L140 100 M115 133 L30 173 M140 122 L122 130')], 'In E. coli, polymerase I removes the RNA primers and fills the space with DNA.'),
    stage('Ligation', [open, helicase, made('M25 45 L140 100 M30 173 L142 120')], 'DNA ligase seals the remaining nicks, leaving continuous new strands.'),
  ],
};
