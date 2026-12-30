import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-economics-gmp",
  title: "Process Economics, GMP and Regulation",
  summary: "Costs, titre, yield, payback, GMP, validation and QA/QC.",
  what: "Bioprocess economics decides whether a product can be made at a price the market will pay. Capital cost is the one-time money for equipment, buildings, piping and installation (plus working capital to start up). Operating cost is the running money: raw materials and media, utilities, labour, consumables such as resins and filters, maintenance, waste treatment and quality control. For many biopharmaceuticals the downstream part is often more than half of the manufacturing cost, so a better titre (product g per litre of broth), higher yield (fraction recovered) and higher productivity (g per litre per hour) all lower the cost per gram. Cost per unit = total cost / product made. Payback period = capital / annual net cash flow, and return on investment (ROI) = annual profit / capital x 100. Good Manufacturing Practice (GMP, or cGMP for current GMP) is the set of rules that make sure a medicine is made consistently and safely: clean and controlled premises, trained staff, written SOPs, batch records, calibrated equipment, and traceable materials. Validation proves in writing that a process or machine works as intended (IQ installation qualification, OQ operational, PQ performance, and also cleaning and process validation). QA (quality assurance) designs and audits the whole system, while QC (quality control) tests samples and materials. Regulators such as the US FDA, EMA in Europe and CDSCO in India approve products after preclinical work and clinical trials, and inspect plants.",
  why: "A process that is cheap but not compliant cannot be sold, and a compliant one that is too costly cannot compete.",
  history: [
    {"year":"1963","event":"The US issues its first GMP regulations for drugs."},
    {"year":"1982","event":"Recombinant human insulin (Humulin) becomes the first approved recombinant drug."},
    {"year":"2000","event":"ICH finalises the Q7 guideline on GMP for active pharmaceutical ingredients."},
  ],
  now: "Companies use single-use equipment, continuous processing and quality by design to cut cost while meeting GMP.",
  how: [
    "List all costs: capital (equipment, building, installation) and operating (media, utilities, labour, consumables, quality control).",
    "Calculate output per batch = working volume x titre x overall downstream yield, then cost per gram = batch operating cost / output.",
    "Compute payback = capital / annual net cash flow, and ROI = annual profit / capital x 100.",
    "Run GMP: write SOPs, record every step in batch records, validate equipment and process (IQ, OQ, PQ), and clean between batches.",
    "Worked example: a 1000 L batch at titre 5 g per L with overall downstream yield 60 percent gives 1000 x 5 x 0.6 = 3000 g. If batch operating cost is 6000 units, cost = 6000 / 3000 = 2 units per g. If capital is 1200000 units and net cash flow is 300000 per year, payback = 1200000 / 300000 = 4 years and ROI = 25 percent.",
  ],
  production: [
    {"title":"Cost reduction","text":"Raising titre from 5 to 10 g per L doubles output from the same plant and halves unit cost for the same running cost."},
    {"title":"Quality system","text":"Every drug batch has a batch record, QC release test and QA approval before sale."},
    {"title":"Regulatory filing","text":"Clinical phases I to III lead to approval (NDA or BLA) and then regular inspections."},
  ],
  keyPoints: [
    "Capital cost = one-time; operating cost = running; downstream is often over half of manufacturing cost.",
    "Titre = g per L; productivity = g per L per h; yield = fraction recovered; cost per g = total cost / grams made.",
    "Payback = capital / annual net cash flow; ROI = annual profit / capital x 100.",
    "GMP covers premises, people, SOPs, records, equipment and materials; validation = IQ, OQ, PQ.",
    "QA = system and audit; QC = testing of samples; regulators: FDA, EMA, CDSCO.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Capital cost", '#3B82F6', "Money spent once.", "Equipment, building, install.", "1200000 units plant.", "Include working capital."),
      node('n1', 170, 20, 130, 60, "Operating cost", '#EF4444', "Running money.", "Media, utilities, labour, resins.", "6000 units per batch.", "Downstream is large."),
      node('n2', 20, 110, 130, 60, "Titre and yield", '#F59E0B', "Output per batch.", "Volume x titre x yield.", "3000 g per batch.", "Give the formula."),
      node('n3', 170, 110, 130, 60, "Payback and ROI", '#10B981', "Return on the investment.", "Capital / yearly cash flow.", "4 years; 25 percent.", "Show the sums."),
      node('n4', 20, 200, 130, 60, "GMP and validation", '#8B5CF6', "Rules for safe production.", "SOPs, records; IQ, OQ, PQ.", "Batch record for insulin.", "Expand IQ OQ PQ."),
      node('n5', 170, 200, 130, 60, "QA, QC, regulators", '#3B82F6', "System versus testing.", "Audits; sample tests; approvals.", "FDA, EMA, CDSCO.", "Give one-line difference."),
    ],
    edges: [],
    steps: [
      { title: "Capital cost", text: "Money spent once. Equipment, building, install.", highlight: ['n0'] },
      { title: "Operating cost", text: "Running money. Media, utilities, labour, resins.", highlight: ['n1'] },
      { title: "Titre and yield", text: "Output per batch. Volume x titre x yield.", highlight: ['n2'] },
      { title: "Payback and ROI", text: "Return on the investment. Capital / yearly cash flow.", highlight: ['n3'] },
      { title: "GMP and validation", text: "Rules for safe production. SOPs, records; IQ, OQ, PQ.", highlight: ['n4'] },
      { title: "QA, QC, regulators", text: "System versus testing. Audits; sample tests; approvals.", highlight: ['n5'] },
    ],
  },
};
