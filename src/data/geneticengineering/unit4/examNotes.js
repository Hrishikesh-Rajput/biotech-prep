// Short revision notes and a labelled drawing for each Unit 4 topic.
import { ci, el, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'gx-transgenic-plants': note(['Draw the Ti plasmid with the T-DNA between two borders and the vir region.', 'Show the T-DNA entering the plant cell nucleus.'], 'Ti plasmid and T-DNA transfer', [
    ci(100, 105, 60, '#FFFFFF', C.grey, 3),
    pa('M130 53 A60 60 0 0 1 157 125', C.green, 8),
    pa('M79 160 A60 60 0 0 1 42 95', C.violet, 8),
    pa('M125 45 L135 62 M162 135 L150 119', C.red, 3),
    re(57, 54, 12, 12, 2, C.amber, C.amber),
    el(270, 105, 32, 45, C.lgreen, C.green, 3), ci(270, 105, 13, C.lblue, C.blue),
    arrow(172, 105, 236), ci(272, 105, 4, C.green, C.green),
  ], [[190, 25, 158, 85, 'T-DNA', 'Gene of interest plus marker; the part moved to the plant.'], [110, 12, 128, 52, 'Border repeats', 'Two 25 bp sequences mark the ends of T-DNA.'],
    [18, 165, 55, 130, 'vir region', 'Genes that cut and transfer the T-strand.'], [30, 25, 60, 56, 'Origin of replication', 'Lets the plasmid copy itself.'],
    [300, 30, 285, 75, 'Plant cell', 'Wounded cell releases acetosyringone.'], [290, 180, 270, 118, 'Nucleus', 'T-DNA integrates into the plant chromosome.']]),
  'gx-transgenic-animals': note(['Draw the fertilised egg with two pronuclei, the needle and the holding pipette.'], 'Pronuclear microinjection', [
    ci(150, 100, 55, C.cream, C.amber, 3), ci(135, 100, 13, C.lblue, C.blue), ci(167, 100, 13, C.lviolet, C.violet),
    pa('M300 92 L180 100 L300 108 Z', C.grey, 2, '#E2E8F0'), ci(172, 100, 3, C.red, C.red),
    re(8, 82, 52, 36, 6, '#E2E8F0', C.grey), pa('M60 95 H98 M60 105 H98', C.grey, 2),
  ], [[150, 15, 150, 47, 'Fertilised egg', 'Zygote with the zona pellucida around it.'], [110, 30, 135, 90, 'Female pronucleus', 'Does not get the DNA.'],
    [210, 185, 167, 112, 'Male pronucleus', 'Larger one; DNA is injected here.'], [275, 60, 245, 97, 'Injection needle', 'Very fine glass needle holding the DNA.'],
    [35, 160, 34, 118, 'Holding pipette', 'Suction holds the egg steady.'], [250, 160, 173, 103, 'DNA construct', 'Gene plus promoter, integrates at random.']]),
  'gx-recombinant-proteins': note(['Draw a fermenter with stirrer, air inlet and harvest line to a column.'], 'Fermenter and purification', [
    re(95, 50, 95, 115, 14, C.lblue, C.blue, 3), pa('M142 25 V138 M120 138 H165', C.grey, 4), ci(142, 20, 9, C.lamber, C.amber),
    pa('M142 165 V188', C.grey, 4), ci(110, 150, 4, '#FFFFFF', C.grey), ci(175, 140, 4, '#FFFFFF', C.grey), ci(165, 100, 5, C.lgreen, C.green), ci(115, 90, 5, C.lgreen, C.green), ci(150, 75, 5, C.lgreen, C.green),
    arrow(192, 110, 238), re(245, 65, 40, 95, 8, C.lamber, C.amber, 3),
  ], [[50, 20, 133, 21, 'Motor', 'Turns the stirrer shaft.'], [30, 100, 98, 100, 'Medium and cells', 'Host cells make the protein.'], [40, 175, 125, 140, 'Impeller', 'Mixes and spreads oxygen.'],
    [200, 185, 144, 178, 'Air inlet', 'Sterile air supply.'], [215, 40, 215, 110, 'Harvest line', 'Broth moves to downstream steps.'], [295, 35, 266, 75, 'Column', 'Chromatography purifies the protein.']]),
  'gx-gene-therapy-ethics': note(['Draw the ex vivo route: cells out, vector in, cells back.'], 'Ex vivo gene therapy', [
    ci(45, 105, 28, C.lred, C.red), ci(45, 105, 10, C.lviolet, C.violet), arrow(78, 105, 122),
    ci(160, 105, 30, C.lgreen, C.green, 3), ci(160, 105, 10, C.lblue, C.blue), ci(160, 40, 16, C.lviolet, C.violet), down(160, 58, 72),
    arrow(196, 105, 244), ci(280, 60, 14, C.lamber, C.amber), pa('M280 74 V125 M255 90 H305 M280 125 L265 165 M280 125 L295 165', C.amber, 4),
  ], [[20, 165, 45, 128, 'Patient cells', 'T cells or stem cells taken from blood.'], [215, 25, 177, 38, 'Viral vector', 'Carries the healthy gene.'],
    [110, 175, 150, 130, 'Transduced cell', 'Gene added and checked outside the body.'], [215, 140, 222, 108, 'Infusion', 'Corrected cells returned to the patient.'], [300, 25, 285, 55, 'Patient', 'Somatic therapy is not inherited.']]),
};
