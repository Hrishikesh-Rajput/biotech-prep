import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-euk-transcription",
  title: "Eukaryotic RNA Polymerases and Transcription Factors",
  summary: "Three polymerases and their helpers.",
  what: "Eukaryotes use three main RNA polymerases in the nucleus, each making different RNAs. They cannot find promoters alone and need proteins called transcription factors. General factors assemble at the core promoter, while specific factors bind enhancers or silencers to raise or lower activity. The DNA is wrapped in chromatin, which must be opened for transcription.",
  why: "Changing transcription factors can change a cell's identity and is central to disease and stem cell work.",
  history: [
    {"year":"1969","event":"Roeder and Rutter separate three eukaryotic RNA polymerases."},
    {"year":"1981","event":"Enhancer sequences are described."},
    {"year":"2006","event":"Roger Kornberg receives the Nobel Prize for the structure of eukaryotic transcription."},
  ],
  now: "Transcription factors are used to reprogramme cells into stem cells.",
  how: [
    "Pol I makes most rRNA.",
    "Pol II makes mRNA and many small RNAs.",
    "Pol III makes tRNA and 5S rRNA.",
    "TFIID, including TATA-binding protein, recognises the core promoter.",
    "TFIIH opens DNA and phosphorylates the Pol II tail.",
    "Mediator links enhancer-bound factors to the polymerase.",
  ],
  production: [
    {"title":"iPSC reprogramming","text":"A few factors reset adult cells."},
    {"title":"Expression systems","text":"Viral promoters such as CMV drive genes in mammalian cells."},
    {"title":"Toxins in research","text":"Alpha-amanitin distinguishes the polymerases."},
  ],
  keyPoints: [
    "Alpha-amanitin strongly blocks Pol II.",
    "TATA box lies about 25 to 30 base pairs upstream.",
    "Enhancers can act from far away.",
  ],
  diagram: {
    width: 320,
    height: 188,
    nodes: [
      node('n0', 50, 10, 220, 40, "Pol I", '#3B82F6', "rRNA maker.", "Works in the nucleolus.", "45S precursor.", "Insensitive to alpha-amanitin."),
      node('n1', 50, 74, 220, 40, "Pol II", '#EF4444', "mRNA maker.", "Needs general transcription factors.", "Protein-coding genes.", "Most sensitive."),
      node('n2', 50, 138, 220, 40, "Pol III", '#F59E0B', "Small RNA maker.", "Some promoters lie inside the gene.", "tRNA, 5S rRNA.", "Moderately sensitive."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }],
    steps: [
      { title: "Pol I", text: "rRNA maker. Works in the nucleolus.", highlight: ['n0'] },
      { title: "Pol II", text: "mRNA maker. Needs general transcription factors.", highlight: ['n1'] },
      { title: "Pol III", text: "Small RNA maker. Some promoters lie inside the gene.", highlight: ['n2'] },
    ],
  },
};
