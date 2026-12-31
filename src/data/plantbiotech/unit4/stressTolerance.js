import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-stress-tolerance",
  title: "Herbicide, Virus, Disease and Stress Tolerance (Drought, Salt)",
  summary: "Gene strategies that make crops tolerate weedkillers, viruses, pathogens and harsh environments.",
  what: "Herbicide tolerance lets farmers spray a weedkiller that kills weeds but not the crop. Glyphosate blocks the enzyme EPSP synthase of the shikimate pathway, so the crop is given a resistant EPSPS gene (CP4 EPSPS from Agrobacterium) as in Roundup Ready crops. Glufosinate (phosphinothricin) blocks glutamine synthetase and ammonia builds up, so the bar gene from Streptomyces hygroscopicus, which makes phosphinothricin acetyltransferase (PAT), detoxifies it. Virus resistance is achieved by coat protein mediated protection (the plant makes the viral coat protein and blocks infection, first shown in tobacco mosaic virus), by RNA interference or post-transcriptional gene silencing of viral genes, and by satellite RNA or antisense RNA; transgenic papaya resistant to papaya ringspot virus saved the Hawaiian papaya industry. Disease tolerance uses genes for chitinase and glucanase (they break fungal cell walls), antimicrobial peptides, and resistance genes such as Xa21 for rice bacterial blight. Drought and salt tolerance strategies include osmolyte genes (proline from P5CS, glycine betaine from codA or betA, trehalose from otsA and otsB), transcription factors such as DREB1A/CBF under a stress-inducible promoter (rd29A), LEA proteins, and ion transporters such as the vacuolar Na+/H+ antiporter NHX1 that stores sodium in the vacuole (salt-tolerant tomato, 1999) and SOS1. Cold shock protein CspB from Bacillus subtilis was used in drought-tolerant maize. Each strategy targets one weak point of the stress or pathogen.",
  why: "Weeds, viruses, fungi, drought and salt cause large yield losses, and gene-based tolerance protects the crop without extra land.",
  history: [
    {"year":"1986","event":"Coat protein mediated virus protection is shown in transgenic tobacco (Powell-Abel and coworkers)."},
    {"year":"1996","event":"Glyphosate-tolerant Roundup Ready soybean is commercialised."},
    {"year":"1999","event":"Tomato overexpressing the NHX1 antiporter grows in salt water (Apse and coworkers)."},
  ],
  now: "Herbicide-tolerant and virus-resistant crops are widely grown, while drought and salt tolerance remain hard because many genes are involved.",
  how: [
    "Herbicide tolerance: put a resistant EPSPS (CP4) or bar gene under a strong promoter so the target enzyme works or the herbicide is detoxified.",
    "Virus resistance: express the viral coat protein or a hairpin RNA; the plant silences or blocks the incoming virus.",
    "Fungal and bacterial disease: add chitinase, glucanase or an R gene such as Xa21 to attack or detect the pathogen.",
    "Drought: add osmolyte genes (proline, glycine betaine, trehalose) or the DREB1A transcription factor driven by rd29A.",
    "Salt: overexpress NHX1 so sodium goes into the vacuole and water is held by the cell.",
    "Test transgenic lines under real or simulated stress and check yield, not only survival.",
  ],
  production: [
    {"title":"Herbicide-tolerant crops","text":"Roundup Ready soybean, maize and cotton with CP4 EPSPS, and Liberty Link crops with bar (glufosinate), allow easy weed control with fewer tillage passes."},
    {"title":"Virus-resistant crops","text":"Rainbow papaya expresses papaya ringspot virus coat protein; virus-resistant squash and potato were also made."},
    {"title":"Stress-tolerant crops","text":"DroughtGard maize with cspB, salt-tolerant tomato with AtNHX1, and rice with trehalose or DREB genes show better growth under stress."},
  ],
  keyPoints: [
    "Glyphosate blocks EPSPS; CP4 EPSPS gives tolerance. Glufosinate blocks glutamine synthetase; bar gene (PAT) gives tolerance.",
    "Virus resistance: coat protein mediated protection, RNAi or gene silencing, satellite RNA and antisense RNA.",
    "Disease genes: chitinase and glucanase (fungal wall breakdown), Xa21 (rice bacterial blight).",
    "Drought: proline, glycine betaine, trehalose, LEA proteins, DREB1A/CBF; salt: NHX1 and SOS1 antiporters.",
    "Stress tolerance is polygenic, so single-gene transgenics give only partial protection.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Herbicide tolerance", '#3B82F6', "Resistant target enzyme or detoxification.", "CP4 EPSPS (glyphosate) or bar gene PAT (glufosinate).", "Roundup Ready soybean.", "Name the enzyme and the gene."),
      node('n1', 50, 74, 220, 40, "Virus resistance", '#EF4444', "Plant blocks or silences the virus.", "Coat protein gene or RNAi hairpin of viral gene.", "Transgenic papaya against PRSV.", "Mention coat protein protection."),
      node('n2', 50, 138, 220, 40, "Disease resistance", '#F59E0B', "Attack fungus or detect bacterium.", "Chitinase, glucanase, Xa21, antimicrobial peptides.", "Rice with Xa21 for bacterial blight.", "Link gene to pathogen type."),
      node('n3', 50, 202, 220, 40, "Drought tolerance", '#10B981', "Protect cells from water loss.", "Osmolytes (proline, betaine, trehalose), DREB1A with rd29A, LEA proteins.", "Maize with cspB.", "Say stress-inducible promoter."),
      node('n4', 50, 266, 220, 40, "Salt tolerance", '#8B5CF6', "Keep sodium away from cytoplasm.", "NHX1 pumps Na+ into vacuole; SOS1 pumps it out.", "Tomato with AtNHX1.", "Name the antiporter."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Herbicide tolerance", text: "Resistant target enzyme or detoxification. CP4 EPSPS (glyphosate) or bar gene PAT (glufosinate).", highlight: ['n0'] },
      { title: "Virus resistance", text: "Plant blocks or silences the virus. Coat protein gene or RNAi hairpin of viral gene.", highlight: ['n1'] },
      { title: "Disease resistance", text: "Attack fungus or detect bacterium. Chitinase, glucanase, Xa21, antimicrobial peptides.", highlight: ['n2'] },
      { title: "Drought tolerance", text: "Protect cells from water loss. Osmolytes (proline, betaine, trehalose), DREB1A with rd29A, LEA proteins.", highlight: ['n3'] },
      { title: "Salt tolerance", text: "Keep sodium away from cytoplasm. NHX1 pumps Na+ into vacuole; SOS1 pumps it out.", highlight: ['n4'] },
    ],
  },
};
