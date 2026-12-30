import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-prok-transcription",
  title: "Transcription and Termination in Prokaryotes",
  summary: "From start to stop in bacteria.",
  what: "Transcription is the synthesis of RNA from a DNA template. In bacteria it proceeds through initiation, elongation and termination in the cytoplasm. Because there is no nucleus, ribosomes can start translating the mRNA while it is still being made. One bacterial mRNA often carries several genes and is called polycistronic.",
  why: "Coupled and polycistronic expression explains how bacteria respond so quickly.",
  history: [
    {"year":"1961","event":"Jacob and Monod propose messenger RNA."},
    {"year":"1969","event":"Jeffrey Roberts discovers the rho termination factor."},
    {"year":"1970","event":"Coupled transcription and translation is seen by electron microscopy."},
  ],
  now: "Bacterial transcription is engineered in synthetic biology circuits.",
  how: [
    "The holoenzyme forms a closed complex, then an open complex.",
    "RNA grows 5' to 3' inside a transcription bubble.",
    "Sigma usually leaves as elongation starts.",
    "Intrinsic termination uses a G-C rich hairpin followed by U residues.",
    "Rho-dependent termination uses the rho helicase that chases the polymerase.",
  ],
  production: [
    {"title":"Terminators in vectors","text":"They stop read-through into other genes."},
    {"title":"Antibiotics","text":"Rifampicin stops early RNA synthesis."},
    {"title":"Polycistronic design","text":"Several pathway genes are expressed together."},
  ],
  keyPoints: [
    "Template strand is read 3' to 5'.",
    "Two ways to terminate: rho-independent and rho-dependent.",
    "Bacterial mRNA is short lived.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Initiation", '#3B82F6', "The enzyme starts.", "Closed then open complex at the promoter.", "Short abortive RNAs are released first.", "Needs sigma."),
      node('n1', 50, 74, 220, 40, "Elongation", '#EF4444', "RNA grows.", "Core enzyme moves along DNA.", "A bubble of roughly a dozen base pairs.", "No proofreading like DNA polymerase."),
      node('n2', 50, 138, 220, 40, "Rho-independent", '#F59E0B', "Stops by RNA shape.", "A hairpin pauses the enzyme and weak U-A pairs release.", "Many operons.", "Hairpin then poly-U."),
      node('n3', 50, 202, 220, 40, "Rho-dependent", '#10B981', "Stops with a protein.", "Rho moves along RNA and unwinds the hybrid.", "Some bacterial genes.", "Uses ATP."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Initiation", text: "The enzyme starts. Closed then open complex at the promoter.", highlight: ['n0'] },
      { title: "Elongation", text: "RNA grows. Core enzyme moves along DNA.", highlight: ['n1'] },
      { title: "Rho-independent", text: "Stops by RNA shape. A hairpin pauses the enzyme and weak U-A pairs release.", highlight: ['n2'] },
      { title: "Rho-dependent", text: "Stops with a protein. Rho moves along RNA and unwinds the hybrid.", highlight: ['n3'] },
    ],
  },
};
