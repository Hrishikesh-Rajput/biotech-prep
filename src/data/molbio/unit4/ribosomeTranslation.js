import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-ribosome-translation",
  title: "Ribosomes in Translation",
  summary: "The sites where peptide bonds form.",
  what: "A ribosome is a large complex of rRNA and proteins that reads mRNA and links amino acids. It has a small subunit that handles decoding and a large subunit that forms peptide bonds. Three tRNA binding places are called the A, P and E sites. The catalytic centre is made of RNA, so the ribosome is a ribozyme.",
  why: "Ribosomes set the speed of protein production and are a major antibiotic target.",
  history: [
    {"year":"1955","event":"Palade describes the particles in cells."},
    {"year":"1992","event":"Harry Noller's group gives evidence that rRNA catalyses peptide bond formation."},
    {"year":"2009","event":"The Nobel Prize recognises ribosome structures."},
  ],
  now: "Ribosome profiling shows which mRNAs are being translated.",
  how: [
    "The mRNA passes through the small subunit.",
    "A charged tRNA enters the A site.",
    "The P site holds the growing chain.",
    "The empty tRNA leaves from the E site.",
    "The ribosome moves one codon at a time.",
  ],
  production: [
    {"title":"Cell-free systems","text":"Ribosome extracts make proteins in tubes."},
    {"title":"Antibiotic design","text":"Structures show where drugs bind."},
    {"title":"Microbe typing","text":"16S rRNA genes identify bacteria."},
  ],
  keyPoints: [
    "Bacteria 70S, eukaryote cytoplasm 80S.",
    "A: aminoacyl, P: peptidyl, E: exit.",
    "Many ribosomes on one mRNA form a polysome.",
  ],
  diagram: {
    width: 320,
    height: 188,
    nodes: [
      node('n0', 50, 10, 220, 40, "Small subunit", '#3B82F6', "Decoding centre.", "Checks codon-anticodon pairing.", "30S or 40S.", "Binds mRNA first."),
      node('n1', 50, 74, 220, 40, "Large subunit", '#EF4444', "Catalytic centre.", "rRNA joins amino acids.", "50S or 60S.", "Peptidyl transferase."),
      node('n2', 50, 138, 220, 40, "A, P, E sites", '#F59E0B', "tRNA stations.", "tRNA moves through in order.", "Initiator tRNA starts in P.", "Read A, P, E."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }],
    steps: [
      { title: "Small subunit", text: "Decoding centre. Checks codon-anticodon pairing.", highlight: ['n0'] },
      { title: "Large subunit", text: "Catalytic centre. rRNA joins amino acids.", highlight: ['n1'] },
      { title: "A, P, E sites", text: "tRNA stations. tRNA moves through in order.", highlight: ['n2'] },
    ],
  },
};
