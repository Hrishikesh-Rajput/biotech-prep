import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-recombinant",
  title: "Recombinant DNA Technology",
  summary: "Joining DNA from different sources.",
  what: "Recombinant DNA technology is the joining of DNA from different sources and putting it into a host that copies or expresses it. Restriction enzymes cut DNA at specific sequences and ligase joins the pieces. A vector, such as a plasmid, carries the gene into the host. Cells that received it are selected and checked.",
  why: "It is the base of genetic engineering and of many modern medicines.",
  history: [
    {"year":"1970","event":"Hamilton Smith characterises a sequence-specific restriction enzyme."},
    {"year":"1972","event":"Paul Berg's group makes a recombinant DNA molecule."},
    {"year":"1973","event":"Cohen and Boyer clone recombinant plasmids in E. coli."},
    {"year":"1982","event":"Recombinant human insulin is approved."},
  ],
  now: "Used to make proteins, vaccines, modified crops and gene therapies.",
  how: [
    "Isolate or make the gene.",
    "Cut gene and vector with restriction enzymes.",
    "Ligate them.",
    "Transform the host cells.",
    "Select with a marker and screen for the correct insert.",
    "Grow the clone and collect the product.",
  ],
  production: [
    {"title":"Insulin","text":"Human insulin is made in E. coli or yeast."},
    {"title":"Vaccines","text":"Hepatitis B antigen is made in yeast."},
    {"title":"Crops","text":"Bt genes give insect resistance."},
  ],
  keyPoints: [
    "EcoRI cuts at GAATTC.",
    "Vectors need an origin, a marker and a cloning site.",
    "Biosafety rules apply to this work.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Cut", '#3B82F6', "Open the DNA.", "Restriction enzymes recognise sites.", "EcoRI.", "Sticky or blunt ends."),
      node('n1', 50, 74, 220, 40, "Join", '#EF4444', "Insert the gene.", "DNA ligase seals the backbone.", "Gene into plasmid.", "Recombinant molecule."),
      node('n2', 50, 138, 220, 40, "Transform", '#F59E0B', "Enter the host.", "Heat shock or electroporation.", "E. coli.", "Cells must be competent."),
      node('n3', 50, 202, 220, 40, "Select", '#10B981', "Find the clone.", "Antibiotic resistance and screening.", "Blue-white test.", "Marker then confirmation."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Cut", text: "Open the DNA. Restriction enzymes recognise sites.", highlight: ['n0'] },
      { title: "Join", text: "Insert the gene. DNA ligase seals the backbone.", highlight: ['n1'] },
      { title: "Transform", text: "Enter the host. Heat shock or electroporation.", highlight: ['n2'] },
      { title: "Select", text: "Find the clone. Antibiotic resistance and screening.", highlight: ['n3'] },
    ],
  },
};
