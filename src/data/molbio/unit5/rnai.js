import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-rnai",
  title: "RNA Interference",
  summary: "Silencing genes with small RNAs.",
  what: "RNA interference is a process in which small RNA molecules switch off specific genes after transcription. The small RNA is loaded into a protein complex called RISC and guides it to a matching messenger RNA. The target is then cut or its translation is blocked. It is a natural defence and control system in many eukaryotes.",
  why: "It lets researchers turn a chosen gene down and has produced a new class of medicines.",
  history: [
    {"year":"1990","event":"Plant researchers see added pigment genes silence colour."},
    {"year":"1998","event":"Fire and Mello show that double-stranded RNA triggers silencing (Nobel Prize 2006)."},
    {"year":"2018","event":"The first siRNA medicine, patisiran, is approved."},
  ],
  now: "Used in gene function studies, medicines and pest-resistant crops.",
  how: [
    "Dicer cuts double-stranded RNA into short pieces of about 21 to 23 nucleotides.",
    "One strand, the guide, enters RISC.",
    "Argonaute is the key protein in RISC.",
    "A near-perfect match leads to cutting of the mRNA.",
    "A partial match mainly represses translation and promotes decay.",
  ],
  production: [
    {"title":"Medicines","text":"Patisiran treats a hereditary amyloidosis."},
    {"title":"Research screens","text":"Libraries knock genes down one at a time."},
    {"title":"Agriculture","text":"Crops are designed to silence pest genes."},
  ],
  keyPoints: [
    "siRNA and miRNA are the two main types.",
    "Knockdown lowers expression; knockout removes the gene.",
    "Delivery to the right tissue is the main difficulty.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Trigger", '#3B82F6', "Double-stranded RNA.", "From virus, gene or laboratory.", "Hairpin RNA.", "Starts the pathway."),
      node('n1', 50, 74, 220, 40, "Dicer", '#EF4444', "Cuts to size.", "An RNase III enzyme.", "Short duplexes.", "Makes siRNA."),
      node('n2', 50, 138, 220, 40, "RISC", '#F59E0B', "Silencing complex.", "Keeps the guide strand.", "Argonaute.", "Finds targets by base pairing."),
      node('n3', 50, 202, 220, 40, "Target mRNA", '#10B981', "Is silenced.", "Cleaved or repressed.", "Disease gene.", "Post-transcriptional silencing."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Trigger", text: "Double-stranded RNA. From virus, gene or laboratory.", highlight: ['n0'] },
      { title: "Dicer", text: "Cuts to size. An RNase III enzyme.", highlight: ['n1'] },
      { title: "RISC", text: "Silencing complex. Keeps the guide strand.", highlight: ['n2'] },
      { title: "Target mRNA", text: "Is silenced. Cleaved or repressed.", highlight: ['n3'] },
    ],
  },
};
