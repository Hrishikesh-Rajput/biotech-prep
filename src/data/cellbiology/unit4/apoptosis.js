import { node } from './node';

export default {
  id: 'cb-apoptosis',
  title: 'Apoptosis',
  summary: 'Programmed cell death that is tidy and controlled.',

  what: 'Apoptosis is programmed cell death, in which a cell dismantles itself in a controlled way.',

  why: 'The body removes unwanted or damaged cells without causing inflammation. Too little apoptosis supports cancer; too much is linked to degeneration.',

  history: [
    { year: '1842', event: 'Carl Vogt observes cell death during toad development.' },
    { year: '1972', event: 'Kerr, Wyllie and Currie introduce the term "apoptosis".' },
    { year: '1986', event: 'Horvitz and colleagues identify genes needed for cell death in a roundworm.' },
    { year: '2002', event: 'Brenner, Horvitz and Sulston receive the Nobel Prize for work on development and programmed cell death.' },
  ],

  now: 'Apoptosis assays test drug toxicity, and cell death is limited in bioreactors to keep cultures productive.',

  how: [
    'Intrinsic pathway: damage or stress makes mitochondria release cytochrome c.',
    'Cytochrome c joins Apaf-1 and activates caspase-9.',
    'Extrinsic pathway: a death ligand binds a receptor such as Fas and activates caspase-8.',
    'Both activate executioner caspases such as caspase-3.',
    'The cell shrinks, chromatin condenses, DNA is cut and the cell breaks into apoptotic bodies.',
    'Phagocytes recognise phosphatidylserine on the surface and remove the pieces.',
  ],

  production: [
    { title: 'Drug screening', text: 'Annexin V, TUNEL and caspase assays measure cell death.' },
    { title: 'Bioprocess', text: 'Genes such as BCL2 are used to make production cells live longer.' },
    { title: 'Cancer therapy', text: 'Venetoclax blocks BCL-2 so that leukaemia cells die.' },
  ],

  keyPoints: ['Caspases carry it out.', 'Bax and Bak promote death; Bcl-2 opposes it.', 'No major inflammation, unlike necrosis.', 'Shapes fingers and toes in the embryo.'],

  diagram: {
    width: 320,
    height: 225,
    nodes: [
      node('int', 10, 8, 140, 44, 'Internal stress\n(mitochondria)', '#B91C1C', 'Damage inside the cell starts the intrinsic pathway.', 'Bax and Bak make the outer mitochondrial membrane leaky and cytochrome c escapes.', 'Severe DNA damage acting through p53.', 'Intrinsic = mitochondrial pathway.'),
      node('ext', 170, 8, 140, 44, 'Death signal\n(receptor)', '#B45309', 'An outside ligand orders the cell to die.', 'The receptor gathers adaptor proteins that activate caspase-8.', 'Immune cells using Fas ligand.', 'Extrinsic = death receptor pathway.'),
      node('cas', 60, 76, 200, 36, 'Executioner caspases', '#6D28D9', 'Proteases take the cell apart.', 'Initiator caspases cut and activate caspase-3 and caspase-7.', 'A caspase-activated DNase cuts DNA into a ladder pattern.', 'Caspases cut after aspartate residues.'),
      node('bod', 60, 132, 200, 36, 'Apoptotic bodies', '#1D4ED8', 'The cell breaks into membrane-wrapped pieces.', 'The membrane bulges (blebbing) while staying mostly intact.', 'Seen under the microscope as small dense fragments.', 'Cell shrinks; it does not swell.'),
      node('eat', 60, 188, 200, 32, 'Phagocytosis', '#047857', 'Neighbouring cells or macrophages clear the pieces.', 'Surface phosphatidylserine acts as an eat-me signal.', 'Removal of the tadpole tail involves this clean-up.', 'Little or no inflammation.'),
    ],
    edges: [{ from: 'int', to: 'cas' }, { from: 'ext', to: 'cas' }, { from: 'cas', to: 'bod' }, { from: 'bod', to: 'eat' }],
    steps: [
      { title: 'Trigger', text: 'From inside or outside.', highlight: ['int', 'ext'] },
      { title: 'Execution', text: 'Caspases act.', highlight: ['cas'] },
      { title: 'Packaging', text: 'The cell fragments.', highlight: ['bod'] },
      { title: 'Clearance', text: 'Pieces are eaten.', highlight: ['eat'] },
    ],
  },
};
