import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-structure-prediction",
  title: "Protein Structure Prediction: Secondary, Homology, Threading, Ab Initio and AlphaFold",
  summary: "Methods that predict the three-dimensional structure of a protein from its amino acid sequence.",
  what: "Protein structure prediction aims to find the 3D fold from the sequence, because only a small fraction of known sequences have an experimental structure. The idea rests on Anfinsen's finding that the sequence contains the information for folding, but the search is difficult because of Levinthal's paradox (too many possible conformations to try at random). Secondary structure prediction assigns each residue to helix, strand or coil: Chou-Fasman and GOR use statistical propensities of residues, while PHD and PSIPRED use neural networks on a multiple alignment profile and reach about 80 percent accuracy for the three states (Q3). Homology (comparative) modelling builds a model from a related template of known structure; it works because structure is more conserved than sequence, with reliable models when identity to the template is above about 30 percent and very accurate models above 50 percent. Threading or fold recognition is used when no clear sequence similarity exists: the query is fitted onto a library of known folds and each fit is scored by how well the residues suit their environment (examples Phyre2 and I-TASSER). Ab initio or de novo prediction builds a structure from physics or from short fragments without a template; Rosetta assembles fragments and minimises energy. The CASP contest has tested all methods every two years since 1994. AlphaFold2, a deep neural network that uses a multiple sequence alignment and attention (the Evoformer), gave near-experimental accuracy in CASP14 in 2020, and the AlphaFold Database now holds models for over 200 million proteins, each residue with a confidence score called pLDDT.",
  why: "Experimental structures take months and are missing for most proteins, so predicted models guide drug design, mutation studies and function assignment.",
  history: [
    {"year":"1974","event":"Chou and Fasman publish their method that predicts helix, strand and turn from residue propensities."},
    {"year":"1994","event":"CASP (Critical Assessment of protein Structure Prediction) begins as a blind test of prediction methods."},
    {"year":"2020","event":"AlphaFold2 of DeepMind reaches near-experimental accuracy in CASP14; the 2024 Nobel Prize in Chemistry honours Hassabis and Jumper for it and Baker for protein design."},
  ],
  now: "AlphaFold models and the AlphaFold Database, along with RoseTTAFold and ESMFold, are used daily as the first structural hypothesis for a protein.",
  how: [
    "Step 1, secondary structure: submit the sequence to PSIPRED or a similar server and obtain a helix, strand or coil string with confidence for each residue.",
    "Step 2, template search: run BLAST or PSI-BLAST against the PDB; if a hit has identity above 30 percent, use homology modelling, otherwise try threading.",
    "Step 3, homology model: align the query to the template, copy the backbone of aligned residues, model the loops, place side chains from rotamer libraries and refine by energy minimisation (MODELLER, SWISS-MODEL).",
    "Step 4, threading: fit the sequence onto many known folds and choose the fold with the best compatibility score (Phyre2, I-TASSER).",
    "Step 5, ab initio or AlphaFold: assemble fragments with Rosetta, or run AlphaFold, and read the pLDDT of each residue (above 90 very high, 70 to 90 confident, 50 to 70 low, below 50 very low).",
    "Step 6, validate the model with a Ramachandran plot and energy checks before using it.",
  ],
  production: [
    {"title":"Drug design","text":"Models of target proteins with no crystal structure are used for virtual screening and docking."},
    {"title":"Mutation analysis","text":"Predicted structures show where disease mutations lie and how they may destabilise a protein."},
    {"title":"Structural genomics","text":"AlphaFold and homology models fill the gap between known sequences and solved structures."},
  ],
  keyPoints: [
    "Secondary structure: Chou-Fasman and GOR (statistical), PHD and PSIPRED (neural network, about 80 percent Q3).",
    "Homology modelling: template above 30 percent identity; steps are alignment, backbone, loops, side chains, refinement, validation; tools MODELLER and SWISS-MODEL.",
    "Threading (fold recognition) is used for distant relatives; ab initio (Rosetta) uses fragments and energy without a template.",
    "AlphaFold2 won CASP14 (2020); confidence is given by pLDDT; AlphaFold Database has over 200 million models.",
    "Anfinsen: sequence determines structure; Levinthal paradox: random search would take too long.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Secondary structure", '#3B82F6', "Helix, strand or coil per residue.", "Use propensities (Chou-Fasman, GOR) or neural networks (PSIPRED).", "PSIPRED gives about 80 percent Q3.", "Name three states and two method types."),
      node('n1', 50, 74, 220, 40, "Template search", '#EF4444', "Find a known structure of a relative.", "BLAST or PSI-BLAST against PDB.", "Above 30 percent identity gives a usable template.", "Identity cut-off 30 percent."),
      node('n2', 50, 138, 220, 40, "Homology modelling", '#F59E0B', "Build a model from a template.", "Align, copy backbone, add loops and side chains, refine.", "MODELLER or SWISS-MODEL.", "Write the steps in order."),
      node('n3', 50, 202, 220, 40, "Threading", '#10B981', "Fit the sequence onto known folds.", "Score compatibility of each residue with its environment.", "Phyre2 and I-TASSER.", "Used when sequence similarity is low."),
      node('n4', 50, 266, 220, 40, "Ab initio", '#8B5CF6', "Model without a template.", "Assemble fragments and minimise energy.", "Rosetta.", "Needs great computing and works for small proteins."),
      node('n5', 50, 330, 220, 40, "AlphaFold", '#3B82F6', "Deep-learning prediction.", "Use a multiple alignment and attention network; check pLDDT.", "AlphaFold Database has over 200 million models.", "Mention CASP14 and pLDDT."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Secondary structure", text: "Helix, strand or coil per residue. Use propensities (Chou-Fasman, GOR) or neural networks (PSIPRED).", highlight: ['n0'] },
      { title: "Template search", text: "Find a known structure of a relative. BLAST or PSI-BLAST against PDB.", highlight: ['n1'] },
      { title: "Homology modelling", text: "Build a model from a template. Align, copy backbone, add loops and side chains, refine.", highlight: ['n2'] },
      { title: "Threading", text: "Fit the sequence onto known folds. Score compatibility of each residue with its environment.", highlight: ['n3'] },
      { title: "Ab initio", text: "Model without a template. Assemble fragments and minimise energy.", highlight: ['n4'] },
      { title: "AlphaFold", text: "Deep-learning prediction. Use a multiple alignment and attention network; check pLDDT.", highlight: ['n5'] },
    ],
  },
};
