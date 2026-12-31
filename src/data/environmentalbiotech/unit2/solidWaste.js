import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-solid-waste",
  title: "Solid Waste Management",
  summary: "Composting, vermicomposting, landfills and sludge disposal.",
  what: "Municipal solid waste (MSW) is household, market and commercial refuse. It has organic matter (food, garden waste), paper, plastics, glass, metals and hazardous items. Biological treatment of the organic part is done by composting, aerobic microbial decomposition into a stable, humus-like compost. Composting has stages: a short mesophilic phase (about 40 degrees C), a thermophilic phase (55 to 65 degrees C, with bacteria like Bacillus and actinomycetes, which kills pathogens and weed seeds), a cooling phase and a maturation (curing) phase with fungi. Good conditions are a C:N ratio of about 25 to 30:1 at the start, 50 to 60 percent moisture, and air from turning or forced aeration. Methods are windrows, aerated static piles and in-vessel systems. Vermicomposting uses earthworms such as Eisenia fetida, Eudrilus eugeniae and Perionyx excavatus to eat the waste and give castings (vermicast) rich in nutrients. Sanitary landfills are engineered sites with a liner (compacted clay and HDPE geomembrane), a leachate collection system, waste placed in cells and covered daily with soil, gas collection wells and a final cap. In a landfill, anaerobic digestion makes landfill gas with about 50 percent methane and 45 to 50 percent CO2. Sewage sludge is thickened, digested, dewatered (belt press or centrifuge), then dried and used on land, incinerated or landfilled.",
  why: "Good solid waste handling prevents disease, groundwater pollution and methane emission, and returns nutrients to soil.",
  history: [
    {"year":"1924","event":"Albert Howard develops the Indore method of composting at Indore, India, using layers of plant waste and dung."},
    {"year":"1937","event":"The first sanitary landfill using daily soil cover is operated at Fresno, California."},
    {"year":"1982","event":"Mary Appelhof publishes Worms Eat My Garbage, popularizing vermicomposting."},
  ],
  now: "India handles waste under the Solid Waste Management Rules 2016 which require source segregation and treatment of wet waste by composting or biogas.",
  how: [
    "Composting: segregate waste, remove non-degradables and shred. Build a pile or windrow with a C:N of about 30:1 and 50 to 60 percent moisture.",
    "Turn the pile or blow air. Temperature rises in turn through mesophilic, thermophilic (55 to 65 degrees C), cooling and maturation stages over weeks to months. The result is dark, earthy compost with a C:N near 10 to 15.",
    "Vermicomposting: put pre-decomposed waste in beds. Add worms (Eisenia fetida), keep moisture 60 to 80 percent and 20 to 30 degrees C, harvest castings in 6 to 8 weeks.",
    "Landfill: prepare base with liner and leachate drains, place waste in layers, compact and cover daily with soil, then add gas wells. Treat leachate and use or flare the gas. Close with a clay cap and soil cover.",
    "Landfill gas stages: aerobic, anaerobic acid, initial methanogenic and stable methanogenic phase giving about 50 percent CH4.",
    "Sludge disposal: thicken, digest, dewater, then use as biosolids on land, incinerate or landfill. Worked example: initial waste with C 480 kg and N 16 kg has C:N = 480/16 = 30:1, which is ideal for composting.",
  ],
  production: [
    {"title":"City compost plants","text":"Market and kitchen waste turn into compost for farms and gardens."},
    {"title":"Vermicompost units","text":"Farms and institutions produce vermicast as a soil conditioner and sell earthworms."},
    {"title":"Landfill gas to energy","text":"Methane from a landfill runs engines for electricity or is used as fuel."},
  ],
  keyPoints: [
    "Composting stages: mesophilic, thermophilic (55 to 65 degrees C), cooling, maturation. Needs C:N 25 to 30:1, moisture 50 to 60 percent, oxygen.",
    "Vermicomposting uses Eisenia fetida, Eudrilus eugeniae and Perionyx excavatus. Vermicast is rich in N, P, K.",
    "Sanitary landfill: liner, leachate collection, daily cover, gas collection, final cap.",
    "Landfill gas is about 50 percent CH4 and 45 to 50 percent CO2. Leachate must be collected and treated.",
    "Sludge disposal: thickening, digestion, dewatering, then land use, incineration or landfill.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Waste segregation", '#3B82F6', "Separating wet, dry and hazardous waste.", "At source into bins by colour.", "Wet waste goes to compost.", "First step in all methods."),
      node('n1', 50, 74, 220, 40, "Composting stages", '#EF4444', "Heat-driven aerobic decay.", "Mesophilic, thermophilic, cooling, maturation.", "Peak 55 to 65 degrees C.", "Draw a temperature curve."),
      node('n2', 50, 138, 220, 40, "Vermicomposting", '#F59E0B', "Worms eat waste.", "Eisenia fetida in damp beds at 20 to 30 degrees C.", "Castings in 6 to 8 weeks.", "Name three worm species."),
      node('n3', 50, 202, 220, 40, "Landfill layers", '#10B981', "Engineered disposal.", "Liner, leachate drain, waste cells, daily cover, gas well, final cap.", "Leachate pond and gas flare.", "Label the layers."),
      node('n4', 50, 266, 220, 40, "Landfill gas", '#8B5CF6', "Methane and CO2 from anaerobic decay.", "Collected by wells and pipes.", "About 50 percent CH4.", "Use for power or flare."),
      node('n5', 50, 330, 220, 40, "Sludge disposal", '#3B82F6', "Dealing with sewage solids.", "Thicken, digest, dewater, then dry.", "Land use, incineration, landfill.", "Biosolids need pathogen control."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Waste segregation", text: "Separating wet, dry and hazardous waste. At source into bins by colour.", highlight: ['n0'] },
      { title: "Composting stages", text: "Heat-driven aerobic decay. Mesophilic, thermophilic, cooling, maturation.", highlight: ['n1'] },
      { title: "Vermicomposting", text: "Worms eat waste. Eisenia fetida in damp beds at 20 to 30 degrees C.", highlight: ['n2'] },
      { title: "Landfill layers", text: "Engineered disposal. Liner, leachate drain, waste cells, daily cover, gas well, final cap.", highlight: ['n3'] },
      { title: "Landfill gas", text: "Methane and CO2 from anaerobic decay. Collected by wells and pipes.", highlight: ['n4'] },
      { title: "Sludge disposal", text: "Dealing with sewage solids. Thicken, digest, dewater, then dry.", highlight: ['n5'] },
    ],
  },
};
