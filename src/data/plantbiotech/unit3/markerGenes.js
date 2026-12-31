import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-marker-genes",
  title: "Selectable and Reporter Genes: nptII, hpt, GUS, GFP and Marker-free Plants",
  summary: "Genes that show which cells took up the DNA.",
  what: "Only a few cells take up and integrate the transgene, so a marker is used to find them. A selectable marker gives survival on a toxic agent. The gene nptII (neomycin phosphotransferase II, from transposon Tn5) inactivates kanamycin, neomycin and G418 by phosphorylation. The gene hpt (hygromycin phosphotransferase) gives resistance to hygromycin B and is used for cereals. The bar gene gives resistance to the herbicide glufosinate (Basta) by acetylating phosphinothricin. A reporter gene shows where and when a promoter works. GUS (uidA, beta-glucuronidase from E. coli, Jefferson 1987) turns the substrate X-Gluc to a blue product, but staining kills the tissue. GFP (green fluorescent protein from the jellyfish Aequorea victoria) glows green under blue or UV light in living cells without any substrate. Firefly luciferase gives light with luciferin and ATP. Antibiotic markers raise safety and public concern, so marker-free plants are made. The methods are co-transformation with two T-DNAs and later segregation of the marker in the next generation, the Cre-lox system in which Cre recombinase cuts out the sequence between two loxP sites, the FLP-FRT system, transposons and positive selection such as phosphomannose isomerase (PMI) with mannose.",
  why: "Markers let us pick the rare transformed cells, and marker-free plants are safer and more acceptable.",
  history: [
    {"year":"1983","event":"nptII is used as the first plant selectable marker gene."},
    {"year":"1987","event":"Jefferson develops the GUS reporter system for plants."},
    {"year":"1994","event":"Chalfie shows that GFP works as a marker in other organisms."},
  ],
  now: "Selection and fluorescent reporters are standard in each transformation protocol, and CRISPR work often uses marker-free editing.",
  how: [
    "Place the gene of interest and the marker between the borders.",
    "After transformation put explants on medium with the selective agent.",
    "Non-transformed cells die or bleach, while transformed cells grow and regenerate.",
    "Screen survivors by GUS staining, GFP fluorescence or PCR.",
    "To remove the marker use co-transformation, Cre-lox or a PMI-type positive selection.",
  ],
  production: [
    {"title":"Early selection","text":"Kanamycin selection of tobacco shoots."},
    {"title":"Promoter testing","text":"GUS and GFP show tissue-specific expression."},
    {"title":"Marker-free crops","text":"Cre-lox removed selectable markers from transgenic plants."},
  ],
  keyPoints: [
    "nptII gives kanamycin resistance and hpt hygromycin resistance.",
    "GUS substrate is X-Gluc and gives blue colour (destructive test).",
    "GFP is non-destructive and needs no substrate.",
    "Cre recombinase excises DNA between two loxP sites.",
    "Positive selection example is PMI with mannose.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Plant cell with T-DNA", '#3B82F6', "Gene plus marker between borders.", "Agrobacterium or gun delivers it.", "Tobacco leaf disc.", "Marker and gene are linked."),
      node('n1', 50, 74, 220, 40, "Selection medium", '#EF4444', "Contains kanamycin or hygromycin.", "Only transformed cells survive.", "Green callus vs bleached.", "Selects with nptII or hpt."),
      node('n2', 50, 138, 220, 40, "Reporter assay", '#F59E0B', "Detect expression.", "GUS blue stain or GFP glow.", "Promoter study.", "GUS kills tissue, GFP does not."),
      node('n3', 50, 202, 220, 40, "Regeneration", '#10B981', "Resistant callus gives shoots.", "Auxin and cytokinin balance.", "Transgenic plantlets.", "Totipotency."),
      node('n4', 50, 266, 220, 40, "Marker removal", '#8B5CF6', "Remove the marker gene.", "Cre-lox, co-transformation or segregation.", "Marker-free plant.", "Better for public acceptance."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Plant cell with T-DNA", text: "Gene plus marker between borders. Agrobacterium or gun delivers it.", highlight: ['n0'] },
      { title: "Selection medium", text: "Contains kanamycin or hygromycin. Only transformed cells survive.", highlight: ['n1'] },
      { title: "Reporter assay", text: "Detect expression. GUS blue stain or GFP glow.", highlight: ['n2'] },
      { title: "Regeneration", text: "Resistant callus gives shoots. Auxin and cytokinin balance.", highlight: ['n3'] },
      { title: "Marker removal", text: "Remove the marker gene. Cre-lox, co-transformation or segregation.", highlight: ['n4'] },
    ],
  },
};
