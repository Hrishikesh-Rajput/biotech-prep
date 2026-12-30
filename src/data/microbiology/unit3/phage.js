import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-phage",
  title: "Bacteriophage Replication",
  summary: "Lytic and lysogenic cycles.",
  what: "A bacteriophage is a virus that infects bacteria. In the lytic cycle it takes over the cell, makes new phages and bursts the cell. In the lysogenic cycle its DNA joins the host chromosome and is copied quietly as a prophage. Stress such as UV light can switch a prophage into the lytic cycle.",
  why: "Phages move genes between bacteria and are used in cloning.",
  history: [
    {"year":"1915","event":"Frederick Twort reports a bacteria-destroying agent."},
    {"year":"1917","event":"Felix d'Herelle names bacteriophages."},
    {"year":"1950","event":"André Lwoff and colleagues explain induction of lysogens."},
  ],
  now: "Phage display and phage therapy are active fields.",
  how: [
    "Attachment to a receptor.",
    "Penetration: DNA is injected.",
    "Biosynthesis of viral parts.",
    "Assembly of new virions.",
    "Release by lysis.",
  ],
  production: [
    {"title":"Phage typing","text":"Strains are identified in outbreaks."},
    {"title":"Phage display","text":"Proteins are selected for binding."},
    {"title":"Cloning vectors","text":"Lambda phage carries DNA."},
  ],
  keyPoints: [
    "T4 is lytic; lambda can do both.",
    "Burst size is the number of phages released per cell.",
    "Lysogenic conversion can give new toxins, as in diphtheria.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Attach", '#3B82F6', "Phage binds.", "Tail fibres find receptors.", "T4 on E. coli.", "Adsorption."),
      node('n1', 50, 74, 220, 40, "Inject", '#EF4444', "DNA enters.", "Tail sheath contracts.", "Coat stays outside.", "Penetration."),
      node('n2', 50, 138, 220, 40, "Make parts", '#F59E0B', "Host is taken over.", "Viral DNA and proteins are made.", "Eclipse period.", "No virions yet."),
      node('n3', 50, 202, 220, 40, "Assemble", '#10B981', "Particles form.", "Heads are filled and tails joined.", "Maturation.", "Self assembly."),
      node('n4', 50, 266, 220, 40, "Lyse", '#8B5CF6', "Cell bursts.", "Lysozyme weakens the wall.", "New phages escape.", "Burst size."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Attach", text: "Phage binds. Tail fibres find receptors.", highlight: ['n0'] },
      { title: "Inject", text: "DNA enters. Tail sheath contracts.", highlight: ['n1'] },
      { title: "Make parts", text: "Host is taken over. Viral DNA and proteins are made.", highlight: ['n2'] },
      { title: "Assemble", text: "Particles form. Heads are filled and tails joined.", highlight: ['n3'] },
      { title: "Lyse", text: "Cell bursts. Lysozyme weakens the wall.", highlight: ['n4'] },
    ],
  },
};
