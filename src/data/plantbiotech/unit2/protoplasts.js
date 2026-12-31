import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-protoplasts",
  title: "Protoplast Isolation, Culture and Fusion, Somatic Hybrids and Cybrids",
  summary: "Plant cells without walls, how to isolate, culture and fuse them to make hybrids that sexual crosses cannot give.",
  what: "A protoplast is a plant cell with its cell wall removed, so only the plasma membrane surrounds the cytoplasm. Protoplasts are isolated by enzymes: cellulase and hemicellulase break cellulose and hemicellulose, and pectinase (macerozyme) breaks the middle lamella. The enzymes work in an osmoticum such as 0.4 to 0.6 M mannitol or sorbitol, which stops the naked protoplasts from bursting. Mesophyll cells of leaves, callus or suspension cells are common sources. Protoplasts are purified by sieving and by centrifugation, and viability is checked with fluorescein diacetate (FDA, living cells fluoresce green) and wall regeneration with Calcofluor white. In culture the protoplast makes a new wall within a day or two, divides and forms callus that can regenerate a plant. Protoplast fusion joins two protoplasts, using polyethylene glycol (PEG, with high pH and high calcium) or electrofusion (an AC field lines cells up as pearl chains, then a short DC pulse fuses them). Fusion gives a heterokaryon with two nuclei; if the nuclei fuse it gives a somatic hybrid with both genomes. A cybrid (cytoplasmic hybrid) has the nucleus of one parent but cytoplasm (chloroplasts or mitochondria) of the other, or a mix. Cybrids are used to move traits like cytoplasmic male sterility.",
  why: "Fusion overcomes sexual incompatibility, so distant species can be combined and organelle traits can be moved.",
  history: [
    {"year":"1960","event":"Cocking isolates protoplasts from tomato roots using fungal cellulase."},
    {"year":"1972","event":"Carlson and co-workers make the first somatic hybrid plant, Nicotiana glauca with N. langsdorffii."},
    {"year":"1978","event":"Melchers and co-workers produce the potato plus tomato somatic hybrid (pomato)."},
  ],
  now: "Protoplasts are used for direct gene transfer, transient gene expression assays and genome editing, and some somatic hybrids and cybrids are used in citrus and Brassica breeding.",
  how: [
    "Prepare leaf or callus tissue; peel the lower epidermis of leaves and cut into small pieces.",
    "Incubate in cellulase and pectinase (macerozyme) with 0.4 to 0.6 M mannitol for several hours in the dark with gentle shaking.",
    "Filter through a sieve, centrifuge and wash to purify protoplasts; test viability with FDA.",
    "Mix protoplasts of two parents and add PEG (or give an electric pulse); wash gradually to release the fused cells.",
    "Culture in liquid or agarose droplets at about 10^4 to 10^5 protoplasts per mL; the wall forms, cells divide and callus grows.",
    "Select hybrids (for example by complementation or markers), regenerate shoots and confirm hybrid nature by chromosomes, isozymes or DNA markers.",
  ],
  production: [
    {"title":"Somatic hybrids","text":"Fusion between species that cannot be crossed, for example potato with tomato (pomato, not commercially useful) or Brassica combinations."},
    {"title":"Cybrids","text":"Transfer of cytoplasmic male sterility or herbicide resistance carried on organelles, for example in Brassica."},
    {"title":"Gene transfer","text":"Protoplasts take up DNA by PEG or electroporation for transient and stable transformation."},
  ],
  keyPoints: [
    "Enzymes: cellulase, hemicellulase and pectinase (macerozyme); osmoticum: mannitol or sorbitol.",
    "FDA test shows viability; Calcofluor white shows new cell wall.",
    "PEG fusion (Kao and Michayluk) and electrofusion are the main methods; heterokaryon has 2 nuclei.",
    "Somatic hybrid has both nuclei and cytoplasms; cybrid has nucleus of one parent with cytoplasm of the other or mixed.",
    "First plant protoplast isolation: Cocking 1960; pomato: Melchers 1978.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Isolate", '#3B82F6', "Remove cell walls with enzymes.", "Cellulase, hemicellulase and macerozyme in 0.4 to 0.6 M mannitol.", "Tobacco leaf mesophyll.", "Name the three enzymes and the osmoticum."),
      node('n1', 50, 74, 220, 40, "Purify and test", '#EF4444', "Clean the protoplasts and check they are alive.", "Sieve, centrifuge, wash; FDA stain.", "Green fluorescent protoplasts.", "FDA stains living cells."),
      node('n2', 50, 138, 220, 40, "Fuse", '#F59E0B', "Join protoplasts of two parents.", "PEG with high calcium and high pH, or AC field then DC pulse.", "Potato plus tomato.", "Compare PEG and electrofusion."),
      node('n3', 50, 202, 220, 40, "Heterokaryon", '#10B981', "Fused cell with two nuclei in one cytoplasm.", "Nuclei may fuse into a hybrid nucleus.", "Binucleate fused cell.", "Define heterokaryon."),
      node('n4', 50, 266, 220, 40, "Culture and regeneration", '#8B5CF6', "New wall forms, cells divide and plants form.", "Plate in liquid or agarose; transfer to shoot medium.", "Callus from fused cells.", "Plating density 10^4 to 10^5 per mL."),
      node('n5', 50, 330, 220, 40, "Hybrid or cybrid", '#3B82F6', "Verify what was produced.", "Check chromosomes, isozymes, DNA markers and organelle DNA.", "Pomato (hybrid); Brassica CMS cybrid.", "Define somatic hybrid and cybrid."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Isolate", text: "Remove cell walls with enzymes. Cellulase, hemicellulase and macerozyme in 0.4 to 0.6 M mannitol.", highlight: ['n0'] },
      { title: "Purify and test", text: "Clean the protoplasts and check they are alive. Sieve, centrifuge, wash; FDA stain.", highlight: ['n1'] },
      { title: "Fuse", text: "Join protoplasts of two parents. PEG with high calcium and high pH, or AC field then DC pulse.", highlight: ['n2'] },
      { title: "Heterokaryon", text: "Fused cell with two nuclei in one cytoplasm. Nuclei may fuse into a hybrid nucleus.", highlight: ['n3'] },
      { title: "Culture and regeneration", text: "New wall forms, cells divide and plants form. Plate in liquid or agarose; transfer to shoot medium.", highlight: ['n4'] },
      { title: "Hybrid or cybrid", text: "Verify what was produced. Check chromosomes, isozymes, DNA markers and organelle DNA.", highlight: ['n5'] },
    ],
  },
};
