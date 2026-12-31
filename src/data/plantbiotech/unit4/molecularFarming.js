import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-molecular-farming",
  title: "Molecular Farming: Plant-Made Antibodies and Pharmaceuticals",
  summary: "Using plants as low-cost factories for antibodies, vaccines and drugs.",
  what: "Molecular farming (also called pharming or biopharming) means growing transgenic plants to make valuable proteins such as antibodies, vaccines, enzymes and hormones. An antibody made in a plant is called a plantibody; the first was a tobacco IgG made in 1989 (Hiatt and coworkers), and a secretory IgA against Streptococcus mutans (CaroRx) was developed for dental caries. Plants can fold and assemble complex proteins, carry no human pathogens such as viruses and prions, and can be scaled up simply by growing more area. The gene is put in by stable nuclear transformation, by chloroplast transformation (very high yield), or by transient expression: Agrobacterium is infiltrated into leaves of Nicotiana benthamiana or plant viral vectors such as TMV-based systems are used, giving protein in days. Hosts include tobacco, maize and rice seeds (good storage), potato tubers, lettuce, carrot cell suspension, duckweed and moss. Targeting the protein to the ER with a KDEL signal or storing it in seeds raises yield and stability, and glycoengineered plants lacking plant-specific xylose and fucose make human-like glycans. Examples are ZMapp (antibodies for Ebola made in N. benthamiana), taliglucerase alfa (Elelyso for Gaucher disease, made in carrot cells and approved by FDA in 2012) and a plant virus-like-particle COVID vaccine from Medicago. Concerns are gene flow, contamination of the food chain, and the need for downstream purification and GMP rules.",
  why: "Plant systems can make costly biologics at lower cost and larger scale than animal cell culture.",
  history: [
    {"year":"1989","event":"Hiatt, Cafferkey and Bowdish produce functional antibodies in transgenic tobacco."},
    {"year":"1990","event":"Human serum albumin is made in transgenic potato and tobacco."},
    {"year":"2012","event":"FDA approves taliglucerase alfa (Elelyso), the first plant-cell-made human drug."},
  ],
  now: "Plant-made antibodies, enzymes and vaccines are in clinical use or trials, and transient systems can make a candidate protein within days.",
  how: [
    "Choose the protein and optimise its gene for plant codons, with a strong or tissue-specific promoter and a signal such as KDEL.",
    "Transform the plant stably (nuclear or chloroplast) or infiltrate leaves with Agrobacterium for transient expression.",
    "Grow plants, or cell suspension or hairy roots, under contained conditions.",
    "Harvest the tissue, homogenise it and remove debris.",
    "Purify by chromatography (for example Protein A for antibodies) and test purity and activity.",
    "Formulate the product and follow GMP and regulatory approval.",
  ],
  production: [
    {"title":"Plantibodies","text":"Antibodies against tumours, HIV, rabies, Ebola (ZMapp) and dental caries (CaroRx) can be made in plants."},
    {"title":"Enzymes and proteins","text":"Taliglucerase alfa (carrot cells), human serum albumin, aprotinin, trypsin from maize and collagen."},
    {"title":"Vaccines","text":"Hepatitis B surface antigen, LT-B and COVID virus-like particles in plants for injected or oral use."},
  ],
  keyPoints: [
    "Molecular farming: transgenic plants as bioreactors for antibodies (plantibodies), vaccines and drugs.",
    "First plantibody 1989 in tobacco; ZMapp for Ebola in N. benthamiana; Elelyso (taliglucerase alfa) from carrot cells, FDA 2012.",
    "Systems: stable nuclear, chloroplast, transient (agroinfiltration, viral vectors), seeds, cell suspension.",
    "Advantages: low cost, scalable, safe from human pathogens, eukaryotic folding; limits: plant glycans, yield variation, containment.",
    "KDEL signal retains protein in the ER and raises yield; seeds store proteins stably.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Gene design", '#3B82F6', "Pharma gene with promoter and signal.", "Codon optimise; add KDEL or seed promoter.", "Antibody heavy and light chain genes.", "Mention promoter and signal."),
      node('n1', 50, 74, 220, 40, "Plant transformation", '#EF4444', "Gene enters plant cells.", "Stable nuclear or chloroplast, or agroinfiltration.", "N. benthamiana leaf infiltration.", "Say stable versus transient."),
      node('n2', 50, 138, 220, 40, "Production host", '#F59E0B', "Plant grows and makes the protein.", "Leaves, seeds, tubers, cell suspension.", "Carrot cells for taliglucerase.", "Name the host."),
      node('n3', 50, 202, 220, 40, "Harvest and extract", '#10B981', "Break tissue and release protein.", "Homogenise and clarify.", "Leaf extract.", "Say extraction step."),
      node('n4', 50, 266, 220, 40, "Purification", '#8B5CF6', "Protein is purified to drug grade.", "Chromatography and testing.", "Protein A column for IgG.", "Mention GMP."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Gene design", text: "Pharma gene with promoter and signal. Codon optimise; add KDEL or seed promoter.", highlight: ['n0'] },
      { title: "Plant transformation", text: "Gene enters plant cells. Stable nuclear or chloroplast, or agroinfiltration.", highlight: ['n1'] },
      { title: "Production host", text: "Plant grows and makes the protein. Leaves, seeds, tubers, cell suspension.", highlight: ['n2'] },
      { title: "Harvest and extract", text: "Break tissue and release protein. Homogenise and clarify.", highlight: ['n3'] },
      { title: "Purification", text: "Protein is purified to drug grade. Chromatography and testing.", highlight: ['n4'] },
    ],
  },
};
