import { node } from '../unit4/node';

export default {
  id: 'cb-sorting',
  title: 'Protein Synthesis and Sorting',
  summary: 'How each protein reaches the right address.',

  what: 'Protein sorting is the delivery of each newly made protein to its correct place, guided by signals in the protein.',

  why: 'A protein in the wrong place cannot work. Producers of protein medicines choose signals so that cells secrete the product.',

  history: [
    { year: '1975', event: 'Blobel and Dobberstein support the signal hypothesis experimentally.' },
    { year: '1984', event: 'A short nuclear localisation signal is identified in a viral protein.' },
    { year: '1987', event: 'Munro and Pelham find the KDEL signal that keeps proteins in the ER.' },
    { year: '1999', event: 'Blobel receives the Nobel Prize.' },
  ],

  now: 'Signal peptides are engineered to direct recombinant proteins to the culture medium or to a chosen compartment.',

  how: [
    'All synthesis starts on ribosomes in the cytosol.',
    'Co-translational sorting: proteins with an ER signal enter the ER while being made.',
    'Post-translational sorting: proteins for the nucleus, mitochondria, chloroplasts and peroxisomes are finished first.',
    'Proteins with no signal stay in the cytosol.',
    'Nuclear proteins carry a nuclear localisation signal and pass through pores while folded.',
    'Mitochondrial proteins usually have an N-terminal sequence and are imported unfolded.',
  ],

  production: [
    { title: 'Secretion signals', text: 'Adding a signal peptide makes a host release the product, which simplifies purification.' },
    { title: 'ER retention', text: 'A KDEL tag can hold a plant-made protein inside the ER.' },
    { title: 'Gene therapy', text: 'Targeting signals direct a therapeutic protein to the organelle that needs it.' },
  ],

  keyPoints: ['The signal is part of the amino acid sequence or a chemical tag.', 'ER route: co-translational.', 'Nucleus, mitochondria, chloroplast, peroxisome: post-translational.', 'No signal: cytosol.'],

  diagram: {
    width: 320,
    height: 230,
    nodes: [
      node('rib', 80, 8, 160, 34, 'Ribosome', '#1E293B', 'A new chain starts in the cytosol.', 'The first part of the chain may carry a signal.', 'Actin has no signal and stays in the cytosol.', 'Sorting depends on signals.'),
      node('co', 8, 72, 148, 44, 'ER signal:\nwhile made', '#047857', 'The ribosome moves to the rough ER.', 'The signal recognition particle carries it there.', 'Antibodies.', 'Co-translational translocation.'),
      node('post', 164, 72, 148, 44, 'Other signals:\nafter made', '#B45309', 'The finished protein is imported.', 'Receptors on the organelle recognise the signal.', 'Catalase going to peroxisomes.', 'Post-translational import.'),
      node('sec', 8, 150, 148, 70, 'Golgi, then\nlysosome,\nmembrane,\noutside', '#1D4ED8', 'Vesicles carry proteins onward.', 'Tags added in the Golgi decide the route.', 'Digestive enzymes to the lysosome.', 'This is the secretory pathway.'),
      node('org', 164, 150, 148, 70, 'Nucleus,\nmitochondria,\nchloroplast,\nperoxisome', '#6D28D9', 'Each organelle accepts its own proteins.', 'Pores or translocase complexes let them through.', 'Histones enter the nucleus.', 'Folded through nuclear pores; unfolded into mitochondria.'),
    ],
    edges: [{ from: 'rib', to: 'co' }, { from: 'rib', to: 'post' }, { from: 'co', to: 'sec' }, { from: 'post', to: 'org' }],
    steps: [
      { title: 'Start', text: 'Synthesis begins.', highlight: ['rib'] },
      { title: 'ER route', text: 'Into the ER and on.', highlight: ['co', 'sec'] },
      { title: 'Direct route', text: 'Imported after synthesis.', highlight: ['post', 'org'] },
    ],
  },
};
