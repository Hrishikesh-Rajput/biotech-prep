import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-protein-interactions",
  title: "Protein-Protein Interactions: Y2H, Co-IP, Pull-down and Arrays",
  summary: "Methods that find which proteins bind each other.",
  what: "Most proteins work in complexes, so interaction maps (interactomes) give clues about function. The yeast two-hybrid (Y2H) system uses a transcription factor such as GAL4 that has a DNA-binding domain (BD) and an activation domain (AD). The protein of interest (bait) is fused to BD and a library of other proteins (prey) is fused to AD. If bait and prey bind, BD and AD come together near the promoter and switch on a reporter gene such as HIS3, ADE2 or lacZ, so yeast grow on selective plates or turn blue. Y2H detects binary interactions in the nucleus in vivo but has false positives (self-activating bait) and false negatives. Co-immunoprecipitation (co-IP) uses an antibody against the bait to pull the bait and its bound partners out of a gentle cell lysate on protein A or G beads; partners are detected by western blot or MS. A pull-down is similar but uses a purified tagged bait, such as GST on glutathione beads or His-tag on Ni-NTA, to capture partners in vitro and elute them (glutathione or imidazole). Affinity purification followed by MS (for example TAP tag) maps whole complexes. Protein arrays carry thousands of proteins or antibodies fixed on a glass slide: analytical (antibody) arrays measure protein levels, and functional arrays such as a yeast proteome chip test binding to probes, enzyme activity or antibodies.",
  why: "Interactions place proteins into pathways and complexes and suggest the function of unknown proteins.",
  history: [
    {"year":"1989","event":"Fields and Song invent the yeast two-hybrid system."},
    {"year":"2000","event":"Uetz and colleagues publish a large Y2H interaction map of yeast proteins."},
    {"year":"2001","event":"Zhu and colleagues print a yeast proteome chip of about 5800 proteins on a slide."},
  ],
  now: "Interaction data are collected in databases such as STRING, BioGRID and IntAct and used to build networks.",
  how: [
    "Y2H: clone the bait into a BD vector and a cDNA library into AD vectors; co-transform yeast.",
    "Plate on selective medium (without Trp and Leu for both plasmids, and without His for interaction); growth or blue colour with X-gal means interaction.",
    "Rescue the prey plasmid and sequence it to identify the partner; confirm by another method.",
    "Co-IP: lyse cells gently, add the bait antibody and protein A or G beads, wash, elute and detect partners by western blot or MS.",
    "Pull-down: immobilise tagged bait (GST or His) on beads, incubate with lysate, wash, elute and analyse the bound proteins.",
    "Protein array: fix proteins or antibodies on a slide, probe with a labelled sample or protein and read the fluorescent spots.",
  ],
  production: [
    {"title":"Mapping pathways","text":"Y2H screens place unknown proteins in signalling and disease pathways."},
    {"title":"Complex purification","text":"Co-IP and pull-down with MS reveal the members of a protein complex."},
    {"title":"High-throughput screening","text":"Protein arrays screen for kinase substrates, antibodies in patient serum and drug binding."},
  ],
  keyPoints: [
    "Y2H: bait fused to BD, prey fused to AD; interaction reconstitutes the transcription factor and turns on a reporter gene.",
    "Co-IP uses an antibody and detects interactions in native cell conditions; pull-down uses a tagged purified bait in vitro.",
    "Y2H gives false positives (self-activation) and needs confirmation.",
    "Tags: GST binds glutathione beads, His tag binds Ni-NTA and is eluted with imidazole.",
    "Protein arrays can be analytical (antibody) or functional (proteome chips) and reverse-phase for lysates.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Bait fusion", '#3B82F6', "Bait protein fused to DNA-binding domain.", "BD-bait plasmid in yeast.", "GAL4 BD with bait.", "BD alone cannot activate."),
      node('n1', 50, 74, 220, 40, "Prey library", '#EF4444', "Candidate partners fused to activation domain.", "AD-prey plasmids.", "cDNA library.", "AD binds nothing without prey link."),
      node('n2', 50, 138, 220, 40, "Interaction", '#F59E0B', "Bait binds prey and joins BD to AD.", "Complex sits at the GAL4 site upstream.", "Active transcription factor.", "Core of Y2H."),
      node('n3', 50, 202, 220, 40, "Reporter gene", '#10B981', "Shows binding.", "HIS3 or ADE2 growth, lacZ blue colour.", "Growth on minus His plate.", "Selection step."),
      node('n4', 50, 266, 220, 40, "Co-IP", '#8B5CF6', "Antibody pulls out complex.", "Bait antibody, protein A or G beads, western.", "Partner seen on blot.", "Native lysate."),
      node('n5', 50, 330, 220, 40, "Pull-down and arrays", '#3B82F6', "In vitro capture and slide screening.", "GST or His tagged bait; proteins printed on slide.", "Glutathione beads; yeast chip.", "Know tags."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Bait fusion", text: "Bait protein fused to DNA-binding domain. BD-bait plasmid in yeast.", highlight: ['n0'] },
      { title: "Prey library", text: "Candidate partners fused to activation domain. AD-prey plasmids.", highlight: ['n1'] },
      { title: "Interaction", text: "Bait binds prey and joins BD to AD. Complex sits at the GAL4 site upstream.", highlight: ['n2'] },
      { title: "Reporter gene", text: "Shows binding. HIS3 or ADE2 growth, lacZ blue colour.", highlight: ['n3'] },
      { title: "Co-IP", text: "Antibody pulls out complex. Bait antibody, protein A or G beads, western.", highlight: ['n4'] },
      { title: "Pull-down and arrays", text: "In vitro capture and slide screening. GST or His tagged bait; proteins printed on slide.", highlight: ['n5'] },
    ],
  },
};
