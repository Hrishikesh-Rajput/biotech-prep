import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bi-motifs-domains",
  title: "Protein Properties and Motifs: PROSITE, Profiles and Domains",
  summary: "How computed protein properties, short motifs, profiles and domain families reveal what a new protein does.",
  what: "Once a protein sequence is known, bioinformatics predicts its properties and function from the sequence alone. Simple properties are calculated by tools such as ExPASy ProtParam: molecular weight (about 110 Da per residue on average), theoretical isoelectric point pI, amino acid composition, instability index and the GRAVY value, the grand average of hydropathy, which is the mean Kyte-Doolittle value of all residues. A motif is a short conserved sequence pattern linked to a function, for example the N-glycosylation site or the P-loop that binds ATP or GTP. PROSITE stores motifs as patterns, written with a simple syntax: letters are amino acids, x is any residue, [ST] means serine or threonine, {P} means any residue except proline, x(2,4) means two to four residues of any kind and a hyphen separates positions. Patterns are rigid, so more sensitive profiles are used for divergent families: a profile or position-specific scoring matrix (PSSM) gives a score for every amino acid at every position of a multiple alignment, and the profile hidden Markov model (profile HMM) also scores gaps. Pfam is a large collection of profile HMMs, one for each protein domain family (now hosted by InterPro); SMART and PRINTS (fingerprints made of several motifs) are other collections, and InterPro combines them all. A domain is a longer unit of about 50 to 250 residues that folds independently and often has its own function, such as the SH2 domain or the kinase domain; many proteins are built from several domains, and a motif is smaller than a domain. A motif search therefore predicts function, active sites, modification sites and domain architecture of an unknown protein.",
  why: "A protein with no known function can often be assigned a role, active site or modification site just by matching its sequence to motif and domain databases.",
  history: [
    {"year":"1988","event":"Amos Bairoch begins PROSITE, a database of protein patterns and profiles."},
    {"year":"1997","event":"Sonnhammer, Eddy and Durbin publish Pfam, a database of protein domain families built with hidden Markov models."},
    {"year":"1999","event":"InterPro is launched by EBI and partners to unify PROSITE, Pfam, PRINTS and other signature databases."},
  ],
  now: "InterProScan is run on nearly every new proteome, and protein language models now add to motif-based function prediction.",
  how: [
    "Paste the protein sequence in ProtParam and read MW, pI, composition, instability index and GRAVY.",
    "Worked example (GRAVY): peptide A-V-K with Kyte-Doolittle values A = 1.8, V = 4.2, K = -3.9 gives sum = 2.1, GRAVY = 2.1/3 = +0.7, so it is slightly hydrophobic; a negative GRAVY means a hydrophilic protein.",
    "Scan the sequence against PROSITE patterns: for the pattern N-{P}-[ST]-{P} the stretch N-V-T-A matches (N, not P, T, not P) but N-P-T-A does not because proline sits at position 2.",
    "If a pattern fails, search with a profile or HMM (Pfam, SMART, PSI-BLAST) built from a multiple alignment of the family, which scores each position separately.",
    "Run InterProScan to combine all signatures and draw the domain architecture along the sequence.",
    "Interpret hits: use E-values, check that active-site residues are conserved and then infer function by homology.",
  ],
  production: [
    {"title":"Function prediction","text":"The P-loop motif [AG]-x(4)-G-K-[ST] shows that a new protein probably binds ATP or GTP."},
    {"title":"Domain architecture","text":"Kinase, SH2 and SH3 domains in one protein suggest a signalling role."},
    {"title":"Modification sites","text":"Motifs predict glycosylation, phosphorylation and signal-peptide sites before experiments are planned."},
  ],
  keyPoints: [
    "Motif = short conserved pattern; domain = independently folding unit of about 50 to 250 residues.",
    "PROSITE syntax: x any residue, [AB] either, {AB} not, x(n) or x(n,m) repeat, hyphen separates positions.",
    "Profile or PSSM scores every position; profile HMM also scores gaps; Pfam is a collection of profile HMMs.",
    "ProtParam gives MW, pI, instability index and GRAVY (mean hydropathy; positive = hydrophobic).",
    "InterPro unites PROSITE, Pfam, PRINTS, SMART and other signature databases; InterProScan is its search tool.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Protein properties", '#3B82F6', "Values calculated from the sequence.", "Use ExPASy ProtParam to get MW, pI, instability index and GRAVY.", "GRAVY of A-V-K is +0.7.", "Positive GRAVY = hydrophobic."),
      node('n1', 50, 74, 220, 40, "PROSITE pattern", '#EF4444', "Short exact pattern with a syntax.", "Write residues with x, brackets and braces, then scan the sequence.", "N-{P}-[ST]-{P} is the N-glycosylation site.", "Know the meaning of each symbol."),
      node('n2', 50, 138, 220, 40, "Profile and PSSM", '#F59E0B', "Position-by-position score table.", "Build a multiple alignment and count residues at each column.", "PSI-BLAST uses a PSSM.", "More sensitive than a pattern."),
      node('n3', 50, 202, 220, 40, "Profile HMM", '#10B981', "Profile with gap states.", "Train an HMM on a family alignment and score the query.", "Pfam families use HMMs.", "HMM also models insertions and deletions."),
      node('n4', 50, 266, 220, 40, "Domain", '#8B5CF6', "Folding and functional unit.", "Search Pfam, SMART or CDD to mark domain boundaries.", "SH2, kinase and zinc finger domains.", "Domain is bigger than a motif."),
      node('n5', 50, 330, 220, 40, "InterPro", '#3B82F6', "Combined signature database.", "Run InterProScan to get all matches and GO terms.", "One run gives motifs, domains and families.", "Name PROSITE, Pfam and PRINTS as members."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Protein properties", text: "Values calculated from the sequence. Use ExPASy ProtParam to get MW, pI, instability index and GRAVY.", highlight: ['n0'] },
      { title: "PROSITE pattern", text: "Short exact pattern with a syntax. Write residues with x, brackets and braces, then scan the sequence.", highlight: ['n1'] },
      { title: "Profile and PSSM", text: "Position-by-position score table. Build a multiple alignment and count residues at each column.", highlight: ['n2'] },
      { title: "Profile HMM", text: "Profile with gap states. Train an HMM on a family alignment and score the query.", highlight: ['n3'] },
      { title: "Domain", text: "Folding and functional unit. Search Pfam, SMART or CDD to mark domain boundaries.", highlight: ['n4'] },
      { title: "InterPro", text: "Combined signature database. Run InterProScan to get all matches and GO terms.", highlight: ['n5'] },
    ],
  },
};
