import { node } from '../../cellbiology/unit4/node';

export default {
  id: "im-mhc-processing",
  title: "MHC and Antigen Processing",
  summary: "How T cells are shown peptides on MHC class I and class II molecules.",
  what: "The major histocompatibility complex (MHC) is a cluster of genes for cell-surface glycoproteins that hold peptide fragments of antigens and show them to T cells. In humans it is called the HLA (human leukocyte antigen) complex and lies on chromosome 6 (6p21.3). A T-cell receptor cannot bind free antigen; it reads a short peptide sitting in the groove of an MHC molecule (pMHC). This is MHC restriction (Zinkernagel and Doherty). MHC class I has a heavy alpha chain (domains alpha1-3) paired with beta-2 microglobulin; its groove is closed, holds peptides of 8-10 amino acids, sits on all nucleated cells and shows peptides to CD8 cytotoxic T cells (CD8 binds alpha3). MHC class II has alpha and beta chains; its groove is open, holds peptides of 13-25 amino acids, sits on antigen-presenting cells (dendritic cells, macrophages, B cells) and shows peptides to CD4 helper T cells (CD4 binds beta2). Antigen processing is the breakdown of protein into peptides; presentation is their display on MHC. The class I (endogenous) pathway: proteasome, TAP1/TAP2 transport into the ER, loading with tapasin, calreticulin and ERp57, then Golgi to the surface. The class II (exogenous) pathway: endocytosis, cathepsins in the endosome, invariant chain (Ii) that blocks the groove, CLIP left in the groove, HLA-DM swaps CLIP for the peptide, then surface display. Cross-presentation lets dendritic cells put outside antigen on MHC class I. HLA genes are polymorphic, polygenic and codominant, and are inherited as haplotypes.",
  why: "MHC decides which peptides T cells see, so it controls immune responses, graft rejection and many disease risks.",
  history: [
    {"year":"1974","event":"Zinkernagel and Doherty show that T cells recognise antigen together with self MHC (MHC restriction)."},
    {"year":"1987","event":"Bjorkman and colleagues solve the structure of HLA-A2 and see the peptide groove."},
    {"year":"1990s","event":"TAP transporters and the invariant chain pathway are worked out."},
  ],
  now: "HLA typing guides transplants, and neoantigen and peptide vaccines use MHC rules.",
  how: [
    "Class I: a viral or abnormal cytosolic protein is tagged with ubiquitin and cut by the proteasome into peptides.",
    "TAP1/TAP2 pumps the peptides into the ER using ATP; ERAP trims them to 8-10 amino acids.",
    "The alpha chain with beta-2 microglobulin is held by calnexin, then the peptide-loading complex (tapasin, calreticulin, ERp57) loads a peptide; stable pMHC I goes via the Golgi to the surface for CD8 T cells.",
    "Class II: the APC takes up antigen; the endosome turns acid, fuses with lysosomes and cathepsins make peptides of 13-25 amino acids.",
    "MHC II alpha and beta are made in the ER with the invariant chain; Ii is cut to CLIP; HLA-DM removes CLIP and loads the peptide; pMHC II goes to the surface for CD4 T cells.",
  ],
  production: [
    {"title":"Transplantation","text":"HLA-A, -B and -DR matching of donor and recipient lowers rejection and graft-versus-host disease."},
    {"title":"Disease risk and drug safety","text":"HLA-B27 with ankylosing spondylitis; HLA-DR3/DR4 with type 1 diabetes; HLA-B*57:01 testing before abacavir."},
    {"title":"Cancer and vaccines","text":"Cross-presentation primes CD8 cells; viruses that block TAP or MHC I (HSV ICP47, CMV US6, HIV Nef) escape, but NK cells attack cells with missing self."},
  ],
  keyPoints: [
    "MHC I: alpha chain + beta-2 microglobulin; groove alpha1+alpha2 (closed, 8-10 aa); CD8 binds alpha3; all nucleated cells.",
    "MHC II: alpha + beta chains; groove alpha1+beta1 (open, 13-25 aa); CD4 binds beta2; only APCs.",
    "Class I pathway: proteasome, TAP, ER (tapasin), Golgi, surface, CD8. Class II: endosome, Ii and CLIP, HLA-DM, surface, CD4.",
    "HLA is polymorphic, polygenic and codominant, and is inherited as haplotypes (siblings have a 25 percent chance of being HLA-identical).",
    "Cross-presentation by dendritic cells puts exogenous antigen on MHC I to prime CD8 T cells.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "MHC class I", '#3B82F6', "On all nucleated cells; alpha chain + beta-2 microglobulin.", "Groove closed, takes 8-10 aa; CD8 binds alpha3.", "HLA-A, HLA-B, HLA-C.", "Shows endogenous peptide to CD8 T cells."),
      node('n1', 170, 20, 130, 60, "MHC class II", '#EF4444', "Alpha and beta chains on APCs.", "Groove open, takes 13-25 aa; CD4 binds beta2.", "HLA-DP, DQ, DR.", "Shows exogenous peptide to CD4 T cells."),
      node('n2', 20, 110, 130, 60, "HLA complex", '#F59E0B', "Genes on chromosome 6p21.3, about 4 million bp.", "Polymorphic, polygenic, codominant; inherited as haplotypes.", "HLA-B27 and ankylosing spondylitis.", "Class III region holds C4, C2, TNF genes, not HLA molecules."),
      node('n3', 170, 110, 130, 60, "Class I pathway", '#10B981', "Cytosolic protein to proteasome to peptides.", "TAP moves peptides into ER; tapasin loads; Golgi to surface.", "Viral peptide shown to CD8 T cell.", "Viruses block TAP; NK cells see missing self."),
      node('n4', 20, 200, 130, 60, "Class II pathway", '#8B5CF6', "Ingested antigen cut by cathepsins in endosome.", "Ii blocks groove, becomes CLIP; HLA-DM loads peptide.", "Bacterial peptide shown to CD4 T cell.", "Compare with class I: no TAP, Ii instead of tapasin."),
      node('n5', 170, 200, 130, 60, "Cross-presentation", '#3B82F6', "Dendritic cells show outside antigen on MHC I.", "Antigen from dead cells enters the class I pathway.", "Priming CD8 cells against tumours.", "Only dendritic cells prime naive CD8 T cells."),
    ],
    edges: [],
    steps: [
      { title: "MHC class I", text: "On all nucleated cells; alpha chain + beta-2 microglobulin. Groove closed, takes 8-10 aa; CD8 binds alpha3.", highlight: ['n0'] },
      { title: "MHC class II", text: "Alpha and beta chains on APCs. Groove open, takes 13-25 aa; CD4 binds beta2.", highlight: ['n1'] },
      { title: "HLA complex", text: "Genes on chromosome 6p21.3, about 4 million bp. Polymorphic, polygenic, codominant; inherited as haplotypes.", highlight: ['n2'] },
      { title: "Class I pathway", text: "Cytosolic protein to proteasome to peptides. TAP moves peptides into ER; tapasin loads; Golgi to surface.", highlight: ['n3'] },
      { title: "Class II pathway", text: "Ingested antigen cut by cathepsins in endosome. Ii blocks groove, becomes CLIP; HLA-DM loads peptide.", highlight: ['n4'] },
      { title: "Cross-presentation", text: "Dendritic cells show outside antigen on MHC I. Antigen from dead cells enters the class I pathway.", highlight: ['n5'] },
    ],
  },
};
