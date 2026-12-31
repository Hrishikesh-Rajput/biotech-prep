// Short revision notes and a labelled drawing for each Unit 1 topic.
import { ci, re, pa, arrow, note, C } from '../../molbio/draw';

export default {
  'ab-history': note(['Draw a timeline and mark five dates.'], 'Timeline of cell culture', [
    pa('M15 100 H305', C.grey, 4),
    ci(35, 100, 7, C.lblue, C.blue), ci(90, 100, 7, C.lgreen, C.green), ci(150, 100, 7, C.lamber, C.amber), ci(215, 100, 7, C.lviolet, C.violet), ci(280, 100, 7, C.lred, C.red),
  ], [[35, 45, 35, 93, '1907 Harrison', 'Frog nerve fibre in lymph clot.'], [90, 160, 90, 107, '1912 Carrel', 'Chick heart cells kept for years.'],
    [150, 45, 150, 93, '1951 HeLa', 'First human continuous line.'], [215, 160, 215, 107, '1955 Eagle', 'First defined medium.'], [280, 45, 280, 93, '1961 Hayflick', 'Finite life of normal cells.']]),
  'ab-lab-equipment': note(['Draw the room plan and mark the hood, incubator and storage.'], 'Cell culture lab layout', [
    re(8, 10, 304, 180, 6, C.cream, C.grey, 3), re(20, 25, 90, 55, 6, C.lblue, C.blue), re(130, 25, 80, 55, 6, C.lgreen, C.green), re(230, 25, 70, 55, 6, C.lamber, C.amber),
    re(20, 110, 90, 65, 6, C.lviolet, C.violet), re(130, 110, 70, 65, 6, C.lred, C.red), re(220, 120, 80, 50, 6, C.lblue, C.blue), pa('M110 52 H130 M210 52 H230', C.grey, 2),
  ], [[65, 8, 65, 28, 'Laminar flow hood', 'HEPA filtered sterile work area.'], [170, 8, 170, 28, 'CO2 incubator', '37 °C, 5 percent CO2, humid.'], [265, 8, 265, 28, 'Microscope', 'Inverted, checks cells daily.'],
    [65, 190, 65, 160, 'Media preparation', 'Weigh, dissolve, filter.'], [165, 190, 165, 160, 'Autoclave', '121 °C steam sterilisation.'], [260, 190, 260, 165, 'Liquid nitrogen', '-196 °C cell bank store.']]),
  'ab-culture-media': note(['Draw a bottle of medium and list its parts.'], 'Components of a medium', [
    re(110, 30, 100, 140, 10, C.lamber, C.amber, 3), re(135, 12, 50, 18, 3, C.lblue, C.grey), pa('M110 70 H210', C.red, 3),
    ci(135, 100, 8, C.lgreen, C.green), ci(165, 120, 8, C.lblue, C.blue), ci(190, 95, 8, C.lviolet, C.violet), ci(150, 145, 8, C.lred, C.red),
  ], [[40, 30, 135, 98, 'Basal medium', 'Salts, glucose, amino acids, vitamins.'], [40, 90, 110, 120, 'Serum', 'About 10 percent FBS; growth factors.'], [280, 30, 190, 95, 'Buffer', 'Bicarbonate with 5 percent CO2 or HEPES.'],
    [280, 100, 208, 70, 'Phenol red', 'Red at pH 7.4, yellow when acid.'], [280, 170, 190, 150, 'Antibiotics', 'Penicillin and streptomycin.'], [40, 170, 150, 147, 'Glutamine', 'About 2 mM, an extra nutrient.']]),
  'ab-cell-lines': note(['Draw the cell number against time for finite and continuous lines.'], 'Lifespan of a culture', [
    pa('M40 15 V175 H305', C.grey), pa('M45 160 C90 130 130 90 160 80 C190 75 200 100 215 140 L225 170', C.blue, 4), pa('M45 160 C100 135 150 100 200 70 C240 50 270 35 300 22', C.red, 4),
    pa('M60 168 V158 M95 168 V158 M130 168 V158', C.grey, 2),
  ], [[20, 20, 40, 22, 'Cell number', 'Log scale of total cells.'], [60, 100, 80, 145, 'Primary culture', 'Mixed cells, limited life.'], [150, 40, 160, 78, 'Finite line', 'Slows down at about 50 doublings.'],
    [250, 105, 215, 140, 'Senescence', 'Growth stops (Hayflick limit).'], [250, 25, 270, 38, 'Continuous line', 'Transformed; grows indefinitely.'], [180, 192, 180, 176, 'Passage number', 'Time and subcultures.']]),
  'ab-contamination-banking': note(['Draw the freezing protocol with temperatures.'], 'Freezing protocol', [
    re(8, 70, 60, 50, 6, C.lgreen, C.green), arrow(70, 95, 88), re(90, 70, 60, 50, 6, C.lamber, C.amber), arrow(152, 95, 170), re(172, 70, 60, 50, 6, C.lblue, C.blue), arrow(234, 95, 250), re(252, 60, 60, 70, 8, C.lviolet, C.violet),
  ], [[38, 30, 38, 68, 'Log-phase cells', 'Healthy, counted cells.'], [120, 30, 120, 68, 'Freezing medium', '10 percent DMSO and serum.'], [202, 30, 202, 68, '-80 °C', 'Cool at 1 °C per minute.'],
    [282, 30, 282, 58, 'Liquid nitrogen', '-196 °C storage in the bank.'], [120, 170, 120, 122, '1 million per mL', 'Usual cell density in a vial.'], [250, 170, 282, 132, 'Fast thaw', '37 °C water bath, dilute DMSO.']]),
};
