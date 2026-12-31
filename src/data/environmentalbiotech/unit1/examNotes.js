// Short revision notes and a labelled drawing for each Unit 1 topic.
import { ci, el, re, pa, arrow, note, C } from '../../molbio/draw';

// Straight arrow from (x1,y1) to (x2,y2) with a head.
const ar = (x1, y1, x2, y2, color = '#334155') => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = (d) => `${(x2 - 7 * Math.cos(a + d)).toFixed(1)} ${(y2 - 7 * Math.sin(a + d)).toFixed(1)}`;
  return pa(`M${x1} ${y1} L${x2} ${y2} M${h(0.5)} L${x2} ${y2} L${h(-0.5)}`, color, 2.5);
};

export default {
  'eb-ecosystems-cycles': note(['Draw the nitrogen cycle as a loop and name the microbe at each arrow.'], 'Nitrogen cycle', [
    re(110, 10, 100, 30, 8, C.lblue, C.blue), re(215, 85, 80, 30, 8, C.lamber, C.amber), re(110, 160, 100, 30, 8, C.lgreen, C.green), re(25, 85, 80, 30, 8, C.lviolet, C.violet),
    ar(210, 38, 250, 84), ar(255, 116, 210, 162), ar(112, 176, 70, 118), ar(106, 100, 214, 100),
    pa('M212 178 H306 V25 H214 l6 -5 m-6 5 l6 5', C.red, 2.5),
  ], [[75, 18, 112, 25, 'N2 in air', '78 percent of air; start and end of the loop.'], [255, 40, 232, 60, 'Fixation', 'Rhizobium, Azotobacter: N2 to ammonia.'],
    [290, 150, 235, 145, 'Nitrification', 'Nitrosomonas then Nitrobacter: NH4+ to NO3-.'], [70, 188, 110, 176, 'Nitrate', 'Taken up by plants.'],
    [292, 60, 306, 100, 'Denitrification', 'Pseudomonas: NO3- to N2 gas, anaerobic.'], [25, 60, 50, 85, 'Organic N', 'Plant and animal protein; assimilation of nitrate.'],
    [160, 75, 160, 99, 'Ammonification', 'Decomposers release NH4+.']]),
  'eb-pollution-types': note(['Draw one scene with a factory, a farm and a river and mark the pollution reaching air, water and soil.'], 'Sources of pollution', [
    re(0, 135, 320, 65, 0, C.lamber, C.amber), re(0, 158, 320, 22, 0, C.lblue, C.blue), re(20, 85, 60, 50, 3, C.lred, C.red), re(32, 50, 12, 35, 2, C.lred, C.red),
    ci(40, 38, 8, '#E2E8F0', C.grey), ci(54, 26, 10, '#E2E8F0', C.grey), ci(70, 14, 9, '#E2E8F0', C.grey), pa('M60 135 V160', C.grey, 4),
    re(190, 118, 110, 17, 2, C.lgreen, C.green), ar(230, 135, 230, 158, C.green), el(230, 40, 45, 18, '#E2E8F0', C.grey), pa('M215 62 v14 M232 62 v14 M249 62 v14', C.blue, 2),
  ], [[100, 20, 62, 22, 'Smoke', 'Air pollution: SO2, NOx and particles.'], [100, 100, 80, 105, 'Factory', 'Industrial source.'], [100, 185, 62, 150, 'Effluent pipe', 'Point source of water pollution.'],
    [170, 100, 195, 126, 'Farm field', 'Fertiliser and pesticide.'], [270, 105, 230, 148, 'Runoff', 'Non-point source into the river.'],
    [160, 150, 160, 168, 'River', 'Receives sewage and runoff; oxygen falls.'], [290, 40, 250, 50, 'Acid rain', 'SO2 and NOx fall back on soil and water.']]),
  'eb-pollution-indicators': note(['Draw the sag curve, mark the outfall, critical point and the three zones.'], 'Oxygen sag curve', [
    pa('M45 15 V175 H305', C.grey, 3), pa('M45 40 H305', C.blue, 1.5), pa('M50 15 V175', C.red, 2),
    pa('M50 45 C85 48 105 130 140 140 C180 140 240 70 295 50', C.green, 4), ci(140, 140, 5, C.lred, C.red),
  ], [[20, 25, 44, 30, 'Dissolved oxygen', 'Vertical axis in mg/L.'], [270, 22, 240, 40, 'Saturation DO', 'About 9 mg/L at 20 °C.'], [75, 185, 50, 170, 'Outfall', 'Sewage enters here.'],
    [85, 60, 95, 90, 'Degradation zone', 'BOD is consumed; DO falls.'], [175, 170, 140, 142, 'Critical point', 'Deoxygenation equals reaeration.'],
    [265, 110, 212, 102, 'Recovery zone', 'Reaeration raises DO.'], [295, 188, 285, 175, 'Distance or time', 'Downstream axis.']]),
  'eb-biomonitoring': note(['Draw five blocks in a row: sample, bioreceptor, transducer, amplifier, display.'], 'Biosensor layout', [
    re(8, 70, 50, 60, 6, C.lblue, C.blue), re(70, 70, 50, 60, 6, C.lgreen, C.green), re(132, 70, 50, 60, 6, C.lamber, C.amber), re(194, 70, 50, 60, 6, C.lred, C.red), re(256, 70, 56, 60, 6, C.lviolet, C.violet),
    ci(25, 100, 5, C.blue, C.blue), ci(38, 88, 5, C.blue, C.blue), ci(40, 112, 5, C.blue, C.blue), ci(95, 100, 12, '#FFFFFF', C.green), ci(110, 88, 4, C.blue, C.blue),
    pa('M142 115 q8 -30 16 0 t16 0', C.amber, 3), pa('M205 115 L215 85 L233 115', C.red, 3), re(263, 80, 42, 28, 3, '#FFFFFF', C.grey), pa('M268 100 l8 -10 l8 6 l10 -12', C.violet, 2),
    arrow(60, 100, 69), arrow(122, 100, 131), arrow(184, 100, 193), arrow(246, 100, 255),
  ], [[33, 30, 33, 72, 'Sample', 'Water with the target pollutant.'], [95, 170, 95, 128, 'Bioreceptor', 'Enzyme, antibody or cell that binds the target.'],
    [157, 30, 157, 72, 'Transducer', 'Changes the reaction into an electric or light signal.'], [219, 170, 219, 128, 'Amplifier', 'Strengthens the signal.'],
    [284, 30, 284, 78, 'Display', 'Shows concentration or toxicity.']]),
  'eb-xenobiotics-biodegradation': note(['Draw rising bars to show toxin level increasing along the food chain.'], 'Biomagnification of DDT', [
    pa('M10 170 H310', C.grey, 3), re(15, 164, 40, 6, 1, C.lblue, C.blue), re(75, 148, 40, 22, 1, C.lgreen, C.green), re(135, 125, 40, 45, 1, C.lamber, C.amber),
    re(195, 90, 40, 80, 1, C.lred, C.red), re(255, 40, 40, 130, 1, C.red, C.red), ar(15, 183, 300, 183),
    ci(95, 138, 4, C.green, C.green), el(155, 115, 14, 6, C.amber, C.amber), el(215, 80, 18, 8, C.red, C.red),
  ], [[35, 135, 35, 163, 'Water', 'Trace DDT, 0.00005 mg/L (illustrative).'], [95, 118, 95, 140, 'Plankton', 'Absorbs the toxin; 0.04 mg/kg.'], [155, 92, 155, 112, 'Small fish', 'Eat plankton; 0.5 mg/kg.'],
    [215, 58, 215, 78, 'Large fish', 'About 2 mg/kg.'], [275, 18, 275, 40, 'Fish-eating bird', 'About 25 mg/kg; thin eggshells.']]),
};
