import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-mutations",
  title: "Mutations and DNA Damage",
  summary: "Changes in DNA and what causes them.",
  what: "A mutation is a lasting change in the DNA sequence. DNA damage is a physical or chemical injury to DNA that can become a mutation if it is not repaired before copying. Mutations may change one base, add or remove bases, or rearrange large pieces. They can be harmful, neutral or occasionally useful.",
  why: "Mutations cause genetic disease and cancer and also provide the variation used in evolution and breeding.",
  history: [
    {"year":"1927","event":"Hermann Muller shows that X-rays cause mutations."},
    {"year":"1943","event":"Luria and Delbrück show that bacterial mutations arise before selection."},
    {"year":"1970s","event":"Bruce Ames develops a bacterial test for mutagens."},
  ],
  now: "Mutations are detected for diagnosis and are induced to improve microbial strains and crops.",
  how: [
    "Point mutations: transitions or transversions.",
    "Effects in genes: silent, missense or nonsense.",
    "Insertions or deletions not in threes cause a frameshift.",
    "UV light forms thymine dimers.",
    "Chemicals deaminate, alkylate or slip between bases.",
  ],
  production: [
    {"title":"Strain improvement","text":"Mutagenesis raised penicillin yields."},
    {"title":"Safety testing","text":"The Ames test screens chemicals."},
    {"title":"Diagnosis","text":"Sickle cell disease is found by its single base change."},
  ],
  keyPoints: [
    "Transition: purine to purine or pyrimidine to pyrimidine.",
    "Sickle cell: glutamic acid to valine in beta globin.",
    "Not all DNA damage becomes a mutation.",
  ],
  diagram: {
    width: 320,
    height: 188,
    nodes: [
      node('n0', 50, 10, 220, 40, "Cause", '#3B82F6', "Something damages or miscopies DNA.", "Radiation, chemicals or replication errors.", "UV and tobacco smoke.", "Spontaneous or induced."),
      node('n1', 50, 74, 220, 40, "Base change", '#EF4444', "The sequence is altered.", "Substitution, insertion or deletion.", "A to G.", "Point mutation."),
      node('n2', 50, 138, 220, 40, "Protein effect", '#F59E0B', "The product may change.", "The codon is read differently.", "Missense or nonsense.", "Frameshift is often severe."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }],
    steps: [
      { title: "Cause", text: "Something damages or miscopies DNA. Radiation, chemicals or replication errors.", highlight: ['n0'] },
      { title: "Base change", text: "The sequence is altered. Substitution, insertion or deletion.", highlight: ['n1'] },
      { title: "Protein effect", text: "The product may change. The codon is read differently.", highlight: ['n2'] },
    ],
  },
};
