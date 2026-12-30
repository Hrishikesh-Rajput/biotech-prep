// Short revision notes and a labelled drawing for each Unit 1 topic.
import { el, ci, re, pa, note, C } from '../../molbio/draw';

export default {
  'im-innate-adaptive': note(['Draw the two response curves and the first-line barrier.'], 'Innate and adaptive response over time', [
    pa('M45 15 V175 H305', C.grey), pa('M50 170 C70 100 90 70 120 70 H190 C215 70 225 110 240 150', C.blue, 4),
    pa('M130 172 C170 172 190 160 215 100 C235 50 255 35 285 40', C.red, 4), pa('M215 172 C230 140 250 90 270 70', C.green, 3),
  ], [[20, 30, 45, 30, 'Response strength', 'Vertical axis.'], [70, 40, 90, 85, 'Innate', 'Within hours, no memory.'], [200, 195, 190, 150, 'Primary adaptive', 'Starts after 4 to 7 days.'],
    [290, 110, 250, 60, 'Secondary', 'Faster and higher with memory.'], [150, 40, 150, 70, 'Plateau', 'Innate stays the same.'], [300, 192, 305, 175, 'Time', 'Days after infection.']]),
  'im-immune-cells': note(['Draw four cells with their nuclei.'], 'Nuclei of white cells', [
    ci(60, 55, 38, C.lviolet, C.violet), ci(48, 45, 9, C.violet, C.violet), ci(66, 52, 9, C.violet, C.violet), ci(60, 70, 9, C.violet, C.violet),
    ci(160, 55, 38, C.lred, C.red), ci(148, 55, 14, C.blue, C.blue), ci(172, 55, 14, C.blue, C.blue),
    ci(260, 55, 38, C.lblue, C.blue), pa('M245 40 q25 0 15 18 q-10 12 10 18', C.violet, 8),
    ci(110, 150, 35, C.cream, C.amber), ci(98, 150, 20, C.violet, C.violet), el(215, 150, 55, 33, C.lviolet, C.violet), ci(200, 150, 10, C.violet, C.violet),
  ], [[20, 20, 48, 45, 'Neutrophil', 'Multilobed nucleus.'], [160, 10, 160, 40, 'Eosinophil', 'Bilobed with red granules.'], [300, 18, 262, 45, 'Basophil', 'S-shaped nucleus under dark granules.'],
    [50, 185, 100, 150, 'Monocyte', 'Kidney-shaped nucleus.'], [290, 185, 205, 150, 'Plasma cell', 'Eccentric nucleus, much rough ER.']]),
  'im-lymphoid-organs': note(['Draw a bean-shaped node with its regions.'], 'Lymph node', [
    el(160, 100, 105, 75, C.lblue, C.blue, 3), el(160, 110, 80, 50, C.lgreen, C.green), ci(110, 60, 12, C.lamber, C.amber), ci(165, 55, 12, C.lamber, C.amber),
    re(100, 90, 120, 25, 8, C.lviolet, C.violet), pa('M30 40 H70 M30 70 H60', C.grey, 4), pa('M230 140 H290', C.grey, 4),
    pa('M130 130 q20 10 40 0 M120 142 q30 10 60 0', C.red, 3),
  ], [[20, 20, 45, 40, 'Afferent vessel', 'Brings lymph in.'], [160, 15, 140, 55, 'B follicle', 'Cortex, germinal centre.'], [40, 110, 105, 102, 'Paracortex', 'T cells and HEV.'],
    [160, 190, 150, 137, 'Medulla', 'Plasma cells and macrophages.'], [300, 115, 270, 140, 'Efferent vessel', 'Lymph leaves at the hilum.']]),
  'im-haematopoiesis': note(['Draw the lineage tree with HSC at the top.'], 'Blood cell lineage', [
    ci(160, 22, 16, C.lviolet, C.violet), pa('M160 38 V55 M160 55 H80 V80 M160 55 H240 V80', C.grey, 2.5),
    re(50, 80, 60, 28, 8, C.lred, C.red), re(210, 80, 60, 28, 8, C.lblue, C.blue),
    pa('M80 108 V125 M40 125 H120 M40 125 V150 M120 125 V150 M240 108 V125 M200 125 H280 M200 125 V150 M280 125 V150', C.grey, 2.5),
    re(15, 150, 50, 25, 6, C.lamber, C.amber), re(95, 150, 50, 25, 6, C.lgreen, C.green), re(175, 150, 50, 25, 6, C.lviolet, C.violet), re(255, 150, 50, 25, 6, C.lamber, C.amber),
  ], [[20, 20, 145, 22, 'HSC', 'Self-renewing stem cell.'], [20, 95, 60, 94, 'CMP', 'Common myeloid progenitor.'], [300, 95, 250, 94, 'CLP', 'Common lymphoid progenitor.'],
    [40, 190, 40, 163, 'Red cell and platelet', 'EPO and TPO.'], [120, 190, 120, 163, 'Granulocyte and monocyte', 'G-CSF, IL-5, M-CSF.'], [200, 190, 200, 163, 'B and T cells', 'IL-7.'], [290, 190, 280, 163, 'NK cell', 'IL-15.']]),
};
