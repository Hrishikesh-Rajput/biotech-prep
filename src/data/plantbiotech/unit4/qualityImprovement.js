import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-quality-improvement",
  title: "Quality Improvement: Golden Rice, Flavr Savr, Biofortification and Edible Vaccines",
  summary: "Improving nutrition, shelf life and health value of crops with gene technology.",
  what: "Quality improvement changes the food or product value of a crop rather than its yield. Flavr Savr tomato (Calgene) carried an antisense gene against polygalacturonase (PG), the enzyme that softens fruit by breaking pectin, so fruit stayed firm longer; it was approved by the US FDA in 1994 as the first GM food but was withdrawn for commercial and taste reasons. Golden Rice (Potrykus and Beyer) was made to fight vitamin A deficiency: rice endosperm has no beta-carotene, so genes were added for phytoene synthase (psy, from daffodil in the first version and maize in Golden Rice 2) and carotene desaturase crtI (from the bacterium Erwinia uredovora), and the grain turns yellow. The pathway goes from geranylgeranyl diphosphate (GGPP) to phytoene (psy), then to lycopene (crtI), then to beta-carotene (lycopene beta-cyclase), which the body changes to vitamin A. Biofortification raises vitamins and minerals in the edible part by conventional breeding (orange-fleshed sweet potato, iron beans, zinc wheat), agronomic methods, or transgenes (ferritin for iron in rice, the protein-rich AmA1 potato called protato). Edible vaccines are antigens made in plants and eaten as fruit, tuber or leaf; the first plant antigen was hepatitis B surface antigen in tobacco, and LT-B of E. coli was tested in potato. They need no cold chain or needles and give mucosal immunity, but dose control and immune tolerance are problems.",
  why: "Hidden hunger from vitamin and mineral deficiency affects millions of people, and better quality crops treat it through ordinary food.",
  history: [
    {"year":"1994","event":"FDA approves the Flavr Savr tomato, the first commercial GM food."},
    {"year":"2000","event":"Golden Rice reported in Science by Ingo Potrykus and Peter Beyer."},
    {"year":"2005","event":"Golden Rice 2 with maize psy gives much more carotenoid than the first version."},
  ],
  now: "Golden Rice has been approved for food and feed in several countries, and biofortified crops are being promoted for nutrition programmes.",
  how: [
    "Golden Rice: introduce psy and crtI (with a plant lycopene cyclase) by Agrobacterium into rice.",
    "GGPP is changed to phytoene by phytoene synthase in the endosperm.",
    "Bacterial CrtI performs the desaturations that give lycopene.",
    "Lycopene is cyclised to beta-carotene, a provitamin A that gives the golden colour.",
    "Flavr Savr: antisense PG mRNA pairs with the normal mRNA, so little polygalacturonase is made and pectin stays intact.",
    "Edible vaccine: put an antigen gene in a plant, express it in a fruit or tuber, then feed it raw to stimulate mucosal immunity.",
  ],
  production: [
    {"title":"Golden Rice","text":"The grain makes beta-carotene (provitamin A); Golden Rice 2 gave up to 37 micrograms of carotenoid per gram of grain."},
    {"title":"Biofortified crops","text":"Ferritin rice, high-lysine maize, orange sweet potato, and AmA1 protato raise iron, vitamins or protein."},
    {"title":"Edible vaccines","text":"Hepatitis B surface antigen in potato or banana, LT-B or cholera toxin B in potato and rice, aimed at low-cost oral immunisation."},
  ],
  keyPoints: [
    "Flavr Savr tomato: antisense polygalacturonase gene, delayed softening, FDA 1994, first GM food.",
    "Golden Rice: psy plus crtI give beta-carotene in endosperm; GR2 uses maize psy; provitamin A against vitamin A deficiency.",
    "Pathway: GGPP to phytoene (psy), phytoene to lycopene (crtI), lycopene to beta-carotene (cyclase).",
    "Biofortification can be by breeding, agronomy or transgenes; examples are ferritin rice and orange sweet potato.",
    "Edible vaccines: no cold chain, oral, mucosal immunity; issues are dose, tolerance and regulation.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "GGPP", '#3B82F6', "Precursor of carotenoids in the plastid.", "Present in rice endosperm.", "Starting molecule.", "Start the pathway here."),
      node('n1', 50, 74, 220, 40, "Phytoene", '#EF4444', "First carotenoid, a colourless molecule.", "Phytoene synthase (psy).", "Gene from daffodil or maize.", "Name psy."),
      node('n2', 50, 138, 220, 40, "Lycopene", '#F59E0B', "Red carotenoid.", "Carotene desaturase crtI of Erwinia.", "One bacterial enzyme replaces two plant ones.", "Name crtI."),
      node('n3', 50, 202, 220, 40, "Beta-carotene", '#10B981', "Orange provitamin A pigment.", "Lycopene beta-cyclase.", "Golden colour of the grain.", "Say provitamin A."),
      node('n4', 50, 266, 220, 40, "Vitamin A", '#8B5CF6', "Made from beta-carotene in the human gut and liver.", "Beta-carotene is split into retinal.", "Prevents night blindness.", "Link to vitamin A deficiency."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "GGPP", text: "Precursor of carotenoids in the plastid. Present in rice endosperm.", highlight: ['n0'] },
      { title: "Phytoene", text: "First carotenoid, a colourless molecule. Phytoene synthase (psy).", highlight: ['n1'] },
      { title: "Lycopene", text: "Red carotenoid. Carotene desaturase crtI of Erwinia.", highlight: ['n2'] },
      { title: "Beta-carotene", text: "Orange provitamin A pigment. Lycopene beta-cyclase.", highlight: ['n3'] },
      { title: "Vitamin A", text: "Made from beta-carotene in the human gut and liver. Beta-carotene is split into retinal.", highlight: ['n4'] },
    ],
  },
};
