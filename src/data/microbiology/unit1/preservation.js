import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-preservation",
  title: "Preservation and Culture Collections",
  summary: "Slants, mineral oil, soil, lyophilization, cryopreservation and culture collections.",
  what: "Preservation means keeping a culture alive, pure and genetically unchanged, with its productivity intact, for a long time. A culture that is sub-cultured again and again can mutate, get contaminated or lose plasmids, so good methods lower metabolism by cold, dryness or lack of oxygen. A slant is stored at 4 degrees C and transferred every few weeks for bacteria or months for fungi; it is cheap but short-term. In mineral oil preservation a grown slant is covered with sterile liquid paraffin about 1 cm above the agar, which cuts drying and oxygen so cultures last for years. Soil culture keeps spores of Bacillus, Streptomyces and fungi on sterile soil or sand for years. Lyophilization freeze-dries cells with a protectant such as skim milk, removes ice by sublimation under vacuum and seals ampoules, giving storage for 10 to 30 years or more. Cryopreservation stores cells with 10 percent glycerol or DMSO in liquid nitrogen at minus 196 degrees C, where metabolism stops, and suits almost all organisms. Culture collections such as ATCC, NRRL, DSMZ, MTCC and NCIM keep, authenticate and supply strains, and patent strains are deposited under the Budapest Treaty.",
  why: "A lost or degenerated production strain can cost years of work.",
  history: [
    {"year":"1890s","event":"Frantisek Kral sets up the first culture collection in Prague."},
    {"year":"1911","event":"Lyophilization is first used to preserve microbial cultures."},
    {"year":"1960s","event":"Liquid nitrogen storage becomes common for valuable strains."},
  ],
  now: "Most collections keep a master stock in liquid nitrogen and a freeze-dried working stock.",
  how: [
    "Slant: grow culture on agar, store at 4 degrees C and transfer regularly.",
    "Mineral oil: cover the grown slant with sterile paraffin oil and store.",
    "Soil culture: mix spores with sterile soil, dry and store.",
    "Lyophilization: suspend cells in protectant, freeze, remove ice by sublimation under vacuum and seal the ampoule.",
    "Cryopreservation: add glycerol or DMSO, cool slowly, store in liquid nitrogen and thaw quickly at 37 degrees C.",
  ],
  production: [
    {"title":"Master and working stocks","text":"Production companies keep a frozen master bank and a smaller working bank."},
    {"title":"Reference cultures","text":"Collections supply authenticated strains for quality control and research."},
    {"title":"Patent deposits","text":"Strains used in patents are deposited with an International Depositary Authority under the Budapest Treaty."},
  ],
  keyPoints: [
    "Aim: keep viability, purity, stability and productivity.",
    "Lyophilization (10 to 30 years) and cryopreservation (decades) are the long-term methods.",
    "Protectants: skim milk for lyophilization; glycerol or DMSO for freezing.",
    "Soil culture suits spore formers; mineral oil covers slants.",
    "MTCC is in Chandigarh; NCIM is in Pune.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Slant at 4 degrees C", '#3B82F6', "Cold slows growth.", "Transfer every few weeks.", "Working cultures.", "Cheapest, shortest storage."),
      node('n1', 50, 74, 220, 40, "Mineral oil", '#EF4444', "Oil cuts drying and oxygen.", "Cover slant with paraffin.", "Fungi and bacteria.", "Months to years."),
      node('n2', 50, 138, 220, 40, "Soil culture", '#F59E0B', "Dry spores stay dormant.", "Mix with sterile soil or sand.", "Bacillus, Streptomyces.", "Spore formers only."),
      node('n3', 50, 202, 220, 40, "Lyophilization", '#10B981', "Freeze-dry under vacuum.", "Skim milk protectant, sublimation, seal.", "Ampoule in post.", "10 to 30 years."),
      node('n4', 50, 266, 220, 40, "Cryopreservation", '#8B5CF6', "Metabolism stops at minus 196 degrees C.", "Glycerol or DMSO, slow cooling.", "Valuable strains.", "Almost all organisms."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Slant at 4 degrees C", text: "Cold slows growth. Transfer every few weeks.", highlight: ['n0'] },
      { title: "Mineral oil", text: "Oil cuts drying and oxygen. Cover slant with paraffin.", highlight: ['n1'] },
      { title: "Soil culture", text: "Dry spores stay dormant. Mix with sterile soil or sand.", highlight: ['n2'] },
      { title: "Lyophilization", text: "Freeze-dry under vacuum. Skim milk protectant, sublimation, seal.", highlight: ['n3'] },
      { title: "Cryopreservation", text: "Metabolism stops at minus 196 degrees C. Glycerol or DMSO, slow cooling.", highlight: ['n4'] },
    ],
  },
};
