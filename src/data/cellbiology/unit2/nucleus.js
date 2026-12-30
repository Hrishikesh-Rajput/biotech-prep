export default {
  id: 'cb-nucleus',
  title: 'Nucleus and Nucleolus',
  summary: 'The store of genetic information and the site of ribosome assembly.',

  why: 'The nucleus holds almost all the DNA of a eukaryotic cell and controls which genes are used. Genetic diseases, cancer, cloning and gene therapy all involve what happens inside it.',

  history: [
    { year: '1831', event: 'Robert Brown names and describes the nucleus in plant cells.' },
    { year: '1830s', event: 'The nucleolus is described by early microscopists.' },
    { year: '1869', event: 'Friedrich Miescher isolates "nuclein", later known to contain DNA, from the nuclei of white blood cells.' },
    { year: '1953', event: 'Watson and Crick propose the DNA double helix, using X-ray data from Rosalind Franklin and Maurice Wilkins\'s group.' },
    { year: '1974', event: 'Roger Kornberg proposes the nucleosome as the repeating unit of chromatin.' },
  ],

  now: 'Nuclear biology is applied in karyotyping, cancer pathology, cloning by nuclear transfer, gene therapy and genome editing.',

  how: [
    'The nuclear envelope is a double membrane; the outer membrane continues into the rough ER.',
    'Nuclear pore complexes control traffic: mRNA and ribosomal subunits leave, and proteins such as polymerases enter.',
    'The nuclear lamina, a mesh of intermediate filament proteins, supports the inner membrane.',
    'DNA is wound around histones to form chromatin: loosely packed euchromatin is active, densely packed heterochromatin is mostly inactive.',
    'The nucleolus has no membrane. It makes most ribosomal RNA and assembles the ribosomal subunits.',
  ],

  production: [
    { title: 'Karyotyping', text: 'Chromosomes are examined to detect conditions such as Down syndrome.' },
    { title: 'Somatic cell nuclear transfer', text: 'A nucleus from a body cell is placed in an egg without its own nucleus, as used to clone Dolly.' },
    { title: 'Cancer diagnosis', text: 'Pathologists look at nuclear size, shape and staining to help grade tumours.' },
  ],

  keyPoints: [
    'Double membrane with nuclear pores.',
    'Chromatin = DNA plus proteins, mainly histones.',
    'Nucleolus: rRNA synthesis and ribosome subunit assembly.',
    'Mature mammalian red blood cells have no nucleus.',
  ],

  diagram: {
    width: 320,
    height: 210,
    nodes: [
      { id: 'env', type: 'rect', x: 8, y: 8, w: 140, h: 38, label: 'Nuclear envelope\n(double membrane)', color: '#1D4ED8', info: 'Separates the DNA from the cytoplasm.' },
      { id: 'pore', type: 'rect', x: 172, y: 8, w: 140, h: 38, label: 'Nuclear pore', color: '#0E7490', info: 'Large protein complex that controls transport in and out.' },
      { id: 'chr', type: 'rect', x: 8, y: 82, w: 140, h: 38, label: 'Chromatin', color: '#6D28D9', info: 'DNA wrapped around histone proteins.' },
      { id: 'nlo', type: 'rect', x: 172, y: 82, w: 140, h: 38, label: 'Nucleolus', color: '#B45309', info: 'Dense region where rRNA is made and ribosomal subunits are assembled.' },
      { id: 'mrna', type: 'rect', x: 8, y: 160, w: 140, h: 38, label: 'mRNA', color: '#047857', info: 'Copy of a gene, sent to the cytoplasm.' },
      { id: 'sub', type: 'rect', x: 172, y: 160, w: 140, h: 38, label: 'Ribosomal\nsubunits', color: '#047857', info: '40S and 60S subunits leave the nucleus separately.' },
    ],
    edges: [
      { from: 'chr', to: 'mrna' },
      { from: 'nlo', to: 'sub' },
    ],
    steps: [
      { title: 'Protective boundary', text: 'The envelope encloses the genetic material and pores act as gates.', highlight: ['env', 'pore'] },
      { title: 'Reading genes', text: 'Genes in chromatin are transcribed to make mRNA.', highlight: ['chr', 'mrna'] },
      { title: 'Building ribosomes', text: 'The nucleolus makes rRNA and assembles the subunits.', highlight: ['nlo', 'sub'] },
      { title: 'Export', text: 'mRNA and subunits leave through the pores.', highlight: ['pore', 'mrna', 'sub'] },
    ],
  },
};
