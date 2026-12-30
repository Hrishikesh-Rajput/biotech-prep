import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-measure-growth",
  title: "Measurement of Growth",
  summary: "Counting and weighing microbes.",
  what: "Growth can be measured by counting cells, weighing biomass or following their activity. Direct counts include all cells, while viable counts include only those able to form colonies. Turbidity measured by a spectrophotometer gives a quick estimate. Each method has limits, so the choice depends on the sample.",
  why: "Accurate numbers are needed for food safety, water testing and bioprocess control.",
  history: [
    {"year":"1878","event":"Early counting chambers are adapted from blood cell counting."},
    {"year":"1880s","event":"Plate counting becomes possible with solid media."},
    {"year":"1950s","event":"Membrane filter counts are adopted for water."},
  ],
  now: "Flow cytometry and online sensors monitor cultures.",
  how: [
    "Haemocytometer: count cells under a microscope.",
    "Plate count: dilute, plate and count colonies.",
    "CFU per mL equals colonies divided by the volume and dilution.",
    "Read optical density at about 600 nm.",
    "Dry weight: filter, dry and weigh.",
  ],
  production: [
    {"title":"Dairy testing","text":"Counts show milk quality."},
    {"title":"Water testing","text":"Coliforms are counted on filters."},
    {"title":"Bioreactors","text":"Optical density guides feeding."},
  ],
  keyPoints: [
    "Direct counts cannot tell live from dead without special stains.",
    "Turbidity includes dead cells.",
    "MPN method estimates numbers statistically.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Direct count", '#3B82F6', "Counts cells.", "Counting chamber.", "Quick.", "Includes dead cells."),
      node('n1', 170, 20, 130, 60, "Plate count", '#EF4444', "Counts colonies.", "Serial dilution.", "CFU per mL.", "Live cells only."),
      node('n2', 20, 110, 130, 60, "Turbidity", '#F59E0B', "Measures cloudiness.", "Spectrophotometer.", "OD 600.", "Needs calibration."),
      node('n3', 170, 110, 130, 60, "Dry weight", '#10B981', "Measures mass.", "Dry and weigh.", "Fungi.", "Slow but direct."),
    ],
    edges: [],
    steps: [
      { title: "Direct count", text: "Counts cells. Counting chamber.", highlight: ['n0'] },
      { title: "Plate count", text: "Counts colonies. Serial dilution.", highlight: ['n1'] },
      { title: "Turbidity", text: "Measures cloudiness. Spectrophotometer.", highlight: ['n2'] },
      { title: "Dry weight", text: "Measures mass. Dry and weigh.", highlight: ['n3'] },
    ],
  },
};
