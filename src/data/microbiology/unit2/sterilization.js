import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-sterilization",
  title: "Sterilization and Disinfection",
  summary: "Removing or killing microbes.",
  what: "Sterilization is the destruction or removal of all living microorganisms, including spores. Disinfection reduces harmful microbes on non-living surfaces but may not kill spores. Antisepsis does the same on living tissue. Methods use heat, filtration, radiation or chemicals.",
  why: "Cultures, surgery and medicines all depend on keeping unwanted microbes out.",
  history: [
    {"year":"1867","event":"Joseph Lister promotes antiseptic surgery with carbolic acid."},
    {"year":"1876","event":"John Tyndall describes intermittent heating."},
    {"year":"1879","event":"Charles Chamberland develops the autoclave."},
  ],
  now: "Gamma rays, ethylene oxide and HEPA filters protect products.",
  how: [
    "Autoclave: about 121 °C at 15 psi for 15 minutes.",
    "Dry heat: about 160 to 180 °C for longer times.",
    "Filtration with 0.22 micrometre membranes for heat-sensitive liquids.",
    "UV light for surfaces and air; gamma rays for packed goods.",
    "Alcohol, chlorine and aldehydes as chemicals.",
  ],
  production: [
    {"title":"Hospitals","text":"Instruments are autoclaved."},
    {"title":"Pharmacy","text":"Heat-sensitive drugs are filtered."},
    {"title":"Food","text":"Pasteurisation reduces pathogens."},
  ],
  keyPoints: [
    "Pasteurisation is not sterilisation.",
    "70 percent alcohol works better than absolute alcohol.",
    "Autoclaves are checked with Geobacillus stearothermophilus spores.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Choose method", '#3B82F6', "Depends on material.", "Check heat tolerance.", "Glass, liquid or plastic.", "No single best method."),
      node('n1', 50, 74, 220, 40, "Apply", '#EF4444', "Heat, filter, radiation or chemical.", "Use correct time and dose.", "121 °C steam.", "Time matters."),
      node('n2', 50, 138, 220, 40, "Check", '#F59E0B', "Confirm success.", "Indicators and spores.", "Autoclave tape.", "Tape shows exposure only."),
      node('n3', 50, 202, 220, 40, "Store", '#10B981', "Keep sterile.", "Sealed packs.", "Sterile cabinet.", "Aseptic handling."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Choose method", text: "Depends on material. Check heat tolerance.", highlight: ['n0'] },
      { title: "Apply", text: "Heat, filter, radiation or chemical. Use correct time and dose.", highlight: ['n1'] },
      { title: "Check", text: "Confirm success. Indicators and spores.", highlight: ['n2'] },
      { title: "Store", text: "Keep sterile. Sealed packs.", highlight: ['n3'] },
    ],
  },
};
