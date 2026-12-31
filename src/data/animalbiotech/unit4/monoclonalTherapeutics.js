import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-monoclonal-therapeutics",
  title: "Monoclonal Antibodies and Therapeutic Proteins from CHO Cells",
  summary: "Making antibody drugs and human-like proteins in Chinese hamster ovary cells.",
  what: "Many modern drugs are large proteins that need correct folding and sugar chains (glycosylation) to work, and bacteria cannot add these properly. Chinese hamster ovary (CHO) cells are the main host for such drugs because they grow well in suspension in serum-free medium, give high yields and add human-compatible glycosylation. They are also considered safe because most human viruses do not grow in them. Products include monoclonal antibodies, erythropoietin, tissue plasminogen activator (tPA) and clotting factors. The gene is put into CHO cells, and a high-producing clone is selected. A common system uses DHFR-deficient CHO cells with methotrexate, which makes the cells copy the gene many times and raises the yield. The chosen clone is expanded through a seed train into a production bioreactor, usually run as fed-batch for about two weeks. The antibody is captured from the harvest on a Protein A column and then polished and filtered.",
  why: "CHO cells make complex human-like drugs at large scale with an established safety record.",
  history: [
    {"year":"1957","event":"Theodore Puck isolates the CHO cell line from a Chinese hamster ovary."},
    {"year":"1975","event":"Kohler and Milstein make monoclonal antibodies by hybridoma technology."},
    {"year":"1987","event":"Recombinant tPA from CHO cells is approved as the first such drug."},
  ],
  now: "Most monoclonal antibody drugs on the market are made in CHO cells.",
  how: [
    "Insert the gene with a vector into CHO cells, often DHFR-deficient cells.",
    "Select stable clones, apply methotrexate to amplify the gene, and pick the best clone by titre.",
    "Build a cell bank and expand the cells in a seed train of flasks and small bioreactors.",
    "Run the production bioreactor in fed-batch mode with feeds of nutrients, controlling pH, oxygen and temperature.",
    "Harvest by centrifugation and filtration, then capture on Protein A and remove viruses by low pH and filtration.",
    "Polish by further chromatography, then formulate, fill and test.",
  ],
  production: [
    {"title":"Cancer antibodies","text":"Trastuzumab for HER2 breast cancer is made in CHO cells."},
    {"title":"Anaemia drug","text":"Erythropoietin from CHO cells treats anaemia in kidney disease."},
    {"title":"Clot buster","text":"tPA from CHO cells dissolves clots in stroke and heart attack."},
  ],
  keyPoints: [
    "CHO cells grow in suspension and add human-like glycosylation.",
    "DHFR-deficient CHO plus methotrexate gives gene amplification and higher yield.",
    "Fed-batch culture is the common production mode for antibodies.",
    "Protein A chromatography is the capture step for antibodies.",
    "Mouse NS0 and SP2/0 cells can add non-human sugars, which is a reason to prefer CHO.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Gene and vector", '#3B82F6', "Gene for the drug is cloned.", "Vector with a selection marker.", "Antibody heavy and light chain genes.", "Both chains must be made."),
      node('n1', 50, 74, 220, 40, "Transfect and select", '#EF4444', "Gene enters CHO cells.", "Selection and methotrexate amplification.", "DHFR-deficient CHO.", "Pick clones with high titre."),
      node('n2', 50, 138, 220, 40, "Cell bank", '#F59E0B', "Frozen stock of the best clone.", "Master and working banks.", "Liquid nitrogen vials.", "Ensures batch-to-batch sameness."),
      node('n3', 50, 202, 220, 40, "Seed train", '#10B981', "Cells grown in steps to a large volume.", "Flask to small then large bioreactors.", "Suspension culture.", "Each step is about a ten-fold scale up."),
      node('n4', 50, 266, 220, 40, "Production bioreactor", '#8B5CF6', "Cells make the protein.", "Fed-batch with controlled pH and oxygen.", "Run for about two weeks.", "Product is secreted into the medium."),
      node('n5', 50, 330, 220, 40, "Purify and formulate", '#3B82F6', "Pure drug is prepared.", "Protein A, virus removal, polishing, fill.", "Final antibody vial.", "Quality control before release."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Gene and vector", text: "Gene for the drug is cloned. Vector with a selection marker.", highlight: ['n0'] },
      { title: "Transfect and select", text: "Gene enters CHO cells. Selection and methotrexate amplification.", highlight: ['n1'] },
      { title: "Cell bank", text: "Frozen stock of the best clone. Master and working banks.", highlight: ['n2'] },
      { title: "Seed train", text: "Cells grown in steps to a large volume. Flask to small then large bioreactors.", highlight: ['n3'] },
      { title: "Production bioreactor", text: "Cells make the protein. Fed-batch with controlled pH and oxygen.", highlight: ['n4'] },
      { title: "Purify and formulate", text: "Pure drug is prepared. Protein A, virus removal, polishing, fill.", highlight: ['n5'] },
    ],
  },
};
