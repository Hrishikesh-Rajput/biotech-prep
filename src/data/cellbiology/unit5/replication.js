import { node } from '../unit4/node';

export default {
  id: 'cb-replication',
  title: 'DNA Replication and Chromosome Organization',
  summary: 'Copying DNA and packing it into chromosomes.',

  what: 'DNA replication is the copying of a DNA molecule into two identical molecules. Chromosome organization is the way long DNA is folded with proteins to fit inside the cell.',

  why: 'Every new cell needs a full, accurate copy of the genome. PCR, DNA sequencing and many medicines are based on how replication works.',

  history: [
    { year: '1953', event: 'Watson and Crick propose the double helix and suggest how it could be copied.' },
    { year: '1956', event: 'Arthur Kornberg isolates DNA polymerase (Nobel Prize 1959).' },
    { year: '1958', event: 'Meselson and Stahl show that replication is semi-conservative.' },
    { year: '1968', event: 'Reiji and Tsuneko Okazaki report short DNA fragments on one strand.' },
    { year: '1985', event: 'Greider and Blackburn discover telomerase (Nobel Prize 2009).' },
  ],

  now: 'Replication knowledge is used in PCR, sequencing, antiviral and anticancer drugs, and ageing research.',

  how: [
    'Replication starts at origins and proceeds in both directions.',
    'Helicase separates the strands and single-strand binding proteins keep them apart.',
    'Topoisomerase relieves twisting ahead of the fork.',
    'Primase makes a short RNA primer.',
    'DNA polymerase adds nucleotides only in the 5\' to 3\' direction, so one strand is continuous and the other is made in Okazaki fragments.',
    'Primers are replaced with DNA and ligase joins the fragments.',
    'DNA wraps around histones as nucleosomes, then folds into loops and, at mitosis, into condensed chromosomes.',
  ],

  production: [
    { title: 'PCR and sequencing', text: 'Both use DNA polymerases and primers outside the cell.' },
    { title: 'Antiviral drugs', text: 'Aciclovir is a nucleoside analogue that stops viral DNA synthesis.' },
    { title: 'Anticancer drugs', text: 'Etoposide and camptothecin-type drugs act on topoisomerases.' },
  ],

  keyPoints: ['Semi-conservative: one old and one new strand.', 'Synthesis is 5\' to 3\'.', 'Leading strand continuous, lagging strand in fragments.', 'Telomeres protect chromosome ends.'],

  diagram: {
    width: 320,
    height: 260,
    nodes: [
      node('hel', 60, 8, 200, 34, 'Helicase unwinds', '#1D4ED8', 'The two strands separate, forming a replication fork.', 'The enzyme uses ATP to break hydrogen bonds between bases.', 'DnaB is the main helicase in E. coli.', 'Helicase unzips; topoisomerase relieves the strain.'),
      node('pri', 60, 58, 200, 34, 'Primase adds primer', '#6D28D9', 'A short RNA starter is laid down.', 'Primase can begin a new chain, which DNA polymerase cannot.', 'Each Okazaki fragment needs its own primer.', 'Primer is RNA in cells, DNA in PCR.'),
      node('pol', 60, 108, 200, 34, 'DNA polymerase', '#047857', 'New DNA is built on each template.', 'It adds nucleotides to the 3\' end and proofreads mistakes.', 'DNA polymerase III is the main enzyme in E. coli.', 'Always 5\' to 3\'.'),
      node('frag', 60, 158, 200, 34, 'Okazaki fragments', '#B45309', 'The lagging strand is made in short pieces.', 'It points the wrong way for continuous synthesis.', 'Bacterial fragments are about 1000 to 2000 bases.', 'Eukaryotic fragments are much shorter, about 100 to 200.'),
      node('lig', 60, 208, 200, 34, 'Ligase joins them', '#B91C1C', 'Gaps in the backbone are sealed.', 'A phosphodiester bond is formed using ATP or NAD.', 'T4 DNA ligase is used in cloning.', 'Ligase is the molecular glue.'),
    ],
    edges: [{ from: 'hel', to: 'pri' }, { from: 'pri', to: 'pol' }, { from: 'pol', to: 'frag' }, { from: 'frag', to: 'lig' }],
    steps: [
      { title: 'Open', text: 'Strands separate.', highlight: ['hel'] },
      { title: 'Start', text: 'A primer is made.', highlight: ['pri'] },
      { title: 'Copy', text: 'Polymerase extends.', highlight: ['pol'] },
      { title: 'Lagging strand', text: 'Fragments are made.', highlight: ['frag'] },
      { title: 'Seal', text: 'Ligase finishes.', highlight: ['lig'] },
    ],
  },
};
