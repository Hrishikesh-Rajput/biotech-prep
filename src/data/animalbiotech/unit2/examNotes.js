// Short revision notes and a labelled drawing for each Unit 2 topic.
import { el, ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'ab-subculture': note(['Draw the monolayer, trypsin step and the split into new flasks.'], 'Passage of adherent cells', [
    re(10, 40, 100, 80, 8, C.lblue, C.blue), ci(25, 112, 7, C.cream, C.amber), ci(41, 112, 7, C.cream, C.amber), ci(57, 112, 7, C.cream, C.amber), ci(73, 112, 7, C.cream, C.amber), ci(89, 112, 7, C.cream, C.amber),
    arrow(115, 80, 155), ci(135, 55, 8, C.lviolet, C.violet),
    re(160, 40, 100, 80, 8, C.lblue, C.blue), ci(180, 70, 6, C.cream, C.amber), ci(215, 90, 6, C.cream, C.amber), ci(240, 65, 6, C.cream, C.amber), ci(195, 103, 6, C.cream, C.amber), ci(245, 103, 6, C.cream, C.amber),
    down(210, 125, 148), re(165, 152, 40, 36, 5, C.lblue, C.blue), re(215, 152, 40, 36, 5, C.lblue, C.blue), ci(178, 180, 4, C.cream, C.amber), ci(228, 180, 4, C.cream, C.amber),
  ], [[20, 20, 41, 108, 'Adherent monolayer', 'Cells stuck to the plastic.'], [135, 20, 135, 48, 'Trypsin-EDTA', 'Cuts adhesion proteins; removes Ca and Mg.'],
    [290, 30, 242, 67, 'Rounded cells', 'Detached single cells.'], [290, 100, 245, 100, 'Pipette to separate', 'Neutralise with serum first.'], [290, 165, 255, 170, 'New flasks', 'Split ratio, for example 1:4.']]),
  'ab-counting-viability': note(['Draw the Neubauer grid and mark the central square.'], 'Haemocytometer grid', [
    re(90, 30, 140, 140, 0, '#FFFFFF', C.grey), pa('M137 30 V170 M183 30 V170 M90 77 H230 M90 123 H230', C.grey, 2), re(137, 77, 46, 46, 0, C.lamber, C.amber, 3),
    ci(150, 90, 4, '#FFFFFF', C.grey), ci(165, 100, 4, '#FFFFFF', C.grey), ci(172, 88, 4, '#FFFFFF', C.grey), ci(150, 113, 4, C.blue, C.blue), ci(172, 112, 4, C.blue, C.blue), ci(110, 50, 4, '#FFFFFF', C.grey), ci(205, 145, 4, '#FFFFFF', C.grey),
  ], [[30, 30, 92, 32, 'Neubauer grid', 'Etched counting chamber.'], [270, 30, 160, 78, 'Large square', '1 mm x 1 mm; 10^-4 mL.'], [275, 85, 172, 88, 'Live cell', 'Clear; excludes trypan blue.'],
    [275, 150, 172, 113, 'Dead cell', 'Blue from trypan blue.'], [30, 160, 138, 122, 'Depth 0.1 mm', 'Cells/mL = mean x dilution x 10^4.']]),
  'ab-growth-curve': note(['Label axes and four phases; show PDT on the log phase.'], 'Growth curve of a culture', [
    pa('M45 15 V175 H305', C.grey), pa('M50 150 H85 C105 150 110 140 120 125 L180 62 C190 50 200 48 215 48 H245 C262 48 272 75 295 120', C.blue, 4),
    pa('M120 150 V125 M150 150 V92', C.grey, 1.5),
  ], [[20, 30, 45, 30, 'Log cell number', 'Vertical axis.'], [70, 100, 70, 148, 'Lag', 'Cells recover and attach.'], [100, 50, 150, 92, 'Log phase', 'Doubling every PDT.'],
    [235, 20, 230, 48, 'Plateau', 'Crowding; contact inhibition.'], [300, 70, 280, 92, 'Decline', 'Cells die.'], [215, 175, 215, 168, 'Time (h)', 'PDT = t ln2 / ln(Nf/Ni).']]),
  'ab-large-scale': note(['Sketch a stirred tank with impeller and sparger; add roller bottle and hollow fibre.'], 'Large-scale culture systems', [
    re(90, 35, 100, 125, 12, C.lblue, C.blue), pa('M140 15 V130 M120 130 H160', C.grey, 3), pa('M110 150 H170', C.grey, 3), ci(115, 140, 3, '#FFFFFF', C.blue), ci(165, 140, 3, '#FFFFFF', C.blue), ci(130, 120, 3, '#FFFFFF', C.blue),
    ci(110, 75, 6, C.cream, C.amber), ci(165, 90, 6, C.cream, C.amber), ci(125, 100, 6, C.cream, C.amber),
    re(210, 80, 90, 40, 14, C.lgreen, C.green), pa('M220 70 q40 -25 70 0 l-8 -2 m8 2 l-4 8', C.grey, 2),
    re(10, 50, 60, 100, 6, C.lamber, C.amber), pa('M25 55 V145 M40 55 V145 M55 55 V145', C.red, 3),
  ], [[20, 25, 40, 55, 'Hollow fibre', 'Medium inside, cells outside.'], [140, 15, 140, 25, 'Impeller shaft', 'Gentle, low-shear mixing.'], [225, 25, 255, 100, 'Roller bottle', 'Slow rotation; wet inner wall.'],
    [225, 160, 165, 92, 'Microcarrier', 'Bead carrying adherent cells.'], [140, 185, 140, 150, 'Sparger', 'Supplies air and oxygen.']]),
  'ab-stem-cells': note(['Draw the potency pyramid and the iPSC route from a somatic cell.'], 'Potency chart and iPSC', [
    pa('M200 20 L110 175 H290 Z', C.lviolet, 3, C.lviolet), pa('M174 65 H226 M151 105 H249 M127 145 H273', C.violet, 2.5),
    el(35, 70, 22, 10, C.cream, C.amber), arrow(62, 85, 150),
  ], [[300, 30, 205, 40, 'Totipotent', 'Zygote; embryo and placenta.'], [300, 85, 222, 85, 'Pluripotent', 'ESC and iPSC; all body cells.'], [300, 125, 240, 125, 'Multipotent', 'Adult stem cells, e.g. HSC.'],
    [300, 170, 255, 165, 'Unipotent', 'One cell type.'], [20, 30, 36, 62, 'Somatic cell', 'For example skin fibroblast.'], [20, 135, 105, 87, 'Oct4 Sox2 Klf4 c-Myc', 'Reprogramming to iPSC.']]),
};
