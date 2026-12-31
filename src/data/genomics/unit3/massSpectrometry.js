import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-mass-spectrometry",
  title: "Mass Spectrometry: MALDI-TOF, ESI and Tandem MS",
  summary: "Ionise peptides, measure m/z, fragment to read sequence.",
  what: "A mass spectrometer measures the mass-to-charge ratio (m/z) of ions in a vacuum. It has an ion source, a mass analyser and a detector. Proteins and peptides are fragile, so soft ionisation is needed. In MALDI (matrix-assisted laser desorption/ionisation) the peptides are mixed with an organic matrix such as alpha-cyano-4-hydroxycinnamic acid (CHCA) or sinapinic acid and dried on a plate; a pulsed laser vaporises the matrix and charges the sample, mostly as singly charged ions [M+H]+. In ESI (electrospray ionisation) a liquid flows through a fine needle at high voltage, forming a spray of charged droplets that shrink and release multiply charged ions [M+nH]n+, so it couples easily to liquid chromatography (LC-MS). In the time-of-flight (TOF) analyser all ions get the same kinetic energy zeV in an accelerating field of V volts, so lighter ions fly faster and reach the detector first: t = L sqrt(m / 2zeV), where L is the flight tube length, m the mass, z the charge number and e the elementary charge. The m/z value is the mass of the ion divided by its charge number. Other analysers are quadrupole, ion trap and Orbitrap; tandem MS (MS/MS) selects one peptide ion, fragments it by collision (CID) with gas and measures the fragments, so the sequence can be read. Fragment ions are called b ions (N-terminal) and y ions (C-terminal), and the gap between neighbouring peaks in a series equals one amino acid residue mass.",
  why: "It is the central tool to identify proteins and modifications from tiny amounts of sample.",
  history: [
    {"year":"1988","event":"Karas and Hillenkamp introduce MALDI; Tanaka uses laser desorption of proteins in the same year."},
    {"year":"1989","event":"John Fenn shows electrospray ionisation of large biomolecules."},
    {"year":"2002","event":"Fenn and Tanaka share the Nobel Prize in Chemistry (with Wuthrich) for soft ionisation methods."},
  ],
  now: "LC-MS/MS on Orbitrap and Q-TOF instruments identifies thousands of proteins in a single run.",
  how: [
    "Digest or prepare the sample; for MALDI spot it with matrix on a target plate, for ESI separate peptides by nano-LC and spray them.",
    "Ionise the molecules in the source: MALDI gives mostly [M+H]+, ESI gives [M+nH]n+ with m/z = (M + n x 1.00728) / n.",
    "Accelerate ions and separate them in the analyser; in TOF, t = L sqrt(m / 2zeV). Example: L = 1.0 m, V = 20 kV, z = 1, m = 1000 Da = 1.6605e-24 kg gives t = about 16.1 microseconds; 4000 Da gives about 32.2 microseconds (t is proportional to the square root of m/z).",
    "Worked m/z: a peptide of M = 1000.00 Da gives [M+H]+ at 1001.01 and [M+2H]2+ at (1000.00 + 2.01456) / 2 = 501.01. For a protein, two adjacent ESI peaks m1 = 1112.12 and m2 = 1001.01 give z = (m2 - 1.008) / (m1 - m2) = 9 and M = 9 x (1112.12 - 1.008) = 10000 Da.",
    "Tandem MS: select a precursor ion in MS1, fragment it in a collision cell (CID), record the fragments in MS2.",
    "Read the sequence from the ladder of b and y ions; the difference between peaks equals a residue mass (Gly 57.021, Ala 71.037, Ser 87.032, Leu or Ile 113.084).",
  ],
  production: [
    {"title":"Peptide mass fingerprints","text":"MALDI-TOF quickly measures the masses of tryptic peptides of a spot cut from a gel."},
    {"title":"LC-MS/MS proteomics","text":"ESI coupled to nano-LC sequences thousands of peptides from a whole-cell digest."},
    {"title":"Clinical and microbial typing","text":"MALDI-TOF fingerprints of whole bacteria identify species within minutes in hospital labs."},
  ],
  keyPoints: [
    "m/z is the mass of the ion divided by its charge number; the unit is Th (thomson), often written as plain m/z.",
    "MALDI makes mainly singly charged ions; ESI makes multiply charged ions and links to LC.",
    "TOF: t = L sqrt(m / 2zeV); t squared is proportional to m/z, so lighter ions arrive first.",
    "Tandem MS (MS/MS) gives sequence through b and y fragment ions after CID.",
    "Instrument path: source, analyser (TOF, quadrupole, ion trap, Orbitrap), detector, data system.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Sample inlet", '#3B82F6', "Brings the sample into the source.", "Plate with matrix for MALDI; LC and needle for ESI.", "Peptides eluting from nano-LC.", "MALDI solid, ESI liquid."),
      node('n1', 50, 74, 220, 40, "Ion source", '#EF4444', "Makes gas-phase ions softly.", "Laser pulse (MALDI) or high voltage spray (ESI).", "[M+H]+ or [M+nH]n+.", "Soft ionisation."),
      node('n2', 50, 138, 220, 40, "Mass analyser", '#F59E0B', "Separates ions by m/z.", "TOF flight tube, quadrupole, ion trap or Orbitrap.", "t = L sqrt(m/2zeV).", "Know the TOF formula."),
      node('n3', 50, 202, 220, 40, "Collision cell", '#10B981', "Fragments a chosen ion.", "Collision with argon or nitrogen gas (CID).", "b and y ions.", "Used in MS/MS."),
      node('n4', 50, 266, 220, 40, "Detector", '#8B5CF6', "Counts ions that arrive.", "Electron multiplier or microchannel plate.", "Signal against m/z.", "Gives the spectrum."),
      node('n5', 50, 330, 220, 40, "Data system", '#3B82F6', "Turns the spectrum into peptide lists.", "Peak picking and database search.", "Peak list for Mascot.", "Next topic."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Sample inlet", text: "Brings the sample into the source. Plate with matrix for MALDI; LC and needle for ESI.", highlight: ['n0'] },
      { title: "Ion source", text: "Makes gas-phase ions softly. Laser pulse (MALDI) or high voltage spray (ESI).", highlight: ['n1'] },
      { title: "Mass analyser", text: "Separates ions by m/z. TOF flight tube, quadrupole, ion trap or Orbitrap.", highlight: ['n2'] },
      { title: "Collision cell", text: "Fragments a chosen ion. Collision with argon or nitrogen gas (CID).", highlight: ['n3'] },
      { title: "Detector", text: "Counts ions that arrive. Electron multiplier or microchannel plate.", highlight: ['n4'] },
      { title: "Data system", text: "Turns the spectrum into peptide lists. Peak picking and database search.", highlight: ['n5'] },
    ],
  },
};
