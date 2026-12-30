import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-rna-polymerase",
  title: "Prokaryotic RNA Polymerase and Promoters",
  summary: "The enzyme and the start signals.",
  what: "RNA polymerase is the enzyme that builds RNA using one DNA strand as a template. A promoter is the DNA sequence where the enzyme binds and begins. In bacteria the core enzyme joins a sigma factor to form the holoenzyme, which recognises the promoter. Unlike DNA polymerase, RNA polymerase can start a new chain without a primer.",
  why: "Promoter strength decides how much product an engineered cell makes.",
  history: [
    {"year":"1960","event":"RNA polymerase activity is discovered by several groups."},
    {"year":"1969","event":"Burgess and co-workers identify the sigma factor."},
    {"year":"1975","event":"David Pribnow describes the conserved -10 sequence."},
  ],
  now: "Strong and controllable promoters are chosen for protein production.",
  how: [
    "The bacterial core has subunits alpha (two), beta, beta prime and omega.",
    "Sigma directs the enzyme to the promoter.",
    "The -35 consensus is TTGACA.",
    "The -10 consensus, the Pribnow box, is TATAAT.",
    "DNA opens near the start site, called +1.",
  ],
  production: [
    {"title":"Expression vectors","text":"T7 and lac-derived promoters drive genes."},
    {"title":"Antibiotics","text":"Rifampicin blocks bacterial RNA polymerase."},
    {"title":"In vitro transcription","text":"T7 polymerase makes RNA for vaccines and research."},
  ],
  keyPoints: [
    "Holoenzyme = core + sigma.",
    "No primer is needed.",
    "Upstream positions have negative numbers.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Sigma factor", '#3B82F6', "The promoter finder.", "It binds the core and recognises -35 and -10.", "Sigma 70 in E. coli.", "Released after initiation in the classic model."),
      node('n1', 50, 74, 220, 40, "-35 region", '#EF4444', "First recognition site.", "Sigma contacts it.", "TTGACA.", "Upstream of the start."),
      node('n2', 50, 138, 220, 40, "-10 region", '#F59E0B', "Where DNA opens.", "A-T rich, so it melts easily.", "TATAAT.", "Pribnow box."),
      node('n3', 50, 202, 220, 40, "+1 site", '#10B981', "Transcription begins.", "The first nucleotide is added.", "Usually a purine.", "No zero position."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Sigma factor", text: "The promoter finder. It binds the core and recognises -35 and -10.", highlight: ['n0'] },
      { title: "-35 region", text: "First recognition site. Sigma contacts it.", highlight: ['n1'] },
      { title: "-10 region", text: "Where DNA opens. A-T rich, so it melts easily.", highlight: ['n2'] },
      { title: "+1 site", text: "Transcription begins. The first nucleotide is added.", highlight: ['n3'] },
    ],
  },
};
