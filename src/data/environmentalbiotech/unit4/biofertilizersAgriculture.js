import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-biofertilizers-agriculture",
  title: "Biofertilizers, Biopesticides, Sustainable Agriculture and GM Crops",
  summary: "Living inputs that cut chemicals in farming.",
  what: "Biofertilizers are living microbes that add or mobilise nutrients for crops, and they link directly to the nitrogen cycle. Rhizobium in legume nodules, free living Azotobacter, associative Azospirillum, Frankia in actinorhizal trees and cyanobacteria such as Anabaena in Azolla and rice fields fix atmospheric nitrogen; phosphate solubilising Bacillus and Pseudomonas and mycorrhizal fungi improve phosphorus uptake. Using them lowers the use of urea and other chemical fertilisers whose run off causes eutrophication, nitrate in groundwater and nitrous oxide emission. Biopesticides are living agents or natural products that control pests: Bacillus thuringiensis (Bt) toxin proteins, nuclear polyhedrosis viruses, fungi like Beauveria, Metarhizium and Trichoderma, and neem products. Sustainable agriculture combines these with crop rotation, green manure, compost, vermicompost and integrated pest management (IPM) so that soil health and biodiversity are kept. GM crops such as Bt cotton, approved in India in 2002, carry cry genes and need less insecticide. Environmental concerns include gene flow to wild relatives, harm to non target insects, pest resistance and loss of diversity, so the crops are managed with refuges and regulated biosafety testing.",
  why: "Farming must feed people without polluting water, soil and air.",
  history: [
    {"year":"1888","event":"Beijerinck isolates root nodule bacteria later named Rhizobium."},
    {"year":"1901","event":"Ishiwata discovers Bacillus thuringiensis in sick silkworms."},
    {"year":"2002","event":"India approves Bt cotton for commercial cultivation."},
  ],
  now: "India promotes biofertilizers, biocontrol and natural farming to reduce fertiliser subsidy and chemical load.",
  how: [
    "Nitrogen cycle link: N2 fixation by microbes gives NH3, nitrification gives nitrate, plants take up N, denitrification returns N2.",
    "Select efficient strains and grow them in a fermenter, then mix with a carrier such as lignite or peat for seed or soil use.",
    "Apply as seed coating, root dip or soil mixing; Azolla is grown in rice fields as green manure.",
    "Biopesticide: spores and crystals of Bt are sprayed; the insect gut converts the protoxin to active toxin that makes pores in the midgut and kills the larva.",
    "In IPM, monitor pest numbers, use biocontrol first and apply chemicals only above a set threshold.",
  ],
  production: [
    {"title":"Legume crops","text":"Rhizobium seed treatment supplies nitrogen to pulses and soybean."},
    {"title":"Rice fields","text":"Blue green algae and Azolla add nitrogen to paddy."},
    {"title":"Pest control","text":"Bt sprays and Trichoderma protect vegetable crops without residue."},
  ],
  keyPoints: [
    "Rhizobium fixes nitrogen only in legume root nodules (leghaemoglobin protects nitrogenase).",
    "Azolla with Anabaena azollae is used as a green manure in paddy.",
    "Bt crystal proteins (cry) are specific to insect groups and harmless to mammals.",
    "Chemical fertiliser run off causes eutrophication and blue baby syndrome from nitrate.",
    "Concerns about GM crops are gene flow, resistance and non target effects; the Genetic Engineering Appraisal Committee (GEAC) regulates them in India.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Nitrogen cycle", '#3B82F6', "Microbial N flow.", "Fixation, nitrification, denitrification.", "Rhizobium, Nitrosomonas.", "Link biofertilizer here."),
      node('n1', 50, 74, 220, 40, "Biofertilizer", '#EF4444', "Living nutrient supplier.", "Carrier based inoculant.", "Azotobacter, VAM.", "Name organism and crop."),
      node('n2', 50, 138, 220, 40, "Biopesticide", '#F59E0B', "Natural pest control.", "Toxin or infection.", "Bt, NPV, Trichoderma.", "Specific to the pest."),
      node('n3', 50, 202, 220, 40, "Sustainable farm", '#10B981', "Whole system approach.", "Rotation, compost, IPM.", "Vermicompost.", "Keeps soil alive."),
      node('n4', 50, 266, 220, 40, "GM crop and risk", '#8B5CF6', "Gene based traits.", "Bt gene in cotton.", "Bt cotton.", "Refuge to delay resistance."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Nitrogen cycle", text: "Microbial N flow. Fixation, nitrification, denitrification.", highlight: ['n0'] },
      { title: "Biofertilizer", text: "Living nutrient supplier. Carrier based inoculant.", highlight: ['n1'] },
      { title: "Biopesticide", text: "Natural pest control. Toxin or infection.", highlight: ['n2'] },
      { title: "Sustainable farm", text: "Whole system approach. Rotation, compost, IPM.", highlight: ['n3'] },
      { title: "GM crop and risk", text: "Gene based traits. Bt gene in cotton.", highlight: ['n4'] },
    ],
  },
};
