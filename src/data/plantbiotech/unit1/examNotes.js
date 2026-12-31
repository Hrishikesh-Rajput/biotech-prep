// Short revision notes and a labelled drawing for each Unit 1 topic.
import { ci, re, pa, arrow, note, C } from '../../molbio/draw';

export default {
  'pt-history': note(['Draw cell, callus, shoot and plant in a cycle.', 'Write Haberlandt 1902.'], 'Totipotency cycle', [
    ci(50, 100, 28, C.lgreen, C.green), ci(50, 100, 8, C.green, C.green), arrow(82, 100, 110),
    ci(150, 100, 32, C.lamber, C.amber), ci(140, 92, 6, C.cream, C.amber), ci(160, 108, 7, C.cream, C.amber), arrow(188, 100, 215),
    pa('M255 170 V110', C.green, 4), pa('M255 130 q-25 -8 -30 -25 M255 125 q25 -8 30 -25 M255 110 q-12 -20 0 -35 q12 15 0 35', C.green, 3), pa('M235 170 H275', C.amber, 4),
  ], [[50, 30, 50, 75, 'Single cell', 'Totipotent plant cell.'], [150, 30, 150, 70, 'Callus', 'Dedifferentiated dividing cells.'],
    [285, 30, 270, 90, 'Plantlet', 'Redifferentiated shoots and roots.'], [100, 160, 100, 102, 'Hormones', 'Medium signals steer fate.'], [150, 185, 150, 135, 'Dedifferentiation', 'Cell goes back to dividing.']]),
  'pt-laboratory-aseptic': note(['Draw the work flow: wash, media, autoclave, hood, growth room.'], 'Lab layout and hood', [
    re(10, 20, 55, 50, 4, C.lblue, C.blue), re(80, 20, 55, 50, 4, C.lamber, C.amber), re(150, 20, 55, 50, 4, C.lred, C.red), arrow(66, 45, 79), arrow(136, 45, 149),
    re(215, 20, 95, 50, 4, C.lgreen, C.green), arrow(206, 45, 214),
    re(60, 110, 120, 70, 6, C.cream, C.grey), pa('M65 125 H175', C.blue, 3), re(95, 145, 50, 30, 3, C.lgreen, C.green), ci(160, 160, 5, C.lamber, C.amber),
    re(210, 115, 95, 60, 6, C.lgreen, C.green), re(220, 125, 30, 15, 2, '#FFFFFF', C.green), re(260, 125, 30, 15, 2, '#FFFFFF', C.green), re(220, 150, 30, 15, 2, '#FFFFFF', C.green),
  ], [[20, 100, 37, 70, 'Washing area', 'Cleans glassware.'], [90, 100, 107, 70, 'Media room', 'Make and set pH.'], [160, 100, 177, 70, 'Autoclave', '121 °C, 15 psi, 15 min.'],
    [265, 100, 262, 70, 'Growth room', '25 °C, 16 h light.'], [40, 190, 120, 126, 'HEPA filter', 'Clean air flows out.'], [190, 190, 120, 160, 'Culture vessel', 'Explant on medium in hood.']]),
  'pt-media-ms': note(['Show the six parts of MS medium.', 'Sucrose 3 percent, agar 0.8 percent, pH 5.7.'], 'Culture vessel and medium', [
    re(100, 40, 120, 130, 12, '#FFFFFF', C.grey, 3), re(104, 105, 112, 61, 8, C.lamber, C.amber), pa('M160 105 V75 M160 90 q-18 -10 -20 -25 M160 85 q18 -10 20 -25', C.green, 3),
    re(95, 28, 130, 14, 4, C.lblue, C.blue), pa('M110 125 H210', C.cream, 2), ci(130, 145, 4, C.red, C.red), ci(190, 140, 4, C.blue, C.blue),
  ], [[30, 30, 98, 35, 'Closure', 'Cap or film keeps microbes out.'], [30, 90, 150, 70, 'Explant', 'Shoot placed on medium.'], [290, 40, 200, 110, 'Agar gel', '0.6 to 0.8 percent.'],
    [290, 110, 215, 140, 'Sucrose', '3 percent carbon source.'], [30, 165, 130, 148, 'Salts', 'Macro, micro, iron EDTA.'], [290, 175, 190, 142, 'Vitamins', 'Thiamine, inositol.']]),
  'pt-growth-regulators': note(['Draw the auxin to cytokinin ratio chart.'], 'Auxin and cytokinin ratio', [
    pa('M40 20 V170 H300', C.grey), re(60, 120, 50, 45, 3, C.lgreen, C.green), re(130, 120, 50, 45, 3, C.lamber, C.amber), re(200, 120, 50, 45, 3, C.lblue, C.blue),
    pa('M85 115 V70 M85 90 q-15 -8 -18 -20 M85 85 q15 -8 18 -20', C.green, 3), ci(155, 95, 18, C.lamber, C.amber), pa('M225 115 V60 M225 80 l-10 -8 M225 90 l10 -8 M225 100 l-10 -8', C.blue, 3),
  ], [[20, 190, 85, 168, 'High cytokinin', 'Shoots form.'], [160, 190, 155, 168, 'Equal ratio', 'Callus forms.'], [290, 190, 225, 168, 'High auxin', 'Roots form.'],
    [30, 40, 40, 60, 'Growth', 'Organ outcome.'], [250, 25, 225, 60, 'Root', 'Auxin driven.'], [120, 40, 155, 80, 'Callus', 'Mass of cells.']]),
  'pt-callus-organogenesis': note(['Draw three pathways from callus.', 'Label globular, heart, torpedo stages.'], 'Pathways from callus', [
    ci(60, 100, 30, C.lamber, C.amber), ci(52, 92, 6, C.cream, C.amber), ci(70, 108, 7, C.cream, C.amber),
    pa('M90 90 L150 40', C.grey, 2.5), pa('M90 100 L150 100', C.grey, 2.5), pa('M90 110 L150 160', C.grey, 2.5),
    pa('M180 55 V25 M180 40 q-12 -6 -14 -16 M180 36 q12 -6 14 -16', C.green, 3),
    ci(170, 100, 8, C.lgreen, C.green), re(190, 92, 14, 16, 6, C.lgreen, C.green), pa('M222 100 l10 -12 l10 12 l-10 12 z', C.green, 2, C.lgreen),
    ci(260, 160, 22, C.lamber, C.amber, 3), ci(260, 160, 9, C.lgreen, C.green),
  ], [[40, 30, 50, 80, 'Callus', 'Auxin induced mass.'], [120, 20, 180, 28, 'Shoot bud', 'Organogenesis, high cytokinin.'], [100, 185, 150, 150, 'Embryo', 'Somatic embryogenesis.'],
    [215, 60, 197, 95, 'Heart stage', 'Embryo with two lobes.'], [300, 110, 242, 105, 'Torpedo stage', 'Elongated embryo.'], [300, 190, 275, 172, 'Alginate bead', 'Synthetic seed coat.']]),
};
