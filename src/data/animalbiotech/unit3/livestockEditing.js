import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-livestock-editing",
  title: "Transgenic Livestock and Fish, Gene Knock-in and Gene Editing in Animals",
  summary: "Farm animals and fish with new traits made by transgenesis and genome editing.",
  what: "Transgenic livestock are made by pronuclear injection, by SCNT from transfected cells, or by gene editing. Hammer and colleagues (1985) made the first transgenic rabbits, sheep and pigs by microinjection. In pharming, a drug gene is joined to a mammary promoter such as beta-lactoglobulin or beta-casein so the protein is made in milk: antithrombin from transgenic goats (ATryn) was approved in Europe in 2006, C1 inhibitor comes from rabbit milk (Ruconest), and alpha-1 antitrypsin was made in sheep milk. Transgenic cows with the lysostaphin gene resist mastitis, and Enviropigs expressed the phytase gene in saliva to digest plant phosphorus and reduce pollution. In fish, growth hormone genes raise growth: the AquAdvantage salmon carries a Chinook growth hormone gene with an ocean pout antifreeze promoter and grows to market size faster; it was approved by the FDA in 2015 as the first genetically engineered food animal. GloFish zebrafish carry fluorescent protein genes and are sold as pets. Gene knock-in puts a new sequence into a chosen site, for example a human gene at the safe-harbour ROSA26 locus, using homology-directed repair, whereas knock-out disrupts a gene by NHEJ. Gene editing tools are zinc finger nucleases, TALENs and CRISPR-Cas9, which cut DNA at a target and use the cell's own repair. Examples: hornless dairy cattle made by editing the POLLED allele using TALENs (2013), PRRS-virus-resistant pigs with a CD163 edit (2016), and slick-hair heat-tolerant cattle with a PRLR edit. Pigs lacking the GGTA1 gene and with extra human genes are used for xenotransplantation; the first pig heart transplant into a human took place in 2022. Safety, animal welfare, escape of fish and food approval are major concerns, so regulators review each product.",
  why: "Editing and transgenesis give animals with better disease resistance, productivity or drug production much faster than breeding.",
  history: [
    {"year":"1985","event":"Hammer and colleagues produce the first transgenic rabbits, sheep and pigs."},
    {"year":"2006","event":"Antithrombin from the milk of transgenic goats is approved in Europe as the first such drug."},
    {"year":"2015","event":"FDA approves AquAdvantage salmon as the first genetically engineered animal for food."},
  ],
  now: "CRISPR is used to create disease-resistant pigs, hornless and heat-tolerant cattle and organ donor pigs, some of which are already approved for food or medicine.",
  how: [
    "Choose the target trait and design the gene or the guide RNA with homology arms for a knock-in.",
    "Put the construct into zygotes by microinjection, or edit cultured fibroblast cells.",
    "Check edited cells by PCR and sequencing, then use SCNT to make animals from the best cell clone.",
    "Transfer the embryos to surrogates, and screen the offspring for the correct change and for off-target effects.",
    "Breed the founders, test the trait and the safety of milk or meat, and seek approval.",
  ],
  production: [
    {"title":"Pharming","text":"Goats, sheep and rabbits make drugs such as antithrombin and C1 inhibitor in milk, with high yield per animal."},
    {"title":"Disease resistance and productivity","text":"Mastitis-resistant cows, PRRS-resistant pigs and fast-growing salmon or tilapia raise farm output."},
    {"title":"Xenotransplantation and pets","text":"Edited pigs give organs for people, and GloFish show how transgenic fish become products."},
  ],
  keyPoints: [
    "Pharming: drug gene joined to a milk promoter (beta-lactoglobulin, beta-casein) so it is secreted in milk.",
    "AquAdvantage salmon: Chinook growth hormone gene with ocean pout promoter; first approved GE food animal (2015).",
    "Knock-in uses homology-directed repair at a chosen locus; knock-out uses NHEJ; tools are ZFN, TALEN, CRISPR-Cas9.",
    "Examples: hornless cattle (POLLED, TALEN), PRRSV-resistant pigs (CD163), slick-hair cattle (PRLR), GGTA1 pigs.",
    "Concerns: animal welfare, escape of fish, food safety, regulation.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Pharming", '#3B82F6', "Drugs made in milk.", "Milk promoter plus human gene.", "Goat antithrombin, rabbit C1 inhibitor.", "Name animal and product."),
      node('n1', 170, 20, 130, 60, "Disease resistance", '#EF4444', "Edit or add a protective gene.", "Lysostaphin in cow milk, CD163 edit in pig.", "Mastitis, PRRS.", "Link the gene to the trait."),
      node('n2', 20, 110, 130, 60, "Growth in fish", '#F59E0B', "Faster growing fish.", "Growth hormone gene with strong promoter.", "AquAdvantage salmon, GH tilapia.", "Mention the FDA approval."),
      node('n3', 170, 110, 130, 60, "Hornless cattle", '#10B981', "Remove need to dehorn.", "TALEN or CRISPR edit of the POLLED allele.", "Polled Holstein.", "Welfare benefit."),
      node('n4', 20, 200, 130, 60, "Organ pigs", '#8B5CF6', "Pigs as organ donors.", "GGTA1 knock-out plus human genes.", "Pig heart transplant 2022.", "Called xenotransplantation."),
      node('n5', 170, 200, 130, 60, "GloFish", '#3B82F6', "Fluorescent pet fish.", "Fluorescent protein gene in zebrafish.", "Red and green zebrafish.", "Example of a transgenic product."),
    ],
    edges: [],
    steps: [
      { title: "Pharming", text: "Drugs made in milk. Milk promoter plus human gene.", highlight: ['n0'] },
      { title: "Disease resistance", text: "Edit or add a protective gene. Lysostaphin in cow milk, CD163 edit in pig.", highlight: ['n1'] },
      { title: "Growth in fish", text: "Faster growing fish. Growth hormone gene with strong promoter.", highlight: ['n2'] },
      { title: "Hornless cattle", text: "Remove need to dehorn. TALEN or CRISPR edit of the POLLED allele.", highlight: ['n3'] },
      { title: "Organ pigs", text: "Pigs as organ donors. GGTA1 knock-out plus human genes.", highlight: ['n4'] },
      { title: "GloFish", text: "Fluorescent pet fish. Fluorescent protein gene in zebrafish.", highlight: ['n5'] },
    ],
  },
};
