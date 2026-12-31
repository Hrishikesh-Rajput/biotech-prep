import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-enzyme-reactors",
  title: "Enzyme Reactors: Batch, CSTR, Packed Bed, Fluidized Bed, Membrane",
  summary: "The main reactor types for free and immobilized enzymes and their residence time.",
  what: "An enzyme reactor is the vessel in which the enzyme catalyses a reaction, and its type depends on the enzyme form, substrate and product. The batch reactor is a stirred tank filled once and emptied at the end of the run; it is simple and flexible, but has down time and the free enzyme is usually lost. The continuous stirred tank reactor (CSTR) has continuous feed and outflow, and it is well mixed, so the concentration inside equals the exit concentration. For a CSTR the residence (space) time is tau = V / Q, where V is the working volume and Q the volumetric flow rate. A CSTR can use free enzyme with an ultrafiltration membrane or immobilized enzyme beads held back by a screen; it is easy to control temperature and pH, but a given conversion needs a larger volume than a plug flow reactor because the substrate is always at the low exit level. The packed bed reactor (plug flow) has immobilized enzyme particles fixed in a column through which the substrate flows; concentration falls along the length, giving high conversion per volume, and it is the most used industrial type. Its problems are pressure drop, channelling and blocking by particles in the feed. The fluidized bed reactor uses upward flow to lift small particles so they move freely, which lowers pressure drop and handles viscous or particle-containing feed, but the particles can wear and the flow must be controlled. The membrane reactor holds the enzyme on or behind a membrane (hollow fibre or flat sheet) that lets product leave but keeps the enzyme in; it is useful for large substrates, cofactor retention and removing inhibiting products.",
  why: "Choosing the right reactor decides conversion, cost, enzyme use and how easily the process is controlled.",
  history: [
    {"year":"1969","event":"Aminoacylase packed bed starts large scale operation in Japan."},
    {"year":"1970s","event":"Glucose isomerase in packed beds is used for high fructose corn syrup."},
    {"year":"1970s","event":"Hollow fibre and ultrafiltration enzyme membrane reactors are developed for continuous hydrolysis."},
  ],
  now: "Packed beds dominate industrial immobilized enzyme processes, and membrane reactors are used for fine chemicals and cofactor recycling.",
  how: [
    "Batch: load substrate and enzyme, run for the set time, stop and separate.",
    "CSTR: pump substrate in and take product out at the same flow rate Q; the tank volume V is fixed, so tau = V/Q.",
    "Packed bed: pump substrate up or down through the column; conversion rises along the length like a plug of liquid.",
    "Fluidized bed: raise the flow until the particles lift and mix, which stops blocking and cuts pressure drop.",
    "Membrane reactor: pass the feed over a membrane that keeps the enzyme but lets product permeate.",
    "Worked example (CSTR): V = 500 L and Q = 100 L per hour give tau = 500/100 = 5 hours. With a first order rate constant k = 0.2 per hour, conversion X = k tau/(1 + k tau) = 1/(1 + 1) = 0.5. A plug flow bed with the same tau gives X = 1 - exp(-k tau) = 1 - 0.37 = 0.63, higher.",
  ],
  production: [
    {"title":"Packed bed","text":"Glucose isomerase columns make high fructose syrup and penicillin acylase columns make 6-APA."},
    {"title":"Membrane reactor","text":"Continuous hydrolysis of starch or proteins with the enzyme held by ultrafiltration."},
    {"title":"Fluidized bed","text":"Handling turbid or viscous feed such as whey or crude juice with immobilized lactase."},
  ],
  keyPoints: [
    "Batch: closed, simple, down time; CSTR: continuous, well mixed, product conc equals the tank conc.",
    "CSTR residence time tau = V/Q (hours = L / L per hour).",
    "Packed bed approaches plug flow, gives higher conversion per volume than a CSTR for the same tau.",
    "Fluidized bed: lower pressure drop and good for particulate feed; membrane reactor: retains enzyme and cofactor.",
    "First order conversion: CSTR X = k tau/(1 + k tau); plug flow X = 1 - exp(-k tau).",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Batch", '#3B82F6', "Stirred tank filled once.", "Load, react, empty.", "Free enzyme runs.", "Down time between runs."),
      node('n1', 170, 20, 130, 60, "CSTR", '#EF4444', "Continuous, well mixed.", "Feed in, product out at Q.", "tau = V/Q = 500/100.", "Exit conc equals tank conc."),
      node('n2', 20, 110, 130, 60, "Packed bed", '#F59E0B', "Fixed beads in a column.", "Plug flow down the bed.", "Glucose isomerase.", "Pressure drop, channelling."),
      node('n3', 170, 110, 130, 60, "Fluidized bed", '#10B981', "Particles lifted by flow.", "Upward flow, loose bed.", "Turbid feed.", "Lower pressure drop."),
      node('n4', 20, 200, 130, 60, "Membrane reactor", '#8B5CF6', "Enzyme held by a membrane.", "Product permeates.", "Hollow fibre unit.", "Cofactor retained."),
    ],
    edges: [],
    steps: [
      { title: "Batch", text: "Stirred tank filled once. Load, react, empty.", highlight: ['n0'] },
      { title: "CSTR", text: "Continuous, well mixed. Feed in, product out at Q.", highlight: ['n1'] },
      { title: "Packed bed", text: "Fixed beads in a column. Plug flow down the bed.", highlight: ['n2'] },
      { title: "Fluidized bed", text: "Particles lifted by flow. Upward flow, loose bed.", highlight: ['n3'] },
      { title: "Membrane reactor", text: "Enzyme held by a membrane. Product permeates.", highlight: ['n4'] },
    ],
  },
};
