import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-insect-resistance",
  title: "Insect Resistance: Bt Crops, Bt Cotton in India and Resistance Management",
  summary: "How Bt toxin genes protect crops from insects and how pests are kept from becoming resistant.",
  what: "Insect pests such as the cotton bollworm (Helicoverpa armigera) cause huge crop losses and need heavy insecticide spraying. The soil bacterium Bacillus thuringiensis (Bt) forms crystals of Cry (crystal) proteins during sporulation, and each Cry protein kills only certain insect groups: Cry1 and Cry2 act on moths and butterflies (Lepidoptera), Cry3 on beetles (Coleoptera) and Cry4 on flies and mosquitoes (Diptera). The crystal is a protoxin; in the alkaline midgut (pH about 9 to 11) of the larva it dissolves, and gut proteases cut it into an active toxin. The active toxin binds to receptors on midgut cells (cadherin-like proteins, aminopeptidase N, alkaline phosphatase), inserts into the membrane and forms pores. Ions and water leak in, the cells swell and burst, the gut wall breaks, and the larva stops feeding and dies. Humans and other mammals are safe because the gut is acidic and lacks the receptors. Plant breeders cloned cry genes (often modified for plant codon use) under a strong promoter such as CaMV 35S and put them into crops by Agrobacterium. Bt cotton with cry1Ac (Bollgard I, Mahyco-Monsanto) was approved in India in 2002 and Bollgard II with cry1Ac plus cry2Ab in 2006; other insect-control tools are protease inhibitors, lectins, Vip proteins and RNAi. Because pests can evolve resistance, resistance management uses refuges (non-Bt plants near Bt fields), gene pyramiding and integrated pest management.",
  why: "Bt crops cut insecticide use and crop loss, and managing resistance keeps the technology useful for many years.",
  history: [
    {"year":"1901","event":"Shigetane Ishiwata isolates the bacterium later named Bacillus thuringiensis from diseased silkworms."},
    {"year":"1987","event":"First Bt transgenic plants (tobacco and tomato) show insect protection."},
    {"year":"2002","event":"India approves Bt cotton (cry1Ac) for commercial growing; the GEAC clears it in March 2002."},
  ],
  now: "Bt cotton is the only GM crop approved for commercial cultivation in India, and pink bollworm resistance to Cry1Ac now needs pyramids and good refuge practice.",
  how: [
    "Bt spores and crystals are eaten by the larva with the plant tissue.",
    "The alkaline gut dissolves the crystal protoxin and proteases cut it to the active toxin.",
    "The toxin binds receptors on midgut epithelial cells.",
    "Toxin molecules insert and form pores in the membrane.",
    "Cells swell and lyse, the gut is damaged and the larva starves and dies of septicaemia.",
    "Management: plant a refuge of non-Bt crop (about 20 percent of the area, so resistant insects mate with susceptible ones) and use two-gene pyramids.",
  ],
  production: [
    {"title":"Bt cotton","text":"The cry1Ac gene (later with cry2Ab) controls American bollworm, reducing sprays and raising yield; India became a leading cotton producer."},
    {"title":"Bt maize and others","text":"Cry1Ab or Cry3 genes protect maize from corn borer and rootworm; Bt brinjal and Bt rice were developed but not released in India (Bt brinjal had a moratorium in 2010)."},
    {"title":"Other insect-control genes","text":"Cowpea trypsin inhibitor (CpTI), alpha-amylase inhibitors, snowdrop lectin (GNA), Vip3A proteins and RNAi against pest genes give extra protection."},
  ],
  keyPoints: [
    "Cry proteins are protoxins; activated in alkaline insect midgut, bind receptors, form pores and cause cell lysis.",
    "Cry1: moths and butterflies; Cry3: beetles; Cry4: flies and mosquitoes; target specificity comes from receptors.",
    "Bt cotton in India: cry1Ac approved 2002 (Bollgard I), cry1Ac plus cry2Ab (Bollgard II) in 2006; target is bollworm.",
    "Resistance management: high dose plus refuge strategy, gene pyramiding, rotation and integrated pest management.",
    "Mammals are safe because gut is acidic and lacks the receptors; non-target insects are mostly unaffected.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Larva eats Bt plant", '#3B82F6', "Cry protoxin crystal enters the gut with leaf or boll tissue.", "Larva chews the transgenic tissue.", "Bollworm on Bt cotton.", "Say the toxin is made inside the plant cells."),
      node('n1', 50, 74, 220, 40, "Solubilise and activate", '#EF4444', "Alkaline gut dissolves the crystal; proteases cut it to the active toxin.", "pH 9 to 11 and gut proteases.", "Protoxin about 130 kDa becomes active core about 60 kDa.", "Highlight alkaline pH."),
      node('n2', 50, 138, 220, 40, "Receptor binding", '#F59E0B', "Active toxin binds specific receptors on midgut cells.", "Cadherin-like protein, aminopeptidase N, alkaline phosphatase.", "Cry1Ac binds receptors of Helicoverpa.", "Receptors explain specificity."),
      node('n3', 50, 202, 220, 40, "Pore formation", '#10B981', "Toxin inserts in the membrane and forms ion channels.", "Several toxin molecules oligomerise.", "Pores in the brush border membrane.", "Name pore formation."),
      node('n4', 50, 266, 220, 40, "Cell lysis", '#8B5CF6', "Water enters, cells swell and burst, gut wall breaks.", "Osmotic lysis of epithelium.", "Larva stops feeding and dies.", "Result is starvation and septicaemia."),
      node('n5', 50, 330, 220, 40, "Resistance management", '#3B82F6', "Delay resistant pests with refuges and pyramids.", "Refuge of non-Bt plants; two toxins with different receptors.", "Bollgard II has cry1Ac plus cry2Ab.", "Mention refuge and pyramiding."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Larva eats Bt plant", text: "Cry protoxin crystal enters the gut with leaf or boll tissue. Larva chews the transgenic tissue.", highlight: ['n0'] },
      { title: "Solubilise and activate", text: "Alkaline gut dissolves the crystal; proteases cut it to the active toxin. pH 9 to 11 and gut proteases.", highlight: ['n1'] },
      { title: "Receptor binding", text: "Active toxin binds specific receptors on midgut cells. Cadherin-like protein, aminopeptidase N, alkaline phosphatase.", highlight: ['n2'] },
      { title: "Pore formation", text: "Toxin inserts in the membrane and forms ion channels. Several toxin molecules oligomerise.", highlight: ['n3'] },
      { title: "Cell lysis", text: "Water enters, cells swell and burst, gut wall breaks. Osmotic lysis of epithelium.", highlight: ['n4'] },
      { title: "Resistance management", text: "Delay resistant pests with refuges and pyramids. Refuge of non-Bt plants; two toxins with different receptors.", highlight: ['n5'] },
    ],
  },
};
