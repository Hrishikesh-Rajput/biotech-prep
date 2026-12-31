import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-growth-kinetics",
  title: "Growth Kinetics: Phases, Growth Rate, Doubling Time and Yield",
  summary: "How fast cells grow and what limits them.",
  what: "Growth kinetics studies how fast the biomass X (g/L) of a culture increases and how this depends on nutrients. A batch culture has four phases. In the lag phase cells adapt to the medium and make enzymes, with little growth; a young inoculum in the same medium shortens it. In the log (exponential) phase cells divide at a constant rate, growth is balanced and the specific growth rate is mu max; primary metabolites are made here. In the stationary phase a nutrient runs out or wastes build up and growth equals death; secondary metabolites such as antibiotics form now. In the death phase more cells die than grow. In the log phase dX/dt = mu X, so mu = (ln X2 - ln X1)/(t2 - t1) in per hour, where X1 and X2 are biomass at times t1 and t2 in hours. The doubling time is td = ln 2/mu = 0.693/mu. The yield coefficient is Y = dX/dS, grams of cells formed per gram of substrate consumed. The Monod equation, mu = mu max S/(Ks + S), links growth to the limiting substrate S, where Ks is the S at which mu is half of mu max.",
  why: "Growth equations let us choose harvest time, size the inoculum and predict substrate needs before running a costly fermentation.",
  history: [
    {"year":"1942","event":"Jacques Monod studies the growth of bacteria on limiting sugars in his doctoral work."},
    {"year":"1949","event":"Monod publishes his review giving the hyperbolic growth equation that now carries his name."},
    {"year":"1918","event":"Buchanan describes the life phases of a bacterial culture (lag, log, stationary, death)."},
  ],
  now: "Growth rate and yield are used daily to design fed-batch feeding and to compare media and strains.",
  how: [
    "Measure biomass (dry weight or optical density) at several times in the log phase.",
    "Plot ln X against time; the slope is mu, or calculate mu = (ln X2 - ln X1)/(t2 - t1).",
    "Find the doubling time td = ln 2/mu.",
    "Calculate yield Y = dX/dS from the biomass gained and the substrate used.",
    "Worked example: X goes from 0.5 g/L at 2 h to 4.0 g/L at 8 h. mu = ln(4.0/0.5)/6 = 2.079/6 = 0.347 per h and td = 0.693/0.347 = 2.0 h.",
    "Yield: biomass rises from 1 to 11 g/L as glucose falls from 25 to 5 g/L, so Y = 10/20 = 0.50 g/g. Monod: mu max 0.4 per h, Ks 0.2 g/L, S 1.0 g/L gives mu = 0.4 x 1.0/1.2 = 0.333 per h, which is 83 percent of mu max.",
  ],
  production: [
    {"title":"Harvest timing","text":"Biomass is harvested at the end of log phase and antibiotics in the stationary phase."},
    {"title":"Inoculum and run time","text":"The doubling time gives the inoculum size and the batch time needed."},
    {"title":"Medium comparison","text":"A higher yield Y means less substrate is wasted, so it is used to compare media."},
  ],
  keyPoints: [
    "Four phases: lag, log, stationary, death; ln X against t is a straight line in the log phase.",
    "mu = (ln X2 - ln X1)/(t2 - t1) in per hour; td = ln 2/mu = 0.693/mu.",
    "Y = dX/dS in g/g; about 0.5 g/g for aerobic growth on glucose.",
    "Monod: mu = mu max S/(Ks + S); Ks is the S at half mu max.",
    "Secondary metabolites such as antibiotics appear in the stationary phase.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Lag phase", '#3B82F6', "No or slow growth.", "Cells make enzymes for the new medium.", "Old inoculum in new medium.", "Shorten with young inoculum."),
      node('n1', 50, 74, 220, 40, "Log phase", '#EF4444', "Constant rate, mu = mu max.", "ln X against t is a line.", "Primary metabolites.", "td = 0.693/mu."),
      node('n2', 50, 138, 220, 40, "Stationary phase", '#F59E0B', "Growth equals death.", "Nutrient limit, waste build-up.", "Penicillin made now.", "Secondary metabolites."),
      node('n3', 50, 202, 220, 40, "Death phase", '#10B981', "Death exceeds growth.", "Cells lyse.", "Runs stop before this.", "Autolysis releases product."),
      node('n4', 50, 266, 220, 40, "Yield Y", '#8B5CF6', "g cells per g substrate.", "dX divided by dS.", "0.5 g/g on glucose.", "Compare media."),
      node('n5', 50, 330, 220, 40, "Monod curve", '#3B82F6', "mu rises then levels.", "mu = mu max S/(Ks + S).", "Ks is half-rate S.", "Small Ks, high affinity."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Lag phase", text: "No or slow growth. Cells make enzymes for the new medium.", highlight: ['n0'] },
      { title: "Log phase", text: "Constant rate, mu = mu max. ln X against t is a line.", highlight: ['n1'] },
      { title: "Stationary phase", text: "Growth equals death. Nutrient limit, waste build-up.", highlight: ['n2'] },
      { title: "Death phase", text: "Death exceeds growth. Cells lyse.", highlight: ['n3'] },
      { title: "Yield Y", text: "g cells per g substrate. dX divided by dS.", highlight: ['n4'] },
      { title: "Monod curve", text: "mu rises then levels. mu = mu max S/(Ks + S).", highlight: ['n5'] },
    ],
  },
};
