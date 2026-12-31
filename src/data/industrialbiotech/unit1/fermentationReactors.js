import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-fermentation-reactors",
  title: "Fermentation Types and Bioreactor Overview",
  summary: "Batch, fed-batch and continuous processes and the main reactor types.",
  what: "A fermentation in industry is a controlled culture of cells in a vessel called a bioreactor or fermenter. Three modes are used. In batch culture everything is added at the start and the product is harvested at the end; it is simple and safe from contamination. In fed-batch culture nutrients are added during the run without removing broth, which avoids substrate inhibition and overflow metabolism; penicillin and baker's yeast are made this way. In continuous culture fresh medium enters and broth leaves at the same rate; in a chemostat the dilution rate D equals F divided by V, where F is the flow rate in litres per hour and V the volume in litres, and at steady state the specific growth rate equals D. Reactor types include the stirred tank reactor (STR), which is the industrial workhorse with a height to diameter ratio of about 2 to 3, the airlift and bubble column reactors, which have no moving parts, packed or fluidised bed reactors for immobilised cells, photobioreactors for algae, and solid-state fermenters. Submerged culture in liquid is far more common than surface or solid-state culture. Choice depends on the product, the cost, the risk of contamination and the oxygen demand.",
  why: "The reactor and mode decide yield, productivity, contamination risk and plant cost.",
  history: [
    {"year":"1940s","event":"Large aerated stirred tanks are developed for deep-tank penicillin production."},
    {"year":"1970s","event":"ICI builds a very large airlift fermenter of about 1500 cubic metres for single cell protein (Pruteen)."},
    {"year":"1990s","event":"Disposable single-use bioreactors appear for biopharmaceutical production."},
  ],
  now: "Fed-batch in stainless steel STRs dominates; single-use bags are common for small high-value products.",
  how: [
    "Choose the mode: batch for simplicity, fed-batch for high density or inhibition, continuous for steady large volumes.",
    "Choose the reactor: STR for most microbes, airlift for shear-sensitive cells, bed reactors for immobilised cells.",
    "Fill with sterile medium, inoculate with the seed culture and supply sterile air.",
    "Run with control of temperature, pH and dissolved oxygen.",
    "For a chemostat set D = F / V. Example: F = 2 L per hour and V = 10 L gives D = 0.2 per hour, so growth rate at steady state is 0.2 per hour and doubling time is 0.693 / 0.2 = 3.5 hours.",
    "Harvest, clean and sterilise the vessel, and start the next batch.",
  ],
  production: [
    {"title":"Fed-batch","text":"Baker's yeast and penicillin are fed with limited sugar to avoid ethanol and substrate inhibition."},
    {"title":"Airlift","text":"Single cell protein and animal cell cultures use gentle mixing with low shear."},
    {"title":"Continuous","text":"Some beer, vinegar and wastewater processes run continuously for long periods."},
  ],
  keyPoints: [
    "Batch is closed; fed-batch adds feed; continuous adds feed and removes broth.",
    "Chemostat: D = F / V and at steady state mu = D; washout occurs when D is above mu max.",
    "STR has an impeller, baffles, sparger, jacket and ports; airlift has a draft tube and no impeller.",
    "Continuous culture risks contamination and strain drift over weeks, so it is less common for products.",
    "Submerged culture is preferred industrially for its control and scale; solid-state is used for enzymes and traditional foods.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Batch", '#3B82F6', "Closed system.", "All added at start.", "Beer, many antibiotics.", "Simple."),
      node('n1', 170, 20, 130, 60, "Fed-batch", '#EF4444', "Feed during the run.", "Limited feed.", "Baker's yeast.", "Avoids inhibition."),
      node('n2', 20, 110, 130, 60, "Continuous", '#F59E0B', "Feed in, broth out.", "D = F / V.", "Single cell protein.", "Steady state."),
      node('n3', 170, 110, 130, 60, "STR", '#10B981', "Stirred tank.", "Impeller and sparger.", "Antibiotic plants.", "Most common."),
      node('n4', 20, 200, 130, 60, "Airlift", '#8B5CF6', "Gas lifts liquid.", "Draft tube circulation.", "Pruteen.", "Low shear."),
      node('n5', 170, 200, 130, 60, "Bed reactor", '#3B82F6', "Cells held on a support.", "Liquid flows past.", "Immobilised enzyme.", "No washout."),
    ],
    edges: [],
    steps: [
      { title: "Batch", text: "Closed system. All added at start.", highlight: ['n0'] },
      { title: "Fed-batch", text: "Feed during the run. Limited feed.", highlight: ['n1'] },
      { title: "Continuous", text: "Feed in, broth out. D = F / V.", highlight: ['n2'] },
      { title: "STR", text: "Stirred tank. Impeller and sparger.", highlight: ['n3'] },
      { title: "Airlift", text: "Gas lifts liquid. Draft tube circulation.", highlight: ['n4'] },
      { title: "Bed reactor", text: "Cells held on a support. Liquid flows past.", highlight: ['n5'] },
    ],
  },
};
