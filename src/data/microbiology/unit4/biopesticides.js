import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-biopesticides",
  title: "Biopesticides: Bt and Fungal Agents",
  summary: "Living pest killers such as Bacillus thuringiensis and fungi that infect insects and plant pathogens.",
  what: "Biopesticides are pest-control agents made from living organisms (bacteria, fungi, viruses, nematodes) or their natural products, used to kill or suppress insects, nematodes, weeds and plant diseases. They are usually specific to the pest, biodegradable and safe for people, so they fit integrated pest management (IPM); the limits are slow action and sensitivity to sunlight, temperature and humidity. Bacillus thuringiensis (Bt) is a Gram-positive, spore-forming soil bacterium that makes a parasporal crystal of Cry proteins (delta-endotoxins) during sporulation. Ishiwata first isolated it from diseased silkworms in 1901 and Berliner named it in 1911. Mode of action: a larva eats the spores and crystals, the alkaline midgut (pH 9 to 11) dissolves the crystal, gut proteases cut the protoxin to an active toxin, the toxin binds receptors (cadherin, aminopeptidase-N) on the gut lining and forms pores, the cells swell and burst, the gut is paralysed and the larva dies in 1 to 3 days. Different subspecies have different targets: kurstaki kills caterpillars, israelensis kills mosquito and black-fly larvae, tenebrionis kills beetles. It is harmless to humans because the human gut is acidic and has no matching receptors. The cry gene is also put into crops (Bt cotton with Cry1Ac, approved in India in 2002), with refuges and gene pyramiding to delay resistance. Fungal biopesticides enter through the insect cuticle, not the gut: Beauveria bassiana (white muscardine), Metarhizium anisopliae (green muscardine) and Lecanicillium lecanii; the spore sticks, germinates, forms an appressorium, uses chitinase and protease to enter, grows in the body, kills in 3 to 7 days and sporulates on the dead insect. Trichoderma (T. viride, T. harzianum) protects plants from soil fungi such as Fusarium and Pythium by competition, mycoparasitism, antibiotics and induced plant resistance.",
  why: "They control pests with little harm to people, beneficial insects and the environment, unlike persistent chemical pesticides.",
  history: [
    {"year":"1901","event":"Ishiwata isolates Bacillus thuringiensis from diseased silkworms in Japan."},
    {"year":"1938","event":"Sporeine, the first commercial Bt insecticide, is sold in France."},
    {"year":"2002","event":"Bt cotton (Cry1Ac) is approved for commercial growing in India."},
  ],
  now: "Bt sprays, Bt crops, Beauveria, Metarhizium and Trichoderma products are widely used in organic farming and IPM.",
  how: [
    "Bt: larva eats spores and crystals on the leaf.",
    "The crystal dissolves in the alkaline midgut and proteases cut the protoxin (about 130 kDa) to the active toxin (60 to 70 kDa).",
    "The toxin binds gut receptors, inserts into the membrane and makes pores; ions and water enter and the cells burst.",
    "Gut paralysis, feeding stops, spores and gut bacteria invade the blood and the larva dies in 1 to 3 days.",
    "Fungus: spore on cuticle, germination and appressorium, enzyme and pressure entry, hyphae in the body cavity, death in 3 to 7 days, new spores on the cadaver.",
    "Trichoderma: grows in the root zone, coils round the pathogen hypha, releases chitinase and glucanase and antibiotics, and induces plant resistance; made by solid-state fermentation on bran and carried in talc.",
  ],
  production: [
    {"title":"Crop protection","text":"Bt sprays and Bt cotton, maize and brinjal control bollworms and other caterpillars; Metarhizium controls the coconut rhinoceros beetle."},
    {"title":"Vector control","text":"Bt israelensis is put in water to kill mosquito and black-fly larvae that spread malaria, dengue and river blindness."},
    {"title":"Soil disease control","text":"Trichoderma seed treatment (4 to 10 g per kg seed) protects crops from Fusarium, Pythium and Rhizoctonia; Paecilomyces lilacinus attacks root-knot nematodes."},
  ],
  keyPoints: [
    "Bt = Gram-positive spore former making Cry (delta-endotoxin) crystal; first isolated by Ishiwata 1901, named by Berliner 1911.",
    "Bt mode of action: ingestion, alkaline gut dissolves crystal, protease activates, receptor binding, pores, lysis, death in 1 to 3 days.",
    "Bt is safe for humans: acidic stomach and no receptors; subspecies kurstaki (caterpillars), israelensis (mosquitoes), tenebrionis (beetles).",
    "Fungal agents infect through the cuticle: Beauveria (white muscardine), Metarhizium (green muscardine); spore, appressorium, hyphae, death, sporulation.",
    "Trichoderma controls soil fungi by competition, mycoparasitism, antibiosis and induced resistance; Bt resistance is managed by refuge and pyramiding.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Bt crystal", '#3B82F6', "Parasporal Cry protein crystal made during sporulation.", "Dissolves only at gut pH 9 to 11.", "Bt kurstaki on cotton bollworm.", "Name Cry as delta-endotoxin."),
      node('n1', 50, 74, 220, 40, "Gut activation", '#EF4444', "Protoxin is cut by proteases to active toxin.", "130 kDa to 60 to 70 kDa toxin.", "Larval midgut.", "State where and by what it is activated."),
      node('n2', 50, 138, 220, 40, "Pore formation", '#F59E0B', "Toxin binds receptors and makes pores in gut cells.", "Cadherin or aminopeptidase-N binding, oligomer, pore, lysis.", "Larva stops feeding and dies in 1 to 3 days.", "Draw gut cell with pores."),
      node('n3', 50, 202, 220, 40, "Fungal infection", '#10B981', "Spores enter through the cuticle, not the gut.", "Spore, appressorium, enzymes, hyphae, toxins, death, sporulation.", "Beauveria on aphids, Metarhizium on beetles.", "Say fungi work on sucking pests too."),
      node('n4', 50, 266, 220, 40, "Trichoderma biocontrol", '#8B5CF6', "Fungus that protects plants from soil fungi.", "Competition, mycoparasitism, antibiotics, induced resistance.", "Seed treatment against Fusarium and Pythium.", "List the four mechanisms."),
      node('n5', 50, 330, 220, 40, "Bt crops and resistance", '#3B82F6', "Cry gene expressed inside the plant.", "Refuge crops, pyramided genes, IPM.", "Bt cotton Cry1Ac plus Cry2Ab.", "Mention India 2002 approval."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Bt crystal", text: "Parasporal Cry protein crystal made during sporulation. Dissolves only at gut pH 9 to 11.", highlight: ['n0'] },
      { title: "Gut activation", text: "Protoxin is cut by proteases to active toxin. 130 kDa to 60 to 70 kDa toxin.", highlight: ['n1'] },
      { title: "Pore formation", text: "Toxin binds receptors and makes pores in gut cells. Cadherin or aminopeptidase-N binding, oligomer, pore, lysis.", highlight: ['n2'] },
      { title: "Fungal infection", text: "Spores enter through the cuticle, not the gut. Spore, appressorium, enzymes, hyphae, toxins, death, sporulation.", highlight: ['n3'] },
      { title: "Trichoderma biocontrol", text: "Fungus that protects plants from soil fungi. Competition, mycoparasitism, antibiotics, induced resistance.", highlight: ['n4'] },
      { title: "Bt crops and resistance", text: "Cry gene expressed inside the plant. Refuge crops, pyramided genes, IPM.", highlight: ['n5'] },
    ],
  },
};
