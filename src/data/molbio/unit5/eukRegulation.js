import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-euk-regulation",
  title: "Eukaryotic Gene Regulation and Epigenetics",
  summary: "Controlling genes at many levels.",
  what: "Gene regulation is the control of when, where and how much a gene is expressed. Eukaryotes control genes at chromatin, transcription, RNA processing, translation and protein levels. Epigenetics refers to heritable changes in gene activity that do not change the DNA sequence. DNA methylation and histone modification are the main examples.",
  why: "It explains how cells with the same DNA become different, and how regulation fails in cancer.",
  history: [
    {"year":"1942","event":"Conrad Waddington uses the term \"epigenetics\"."},
    {"year":"1961","event":"Mary Lyon proposes X chromosome inactivation."},
    {"year":"1996","event":"A histone acetyltransferase is linked directly to gene activation."},
  ],
  now: "Drugs that alter DNA methylation or histone acetylation treat some cancers.",
  how: [
    "Histone acetylation usually opens chromatin.",
    "DNA methylation at promoter CpG sites usually silences genes.",
    "Enhancers and silencers bind specific proteins.",
    "Alternative splicing and mRNA stability give further control.",
    "microRNAs reduce translation or cause mRNA decay.",
  ],
  production: [
    {"title":"Cancer therapy","text":"Azacitidine reduces DNA methylation."},
    {"title":"Cell reprogramming","text":"Epigenetic marks are reset in iPSCs."},
    {"title":"Stable cell lines","text":"Silencing of added genes must be prevented."},
  ],
  keyPoints: [
    "Same genome, different expression.",
    "Epigenetic marks can be reversed.",
    "X inactivation silences one X in female mammals.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Chromatin", '#3B82F6', "Open or closed DNA.", "Histone marks change packing.", "Acetylation.", "HAT opens, HDAC closes."),
      node('n1', 50, 74, 220, 40, "Transcription", '#EF4444', "The main control point.", "Factors bind enhancers and promoters.", "Hormone receptors.", "Specific factors."),
      node('n2', 50, 138, 220, 40, "RNA level", '#F59E0B', "Message is managed.", "Splicing, transport, decay, miRNA.", "Isoforms.", "Post-transcriptional."),
      node('n3', 50, 202, 220, 40, "Protein level", '#10B981', "Product is managed.", "Translation, modification and degradation.", "Ubiquitin tag.", "Fast response."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Chromatin", text: "Open or closed DNA. Histone marks change packing.", highlight: ['n0'] },
      { title: "Transcription", text: "The main control point. Factors bind enhancers and promoters.", highlight: ['n1'] },
      { title: "RNA level", text: "Message is managed. Splicing, transport, decay, miRNA.", highlight: ['n2'] },
      { title: "Protein level", text: "Product is managed. Translation, modification and degradation.", highlight: ['n3'] },
    ],
  },
};
