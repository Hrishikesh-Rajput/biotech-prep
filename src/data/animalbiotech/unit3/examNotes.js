// Short revision notes and a labelled drawing for each Unit 3 topic.
import { ci, el, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'ab-transfection': note(['Draw one cell with four routes: precipitate, lipoplex, electric pulse and virus.'], 'Four ways of transfecting a cell', [
    ci(160, 105, 42, C.lgreen, C.green, 3), ci(160, 105, 14, C.lblue, C.blue),
    ci(45, 45, 7, C.amber, C.amber), ci(60, 38, 6, C.amber, C.amber), ci(52, 58, 6, C.amber, C.amber), arrow(75, 60, 112),
    ci(270, 45, 16, C.lviolet, C.violet), ci(270, 45, 5, C.red, C.red), arrow(248, 62, 205),
    re(50, 120, 10, 60, 2, C.grey, C.grey), re(262, 120, 10, 60, 2, C.grey, C.grey), pa('M62 150 H112 M208 150 H260', C.red, 3),
    pa('M160 20 L170 40 M160 20 L150 40 M160 20 V8', C.violet, 3),
  ], [[30, 20, 52, 48, 'Ca phosphate', 'DNA precipitate taken in by endocytosis.'], [300, 18, 272, 40, 'Lipoplex', 'Cationic lipid wraps the DNA and fuses with the membrane.'],
    [30, 186, 55, 175, 'Electrodes', 'Pulse opens temporary pores in the membrane.'], [300, 186, 267, 175, 'Pulse field', 'Short high voltage; cells recover afterwards.'],
    [215, 85, 195, 90, 'Cell membrane', 'DNA must cross this barrier.'], [110, 190, 160, 108, 'Nucleus', 'Gene is expressed after reaching it.'], [200, 12, 168, 18, 'Viral vector', 'Virus delivers the gene by infection.']]),
  'ab-transgenic-animals': note(['Draw the blastocyst with the inner cell mass and the ES cell injection needle.'], 'ES-cell injection into a blastocyst', [
    ci(130, 105, 58, C.cream, C.amber, 3), ci(130, 105, 44, C.lblue, C.blue),
    el(105, 125, 24, 16, C.lviolet, C.violet, 3), ci(98, 123, 5, C.lgreen, C.green), ci(112, 130, 5, C.lgreen, C.green),
    pa('M300 80 L196 100 L300 118 Z', C.grey, 2, '#E2E8F0'), ci(180, 102, 4, C.red, C.red),
    re(8, 88, 46, 30, 6, '#E2E8F0', C.grey), pa('M54 98 H74 M54 108 H74', C.grey, 2),
  ], [[130, 15, 130, 50, 'Trophoblast', 'Outer cell layer that forms the placenta.'], [210, 160, 160, 105, 'Blastocoel', 'Fluid-filled cavity.'], [40, 165, 90, 130, 'Inner cell mass', 'Cells that form the embryo and ES cells.'],
    [285, 50, 250, 90, 'Injection needle', 'Carries the ES cells into the cavity.'], [35, 60, 32, 90, 'Holding pipette', 'Holds the embryo still.'], [230, 15, 182, 100, 'Injected ES cells', 'Targeted cells that join the embryo to form a chimera.']]),
  'ab-cloning-nuclear-transfer': note(['Draw the SCNT flow: enucleated egg, donor cell, fused embryo, blastocyst and surrogate.'], 'Somatic cell nuclear transfer', [
    ci(55, 120, 34, C.cream, C.amber, 3), pa('M10 120 H32', C.grey, 4),
    ci(150, 40, 15, C.lgreen, C.green), ci(150, 40, 6, C.lblue, C.blue), down(150, 58, 88),
    ci(150, 120, 34, C.cream, C.amber, 3), ci(150, 120, 10, C.lblue, C.blue), arrow(190, 120, 222),
    ci(262, 120, 26, '#FFFFFF', C.violet, 3), el(250, 118, 12, 10, C.lviolet, C.violet),
  ], [[20, 70, 20, 110, 'Pipette', 'Removes the egg nucleus (enucleation).'], [90, 175, 62, 150, 'Enucleated egg', 'Cytoplasm only, with mitochondria.'],
    [215, 25, 165, 38, 'Donor cell', 'Somatic cell in G0 gives the nucleus.'], [150, 190, 150, 148, 'Fused embryo', 'Electric pulse fuses cell and egg, then activates it.'],
    [270, 190, 262, 148, 'Blastocyst', 'Transferred to a surrogate mother.'], [295, 60, 262, 94, 'Inner cell mass', 'Becomes the clone.']]),
  'ab-assisted-reproduction': note(['Draw MOET: donor, hormone and AI, flushing, embryo, recipient.'], 'MOET steps', [
    re(8, 80, 60, 40, 10, C.lamber, C.amber, 3), pa('M14 80 V68 M60 80 V68', C.amber, 4),
    arrow(72, 100, 108), pa('M128 140 V90 L115 65 M128 90 L145 65', C.red, 4), ci(115, 60, 5, C.lviolet, C.violet), ci(147, 60, 5, C.lviolet, C.violet),
    arrow(160, 100, 196), ci(222, 100, 18, C.cream, C.amber, 2), ci(222, 100, 6, C.lviolet, C.violet), ci(222, 100, 24, 'none', C.grey, 1),
    arrow(250, 100, 262), re(268, 80, 46, 40, 10, C.lgreen, C.green, 3), ci(290, 100, 5, C.lviolet, C.violet),
  ], [[38, 150, 38, 125, 'Donor cow', 'Superovulated with FSH or eCG and inseminated.'], [95, 175, 128, 130, 'Uterine horns', 'Flushed on about day 7.'], [165, 20, 130, 85, 'Catheter', 'Flushing medium washes embryos out.'],
    [222, 150, 222, 125, 'Embryo', 'Graded, then fresh or frozen.'], [290, 165, 290, 122, 'Recipient cow', 'Synchronised; carries the pregnancy.'], [220, 55, 222, 82, 'Dish', 'Embryos checked under the microscope.']]),
  'ab-livestock-editing': note(['Draw Cas9 with guide RNA cutting the DNA, and a donor template for knock-in.'], 'CRISPR-Cas9 knock-in in an animal gene', [
    re(10, 118, 300, 10, 2, C.lblue, C.blue), re(10, 132, 300, 10, 2, C.lblue, C.blue),
    el(150, 85, 45, 36, C.lviolet, C.violet, 3), pa('M140 118 Q140 150 120 165', C.green, 4), pa('M150 112 V150', C.red, 4),
    pa('M95 118 V142', C.red, 3), re(205, 160, 90, 18, 4, C.lamber, C.amber, 3), pa('M205 160 V142 M295 160 V142', C.amber, 2),
    pa('M165 118 V142', C.red, 3),
  ], [[25, 80, 40, 115, 'Target DNA', 'Gene to be edited, such as POLLED or CD163.'], [150, 15, 150, 55, 'Cas9', 'Enzyme that cuts both DNA strands.'],
    [60, 175, 122, 164, 'Guide RNA', 'Matches the target and leads Cas9 to it.'], [225, 100, 165, 130, 'Double-strand break', 'Repaired by NHEJ (knock-out) or HDR (knock-in).'],
    [300, 115, 250, 158, 'Donor template', 'Homology arms plus new gene for knock-in.'], [262, 60, 192, 90, 'PAM site', 'Short motif next to the target needed for cutting.']]),
};
