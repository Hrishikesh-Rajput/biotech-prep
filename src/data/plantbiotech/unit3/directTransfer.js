import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-direct-transfer",
  title: "Direct Gene Transfer: Gene Gun, Electroporation, PEG and Microinjection",
  summary: "Putting DNA into plant cells without a bacterium.",
  what: "Direct gene transfer delivers naked DNA into plant cells by physical or chemical means, so no vector bacterium is needed. It works for any species, including cereals once thought difficult for Agrobacterium. In the gene gun (biolistics, Sanford 1987), tiny gold or tungsten particles about 1 micrometre wide are coated with DNA and fired at callus, embryos or leaf tissue. Helium pressure breaks a rupture disk, the macrocarrier hits a stopping screen and the microparticles fly on into the cells under vacuum. In electroporation, protoplasts are placed with DNA and given brief high-voltage pulses that make temporary pores in the membrane. In PEG-mediated transfer, polyethylene glycol with Ca2+ makes protoplast membranes take up DNA. In microinjection, a fine glass needle is used to inject DNA into a single cell or nucleus while a holding pipette keeps the cell steady. Other methods are silicon carbide whiskers, liposomes, sonication and the pollen tube pathway. The drawbacks are higher copy number, rearranged DNA and the need for protoplast regeneration in some methods. Biolistics gave the first transgenic maize in 1990, and it is also the main method for chloroplast transformation.",
  why: "These methods work where Agrobacterium does not and need no host range.",
  history: [
    {"year":"1982","event":"Krens shows PEG-induced DNA uptake in protoplasts."},
    {"year":"1985","event":"Fromm and colleagues report DNA delivery to plant protoplasts by electroporation."},
    {"year":"1987","event":"Sanford, Klein and Wolf invent the particle gun."},
  ],
  now: "Gene guns are used for cereals, for organelle transformation and for delivering CRISPR ribonucleoproteins.",
  how: [
    "Coat gold or tungsten particles with DNA using calcium chloride and spermidine.",
    "Load the particles on a macrocarrier and place target tissue in the chamber.",
    "Apply vacuum and fire with helium pressure through a rupture disk.",
    "For electroporation, mix protoplasts with DNA in a cuvette and give pulses.",
    "Culture the treated cells, select and regenerate whole plants.",
  ],
  production: [
    {"title":"Cereals","text":"Biolistics produced the first transgenic maize, rice and wheat."},
    {"title":"Protoplast work","text":"Electroporation and PEG give transient expression for gene studies."},
    {"title":"Chloroplasts","text":"Gene gun delivers DNA into plastids."},
  ],
  keyPoints: [
    "Gene gun carries DNA on gold or tungsten microprojectiles.",
    "Electroporation and PEG are used with protoplasts.",
    "Microinjection injects into one cell and is slow.",
    "Direct methods give more copies and rearrangements than Agrobacterium.",
    "No host range limit, so used for monocots.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Gene gun", '#3B82F6', "DNA on gold particles.", "Helium pulse fires them.", "Maize embryos.", "Needs vacuum chamber."),
      node('n1', 170, 20, 130, 60, "Electroporation", '#EF4444', "Electric pulses.", "Temporary pores in protoplasts.", "Rice protoplasts.", "Cell walls removed."),
      node('n2', 20, 110, 130, 60, "PEG", '#F59E0B', "Chemical uptake.", "PEG with Ca2+ opens membranes.", "Tobacco protoplasts.", "Cheap, simple."),
      node('n3', 170, 110, 130, 60, "Microinjection", '#10B981', "Glass needle.", "Holding pipette and needle.", "Single cell or nucleus.", "Low number of cells."),
    ],
    edges: [],
    steps: [
      { title: "Gene gun", text: "DNA on gold particles. Helium pulse fires them.", highlight: ['n0'] },
      { title: "Electroporation", text: "Electric pulses. Temporary pores in protoplasts.", highlight: ['n1'] },
      { title: "PEG", text: "Chemical uptake. PEG with Ca2+ opens membranes.", highlight: ['n2'] },
      { title: "Microinjection", text: "Glass needle. Holding pipette and needle.", highlight: ['n3'] },
    ],
  },
};
