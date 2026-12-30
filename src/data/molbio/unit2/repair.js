import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-repair",
  title: "DNA Repair Pathways",
  summary: "How cells fix damaged DNA.",
  what: "DNA repair is the set of mechanisms that find and correct damage or copying mistakes in DNA. Each pathway deals with a particular kind of problem. Most use the undamaged strand as a template, so the fix is accurate. Breaks in both strands need special methods, some of which can introduce errors.",
  why: "Faulty repair raises cancer risk, and repair pathways are now drug targets and the basis of genome editing.",
  history: [
    {"year":"1949","event":"Albert Kelner reports light-dependent recovery from UV damage."},
    {"year":"1964","event":"Excision repair is described."},
    {"year":"2015","event":"Lindahl, Modrich and Sancar receive the Nobel Prize for DNA repair."},
  ],
  now: "PARP inhibitors exploit repair weakness in some cancers.",
  how: [
    "Direct repair reverses damage, as photolyase does for thymine dimers in many organisms.",
    "Base excision repair removes one damaged base.",
    "Nucleotide excision repair removes a short stretch around bulky damage.",
    "Mismatch repair corrects replication errors.",
    "Double-strand breaks use homologous recombination or non-homologous end joining.",
  ],
  production: [
    {"title":"CRISPR editing","text":"The cell's repair of a cut creates the edit."},
    {"title":"Cancer drugs","text":"Damaging DNA kills dividing cells that cannot repair it."},
    {"title":"Sunscreen science","text":"UV damage and repair guide protection advice."},
  ],
  keyPoints: [
    "Xeroderma pigmentosum: faulty nucleotide excision repair.",
    "Lynch syndrome: faulty mismatch repair.",
    "Placental mammals, including humans, lack photolyase.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Direct repair", '#3B82F6', "Damage is reversed.", "An enzyme fixes the base in place.", "Photolyase.", "No DNA is cut out."),
      node('n1', 170, 20, 130, 60, "Excision repair", '#EF4444', "Damaged part is removed.", "Cut, fill and seal.", "UV dimers in humans.", "BER one base, NER a patch."),
      node('n2', 20, 110, 130, 60, "Mismatch repair", '#F59E0B', "Wrong pairs are fixed.", "The new strand is identified and corrected.", "MutS, MutL, MutH in E. coli.", "Improves fidelity."),
      node('n3', 170, 110, 130, 60, "Break repair", '#10B981', "Both strands are rejoined.", "Copy a sister chromatid or join ends.", "HR and NHEJ.", "NHEJ is error prone."),
    ],
    edges: [],
    steps: [
      { title: "Direct repair", text: "Damage is reversed. An enzyme fixes the base in place.", highlight: ['n0'] },
      { title: "Excision repair", text: "Damaged part is removed. Cut, fill and seal.", highlight: ['n1'] },
      { title: "Mismatch repair", text: "Wrong pairs are fixed. The new strand is identified and corrected.", highlight: ['n2'] },
      { title: "Break repair", text: "Both strands are rejoined. Copy a sister chromatid or join ends.", highlight: ['n3'] },
    ],
  },
};
