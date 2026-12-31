import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-micropropagation",
  title: "Micropropagation: Stages 0 to IV, Meristem Culture and Virus-Free Plants",
  summary: "Rapid clonal multiplication of plants in vitro through five stages, and how meristem culture gives virus-free stock.",
  what: "Micropropagation is the rapid clonal multiplication of plants from very small parts (explants) grown in sterile culture. All plants made from one mother plant are genetically identical and are called a clone or mericlones. Murashige (1974) described the work in stages. Stage 0 is preparation of the mother plant (healthy, disease-free, grown under clean conditions so the explant has few microbes). Stage I is establishment: a shoot tip, axillary bud or meristem is surface sterilised and placed on medium. Stage II is multiplication: a cytokinin such as BAP or kinetin makes axillary buds grow into many shoots, which are cut and subcultured again and again. Stage III is elongation and rooting: shoots go to a medium with an auxin such as IBA or NAA (often at half-strength salts). Stage IV is acclimatisation (hardening): plantlets are moved to sterile soil or peat in high humidity and slowly exposed to normal air, because in vitro leaves have poor wax and weak stomata. The three routes of shoot multiplication are axillary bud proliferation (most true to type), adventitious shoots and somatic embryogenesis. Meristem culture uses only the apical dome (about 0.1 to 0.5 mm with one or two leaf primordia). Viruses are usually absent or very low there because the dome has no vascular connection, cells divide fast and there is high auxin, so meristem culture combined with heat treatment gives virus-free plants. The multiplication is exponential and follows N = x^n.",
  why: "Micropropagation makes thousands of uniform, disease-free plants in a small space in all seasons from one parent.",
  history: [
    {"year":"1952","event":"Morel and Martin regenerate virus-free dahlia plants from meristem tips."},
    {"year":"1960","event":"Morel multiplies orchid (Cymbidium) by meristem culture, starting the orchid industry."},
    {"year":"1974","event":"Murashige describes the stages of micropropagation."},
  ],
  now: "Banana, potato, sugarcane, orchids, strawberry and ornamentals are mass produced by tissue culture companies, and virus indexing is a routine part of seed potato programmes.",
  how: [
    "Stage 0: select a healthy mother plant and grow it clean for some weeks; this lowers contamination.",
    "Stage I: sterilise the shoot tip or meristem and culture it on MS medium to get a clean, growing culture.",
    "Stage II: place on cytokinin-rich medium; axillary shoots multiply; subculture every 3 to 4 weeks. Formula: number of plants N = x^n, where x is the multiplication rate per subculture and n is the number of subcultures. Example: rate 4 and 5 subcultures give 4^5 = 1,024 shoots.",
    "Stage III: move shoots to auxin medium (IBA or NAA) to make roots; shoots also elongate.",
    "Stage IV: wash off agar, plant in sterile mix, keep under high humidity and shade, then reduce humidity over 2 to 3 weeks.",
    "For virus-free stock: give heat treatment (about 35 to 40 degrees C for some weeks), cut a 0.1 to 0.5 mm meristem, regenerate it and test with ELISA or PCR (virus indexing).",
  ],
  production: [
    {"title":"Mass propagation","text":"Banana, orchids, potato minitubers and ornamentals are produced in millions with uniform quality."},
    {"title":"Virus-free planting material","text":"Meristem culture cleans potato, sugarcane, banana and citrus stock of viruses; it does not give resistance, and plants can be infected again."},
    {"title":"Germplasm exchange","text":"Small, clean in vitro plantlets can be moved between countries with less quarantine risk."},
  ],
  keyPoints: [
    "Stages: 0 mother plant, I establishment, II multiplication, III rooting, IV hardening.",
    "Cytokinin gives shoot multiplication; auxin gives rooting; a high cytokinin to auxin ratio favours shoots.",
    "Meristem tip is 0.1 to 0.5 mm; virus-free plants arise because the dome has no vascular tissue; thermotherapy and virus indexing help.",
    "Multiplication formula N = x^n (x = rate, n = subcultures); 4^5 = 1,024.",
    "Axillary bud proliferation gives the most genetically stable clones; callus routes risk somaclonal variation.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Stage 0: Mother plant", '#3B82F6', "Choose a healthy, true-to-type parent and prepare it.", "Grow clean in a greenhouse; spray fungicide; sometimes thermotherapy.", "Potato or banana sucker.", "Say why stage 0 is needed (less contamination)."),
      node('n1', 50, 74, 220, 40, "Stage I: Establishment", '#EF4444', "Get a sterile, living explant growing.", "Surface sterilise; culture shoot tip or meristem on MS medium.", "Banana shoot tip.", "Name the explants (shoot tip, node, meristem)."),
      node('n2', 50, 138, 220, 40, "Stage II: Multiplication", '#F59E0B', "Make many shoots from each explant.", "High cytokinin (BAP or kinetin); subculture every 3 to 4 weeks.", "Rate 4, 5 subcultures give 1,024 shoots.", "Write N = x^n with an example."),
      node('n3', 50, 202, 220, 40, "Stage III: Rooting", '#10B981', "Make roots on the shoots.", "Transfer to auxin (IBA or NAA) medium, often half-strength MS.", "Rooted banana plantlets.", "Which hormone for roots?"),
      node('n4', 50, 266, 220, 40, "Stage IV: Acclimatisation", '#8B5CF6', "Harden plantlets for the field.", "Sterile soil or peat, high humidity, shade, then gradual exposure.", "Greenhouse tunnel.", "Why hardening is needed (weak cuticle and stomata)."),
      node('n5', 50, 330, 220, 40, "Virus-free by meristem", '#3B82F6', "Remove viruses from stock.", "Thermotherapy, then cut 0.1 to 0.5 mm dome and index by ELISA or PCR.", "Virus-free potato, Morel dahlia.", "Explain why meristem is virus-free."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Stage 0: Mother plant", text: "Choose a healthy, true-to-type parent and prepare it. Grow clean in a greenhouse; spray fungicide; sometimes thermotherapy.", highlight: ['n0'] },
      { title: "Stage I: Establishment", text: "Get a sterile, living explant growing. Surface sterilise; culture shoot tip or meristem on MS medium.", highlight: ['n1'] },
      { title: "Stage II: Multiplication", text: "Make many shoots from each explant. High cytokinin (BAP or kinetin); subculture every 3 to 4 weeks.", highlight: ['n2'] },
      { title: "Stage III: Rooting", text: "Make roots on the shoots. Transfer to auxin (IBA or NAA) medium, often half-strength MS.", highlight: ['n3'] },
      { title: "Stage IV: Acclimatisation", text: "Harden plantlets for the field. Sterile soil or peat, high humidity, shade, then gradual exposure.", highlight: ['n4'] },
      { title: "Virus-free by meristem", text: "Remove viruses from stock. Thermotherapy, then cut 0.1 to 0.5 mm dome and index by ELISA or PCR.", highlight: ['n5'] },
    ],
  },
};
