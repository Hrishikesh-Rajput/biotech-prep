import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-bacterial-structure",
  title: "Bacterial Cell Structure",
  summary: "The parts of a bacterium.",
  what: "A bacterium is a single prokaryotic cell without a true nucleus. Its DNA lies in a region called the nucleoid and it has 70S ribosomes. A cell membrane and usually a peptidoglycan wall surround it. Some have extra structures such as capsules, flagella, pili or endospores.",
  why: "Many antibiotics and vaccines target these structures.",
  history: [
    {"year":"1884","event":"Gram staining reveals two kinds of wall behaviour."},
    {"year":"1930s","event":"The electron microscope opens up internal structure."},
    {"year":"1970s","event":"Work on flagella shows that they rotate."},
  ],
  now: "Wall synthesis and capsules are targets of drugs and vaccines.",
  how: [
    "The membrane controls transport and makes energy.",
    "The wall prevents bursting.",
    "Gram-negatives have an outer membrane with lipopolysaccharide.",
    "Flagella give movement and pili aid attachment or DNA transfer.",
    "Endospores survive harsh conditions.",
  ],
  production: [
    {"title":"Vaccines","text":"Capsule polysaccharides are used as antigens."},
    {"title":"Sterilisation checks","text":"Spores test whether autoclaves work."},
    {"title":"Bioplastics","text":"Storage granules of PHB are harvested."},
  ],
  keyPoints: [
    "Shapes: coccus, bacillus, spirillum and vibrio.",
    "Endospores are not for reproduction.",
    "Lipid A is the toxic part of endotoxin.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Capsule", '#3B82F6', "Outer slime layer.", "Protects from phagocytes.", "Streptococcus pneumoniae.", "Virulence factor."),
      node('n1', 50, 74, 220, 40, "Cell wall", '#EF4444', "Rigid support.", "Cross-linked peptidoglycan.", "Penicillin target.", "Thick in Gram-positive."),
      node('n2', 50, 138, 220, 40, "Membrane", '#F59E0B', "Selective barrier.", "Transport and respiration.", "Phospholipid bilayer.", "Usually no sterols."),
      node('n3', 50, 202, 220, 40, "Nucleoid", '#10B981', "Genetic region.", "Circular chromosome.", "Plus plasmids.", "No nuclear membrane."),
      node('n4', 50, 266, 220, 40, "Flagellum", '#8B5CF6', "Movement.", "Rotates like a motor.", "E. coli.", "Made of flagellin."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Capsule", text: "Outer slime layer. Protects from phagocytes.", highlight: ['n0'] },
      { title: "Cell wall", text: "Rigid support. Cross-linked peptidoglycan.", highlight: ['n1'] },
      { title: "Membrane", text: "Selective barrier. Transport and respiration.", highlight: ['n2'] },
      { title: "Nucleoid", text: "Genetic region. Circular chromosome.", highlight: ['n3'] },
      { title: "Flagellum", text: "Movement. Rotates like a motor.", highlight: ['n4'] },
    ],
  },
};
