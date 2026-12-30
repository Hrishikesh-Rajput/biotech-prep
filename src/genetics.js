// Standard genetic code, with codons listed in the order T, C, A, G at each position.
const BASES = 'TCAG';
const AMINO = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
const NAMES = {
  A: 'Ala', R: 'Arg', N: 'Asn', D: 'Asp', C: 'Cys', Q: 'Gln', E: 'Glu', G: 'Gly', H: 'His', I: 'Ile',
  L: 'Leu', K: 'Lys', M: 'Met', F: 'Phe', P: 'Pro', S: 'Ser', T: 'Thr', W: 'Trp', Y: 'Tyr', V: 'Val', '*': 'Stop',
};
const PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };

export const cleanDna = (text) => text.toUpperCase().replace(/[^ATGC]/g, '');
export const templateStrand = (dna) => dna.split('').map((b) => PAIR[b]).join('');
export const toMrna = (dna) => dna.replace(/T/g, 'U');

// Reads from the first start codon until a stop codon or the end of the sequence.
export function translate(dna) {
  const start = dna.indexOf('ATG');
  const codons = [];
  let stopped = false;
  for (let i = start; start >= 0 && i + 3 <= dna.length && !stopped; i += 3) {
    const c = dna.slice(i, i + 3);
    const aa = AMINO[BASES.indexOf(c[0]) * 16 + BASES.indexOf(c[1]) * 4 + BASES.indexOf(c[2])];
    codons.push({ codon: toMrna(c), aa: NAMES[aa] });
    stopped = aa === '*';
  }
  return { start, codons, stopped };
}
