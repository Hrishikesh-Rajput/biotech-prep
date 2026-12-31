import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-callus-organogenesis",
  title: "Callus, Organogenesis, Somatic Embryogenesis and Synthetic Seeds",
  summary: "Dedifferentiated tissue and the three ways it regenerates plants.",
  what: "Callus is an unorganised mass of dividing cells that forms on a wounded explant on a medium with auxin, often 2,4-D. It is kept alive by subculturing every 4 to 6 weeks and can be friable (good for suspension cultures) or compact. Organogenesis is the formation of shoots or roots from callus or explant, driven by the auxin to cytokinin ratio; it can be direct (from the explant) or indirect (through callus). Somatic embryogenesis forms bipolar embryos from somatic cells without fertilisation. Steward and Reinert first showed this in carrot in 1958. Cells are induced with 2,4-D, then moved to a medium without or with less auxin, where they pass through globular, heart, torpedo and cotyledonary stages and then germinate. Synthetic (artificial) seeds are somatic embryos or shoot tips enclosed in a coat, usually calcium alginate beads, with nutrients as an artificial endosperm. Redenbaugh and colleagues developed them in 1986. They are made by dropping 2 to 3 percent sodium alginate with embryos into 50 to 100 mM calcium chloride.",
  why: "These pathways regenerate whole plants from single cells and make clonal, easy-to-handle planting units.",
  history: [
    {"year":"1958","event":"Steward and Reinert obtain carrot somatic embryos."},
    {"year":"1957","event":"Skoog and Miller control organogenesis with hormones."},
    {"year":"1986","event":"Redenbaugh makes alginate synthetic seeds."},
  ],
  now: "Somatic embryogenesis and artificial seeds support large-scale clonal production and gene transfer.",
  how: [
    "Place the explant on a medium with auxin to form callus.",
    "Subculture callus every 4 to 6 weeks.",
    "For organogenesis, shift to a medium with a high cytokinin ratio to get shoots, then high auxin ratio to get roots.",
    "For embryogenesis, remove or reduce auxin so embryos form globular to cotyledonary stages.",
    "For artificial seeds, mix embryos in sodium alginate and drop into calcium chloride to form beads.",
    "Germinate the plantlets and harden them.",
  ],
  production: [
    {"title":"Clonal propagation","text":"Plants from somatic embryos are genetically identical."},
    {"title":"Transformation","text":"Callus is used to regenerate transgenic plants."},
    {"title":"Synthetic seeds","text":"Easy storage, transport and sowing without seed dormancy."},
  ],
  keyPoints: [
    "Callus is induced by auxin; kept by subculture.",
    "Somatic embryo stages: globular, heart, torpedo, cotyledonary.",
    "Organogenesis can be direct or indirect.",
    "Synthetic seed: embryo plus gel coat plus nutrients (alginate with CaCl2).",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Callus", '#3B82F6', "Unorganised cells.", "Auxin induces it.", "Carrot, tobacco.", "Subculture 4 to 6 weeks."),
      node('n1', 170, 20, 130, 60, "Organogenesis", '#EF4444', "Shoots or roots.", "Cytokinin to auxin ratio.", "Tobacco shoots.", "Direct or indirect."),
      node('n2', 20, 110, 130, 60, "Somatic embryo", '#F59E0B', "Embryo from somatic cell.", "Remove auxin.", "Carrot.", "Four stages."),
      node('n3', 170, 110, 130, 60, "Alginate coat", '#10B981', "Seed coat.", "Sodium alginate and CaCl2.", "Beads.", "Contains nutrients."),
      node('n4', 20, 200, 130, 60, "Germination", '#8B5CF6', "Plantlet forms.", "On medium or soil.", "Hardening step.", "Conversion rate matters."),
    ],
    edges: [],
    steps: [
      { title: "Callus", text: "Unorganised cells. Auxin induces it.", highlight: ['n0'] },
      { title: "Organogenesis", text: "Shoots or roots. Cytokinin to auxin ratio.", highlight: ['n1'] },
      { title: "Somatic embryo", text: "Embryo from somatic cell. Remove auxin.", highlight: ['n2'] },
      { title: "Alginate coat", text: "Seed coat. Sodium alginate and CaCl2.", highlight: ['n3'] },
      { title: "Germination", text: "Plantlet forms. On medium or soil.", highlight: ['n4'] },
    ],
  },
};
