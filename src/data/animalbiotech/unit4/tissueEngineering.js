import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-tissue-engineering",
  title: "Tissue Engineering and Organ Culture",
  summary: "Growing skin, cartilage and organoids using cells, scaffolds and signals.",
  what: "Tissue engineering combines cells, a scaffold and growth signals to make living tissue that can repair or replace damaged tissue. A scaffold is a porous 3D support that gives cells a place to attach and grow, and it should be biocompatible and slowly biodegradable. Natural scaffolds include collagen, fibrin and chitosan; synthetic ones include PGA, PLA and PLGA polymers. Decellularised tissue, which keeps the natural matrix after the cells are removed, is also used. Cells are seeded onto the scaffold and cultured in a bioreactor that gives nutrients, oxygen and mechanical stimulation. Cultured skin is made from keratinocytes grown with feeder cells and from skin substitutes with fibroblasts in collagen. Cartilage is made by growing chondrocytes in a scaffold or as in autologous chondrocyte implantation. Organ culture keeps a small piece of whole tissue alive on a grid or at an air-liquid interface. Organoids are small 3D structures grown from stem cells that copy the organ, such as intestinal organoids.",
  why: "It offers grafts for burns and joint damage and gives human-like models for drug testing.",
  history: [
    {"year":"1975","event":"Rheinwald and Green grow human keratinocytes into epidermal sheets using 3T3 feeder cells."},
    {"year":"1993","event":"Langer and Vacanti describe tissue engineering in Science."},
    {"year":"2009","event":"Sato and Clevers grow intestinal organoids from single Lgr5 stem cells."},
  ],
  now: "Engineered skin and cartilage are in clinical use, and organoids and 3D bioprinting are fast-growing research tools.",
  how: [
    "Collect cells from the patient or a donor and multiply them in culture, or use stem cells.",
    "Prepare a porous biodegradable scaffold of the desired shape.",
    "Seed the cells onto the scaffold so they enter and attach.",
    "Culture the construct in a bioreactor with medium, growth factors and sometimes mechanical stress.",
    "Check that the tissue has matured, then implant it, while the scaffold slowly degrades.",
  ],
  production: [
    {"title":"Burn treatment","text":"Cultured epidermal sheets and dermal substitutes cover large burns."},
    {"title":"Joint repair","text":"Autologous chondrocyte implantation repairs knee cartilage defects."},
    {"title":"Disease models","text":"Organoids model gut, brain and tumour tissue for drug testing."},
  ],
  keyPoints: [
    "The three pillars are cells, scaffold and signals.",
    "A good scaffold is porous, biocompatible and biodegradable.",
    "PGA, PLA and PLGA are common synthetic scaffolds; collagen and chitosan are natural ones.",
    "Organ culture keeps tissue architecture; organoids are grown from stem cells.",
    "Autologous cells avoid immune rejection.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Cells", '#3B82F6', "Source of new tissue.", "Patient cells or stem cells.", "Chondrocytes or keratinocytes.", "Autologous cells avoid rejection."),
      node('n1', 170, 20, 130, 60, "Scaffold", '#EF4444', "3D support for cells.", "Porous and biodegradable.", "Collagen or PLGA.", "Pore size lets cells and nutrients enter."),
      node('n2', 20, 110, 130, 60, "Seeding", '#F59E0B', "Putting cells on scaffold.", "Pipette, spin or perfusion.", "Chondrocytes on a PGA mesh.", "Even seeding gives even tissue."),
      node('n3', 170, 110, 130, 60, "Bioreactor culture", '#10B981', "Tissue matures.", "Perfusion and mechanical stress.", "Cartilage under compression.", "Gives nutrients and oxygen inside."),
      node('n4', 20, 200, 130, 60, "Organoid", '#8B5CF6', "Mini organ from stem cells.", "Embed in gel with growth factors.", "Intestinal organoid.", "Self-organising 3D structure."),
    ],
    edges: [],
    steps: [
      { title: "Cells", text: "Source of new tissue. Patient cells or stem cells.", highlight: ['n0'] },
      { title: "Scaffold", text: "3D support for cells. Porous and biodegradable.", highlight: ['n1'] },
      { title: "Seeding", text: "Putting cells on scaffold. Pipette, spin or perfusion.", highlight: ['n2'] },
      { title: "Bioreactor culture", text: "Tissue matures. Perfusion and mechanical stress.", highlight: ['n3'] },
      { title: "Organoid", text: "Mini organ from stem cells. Embed in gel with growth factors.", highlight: ['n4'] },
    ],
  },
};
