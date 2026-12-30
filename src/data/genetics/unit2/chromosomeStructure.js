import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-chromosome-structure",
  title: "Chromosome Structure, Nucleosome and Karyotype",
  summary: "How DNA is packed and how chromosomes are studied.",
  what: "A chromosome is a long DNA molecule packed with proteins, mainly histones, into chromatin. A human cell has about 2 metres of DNA that must fit inside a nucleus only 5-10 micrometres wide, so packing is needed. The nucleosome is the basic unit: about 146 base pairs of DNA wound 1.65 times round a histone octamer of two each of H2A, H2B, H3 and H4. Histone H1 binds the linker DNA between nucleosomes, and histones are basic proteins rich in lysine and arginine. The packing levels are DNA double helix (2 nm), nucleosome beads on a string (11 nm), 30 nm fibre, looped domains on a scaffold, coiled chromatin and the metaphase chromosome, about 10,000-fold shorter. Euchromatin is loose, gene-rich and active; heterochromatin is tight, dark and silent. A metaphase chromosome has two sister chromatids joined at the centromere, with kinetochores, short arm p, long arm q and telomere caps. By centromere position chromosomes are metacentric, submetacentric, acrocentric or telocentric. A karyotype is the full chromosome set arranged in pairs, made by arresting cells at metaphase with colchicine and G-banding with trypsin and Giemsa.",
  why: "Packaging controls gene activity and karyotypes diagnose chromosome disorders.",
  history: [
    {"year":"1880s","event":"Walther Flemming describes chromosomes in dividing cells."},
    {"year":"1974","event":"Kornberg and Olins propose the nucleosome model."},
    {"year":"1956","event":"Tjio and Levan show humans have 46 chromosomes."},
  ],
  now: "Karyotyping, FISH and array CGH are used in prenatal and cancer diagnosis.",
  how: [
    "The DNA helix wraps round a histone octamer to make nucleosomes (146 bp, about 200 bp repeat), compacting DNA about 6-7 fold.",
    "H1 helps coil nucleosomes into the 30 nm fibre (about 40-fold in total).",
    "The fibre forms 20-100 kb loops on a protein scaffold, then coils further to the metaphase chromosome.",
    "For a karyotype, culture blood lymphocytes, add colchicine to stop cells at metaphase, swell with hypotonic solution, fix and spread.",
    "Stain with Giemsa after trypsin (G-banding), photograph, and arrange pairs by size and centromere in groups A to G (Denver system). Name 46,XY normal male; 47,XX,+21 Down syndrome; 45,X Turner syndrome. Band 7q31.2 means chromosome 7, long arm, region 3, band 1, sub-band 2.",
  ],
  production: [
    {"title":"Prenatal diagnosis","text":"Karyotype, FISH or array CGH find Down, Turner and Klinefelter syndromes."},
    {"title":"Cancer cytogenetics","text":"Philadelphia chromosome t(9;22) marks chronic myeloid leukaemia and guides imatinib therapy."},
    {"title":"Infertility","text":"Balanced translocations in parents explain repeated miscarriage."},
  ],
  keyPoints: [
    "Nucleosome = histone octamer (2 each of H2A, H2B, H3, H4) + 146 bp DNA; H1 is the linker histone.",
    "Packing: helix 2 nm, nucleosome 11 nm, fibre 30 nm, loops, metaphase chromosome; about 10,000-fold.",
    "Euchromatin is light and active; heterochromatin is dark and silent (centromere, telomere, inactive X).",
    "Classes by centromere: metacentric, submetacentric, acrocentric, telocentric.",
    "Colchicine stops the spindle so cells stay in metaphase; G-banding is the standard method; groups A to G.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "DNA double helix", '#3B82F6', "Naked DNA, 2 nm wide.", "Two antiparallel strands.", "Starting point.", "Level 1."),
      node('n1', 50, 74, 220, 40, "Nucleosome (11 nm)", '#EF4444', "DNA on histone octamer.", "146 bp wraps 1.65 turns.", "Beads on a string.", "H2A, H2B, H3, H4 x2."),
      node('n2', 50, 138, 220, 40, "30 nm fibre", '#F59E0B', "Coiled nucleosomes.", "H1 binds linker DNA.", "About 40-fold packing.", "Solenoid model."),
      node('n3', 50, 202, 220, 40, "Looped domains", '#10B981', "Loops on a scaffold.", "20-100 kb loops.", "Topoisomerase II, condensin.", "About 300 nm."),
      node('n4', 50, 266, 220, 40, "Metaphase chromosome", '#8B5CF6', "Most compact form.", "Two chromatids at centromere.", "About 10,000-fold shorter.", "Used for karyotypes."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "DNA double helix", text: "Naked DNA, 2 nm wide. Two antiparallel strands.", highlight: ['n0'] },
      { title: "Nucleosome (11 nm)", text: "DNA on histone octamer. 146 bp wraps 1.65 turns.", highlight: ['n1'] },
      { title: "30 nm fibre", text: "Coiled nucleosomes. H1 binds linker DNA.", highlight: ['n2'] },
      { title: "Looped domains", text: "Loops on a scaffold. 20-100 kb loops.", highlight: ['n3'] },
      { title: "Metaphase chromosome", text: "Most compact form. Two chromatids at centromere.", highlight: ['n4'] },
    ],
  },
};
