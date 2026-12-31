// Short revision notes and a labelled drawing for each Unit 1 topic.
import { re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'ib-scope-strains': note(['Draw the four-step strain improvement cycle with arrows.'], 'Strain improvement cycle', [
    re(40, 35, 90, 36, 8, C.lamber, C.amber), re(190, 35, 90, 36, 8, C.lblue, C.blue), re(190, 125, 90, 36, 8, C.lgreen, C.green), re(40, 125, 90, 36, 8, C.lviolet, C.violet),
    arrow(132, 53, 188), down(235, 73, 123), pa('M188 143 H132 l6 -5 m-6 5 l6 5', '#334155', 2.5), pa('M85 123 V73 l-5 6 m5 -6 l5 6', '#334155', 2.5),
  ], [[20, 15, 60, 36, 'Mutate', 'UV, X-rays or NTG make random changes.'], [300, 15, 260, 36, 'Screen', 'Plates then flasks find high producers.'],
    [300, 185, 260, 160, 'Select', 'Keep the best mutant.'], [20, 185, 60, 160, 'Preserve and repeat', 'Freeze stock, start the cycle again.'],
    [160, 100, 160, 100, 'Better strain', 'Higher titre each round.']]),
  'ib-fermentation-reactors': note(['Draw the stirred tank with motor, impeller, baffles, sparger and jacket.'], 'Stirred tank bioreactor', [
    re(100, 30, 100, 140, 12, C.cream, C.grey, 3), re(104, 60, 92, 106, 8, C.lblue, C.blue), pa('M150 16 V122', C.grey, 3), re(135, 4, 30, 12, 3, C.lamber, C.amber),
    pa('M128 122 H172', C.red, 5), pa('M108 64 V150 M192 64 V150', C.violet, 3), pa('M126 158 H174', C.green, 4), pa('M150 192 V160', C.green, 3),
    re(94, 75, 6, 70, 2, C.lviolet, C.violet), pa('M200 85 H245 M200 140 H245', C.blue, 3),
  ], [[60, 10, 135, 10, 'Motor', 'Drives the shaft.'], [60, 90, 128, 120, 'Impeller', 'Mixes and breaks up bubbles.'], [275, 40, 192, 70, 'Baffle', 'Stops swirling.'],
    [60, 175, 126, 158, 'Sparger', 'Bubbles sterile air in.'], [20, 55, 94, 100, 'Jacket', 'Cooling or heating water.'], [275, 120, 160, 100, 'Broth', 'Medium and cells.']]),
  'ib-raw-materials-media': note(['Draw a bar chart of sugar content for each feedstock.'], 'Feedstock comparison', [
    pa('M45 15 V175 H305', C.grey, 2.5), re(60, 155, 40, 20, 2, C.lblue, C.blue), re(115, 95, 40, 80, 2, C.lamber, C.amber), re(170, 45, 40, 130, 2, C.lgreen, C.green),
    re(225, 75, 40, 100, 2, C.lviolet, C.violet), pa('M225 105 H265 M225 135 H265', C.violet, 1.5),
  ], [[80, 190, 80, 156, 'Whey', 'About 5 percent lactose; waste stream.'], [135, 190, 135, 120, 'Molasses', 'About half sugar, mostly sucrose.'], [190, 190, 190, 80, 'Starch syrup', 'High, clean glucose.'],
    [245, 190, 245, 110, 'Agro waste', 'Sugar locked in lignocellulose; needs pretreatment.'], [20, 20, 45, 60, 'Sugar content', 'Relative, low to high.']]),
  'ib-sterilization-control': note(['Draw the loop: set point, controller, actuator, fermenter, sensor, feedback.'], 'Control loop', [
    re(60, 40, 70, 36, 6, C.lamber, C.amber), re(150, 40, 60, 36, 6, C.lblue, C.blue), re(230, 40, 80, 36, 6, C.lgreen, C.green), re(150, 130, 60, 36, 6, C.lviolet, C.violet),
    arrow(10, 58, 58), arrow(132, 58, 148), arrow(212, 58, 228), pa('M270 78 V148 H214 l6 -5 m-6 5 l6 5', '#334155', 2.5), pa('M148 148 H95 V80 l-5 6 m5 -6 l5 6', '#334155', 2.5),
  ], [[25, 25, 30, 56, 'Set point', 'Wanted value, e.g. pH 6.5.'], [95, 15, 95, 40, 'Controller', 'PID compares and decides.'], [180, 15, 180, 40, 'Actuator', 'Pump or valve acts.'],
    [275, 15, 270, 40, 'Fermenter', 'The controlled process.'], [180, 188, 180, 168, 'Sensor', 'Measures pH, DO, temperature.'], [60, 178, 95, 130, 'Feedback', 'Measured value returns.']]),
  'ib-downstream-recovery': note(['Draw the five-stage product recovery train and show cost rising with purity.'], 'Downstream process train', [
    re(8, 70, 52, 50, 6, C.lamber, C.amber), re(70, 70, 52, 50, 6, C.lblue, C.blue), re(132, 70, 52, 50, 6, C.lgreen, C.green), re(194, 70, 52, 50, 6, C.lviolet, C.violet), re(256, 70, 52, 50, 6, C.lred, C.red),
    arrow(60, 95, 70), arrow(122, 95, 132), arrow(184, 95, 194), arrow(246, 95, 256), pa('M8 170 H310 V140 Z', C.amber, 2, C.lamber),
  ], [[34, 25, 34, 68, 'Cell removal', 'Centrifuge or filter.'], [96, 25, 96, 68, 'Concentration', 'Ultrafiltration, evaporation.'], [158, 25, 158, 68, 'Extraction', 'Solvent or precipitation.'],
    [220, 25, 220, 68, 'Purification', 'Chromatography, crystals.'], [282, 25, 282, 68, 'Polishing', 'Dry, formulate, test.'], [60, 190, 80, 164, 'Cost and purity', 'Both rise along the train.']]),
};
