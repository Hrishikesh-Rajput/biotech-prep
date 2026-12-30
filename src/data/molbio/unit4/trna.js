import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-trna",
  title: "tRNA and Aminoacylation",
  summary: "Matching amino acids to codons.",
  what: "Transfer RNA is the small RNA that links each codon to the correct amino acid. It has an anticodon that pairs with the mRNA and a 3' end ending in CCA that carries the amino acid. Aminoacylation, or charging, is the attachment of the amino acid to its tRNA. Enzymes called aminoacyl-tRNA synthetases do this with high accuracy.",
  why: "Accuracy of translation depends as much on charging as on codon pairing.",
  history: [
    {"year":"1955","event":"Crick proposes an adaptor molecule."},
    {"year":"1958","event":"Hoagland and Zamecnik identify soluble RNA carrying amino acids."},
    {"year":"1974","event":"The three-dimensional L shape of tRNA is solved."},
  ],
  now: "Engineered tRNA and synthetase pairs add unusual amino acids to proteins.",
  how: [
    "tRNA folds into a cloverleaf of arms: acceptor, D, anticodon and T.",
    "It bends into an L shape in three dimensions.",
    "The amino acid is first activated with ATP to aminoacyl-AMP.",
    "It is then transferred to the tRNA.",
    "Some synthetases proofread wrong amino acids.",
  ],
  production: [
    {"title":"Antibiotics","text":"Mupirocin blocks bacterial isoleucyl-tRNA synthetase."},
    {"title":"Protein engineering","text":"New side chains are introduced."},
    {"title":"Disease study","text":"tRNA faults cause some mitochondrial disorders."},
  ],
  keyPoints: [
    "One synthetase for each amino acid in most organisms.",
    "Charging uses two high-energy bonds.",
    "This step is sometimes called the second genetic code.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Activation", '#3B82F6', "The amino acid is energised.", "Reacts with ATP.", "Aminoacyl-AMP.", "Releases pyrophosphate."),
      node('n1', 50, 74, 220, 40, "Transfer", '#EF4444', "It joins the tRNA.", "Bonded to the 3' adenosine.", "Met-tRNA.", "CCA end."),
      node('n2', 50, 138, 220, 40, "Proofreading", '#F59E0B', "Errors are removed.", "A wrong amino acid is hydrolysed.", "Valine rejected by isoleucine enzyme.", "Raises fidelity."),
      node('n3', 50, 202, 220, 40, "Charged tRNA", '#10B981', "Ready for the ribosome.", "Anticodon pairs with codon.", "Carried by EF-Tu in bacteria.", "Antiparallel pairing."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Activation", text: "The amino acid is energised. Reacts with ATP.", highlight: ['n0'] },
      { title: "Transfer", text: "It joins the tRNA. Bonded to the 3' adenosine.", highlight: ['n1'] },
      { title: "Proofreading", text: "Errors are removed. A wrong amino acid is hydrolysed.", highlight: ['n2'] },
      { title: "Charged tRNA", text: "Ready for the ribosome. Anticodon pairs with codon.", highlight: ['n3'] },
    ],
  },
};
