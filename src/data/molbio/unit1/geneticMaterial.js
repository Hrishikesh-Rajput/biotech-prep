import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-genetic-material",
  title: "DNA as the Genetic Material",
  summary: "The experiments that showed genes are made of DNA.",
  what: "The genetic material is the substance that carries hereditary instructions from one generation to the next. It must store information, be copied accurately, stay stable and allow some change. In cellular organisms this substance is DNA, while some viruses use RNA. Several experiments between 1928 and 1952 showed that it is DNA and not protein.",
  why: "Proteins were once thought to carry genes. Proving it was DNA opened the whole of molecular genetics.",
  history: [
    {"year":"1928","event":"Frederick Griffith finds that a \"transforming principle\" can change harmless bacteria."},
    {"year":"1944","event":"Avery, MacLeod and McCarty show that the transforming principle is DNA."},
    {"year":"1952","event":"Hershey and Chase show that bacteriophage DNA, not protein, enters the host and directs new virus."},
  ],
  now: "Transformation is now a routine laboratory step for putting genes into bacteria.",
  how: [
    "Griffith mixed heat-killed virulent and live harmless pneumococci and mice died.",
    "Avery's group destroyed one kind of molecule at a time; only DNA-destroying enzyme stopped transformation.",
    "Hershey and Chase labelled phage DNA with phosphorus-32 and protein with sulphur-35.",
    "The phosphorus label entered the bacteria; most sulphur stayed outside.",
  ],
  production: [
    {"title":"Bacterial transformation","text":"Plasmids are put into E. coli to make proteins."},
    {"title":"Viral vectors","text":"The way viruses deliver genes is used in gene therapy."},
    {"title":"Testing","text":"Pathogens are identified by their DNA or RNA."},
  ],
  keyPoints: [
    "Griffith: transformation.",
    "Avery: the transforming substance is DNA.",
    "Hershey and Chase: DNA carries phage genes.",
    "Some viruses have RNA genomes.",
  ],
  diagram: {
    width: 320,
    height: 188,
    nodes: [
      node('n0', 50, 10, 220, 40, "Griffith 1928", '#3B82F6', "Harmless bacteria became deadly.", "Something passed from dead cells to living ones.", "Streptococcus pneumoniae in mice.", "He did not identify the substance."),
      node('n1', 50, 74, 220, 40, "Avery 1944", '#EF4444', "DNA was found to be responsible.", "Enzymes destroying protein, RNA or DNA were used.", "Only DNase stopped transformation.", "In vitro proof."),
      node('n2', 50, 138, 220, 40, "Hershey-Chase 1952", '#F59E0B', "DNA entered the host.", "Radioactive labels tracked DNA and protein.", "T2 phage and E. coli.", "P-32 marks DNA, S-35 marks protein."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }],
    steps: [
      { title: "Griffith 1928", text: "Harmless bacteria became deadly. Something passed from dead cells to living ones.", highlight: ['n0'] },
      { title: "Avery 1944", text: "DNA was found to be responsible. Enzymes destroying protein, RNA or DNA were used.", highlight: ['n1'] },
      { title: "Hershey-Chase 1952", text: "DNA entered the host. Radioactive labels tracked DNA and protein.", highlight: ['n2'] },
    ],
  },
};
