export default {
  id: 'cb-ribosomes',
  title: 'Ribosomes',
  summary: 'The machines that build proteins.',

  what: 'A ribosome is a particle of RNA and protein that joins amino acids to make proteins.',

  why: 'Every protein in a cell is made on a ribosome. Differences between bacterial and human ribosomes let antibiotics attack bacteria, and ribosomes are used in every recombinant protein process.',

  history: [
    { year: '1955', event: 'George Palade observes small dense particles in cells with the electron microscope.' },
    { year: '1958', event: 'The name "ribosome" is adopted.' },
    { year: '1961', event: 'Experiments show that messenger RNA carries the information read by ribosomes.' },
    { year: '2000', event: 'Atomic-level structures of the ribosomal subunits are published.' },
    { year: '2009', event: 'Ramakrishnan, Steitz and Yonath receive the Nobel Prize in Chemistry for ribosome structure.' },
  ],

  now: 'Ribosome knowledge is used in antibiotic design, cell-free protein synthesis, ribosome display and in identifying microbes by their rRNA genes.',

  how: [
    'A ribosome has a small and a large subunit made of rRNA and proteins, with no membrane.',
    'Bacteria: 70S made of 30S (16S rRNA) and 50S (23S and 5S rRNA).',
    'Eukaryotic cytoplasm: 80S made of 40S (18S rRNA) and 60S (28S, 5.8S and 5S rRNA).',
    'S (Svedberg) measures how fast a particle sediments, so the values do not simply add up.',
    'The small subunit reads the mRNA; the large subunit forms peptide bonds using rRNA as the catalyst.',
    'tRNA passes through the A, P and E sites. Many ribosomes on one mRNA form a polysome.',
  ],

  production: [
    { title: 'Antibiotics', text: 'Streptomycin and tetracycline act on the 30S subunit; chloramphenicol and erythromycin act on the 50S subunit.' },
    { title: 'Microbe identification', text: 'Sequencing the 16S rRNA gene identifies and classifies bacteria and archaea.' },
    { title: 'Cell-free protein synthesis', text: 'Extracts containing ribosomes make proteins in a tube without living cells.' },
  ],

  keyPoints: [
    '70S = 50S + 30S. 80S = 60S + 40S.',
    'Ribosomes are not bounded by a membrane.',
    'Peptide bond formation is catalysed by rRNA, so the ribosome is a ribozyme.',
    'Mitochondria and chloroplasts have their own ribosomes. They are often called 70S-like, but mammalian mitochondrial ribosomes sediment at about 55S.',
  ],

  diagram: {
    width: 320,
    height: 215,
    nodes: [
      { id: 'bh', type: 'rect', x: 10, y: 8, w: 140, h: 32, label: 'Bacteria: 70S', color: '#1D4ED8', info: 'What it is: Also the basic type in archaea, with differences in detail.\nHow: Subunits join on the mRNA and separate after translation.\nExample: E. coli has many thousands.\nExam line: Smaller than eukaryotic ribosomes.' },
      { id: 'eh', type: 'rect', x: 170, y: 8, w: 140, h: 32, label: 'Eukaryote: 80S', color: '#047857', info: 'What it is: Cytoplasmic ribosomes, free or on the rough ER.\nHow: Free ones make cytosolic proteins; bound ones make secreted and membrane proteins.\nExample: Liver cells have millions.\nExam line: Same ribosome, free or bound.' },
      { id: 'b30', type: 'rect', x: 10, y: 58, w: 140, h: 38, label: '30S subunit\n16S rRNA', color: '#1E40AF', info: 'What it is: Reads the mRNA.\nHow: 16S rRNA pairs with the Shine-Dalgarno sequence to find the start.\nExample: Tetracycline binds here.\nExam line: Small subunit.' },
      { id: 'b50', type: 'rect', x: 10, y: 114, w: 140, h: 38, label: '50S subunit\n23S + 5S rRNA', color: '#1E40AF', info: 'What it is: Forms peptide bonds.\nHow: Its 23S rRNA forms the peptide bond.\nExample: Chloramphenicol binds here.\nExam line: 23S rRNA is the ribozyme.' },
      { id: 'e40', type: 'rect', x: 170, y: 58, w: 140, h: 38, label: '40S subunit\n18S rRNA', color: '#065F46', info: 'What it is: Reads the mRNA.\nHow: It usually finds the start codon by scanning from the cap.\nExample: 18S rRNA sequences classify fungi and animals.\nExam line: Small subunit.' },
      { id: 'e60', type: 'rect', x: 170, y: 114, w: 140, h: 38, label: '60S subunit\n28S, 5.8S, 5S', color: '#065F46', info: 'What it is: Forms peptide bonds.\nHow: Its 28S rRNA forms the peptide bond.\nExample: Made partly in the nucleolus.\nExam line: 5S rRNA is made outside the nucleolus.' },
      { id: 'pro', type: 'rect', x: 90, y: 170, w: 140, h: 38, label: 'Polypeptide', color: '#B45309', info: 'What it is: The amino acid chain that folds into a protein.\nHow: Amino acids are added one at a time from tRNAs.\nExample: Haemoglobin chains.\nExam line: Grows from the N end to the C end.' },
    ],
    edges: [
      { from: 'b50', to: 'pro' },
      { from: 'e60', to: 'pro' },
    ],
    steps: [
      { title: 'Small subunits', text: 'The small subunit binds and reads the mRNA.', highlight: ['b30', 'e40'] },
      { title: 'Large subunits', text: 'The large subunit joins and links amino acids.', highlight: ['b50', 'e60'] },
      { title: 'Product', text: 'A polypeptide chain grows until a stop codon is reached.', highlight: ['pro'] },
    ],
  },
};
