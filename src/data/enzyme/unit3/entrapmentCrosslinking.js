import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-entrapment-crosslinking",
  title: "Entrapment, Microencapsulation, Cross-linking and Supports",
  summary: "Trapping or linking enzymes without a carrier, and the common support materials.",
  what: "In entrapment the enzyme is not bound to anything but is caged inside a network that lets small substrates and products pass. Gel entrapment is done by forming a gel around the enzyme: calcium alginate beads (alginate dripped into calcium chloride), polyacrylamide, agar, carrageenan, gelatin and polyvinyl alcohol are common. Fibre entrapment spins the enzyme into fibres, for example cellulose triacetate, so the enzyme sits inside thin threads with a large surface. Microencapsulation puts droplets of enzyme solution inside a thin semipermeable membrane (for example nylon or cellulose nitrate), making microcapsules of 1 to 100 micrometre; the membrane keeps the large enzyme in while small molecules cross. Liposomes are a related form that carry enzymes in lipid vesicles. These methods are gentle and do not chemically alter the enzyme, but large substrates cannot enter and the enzyme may leak from big pores. Cross-linking joins enzyme molecules to each other using a bifunctional reagent such as glutaraldehyde, forming insoluble aggregates without a carrier. It is cheap and strong but can reduce activity, so a protein such as albumin is often added as a filler. Enzyme crystals or aggregates cross-linked this way are called CLECs and CLEAs and give very high activity per volume. A good support is insoluble, inert, mechanically strong, porous with a large surface area, non-toxic, low cost and reusable. Supports may be natural (agarose, cellulose, chitosan, alginate), synthetic (polyacrylamide, acrylic resins, nylon) or inorganic (silica, glass beads, alumina, zeolite, celite).",
  why: "Entrapment and cross-linking immobilize enzymes that cannot be bound to a carrier gently, and the support decides strength, flow and cost.",
  history: [
    {"year":"1963","event":"Bernfeld and Wan entrap enzymes in polyacrylamide gel."},
    {"year":"1964","event":"Thomas Chang makes semipermeable microcapsules containing enzymes and cells."},
    {"year":"1970s","event":"Chibata's group entraps whole cells in carrageenan for industrial use."},
  ],
  now: "Cross-linked enzyme aggregates and alginate beads are widely used for biocatalysis and biosensors.",
  how: [
    "Gel entrapment: mix the enzyme with the monomer or sol, then trigger gelling by polymerization, cooling or calcium ions.",
    "Alginate beads: drop sodium alginate with enzyme into calcium chloride; beads form at once as calcium cross-links the chains.",
    "Microencapsulation: emulsify the enzyme solution in an organic phase and form the membrane by interfacial polymerization around each droplet.",
    "Fibre entrapment: dissolve the polymer, add the enzyme, and extrude through a spinneret into a bath where it hardens.",
    "Cross-linking: add glutaraldehyde to enzyme, often with albumin, let it cure and wash out the unreacted reagent.",
  ],
  production: [
    {"title":"Whole cell beads","text":"Cells in alginate or carrageenan beads make products such as aspartic acid and ethanol."},
    {"title":"Cross-linked enzyme aggregates","text":"CLEAs of lipase and nitrilase serve as robust catalysts in organic synthesis."},
    {"title":"Artificial cells","text":"Chang's microcapsules gave enzyme therapy ideas, such as urease and asparaginase delivery."},
  ],
  keyPoints: [
    "Entrapment is inside a gel or fibre; microencapsulation is inside a semipermeable membrane capsule; cross-linking joins enzymes with glutaraldehyde.",
    "Entrapment is gentle but large substrates cannot enter and enzymes may leak.",
    "Cross-linking is carrier free; CLECs are cross-linked crystals and CLEAs cross-linked aggregates.",
    "Good support: insoluble, inert, strong, porous, cheap, non-toxic.",
    "Supports: natural (alginate, agarose, chitosan), synthetic (polyacrylamide, resins), inorganic (silica, glass).",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Gel entrapment", '#3B82F6', "Enzyme inside a gel net.", "Gel forms around the enzyme.", "Ca alginate, polyacrylamide.", "Small substrates only."),
      node('n1', 170, 20, 130, 60, "Fibre entrapment", '#EF4444', "Enzyme inside thin threads.", "Spin the polymer with enzyme.", "Cellulose triacetate.", "Large surface area."),
      node('n2', 20, 110, 130, 60, "Microcapsule", '#F59E0B', "Enzyme inside a thin membrane.", "Interfacial polymerization.", "Nylon capsule, 1-100 um.", "Semipermeable shell."),
      node('n3', 170, 110, 130, 60, "Cross-linking", '#10B981', "Enzymes joined to each other.", "Glutaraldehyde reagent.", "CLEA, CLEC.", "No carrier needed."),
      node('n4', 20, 200, 130, 60, "Supports", '#8B5CF6', "Materials that hold enzymes.", "Choose by porosity and cost.", "Agarose, silica, resin.", "Name natural and inorganic."),
    ],
    edges: [],
    steps: [
      { title: "Gel entrapment", text: "Enzyme inside a gel net. Gel forms around the enzyme.", highlight: ['n0'] },
      { title: "Fibre entrapment", text: "Enzyme inside thin threads. Spin the polymer with enzyme.", highlight: ['n1'] },
      { title: "Microcapsule", text: "Enzyme inside a thin membrane. Interfacial polymerization.", highlight: ['n2'] },
      { title: "Cross-linking", text: "Enzymes joined to each other. Glutaraldehyde reagent.", highlight: ['n3'] },
      { title: "Supports", text: "Materials that hold enzymes. Choose by porosity and cost.", highlight: ['n4'] },
    ],
  },
};
