import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-gene-function",
  title: "Gene Function: Knockouts, RNAi, CRISPR Screens and Reporter Genes",
  summary: "Four ways to find out what a gene does by removing, silencing or tagging it.",
  what: "Functional genomics asks what each gene does, and the main idea is to change a gene and watch the result, or to follow when and where it is expressed. A knockout removes or breaks a gene completely, for example by homologous recombination in mouse embryonic stem cells, by the yeast deletion collection of about 6,000 strains, by transposon or T-DNA insertion, or by CRISPR-Cas9 cutting that makes insertions or deletions. The loss-of-function phenotype, such as lethality, a changed shape or a changed growth rate, tells the role of the gene. RNA interference (RNAi) silences a gene at the mRNA level: double-stranded RNA is cut by Dicer into small interfering RNAs (siRNAs) of 21 to 23 nucleotides that load into RISC and guide cleavage of the matching mRNA, so protein falls but the gene remains (a knockdown). RNAi was found in the worm Caenorhabditis elegans, and siRNA libraries can test thousands of genes. A CRISPR screen uses a pooled library of guide RNAs (sgRNAs), often four to ten per gene, packed in lentivirus and delivered to cells that express Cas9 at a low dose so that each cell gets one guide. Cells are grown under a selection, such as a drug, and the guides are counted by sequencing before and after; guides that become rarer mark genes needed for survival and guides that become common mark genes whose loss helps the cell. Variants use catalytically dead Cas9 (dCas9) to switch genes off (CRISPRi) or on (CRISPRa) without cutting. A reporter gene (lacZ, luciferase, GFP) is fused to a promoter or to a gene so that its easily measured product shows when, where and how strongly the gene is expressed. GFP from the jellyfish Aequorea victoria glows green in living cells and can be fused to a protein to show where it sits in the cell.",
  why: "These methods turn a sequence from a genome project into a known biological role.",
  history: [
    {"year":"1994","event":"Chalfie and colleagues express GFP in E. coli and C. elegans, showing it works as a marker in other organisms."},
    {"year":"1998","event":"Fire and Mello report that double-stranded RNA silences genes in C. elegans, the discovery of RNA interference."},
    {"year":"2014","event":"Shalem and colleagues and Wang and colleagues carry out the first genome-scale CRISPR-Cas9 knockout screens in human cells."},
  ],
  now: "Pooled CRISPR screens, together with base editing, CRISPRi and CRISPRa, are the main tools to map gene function at genome scale.",
  how: [
    "Choose the approach: knockout for permanent loss, RNAi or CRISPRi for knockdown, CRISPRa for gain, a reporter for expression.",
    "For a knockout, design a guide RNA or a targeting vector, deliver it to the cells or embryos, and confirm the change by sequencing.",
    "For RNAi, add siRNA or an shRNA vector; Dicer and RISC cut the matching mRNA, and the knockdown is checked by qPCR or Western blot.",
    "For a pooled CRISPR screen, transduce cells with the sgRNA library, apply a selection (drug or growth), and sequence the guides before and after.",
    "Compare guide counts: a guide that drops out means its gene is needed under that condition; one that rises means its loss is helpful.",
    "For a reporter, fuse the promoter to GFP or luciferase and measure light, or fuse GFP to the protein and image where it goes.",
  ],
  production: [
    {"title":"Essential genes","text":"Screens in cancer cell lines find genes needed for growth, which can become drug targets."},
    {"title":"Model organisms","text":"Yeast deletion strains and knockout mice link genes to phenotypes such as disease models."},
    {"title":"Expression and localisation","text":"GFP reporters show which cells express a gene and where its protein sits."},
  ],
  keyPoints: [
    "Knockout gives complete loss of function; RNAi gives a partial knockdown at mRNA level.",
    "siRNA is 21 to 23 nucleotides, made by Dicer and used by RISC; discovered by Fire and Mello in 1998 (Nobel prize 2006).",
    "A pooled CRISPR screen compares guide counts before and after selection, by sequencing.",
    "dCas9 does not cut: CRISPRi represses and CRISPRa activates a gene.",
    "Reporter genes include lacZ, luciferase and GFP; GFP needs no substrate and works in live cells.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Knockout", '#3B82F6', "Gene is deleted or disrupted.", "Homologous recombination, transposon or CRISPR-Cas9.", "Knockout mouse, yeast deletion strain.", "Gives complete loss of function."),
      node('n1', 170, 20, 130, 60, "RNAi", '#EF4444', "Gene is silenced by small RNAs.", "Dicer cuts dsRNA to siRNA, RISC cuts the mRNA.", "siRNA library in cultured cells.", "Knockdown, not knockout."),
      node('n2', 20, 110, 130, 60, "CRISPR screen", '#F59E0B', "Many genes are tested in one pool.", "Guide library, selection, count guides by sequencing.", "Essential genes in cancer cells.", "Say drop-out versus enrichment."),
      node('n3', 170, 110, 130, 60, "Reporter gene", '#10B981', "An easy-to-detect protein marks expression.", "Fuse promoter or gene to GFP, lacZ or luciferase.", "GFP-tagged protein in a live cell.", "Name three reporters."),
    ],
    edges: [],
    steps: [
      { title: "Knockout", text: "Gene is deleted or disrupted. Homologous recombination, transposon or CRISPR-Cas9.", highlight: ['n0'] },
      { title: "RNAi", text: "Gene is silenced by small RNAs. Dicer cuts dsRNA to siRNA, RISC cuts the mRNA.", highlight: ['n1'] },
      { title: "CRISPR screen", text: "Many genes are tested in one pool. Guide library, selection, count guides by sequencing.", highlight: ['n2'] },
      { title: "Reporter gene", text: "An easy-to-detect protein marks expression. Fuse promoter or gene to GFP, lacZ or luciferase.", highlight: ['n3'] },
    ],
  },
};
