import { node } from '../../cellbiology/unit4/node';

export default {
  id: "im-antibody-diversity",
  title: "V(D)J Recombination, Class Switching and Somatic Hypermutation",
  summary: "How a few genes make millions of antibodies.",
  what: "The genome has too few genes to code each antibody, so antibody genes are assembled in each B cell. In the heavy chain locus (chromosome 14) V, D and J segments are joined; light chains (kappa on chromosome 2, lambda on 22) use V and J only. Each segment is flanked by recombination signal sequences (heptamer, 12 or 23 bp spacer, nonamer). The 12/23 rule forces the order V-D-J. RAG1 and RAG2 cut the DNA, Artemis opens hairpins, TdT adds random N nucleotides, and non-homologous end joining seals the ends. This junctional diversity (with P and N nucleotides) affects CDR3 most. Allelic exclusion lets a B cell express only one heavy and one light chain. After activation in germinal centres, AID drives two more changes: class switch recombination (IgM to IgG, IgA or IgE using switch regions, CD40 signal and cytokines such as IL-4, IFN-gamma and TGF-beta) and somatic hypermutation with selection, called affinity maturation. About 40 V, 25 D and 6 J segments plus light chain combinations give about 2 million antibodies before junctional diversity and mutation.",
  why: "It explains how we recognize almost any antigen and how antibodies improve during an infection.",
  history: [
    {"year":"1976","event":"Susumu Tonegawa shows that antibody genes rearrange in B cells."},
    {"year":"1987","event":"Tonegawa receives the Nobel Prize in Physiology or Medicine."},
    {"year":"1990","event":"RAG1 and RAG2 are discovered by the Baltimore and Schatz groups."},
  ],
  now: "Understanding AID and RAG helps explain hyper-IgM and SCID, and drives antibody engineering by mutation and selection.",
  how: [
    "In the pro-B cell a D segment joins a J segment, then V joins DJ (the 12/23 rule enforces the order).",
    "RAG1/2 cut at the signal sequences; Artemis opens hairpins; TdT adds N nucleotides; NHEJ ligates the ends.",
    "VDJ is transcribed with Cmu and Cdelta and spliced to give IgM and IgD.",
    "Light chain V joins J (kappa first, then lambda); only one allele and one light chain type are expressed.",
    "In the germinal centre, CD40 signals and cytokines choose a switch region; AID causes breaks and the DNA between is deleted (class switch).",
    "AID mutates the V genes in the dark zone; B cells with higher affinity are selected by follicular DC and Tfh cells in the light zone.",
  ],
  production: [
    {"title":"Immune deficiencies","text":"RAG or Artemis defects cause SCID; CD40L or AID defects cause hyper-IgM syndrome."},
    {"title":"Cancer diagnosis","text":"The clonal VDJ sequence is a marker of B-cell leukaemia; translocations such as c-myc in Burkitt lymphoma arise from errors."},
    {"title":"Antibody engineering","text":"Error-prone PCR and phage display copy affinity maturation."},
  ],
  keyPoints: [
    "Heavy chain has V, D, J; light chains have V and J; C genes give class.",
    "RSS: heptamer CACAGTG, 12 or 23 bp spacer, nonamer; 12/23 rule; RAG1/2 cut.",
    "Junctional diversity (P and N nucleotides, TdT) shapes CDR3; allelic exclusion gives one specificity per B cell.",
    "AID drives class switching (irreversible, deletional) and somatic hypermutation (about 10^-3 per bp per division).",
    "IL-4 gives IgE, IFN-gamma gives IgG, TGF-beta gives IgA; sources of diversity are multiple genes, combinations, junctions, mutation.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Germline genes", '#3B82F6', "Separate V, D, J, C segments.", "Present in all cells.", "About 40 V, 25 D, 6 J.", "Heavy chain on chr 14."),
      node('n1', 50, 74, 220, 40, "V(D)J joining", '#EF4444', "Random gene assembly.", "RAG cuts at RSS; TdT adds N bases.", "Makes CDR3.", "12/23 rule."),
      node('n2', 50, 138, 220, 40, "Allelic exclusion", '#F59E0B', "One chain per B cell.", "Productive allele blocks the other.", "Clonal selection.", "One specificity."),
      node('n3', 50, 202, 220, 40, "Class switch", '#10B981', "Changes constant region.", "AID, switch regions, cytokines.", "IgM to IgG or IgE.", "Deletional, irreversible."),
      node('n4', 50, 266, 220, 40, "Hypermutation", '#8B5CF6', "Point mutations in V genes.", "AID in the dark zone, selection in light zone.", "Affinity maturation.", "Higher affinity wins."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Germline genes", text: "Separate V, D, J, C segments. Present in all cells.", highlight: ['n0'] },
      { title: "V(D)J joining", text: "Random gene assembly. RAG cuts at RSS; TdT adds N bases.", highlight: ['n1'] },
      { title: "Allelic exclusion", text: "One chain per B cell. Productive allele blocks the other.", highlight: ['n2'] },
      { title: "Class switch", text: "Changes constant region. AID, switch regions, cytokines.", highlight: ['n3'] },
      { title: "Hypermutation", text: "Point mutations in V genes. AID in the dark zone, selection in light zone.", highlight: ['n4'] },
    ],
  },
};
