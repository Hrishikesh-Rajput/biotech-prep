import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-growth-curve",
  title: "Bacterial Growth Curve",
  summary: "How a population changes with time.",
  what: "Bacterial growth is an increase in cell number, usually by binary fission. In a closed or batch culture the population follows a typical curve. The four phases are lag, log or exponential, stationary and death. The time taken for the number to double is the generation time.",
  why: "Fermentation harvest times and antibiotic action depend on the growth phase.",
  history: [
    {"year":"1918","event":"Robert Buchanan describes phases of the growth curve."},
    {"year":"1942","event":"Jacques Monod studies growth kinetics and diauxie."},
    {"year":"1950","event":"The chemostat is described by Monod and by Novick and Szilard."},
  ],
  now: "Growth curves are recorded automatically by plate readers.",
  how: [
    "Lag: cells adapt and make enzymes.",
    "Log: numbers double at a constant rate.",
    "Stationary: division balances death as food runs out or waste builds.",
    "Death: viable numbers fall.",
    "Number after n generations is N0 times 2 to the power n.",
  ],
  production: [
    {"title":"Primary metabolites","text":"Harvested mostly from growing cells."},
    {"title":"Antibiotics","text":"Often made near stationary phase."},
    {"title":"Continuous culture","text":"A chemostat keeps cells in steady growth."},
  ],
  keyPoints: [
    "E. coli can double in about 20 minutes in rich medium.",
    "Penicillin acts best on growing cells.",
    "Plot the logarithm of cell number against time.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Lag phase", '#3B82F6', "Adjustment.", "Little increase in number.", "New medium.", "Cells are active."),
      node('n1', 50, 74, 220, 40, "Log phase", '#EF4444', "Fast growth.", "Constant doubling.", "Best for study.", "Most sensitive to antibiotics."),
      node('n2', 50, 138, 220, 40, "Stationary", '#F59E0B', "No net increase.", "Limits are reached.", "Secondary metabolites.", "Spore formation may start."),
      node('n3', 50, 202, 220, 40, "Death phase", '#10B981', "Decline.", "Cells lose viability.", "Old culture.", "Often exponential too."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Lag phase", text: "Adjustment. Little increase in number.", highlight: ['n0'] },
      { title: "Log phase", text: "Fast growth. Constant doubling.", highlight: ['n1'] },
      { title: "Stationary", text: "No net increase. Limits are reached.", highlight: ['n2'] },
      { title: "Death phase", text: "Decline. Cells lose viability.", highlight: ['n3'] },
    ],
  },
};
