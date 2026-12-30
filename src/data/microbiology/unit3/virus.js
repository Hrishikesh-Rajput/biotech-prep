import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-virus-structure",
  title: "Structure and Classification of Viruses",
  summary: "Genes in a protein coat.",
  what: "A virus is a very small infectious agent that multiplies only inside a living cell. A virion has a nucleic acid genome, either DNA or RNA, inside a protein coat called the capsid. Some also have a lipid envelope taken from the host. Viruses have no ribosomes and no metabolism of their own.",
  why: "Viruses cause many diseases and are also tools for gene delivery.",
  history: [
    {"year":"1892","event":"Dmitri Ivanovsky shows tobacco mosaic disease passes through fine filters."},
    {"year":"1898","event":"Martinus Beijerinck calls the agent a contagious living fluid."},
    {"year":"1935","event":"Wendell Stanley crystallises tobacco mosaic virus."},
    {"year":"1971","event":"David Baltimore's classification scheme is published."},
  ],
  now: "Viral vectors are used in vaccines and gene therapy.",
  how: [
    "Capsids are built from capsomeres.",
    "Shapes are helical, icosahedral or complex.",
    "Baltimore classes are based on the genome and how mRNA is made.",
    "Spikes bind to host receptors.",
    "Retroviruses copy RNA into DNA.",
  ],
  production: [
    {"title":"Vaccines","text":"Viral vectors carry antigen genes."},
    {"title":"Gene therapy","text":"Modified viruses deliver working genes."},
    {"title":"Phage therapy","text":"Phages are studied against resistant bacteria."},
  ],
  keyPoints: [
    "Antibiotics do not act on viruses.",
    "Host range depends on receptors.",
    "Enveloped viruses are usually easier to destroy with soap.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Genome", '#3B82F6', "DNA or RNA.", "Single or double stranded.", "Influenza has RNA.", "Carries the genes."),
      node('n1', 50, 74, 220, 40, "Capsid", '#EF4444', "Protein coat.", "Made of capsomeres.", "Icosahedral.", "Protects the genome."),
      node('n2', 50, 138, 220, 40, "Envelope", '#F59E0B', "Lipid layer.", "Taken from host membrane.", "HIV, influenza.", "Not in all viruses."),
      node('n3', 50, 202, 220, 40, "Spikes", '#10B981', "Attachment proteins.", "Bind receptors.", "Haemagglutinin.", "Targets for antibodies."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Genome", text: "DNA or RNA. Single or double stranded.", highlight: ['n0'] },
      { title: "Capsid", text: "Protein coat. Made of capsomeres.", highlight: ['n1'] },
      { title: "Envelope", text: "Lipid layer. Taken from host membrane.", highlight: ['n2'] },
      { title: "Spikes", text: "Attachment proteins. Bind receptors.", highlight: ['n3'] },
    ],
  },
};
