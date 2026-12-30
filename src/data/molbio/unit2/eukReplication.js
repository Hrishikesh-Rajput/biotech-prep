import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-euk-replication",
  title: "Replication in Eukaryotes and Telomeres",
  summary: "Many origins and the end problem.",
  what: "Eukaryotic replication copies several linear chromosomes during the S phase of the cell cycle. It starts from many origins at once so that a large genome can be finished in hours. Linear ends cannot be copied completely by ordinary polymerases, so chromosomes shorten at each division. Telomerase, an enzyme carrying its own RNA template, can rebuild these ends.",
  why: "Telomere length and telomerase are linked to ageing and cancer.",
  history: [
    {"year":"1971","event":"Alexey Olovnikov describes the end replication problem; James Watson also points it out in 1972."},
    {"year":"1985","event":"Greider and Blackburn discover telomerase."},
    {"year":"1990s","event":"Origin recognition and licensing proteins are characterised."},
  ],
  now: "Telomerase is studied as a cancer drug target and in cell line immortalisation.",
  how: [
    "The origin recognition complex marks origins in G1.",
    "MCM helicase is loaded, which licenses each origin to fire once.",
    "Pol alpha starts chains; pol delta works on the lagging and pol epsilon on the leading strand.",
    "FEN1 helps remove primers and ligase I seals.",
    "Telomerase adds TTAGGG repeats in humans.",
  ],
  production: [
    {"title":"Immortalised cells","text":"Adding telomerase lets some cells keep dividing."},
    {"title":"Cancer research","text":"Most tumours reactivate telomerase."},
    {"title":"Antiviral design","text":"Differences from viral polymerases are exploited."},
  ],
  keyPoints: [
    "Many origins, once per cell cycle.",
    "Telomerase is a reverse transcriptase.",
    "Most somatic cells have little telomerase activity.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Licensing", '#3B82F6', "Origins are prepared in G1.", "ORC, Cdc6, Cdt1 load MCM.", "Thousands of origins.", "Prevents re-replication."),
      node('n1', 50, 74, 220, 40, "S phase synthesis", '#EF4444', "DNA is copied.", "Three main polymerases cooperate.", "Replication bubbles.", "Alpha starts, delta and epsilon extend."),
      node('n2', 50, 138, 220, 40, "End problem", '#F59E0B', "The very end is lost.", "The last primer gap cannot be filled.", "Shortening chromosomes.", "Linear DNA only."),
      node('n3', 50, 202, 220, 40, "Telomerase", '#10B981', "Ends are extended.", "Copies its own RNA into DNA.", "Germ and stem cells.", "TERT plus RNA."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Licensing", text: "Origins are prepared in G1. ORC, Cdc6, Cdt1 load MCM.", highlight: ['n0'] },
      { title: "S phase synthesis", text: "DNA is copied. Three main polymerases cooperate.", highlight: ['n1'] },
      { title: "End problem", text: "The very end is lost. The last primer gap cannot be filled.", highlight: ['n2'] },
      { title: "Telomerase", text: "Ends are extended. Copies its own RNA into DNA.", highlight: ['n3'] },
    ],
  },
};
