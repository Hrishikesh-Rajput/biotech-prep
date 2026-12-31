import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-protein-identification",
  title: "Protein Identification and Quantitation",
  summary: "Peptide mass fingerprinting, database search, SILAC and iTRAQ.",
  what: "After MS the peptide masses must be matched to a protein. In peptide mass fingerprinting (PMF) a single protein, for example a spot from a 2-DE gel, is digested with trypsin, which cuts after lysine and arginine except before proline. The MALDI-TOF masses of the peptides are compared with theoretical digests of every protein in a sequence database using search engines such as Mascot. The protein with the most matching masses within the mass tolerance, written in ppm = (observed - theoretical) / theoretical x 10 to the power 6, gets the best score. In shotgun (bottom-up) proteomics a complex mixture is digested, separated by LC and analysed by MS/MS; every MS/MS spectrum is matched with theoretical fragment spectra by search engines such as SEQUEST, Mascot, X!Tandem or MaxQuant, and peptides are assembled into proteins. A decoy (reversed) database is searched as well to estimate the false discovery rate, usually set to 1 percent. Quantitation can be label-free (peak area or spectral counts) or labelled. In SILAC cells grow in medium with normal (light) or heavy lysine and arginine carrying 13C, so every tryptic peptide shows a mass shift; the samples are mixed early and the heavy to light ratio of the peak pairs gives relative abundance. In iTRAQ and TMT, peptides from up to 4, 8 (iTRAQ) or more samples are chemically tagged with isobaric tags; the tags have the same mass in MS1 but release reporter ions (m/z 114 to 117 for 4-plex iTRAQ) in MS/MS whose intensities give the ratios.",
  why: "Identification tells which proteins are present, and quantitation shows how their amounts change between conditions.",
  history: [
    {"year":"1993","event":"Several groups introduce peptide mass fingerprinting for protein identification by database matching."},
    {"year":"1994","event":"Eng, McCormack and Yates describe SEQUEST, matching MS/MS spectra to a sequence database."},
    {"year":"2002","event":"Ong, Mann and colleagues introduce SILAC for accurate quantitative proteomics."},
  ],
  now: "Data-dependent shotgun LC-MS/MS with isobaric tags or label-free methods is the standard way to profile proteomes of cells and patients.",
  how: [
    "Digest the proteins with trypsin (cut after K or R, not before P) to give peptides of the best size for MS.",
    "Run MS or LC-MS/MS and make a peak list of m/z and intensity values.",
    "Search the database with Mascot, SEQUEST or similar; for PMF count matching masses within tolerance, for MS/MS match fragment spectra.",
    "Check the score and the false discovery rate with a decoy database; accept about 1 percent FDR. Worked example: observed 1000.0050 and theoretical 1000.0000 give (0.0050 / 1000.0000) x 10 to the power 6 = 5 ppm.",
    "For SILAC mix light and heavy cells 1:1, digest, run LC-MS and compare peak pairs. Worked example: light peak area 2.0e6 and heavy peak area 4.0e6 give H/L = 2.0, a twofold increase.",
    "For iTRAQ label each digest with a different tag, pool, fragment and compare reporter ion intensities at 114 to 117.",
  ],
  production: [
    {"title":"Biomarker discovery","text":"Quantitative comparison of cancer and normal plasma or tissue finds candidate marker proteins."},
    {"title":"Drug target response","text":"SILAC or iTRAQ shows how thousands of proteins change after a drug treatment."},
    {"title":"Gel spot identification","text":"PMF identifies a protein from a single 2-DE spot in minutes."},
  ],
  keyPoints: [
    "PMF: trypsin digest, MALDI-TOF masses, search database; works best for a single, pure protein.",
    "Shotgun proteomics: digest complex mixture, LC-MS/MS, search; a decoy database sets the FDR (often 1 percent).",
    "SILAC is metabolic labelling with heavy Lys and Arg (13C); the samples are mixed before processing.",
    "iTRAQ and TMT are chemical isobaric labels; quantitation comes from reporter ions in MS/MS.",
    "Mass accuracy is given in ppm; search engines are Mascot, SEQUEST, X!Tandem and MaxQuant.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Protein mixture", '#3B82F6', "Starting sample from cells or tissue.", "Extract and, if needed, fractionate.", "Whole-cell lysate.", "Shotgun starts here."),
      node('n1', 50, 74, 220, 40, "Trypsin digestion", '#EF4444', "Makes peptides.", "Cleaves after K and R, not before P.", "Peptides of 6 to 20 residues.", "Know the rule."),
      node('n2', 50, 138, 220, 40, "LC separation", '#F59E0B', "Spreads peptides over time.", "Reversed-phase nano-LC gradient.", "Peptides eluting for 1 to 2 hours.", "Reduces complexity."),
      node('n3', 50, 202, 220, 40, "MS and MS/MS", '#10B981', "Measures mass and fragments.", "Survey scan, then fragment top ions.", "Data-dependent acquisition.", "Spectra feed the search."),
      node('n4', 50, 266, 220, 40, "Database search", '#8B5CF6', "Matches spectra to sequences.", "Mascot, SEQUEST, decoy FDR.", "Score and 1 percent FDR.", "Peptides are assembled into proteins."),
      node('n5', 50, 330, 220, 40, "Quantitation", '#3B82F6', "Compares amounts.", "SILAC ratios, iTRAQ reporters, label-free peaks.", "H/L = 2.0.", "Relative, not absolute."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Protein mixture", text: "Starting sample from cells or tissue. Extract and, if needed, fractionate.", highlight: ['n0'] },
      { title: "Trypsin digestion", text: "Makes peptides. Cleaves after K and R, not before P.", highlight: ['n1'] },
      { title: "LC separation", text: "Spreads peptides over time. Reversed-phase nano-LC gradient.", highlight: ['n2'] },
      { title: "MS and MS/MS", text: "Measures mass and fragments. Survey scan, then fragment top ions.", highlight: ['n3'] },
      { title: "Database search", text: "Matches spectra to sequences. Mascot, SEQUEST, decoy FDR.", highlight: ['n4'] },
      { title: "Quantitation", text: "Compares amounts. SILAC ratios, iTRAQ reporters, label-free peaks.", highlight: ['n5'] },
    ],
  },
};
