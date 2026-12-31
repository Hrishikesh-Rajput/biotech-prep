// Short revision notes and a labelled drawing for each Unit 3 topic.
import { el, ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'gp-protein-separation': note(['Draw the IPG strip on top of the gel; pI across, Mr down.'], '2-DE workflow', [
    re(60, 6, 200, 14, 3, C.lamber, C.amber), re(60, 28, 200, 130, 6, C.lblue, C.blue),
    ci(95, 55, 6, C.grey, C.grey), ci(130, 70, 9, C.grey, C.grey), ci(160, 95, 7, C.grey, C.grey), ci(190, 60, 5, C.grey, C.grey),
    ci(215, 110, 8, C.grey, C.grey), ci(120, 125, 5, C.grey, C.grey), ci(175, 135, 6, C.grey, C.grey), ci(235, 80, 5, C.grey, C.grey),
    pa('M60 172 H260 l-6 -5 m6 5 l-6 5', C.grey, 2.5), down(40, 30, 156),
  ], [[290, 12, 262, 13, 'IPG strip', 'First dimension: IEF by pI.'], [290, 60, 258, 75, 'SDS-PAGE gel', 'Second dimension by Mr.'], [160, 190, 160, 175, 'pI axis', 'Acidic left, basic right.'],
    [14, 100, 38, 100, 'Mr axis', 'Large proteins on top.'], [290, 120, 217, 111, 'Protein spot', 'One protein form; cut for MS.'], [60, 188, 100, 128, 'Low spot', 'Small protein, runs far.']]),
  'gp-mass-spectrometry': note(['Draw source, flight tube and detector with a spectrum below.'], 'MALDI-TOF path', [
    pa('M30 18 L36 58', C.red, 3), re(8, 60, 56, 60, 6, C.lviolet, C.violet), pa('M72 62 V118', C.amber, 4),
    re(78, 75, 160, 30, 6, C.lblue, C.blue), arrow(90, 90, 228), re(244, 65, 50, 50, 6, C.lgreen, C.green),
    pa('M85 190 H300', C.grey, 2), pa('M110 190 V176 M150 190 V150 M190 190 V170 M230 190 V160 M270 190 V182', C.red, 3),
  ], [[60, 22, 33, 40, 'Laser pulse', 'Hits matrix and sample.'], [30, 140, 30, 122, 'Ion source', 'MALDI or ESI makes ions.'], [95, 40, 72, 66, 'Accelerating field', 'Gives all ions energy zeV.'],
    [170, 40, 170, 76, 'Flight tube', 't = L sqrt(m/2zeV).'], [270, 40, 270, 64, 'Detector', 'Counts arriving ions.'], [300, 150, 270, 184, 'Mass spectrum', 'Intensity against m/z.']]),
  'gp-protein-identification': note(['Draw shotgun proteomics as lysate, digest, LC, MS/MS, database.'], 'Shotgun proteomics', [
    re(5, 40, 58, 40, 6, C.lamber, C.amber), arrow(64, 60, 78), re(80, 40, 58, 40, 6, C.lgreen, C.green), arrow(139, 60, 153),
    re(155, 40, 58, 40, 6, C.lblue, C.blue), arrow(214, 60, 228), re(230, 40, 58, 40, 6, C.lviolet, C.violet),
    down(259, 82, 118), el(259, 140, 42, 20, C.lred, C.red), pa('M215 140 H170 l6 -5 m-6 5 l6 5', C.grey, 2.5), re(70, 120, 98, 40, 6, C.cream, C.amber),
  ], [[34, 15, 34, 40, 'Protein lysate', 'Complex mixture.'], [109, 15, 109, 40, 'Trypsin digest', 'Peptides with K or R ends.'], [184, 15, 184, 40, 'LC column', 'Spreads peptides over time.'],
    [259, 15, 259, 40, 'MS and MS/MS', 'Spectra of fragments.'], [290, 185, 270, 158, 'Database', 'Search with decoy for 1 percent FDR.'], [119, 185, 119, 160, 'Protein list', 'Identified and quantified.']]),
  'gp-protein-interactions': note(['Draw bait on BD and prey on AD turning on the reporter.'], 'Y2H principle', [
    pa('M15 160 H305', C.grey, 3), re(40, 152, 36, 16, 3, C.lamber, C.amber), re(170, 148, 100, 24, 5, C.lgreen, C.green),
    re(45, 122, 26, 24, 4, C.lblue, C.blue), ci(58, 100, 20, C.lred, C.red), ci(86, 74, 20, C.lviolet, C.violet),
    re(95, 98, 30, 22, 4, C.lamber, C.amber), pa('M125 112 L185 146', C.grey, 2.5),
  ], [[20, 40, 52, 84, 'Bait', 'Protein of interest.'], [140, 30, 104, 62, 'Prey', 'Library protein.'], [20, 110, 44, 132, 'DNA-binding domain', 'BD sits on the UAS site.'],
    [185, 100, 124, 112, 'Activation domain', 'AD recruits transcription.'], [60, 190, 58, 168, 'UAS', 'Upstream binding site.'], [230, 120, 230, 146, 'Reporter gene', 'HIS3 or lacZ turns on.']]),
  'gp-ptm-structural': note(['Draw a protein with phosphate, glycan, ubiquitin, acetyl and methyl tags.'], 'PTM types', [
    el(150, 105, 70, 48, C.lblue, C.blue), pa('M104 87 L112 95', C.red, 2), ci(100, 80, 8, C.lred, C.red),
    pa('M200 75 L225 50 M225 50 L245 40 M225 50 L240 62', C.amber, 2.5), ci(225, 50, 6, C.amber, C.amber), ci(245, 40, 6, C.amber, C.amber), ci(240, 62, 6, C.amber, C.amber),
    ci(165, 50, 8, C.violet, C.violet), ci(183, 32, 8, C.violet, C.violet), ci(201, 16, 8, C.violet, C.violet),
    re(135, 152, 16, 16, 3, C.lgreen, C.green), ci(195, 148, 7, C.lamber, C.amber),
  ], [[30, 60, 93, 80, 'Phosphate', 'Ser, Thr or Tyr; plus 79.966 Da.'], [290, 70, 246, 45, 'Glycan', 'Sugar chain on Asn or Ser or Thr.'], [290, 20, 209, 17, 'Ubiquitin', 'Chain tags protein for the proteasome.'],
    [100, 185, 142, 168, 'Acetyl', 'Plus 42.011 Da on Lys.'], [230, 185, 197, 154, 'Methyl', 'Plus 14.016 Da on Lys or Arg.'], [30, 130, 85, 118, 'Protein', 'Folded chain that is modified.']]),
};
