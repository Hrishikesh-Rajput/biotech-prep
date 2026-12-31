import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-suspension-metabolites",
  title: "Cell Suspension Cultures, Bioreactors, Secondary Metabolites (Shikonin, Taxol) and Hairy Roots",
  summary: "Growing plant cells in liquid, scaling up in bioreactors and producing valuable compounds such as shikonin and taxol.",
  what: "A cell suspension culture is made by placing friable callus in liquid medium and shaking it (about 100 to 120 rpm) so that single cells and small clumps grow. It is subcultured every one to two weeks, and growth follows a batch curve with lag, exponential, stationary and decline phases. Growth is measured as fresh weight, dry weight, packed cell volume or cell counts. For large scale, plant cells are grown in bioreactors such as stirred tank, airlift and bubble column types; plant cells are large and shear sensitive, so gentle mixing is needed. Secondary metabolites such as alkaloids, terpenoids and pigments are not needed for basic growth but are medically or commercially valuable. Yield is raised by selecting high-producing cell lines, optimising medium, elicitors (methyl jasmonate, yeast extract), precursor feeding, immobilisation of cells in alginate and two-stage culture (growth medium, then production medium). Shikonin, a red naphthoquinone dye and medicine from Lithospermum erythrorhizon, was the first plant cell culture product made commercially (Mitsui, Japan, 1983). Taxol (paclitaxel), an anticancer drug found in Taxus bark, is now made by plant cell fermentation of Taxus cells. Hairy roots arise when Agrobacterium rhizogenes transfers T-DNA from its Ri plasmid, including rol genes, into a plant. They grow fast on hormone-free medium and are genetically stable, making them good producers of root metabolites such as tropane alkaloids.",
  why: "Culture gives a controlled, season-independent supply of costly plant compounds without harvesting wild plants.",
  history: [
    {"year":"1971","event":"Wani and Wall publish the structure of taxol from Taxus brevifolia bark."},
    {"year":"1983","event":"Shikonin from Lithospermum cell cultures becomes the first commercial plant cell culture product."},
    {"year":"1992","event":"Paclitaxel (taxol) is approved by the US FDA for ovarian cancer."},
  ],
  now: "Taxol is made today by plant cell fermentation, and hairy root and cell cultures are used for research on other metabolites.",
  how: [
    "Place friable callus into liquid medium in flasks and shake at about 100 to 120 rpm.",
    "Subculture every 1 to 2 weeks and monitor growth by fresh weight, dry weight or packed cell volume.",
    "Select a high-yielding cell line and scale up in an airlift or stirred tank bioreactor with gentle mixing.",
    "Raise yield with elicitors (methyl jasmonate), precursor feeding or a two-stage medium.",
    "For hairy roots: infect explants with Agrobacterium rhizogenes, cut the roots that emerge, and culture them on hormone-free medium after killing the bacteria with antibiotics.",
    "Harvest cells or roots, extract and purify the metabolite (for example shikonin or paclitaxel).",
  ],
  production: [
    {"title":"Shikonin","text":"Red dye and medicine from Lithospermum erythrorhizon cultures, produced commercially in Japan."},
    {"title":"Taxol (paclitaxel)","text":"Anticancer drug from Taxus, now made by plant cell fermentation to protect the slow-growing tree."},
    {"title":"Hairy root products","text":"Tropane alkaloids such as scopolamine and hyoscyamine from Atropa, Datura and Hyoscyamus roots."},
  ],
  keyPoints: [
    "Suspension culture: friable callus in liquid, shaken at about 100 to 120 rpm, subcultured every 1 to 2 weeks.",
    "Bioreactors for plant cells are low shear: airlift, stirred tank, bubble column.",
    "Elicitors (methyl jasmonate, yeast extract) trigger secondary metabolite production; precursor feeding adds raw material.",
    "Hairy roots: A. rhizogenes, Ri plasmid, rol genes; fast, hormone-free, stable.",
    "Shikonin from Lithospermum erythrorhizon; taxol from Taxus brevifolia; both made in culture.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Friable callus", '#3B82F6', "Source of loose cells.", "Grow callus on auxin-rich agar medium.", "Lithospermum callus.", "Callus must be friable."),
      node('n1', 50, 74, 220, 40, "Liquid suspension", '#EF4444', "Single cells and clumps in liquid medium.", "Shake at about 100 to 120 rpm; subculture every 1 to 2 weeks.", "Flask on orbital shaker.", "Draw growth curve phases."),
      node('n2', 50, 138, 220, 40, "Bioreactor scale-up", '#F59E0B', "Large-volume culture for production.", "Airlift or stirred tank with gentle mixing to avoid shear.", "Taxus cell fermentation.", "Why shear matters."),
      node('n3', 50, 202, 220, 40, "Elicitation and feeding", '#10B981', "Increase secondary metabolite yield.", "Add methyl jasmonate or precursors; use two-stage medium.", "Higher shikonin.", "Define an elicitor."),
      node('n4', 50, 266, 220, 40, "Hairy roots", '#8B5CF6', "Fast-growing transformed roots.", "A. rhizogenes T-DNA from Ri plasmid; rol genes; hormone-free medium.", "Scopolamine from Datura.", "Name the plasmid and bacterium."),
      node('n5', 50, 330, 220, 40, "Product recovery", '#3B82F6', "Extract and purify the compound.", "Harvest biomass, solvent extraction, chromatography.", "Paclitaxel or shikonin.", "Metabolites may be inside cells or in medium."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Friable callus", text: "Source of loose cells. Grow callus on auxin-rich agar medium.", highlight: ['n0'] },
      { title: "Liquid suspension", text: "Single cells and clumps in liquid medium. Shake at about 100 to 120 rpm; subculture every 1 to 2 weeks.", highlight: ['n1'] },
      { title: "Bioreactor scale-up", text: "Large-volume culture for production. Airlift or stirred tank with gentle mixing to avoid shear.", highlight: ['n2'] },
      { title: "Elicitation and feeding", text: "Increase secondary metabolite yield. Add methyl jasmonate or precursors; use two-stage medium.", highlight: ['n3'] },
      { title: "Hairy roots", text: "Fast-growing transformed roots. A. rhizogenes T-DNA from Ri plasmid; rol genes; hormone-free medium.", highlight: ['n4'] },
      { title: "Product recovery", text: "Extract and purify the compound. Harvest biomass, solvent extraction, chromatography.", highlight: ['n5'] },
    ],
  },
};
