import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-industrial-microbes",
  title: "Industrial Bacteria, Yeasts, Fungi and Actinomycetes",
  summary: "Desirable traits of industrial microbes and the four main groups with products.",
  what: "An industrial microorganism is a microbe that grows on a large scale on cheap medium and gives a useful product in high amount, safely and every time. Only a few hundred of the millions of microbial species are used. The desirable traits are safety (non-pathogenic, non-toxic, often GRAS meaning generally regarded as safe), fast growth, high yield with few by-products, a cheap medium, genetic stability, a suitable morphology for mixing, tolerance of process conditions and easy product recovery, preferably by secretion. Bacteria are small prokaryotic cells that divide by binary fission and grow fastest; examples are Bacillus subtilis for amylase and proteases, Corynebacterium glutamicum for glutamic acid and lysine, Lactobacillus for lactic acid, Xanthomonas campestris for xanthan gum and E. coli for recombinant insulin. Yeasts are single-celled eukaryotic fungi that multiply by budding; Saccharomyces cerevisiae makes ethanol and bread, and Pichia pastoris makes recombinant proteins. Filamentous fungi or moulds grow as branching hyphae and make acids, enzymes and antibiotics: Aspergillus niger makes citric acid, Penicillium chrysogenum penicillin and Trichoderma reesei cellulases. Actinomycetes are filamentous bacteria with thin hyphae and spores and are the best antibiotic producers: Streptomyces griseus gives streptomycin, Saccharopolyspora erythraea erythromycin and Streptomyces aureofaciens tetracycline.",
  why: "The right organism decides yield, cost and safety of the whole process.",
  history: [
    {"year":"1897","event":"Buchner's yeast extract work shows that yeast enzymes can be used outside the cell."},
    {"year":"1943","event":"Waksman and Schatz discover streptomycin from Streptomyces griseus, starting the actinomycete antibiotic age."},
    {"year":"1982","event":"Recombinant human insulin made in E. coli is approved."},
  ],
  now: "Pichia pastoris, E. coli and Aspergillus strains are standard hosts for recombinant proteins and enzymes.",
  how: [
    "Choose the product wanted, such as an acid, enzyme or antibiotic.",
    "Match it to a group: bacteria for fast growth and amino acids, yeasts for ethanol and proteins, moulds for acids and enzymes, actinomycetes for antibiotics.",
    "Check the desirable traits: GRAS safety, high yield, cheap medium, stable genes and easy recovery.",
    "Check the cell structure: prokaryotic cells have a peptidoglycan wall and no nucleus, yeasts have a nucleus and bud, and moulds and actinomycetes grow as hyphae that thicken the broth.",
    "Select or improve a strain from this group and test it in shake flasks and fermenters.",
  ],
  production: [
    {"title":"Bacteria","text":"Bacillus gives amylase and proteases, Corynebacterium gives amino acids, Xanthomonas gives xanthan gum and Zymomonas gives ethanol."},
    {"title":"Yeasts and moulds","text":"Saccharomyces gives ethanol and bread, Aspergillus niger gives citric acid and Penicillium chrysogenum gives penicillin."},
    {"title":"Actinomycetes","text":"Streptomyces species give streptomycin, tetracycline and avermectin, and Saccharopolyspora gives erythromycin."},
  ],
  keyPoints: [
    "Desirable traits: safe (GRAS), fast, high yield, cheap medium, stable, easy recovery.",
    "Aspergillus niger is the citric acid organism; Corynebacterium glutamicum makes glutamic acid and lysine.",
    "Yeasts bud; bacteria divide by binary fission; moulds and actinomycetes form hyphae.",
    "Actinomycetes, mainly Streptomyces, make most natural antibiotics.",
    "Filamentous growth makes the broth thick and harder to mix and aerate.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Bacteria", '#3B82F6', "Small prokaryotes with peptidoglycan wall.", "Binary fission, fastest growth.", "Bacillus, Corynebacterium, E. coli.", "Amino acids and enzymes."),
      node('n1', 50, 74, 220, 40, "Yeasts", '#EF4444', "Single-cell eukaryotes.", "Reproduce by budding.", "Saccharomyces, Pichia.", "Ethanol and recombinant proteins."),
      node('n2', 50, 138, 220, 40, "Filamentous fungi", '#F59E0B', "Eukaryotes with branching hyphae and spores.", "Hyphal tip growth, spores.", "Aspergillus, Penicillium.", "Acids, enzymes, penicillin."),
      node('n3', 50, 202, 220, 40, "Actinomycetes", '#10B981', "Filamentous bacteria, thin hyphae.", "Spores form on aerial hyphae.", "Streptomyces griseus.", "Antibiotics."),
      node('n4', 50, 266, 220, 40, "Desirable traits", '#8B5CF6', "Features of a good production strain.", "Selected and improved.", "GRAS, high yield, cheap medium.", "List five traits."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Bacteria", text: "Small prokaryotes with peptidoglycan wall. Binary fission, fastest growth.", highlight: ['n0'] },
      { title: "Yeasts", text: "Single-cell eukaryotes. Reproduce by budding.", highlight: ['n1'] },
      { title: "Filamentous fungi", text: "Eukaryotes with branching hyphae and spores. Hyphal tip growth, spores.", highlight: ['n2'] },
      { title: "Actinomycetes", text: "Filamentous bacteria, thin hyphae. Spores form on aerial hyphae.", highlight: ['n3'] },
      { title: "Desirable traits", text: "Features of a good production strain. Selected and improved.", highlight: ['n4'] },
    ],
  },
};
