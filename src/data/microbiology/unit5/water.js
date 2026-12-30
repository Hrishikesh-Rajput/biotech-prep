import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-water",
  title: "Water and Sewage Microbiology",
  summary: "Testing water and treating waste.",
  what: "This field studies microbes in water and wastewater. Drinking water is tested for indicator organisms such as coliforms that show faecal contamination. Sewage treatment uses microbes to break down organic matter. Biochemical oxygen demand, or BOD, measures how much oxygen microbes need to oxidise that matter.",
  why: "Unsafe water spreads cholera, typhoid and other diseases.",
  history: [
    {"year":"1854","event":"John Snow traces a London cholera outbreak to a water pump."},
    {"year":"1885","event":"Theodor Escherich describes the bacterium now called E. coli."},
    {"year":"1914","event":"The activated sludge process is reported by Ardern and Lockett."},
  ],
  now: "Treated water is reused and biogas is recovered.",
  how: [
    "Screening removes large solids.",
    "Primary settling removes suspended matter.",
    "Secondary treatment lets microbes oxidise organics.",
    "Sludge is digested anaerobically.",
    "Water is disinfected before release.",
  ],
  production: [
    {"title":"Municipal plants","text":"Activated sludge and trickling filters."},
    {"title":"Energy","text":"Methane from sludge digesters."},
    {"title":"Testing labs","text":"Multiple tube and membrane filter tests."},
  ],
  keyPoints: [
    "E. coli is the preferred faecal indicator.",
    "High BOD means high organic pollution.",
    "The multiple tube test has presumptive, confirmed and completed stages.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Preliminary", '#3B82F6', "Large solids out.", "Screens and grit chambers.", "Plastic and sand.", "Physical."),
      node('n1', 50, 74, 220, 40, "Primary", '#EF4444', "Solids settle.", "Sedimentation tanks.", "Primary sludge.", "Physical."),
      node('n2', 50, 138, 220, 40, "Secondary", '#F59E0B', "Organics oxidised.", "Aerobic microbes.", "Activated sludge.", "Biological."),
      node('n3', 50, 202, 220, 40, "Disinfection", '#10B981', "Pathogens reduced.", "Chlorine or UV.", "Final water.", "Before discharge."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Preliminary", text: "Large solids out. Screens and grit chambers.", highlight: ['n0'] },
      { title: "Primary", text: "Solids settle. Sedimentation tanks.", highlight: ['n1'] },
      { title: "Secondary", text: "Organics oxidised. Aerobic microbes.", highlight: ['n2'] },
      { title: "Disinfection", text: "Pathogens reduced. Chlorine or UV.", highlight: ['n3'] },
    ],
  },
};
