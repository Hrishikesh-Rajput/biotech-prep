import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-large-scale",
  title: "Large-Scale Culture Systems",
  summary: "Roller bottles, microcarriers, hollow fibre, stirred and perfusion bioreactors.",
  what: "Making vaccines, antibodies and other proteins needs billions of cells, far more than flasks can supply. Large-scale culture systems scale up the number of cells by increasing surface area or volume. Roller bottles are cylindrical bottles that rotate slowly so cells on the inside wall are wetted by a thin film of medium; they raise the surface area per incubator space but need much handling. Microcarriers are small beads, about 100 to 200 micrometres, that carry adherent cells in suspension in a stirred vessel, giving a very large surface area in a small volume. Hollow-fibre systems pass medium through bundles of semipermeable capillaries while cells grow in the space outside them at very high density, so the product accumulates in a small volume. Stirred-tank bioreactors use an impeller and sparger to mix and supply oxygen to suspension cells such as CHO; adherent cells can grow in them on microcarriers. Perfusion culture continuously removes spent medium and adds fresh medium while keeping the cells inside, using a spin filter or similar device, which gives high cell density and a steady product. Animal cells lack a cell wall, so gentle mixing and low shear are essential.",
  why: "Industrial production of vaccines and biologics needs large, controlled and reproducible cell cultures.",
  history: [
    {"year":"1967","event":"van Wezel introduces microcarrier culture using DEAE-Sephadex beads."},
    {"year":"1972","event":"Knazek and colleagues grow cells on hollow capillary fibres."},
    {"year":"1960s","event":"Suspension BHK cells are grown in stirred vessels for foot-and-mouth disease vaccine production."},
  ],
  now: "Single-use bags and perfusion processes are widely used for monoclonal antibody and vaccine production.",
  how: [
    "Roller bottle: seed cells and medium, rotate slowly in a roller apparatus so cells coat the inner wall and are bathed intermittently.",
    "Microcarrier: add beads and cells to a stirred vessel; cells attach to the bead surface and grow, then are detached for harvest.",
    "Hollow fibre: pump medium through the fibre lumen while cells and product stay in the outer space; harvest from there.",
    "Stirred tank: impeller mixes and a sparger supplies air and oxygen; temperature, pH and dissolved oxygen are controlled.",
    "Perfusion: feed fresh medium and remove spent medium at the same rate while a spin filter or settler retains cells.",
  ],
  production: [
    {"title":"Vaccines","text":"Roller bottles and microcarriers grow Vero cells for polio and rabies vaccines."},
    {"title":"Therapeutic proteins","text":"CHO cells in stirred and perfusion bioreactors make antibodies."},
    {"title":"Cell supply","text":"Hollow fibre reactors give dense cultures with concentrated product."},
  ],
  keyPoints: [
    "Roller bottle: rotating bottle increases surface area for adherent cells.",
    "Microcarriers carry adherent cells in suspension; large area per volume.",
    "Hollow fibre: cells outside, medium inside the capillaries.",
    "Stirred tank: impeller and sparger; suited to suspension cells; low shear needed.",
    "Perfusion replaces medium continuously while keeping cells.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Roller bottle", '#3B82F6', "Slowly turning bottle.", "Cells coat inner wall.", "Adherent cells.", "More surface per space."),
      node('n1', 170, 20, 130, 60, "Microcarrier", '#EF4444', "Beads in suspension.", "Cells grow on bead surface.", "Cytodex beads.", "Large area per mL."),
      node('n2', 20, 110, 130, 60, "Hollow fibre", '#F59E0B', "Semipermeable capillaries.", "Medium inside, cells outside.", "High density.", "Product is concentrated."),
      node('n3', 170, 110, 130, 60, "Stirred tank", '#10B981', "Impeller and sparger.", "Mix and supply oxygen.", "CHO suspension.", "Control pH and DO."),
      node('n4', 20, 200, 130, 60, "Perfusion", '#8B5CF6', "Fresh medium in, spent out.", "Cells retained by filter.", "Continuous antibody run.", "High density, steady output."),
    ],
    edges: [],
    steps: [
      { title: "Roller bottle", text: "Slowly turning bottle. Cells coat inner wall.", highlight: ['n0'] },
      { title: "Microcarrier", text: "Beads in suspension. Cells grow on bead surface.", highlight: ['n1'] },
      { title: "Hollow fibre", text: "Semipermeable capillaries. Medium inside, cells outside.", highlight: ['n2'] },
      { title: "Stirred tank", text: "Impeller and sparger. Mix and supply oxygen.", highlight: ['n3'] },
      { title: "Perfusion", text: "Fresh medium in, spent out. Cells retained by filter.", highlight: ['n4'] },
    ],
  },
};
