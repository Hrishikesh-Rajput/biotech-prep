import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-transformation",
  title: "Transformation and Transduction",
  summary: "Other routes of gene transfer.",
  what: "Transformation is the uptake of free DNA from the surroundings by a bacterium. Transduction is the transfer of bacterial DNA by a bacteriophage. Neither needs direct contact between two bacteria. The new DNA must usually join the chromosome or persist as a plasmid to be kept.",
  why: "Both are basic tools of genetic engineering and spread new traits in nature.",
  history: [
    {"year":"1928","event":"Griffith discovers transformation."},
    {"year":"1952","event":"Zinder and Lederberg discover transduction."},
    {"year":"1970","event":"Mandel and Higa show calcium treatment helps E. coli take up DNA."},
  ],
  now: "Electroporation and chemical methods are routine.",
  how: [
    "Competent cells can take up DNA.",
    "DNA recombines with the chromosome.",
    "In generalised transduction any gene may be packaged by mistake.",
    "In specialised transduction genes next to the prophage are carried.",
    "Selection finds cells that gained the trait.",
  ],
  production: [
    {"title":"Cloning","text":"Plasmids are transformed into E. coli."},
    {"title":"Strain engineering","text":"Phage P1 moves genes."},
    {"title":"Gene delivery","text":"The idea underlies viral vectors."},
  ],
  keyPoints: [
    "Some bacteria are naturally competent.",
    "DNase blocks transformation but not transduction.",
    "Lambda gives specialised transduction.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Transformation", '#3B82F6', "Naked DNA uptake.", "Competent cell.", "Pneumococcus.", "DNase sensitive."),
      node('n1', 170, 20, 130, 60, "Generalised", '#EF4444', "Any gene carried.", "Packaging error in lytic cycle.", "Phage P1.", "Low frequency."),
      node('n2', 20, 110, 130, 60, "Specialised", '#F59E0B', "Nearby genes only.", "Faulty prophage excision.", "Lambda, gal genes.", "Lysogenic phage."),
      node('n3', 170, 110, 130, 60, "Recombination", '#10B981', "DNA is kept.", "Homologous exchange.", "New trait.", "Otherwise lost."),
    ],
    edges: [],
    steps: [
      { title: "Transformation", text: "Naked DNA uptake. Competent cell.", highlight: ['n0'] },
      { title: "Generalised", text: "Any gene carried. Packaging error in lytic cycle.", highlight: ['n1'] },
      { title: "Specialised", text: "Nearby genes only. Faulty prophage excision.", highlight: ['n2'] },
      { title: "Recombination", text: "DNA is kept. Homologous exchange.", highlight: ['n3'] },
    ],
  },
};
