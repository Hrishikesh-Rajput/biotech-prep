import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-conjugation",
  title: "Bacterial Conjugation",
  summary: "Gene transfer by cell contact.",
  what: "Conjugation is the transfer of DNA from one bacterium to another through direct contact. The donor usually carries a fertility plasmid that codes for a sex pilus. A single strand passes to the recipient and both cells make the second strand. It is a form of horizontal gene transfer.",
  why: "It is a major route for spreading antibiotic resistance.",
  history: [
    {"year":"1946","event":"Joshua Lederberg and Edward Tatum discover conjugation."},
    {"year":"1950s","event":"Hfr strains are used to map genes."},
    {"year":"1959","event":"Transfer of multiple drug resistance is reported in Japan."},
  ],
  now: "Conjugation is used to move genes into bacteria hard to transform.",
  how: [
    "The F-plus cell makes a pilus.",
    "The pilus draws the cells together.",
    "One plasmid strand is nicked and transferred.",
    "Both cells synthesise the complementary strand.",
    "The recipient becomes F-plus.",
  ],
  production: [
    {"title":"Gene mapping","text":"Interrupted mating gives gene order."},
    {"title":"Strain building","text":"Useful plasmids are moved."},
    {"title":"Surveillance","text":"Resistance plasmids are tracked."},
  ],
  keyPoints: [
    "Hfr cells have the F factor in the chromosome.",
    "R plasmids carry resistance genes.",
    "Needs cell-to-cell contact.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Pilus forms", '#3B82F6', "Donor reaches out.", "F genes make the pilus.", "F-plus E. coli.", "Attaches to F-minus."),
      node('n1', 50, 74, 220, 40, "Contact", '#EF4444', "Cells pair.", "Pilus retracts.", "Mating bridge.", "Stable pair."),
      node('n2', 50, 138, 220, 40, "Transfer", '#F59E0B', "One strand moves.", "Rolling circle copying.", "F plasmid.", "Single stranded."),
      node('n3', 50, 202, 220, 40, "Completion", '#10B981', "Both have plasmid.", "Complement is made.", "Two F-plus cells.", "Spreads fast."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Pilus forms", text: "Donor reaches out. F genes make the pilus.", highlight: ['n0'] },
      { title: "Contact", text: "Cells pair. Pilus retracts.", highlight: ['n1'] },
      { title: "Transfer", text: "One strand moves. Rolling circle copying.", highlight: ['n2'] },
      { title: "Completion", text: "Both have plasmid. Complement is made.", highlight: ['n3'] },
    ],
  },
};
