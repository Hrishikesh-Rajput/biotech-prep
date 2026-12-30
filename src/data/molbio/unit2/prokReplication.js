import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-prok-replication",
  title: "Replication in Prokaryotes",
  summary: "Copying the circular bacterial chromosome.",
  what: "Prokaryotic replication is the copying of the bacterial chromosome before cell division. In E. coli it starts at a single origin called oriC and moves both ways around the circle. It has three stages: initiation, elongation and termination. The leading strand is made continuously and the lagging strand in Okazaki fragments.",
  why: "Fast bacterial replication drives fermentation, and its enzymes are antibiotic targets.",
  history: [
    {"year":"1963","event":"John Cairns images the replicating E. coli chromosome."},
    {"year":"1968","event":"The Okazakis describe discontinuous synthesis."},
    {"year":"1978","event":"Cairns-type and genetic studies lead to cloning of the origin region."},
  ],
  now: "Plasmids used in cloning copy themselves using their own origins.",
  how: [
    "DnaA binds oriC and opens an A-T rich region.",
    "DnaC loads DnaB helicase.",
    "Primase lays primers and pol III extends.",
    "Pol I replaces RNA primers with DNA.",
    "Ligase seals; forks meet at the Ter region and topoisomerase IV separates the circles.",
  ],
  production: [
    {"title":"Plasmid copy number","text":"Origins decide how many copies a host makes."},
    {"title":"Antibiotics","text":"Ciprofloxacin targets gyrase and topoisomerase IV."},
    {"title":"Fermentation","text":"Growth rate is linked to replication."},
  ],
  keyPoints: [
    "One origin, bidirectional.",
    "The structure during replication is called a theta form.",
    "E. coli forks move at roughly 1000 nucleotides per second.",
  ],
  diagram: {
    width: 320,
    height: 188,
    nodes: [
      node('n0', 50, 10, 220, 40, "Initiation", '#3B82F6', "The origin is opened.", "DnaA binds and helicase is loaded.", "oriC.", "A-T rich regions open easily."),
      node('n1', 50, 74, 220, 40, "Elongation", '#EF4444', "New strands grow.", "Pol III works on both strands.", "Two forks.", "Leading and lagging."),
      node('n2', 50, 138, 220, 40, "Termination", '#F59E0B', "Forks meet.", "Tus protein at Ter sites stops them.", "Two linked circles result.", "Topoisomerase IV separates them."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }],
    steps: [
      { title: "Initiation", text: "The origin is opened. DnaA binds and helicase is loaded.", highlight: ['n0'] },
      { title: "Elongation", text: "New strands grow. Pol III works on both strands.", highlight: ['n1'] },
      { title: "Termination", text: "Forks meet. Tus protein at Ter sites stops them.", highlight: ['n2'] },
    ],
  },
};
