// Short revision notes and a labelled drawing for each Unit 3 topic.
import { el, ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'bp-bioreactor-types': note(['Draw the stirred tank and label impeller, baffle, sparger, jacket.'], 'Stirred tank reactor', [
    re(85, 30, 150, 150, 10, C.lblue, C.blue, 2), re(100, 40, 120, 130, 8, C.cream, C.grey),
    re(145, 6, 30, 16, 3, C.lamber, C.amber), pa('M160 22 V140', C.grey, 4),
    re(140, 135, 40, 7, 2, C.green, C.green), re(140, 85, 40, 7, 2, C.green, C.green),
    re(102, 45, 6, 100, 1, C.violet, C.violet), re(212, 45, 6, 100, 1, C.violet, C.violet),
    el(160, 160, 28, 5, C.lred, C.red), ci(145, 150, 3, '#FFFFFF', C.grey), ci(175, 152, 3, '#FFFFFF', C.grey), ci(155, 120, 3, '#FFFFFF', C.grey), ci(168, 105, 3, '#FFFFFF', C.grey),
  ], [[30, 14, 145, 14, 'Motor', 'Drives the shaft.'], [30, 100, 160, 110, 'Shaft', 'Carries the impellers.'], [30, 150, 140, 138, 'Impeller', 'Disc turbine mixes and breaks bubbles.'],
    [290, 60, 218, 70, 'Baffle', 'Stops vortex formation.'], [290, 170, 185, 161, 'Sparger', 'Bubbles air in at the bottom.'], [30, 60, 87, 70, 'Jacket', 'Water space for heating and cooling.']]),
  'bp-oxygen-transfer': note(['Draw both films, C* at the interface and C in the bulk.'], 'Two film theory', [
    re(25, 30, 105, 140, 4, C.lamber, C.amber), re(130, 30, 30, 140, 0, C.cream, C.grey), re(160, 30, 30, 140, 0, C.lblue, C.blue), re(190, 30, 105, 140, 4, C.lblue, C.blue),
    pa('M160 30 V170', C.red, 3), pa('M25 55 H160 L190 125 H295', C.green, 4), ci(70, 100, 14, '#FFFFFF', C.grey),
  ], [[30, 12, 70, 85, 'Gas bulk', 'Air with oxygen.'], [145, 12, 145, 40, 'Gas film', 'Small resistance.'], [165, 190, 160, 160, 'Interface', 'Oxygen at saturation C*.'],
    [215, 12, 175, 45, 'Liquid film', 'Main resistance.'], [290, 190, 250, 126, 'Bulk liquid', 'Concentration C.'], [30, 190, 60, 140, 'Bubble', 'Source of oxygen.']]),
  'bp-mixing-power': note(['Sketch Np against Re on log axes with a flat turbulent part.'], 'Power number curve', [
    pa('M45 15 V175 H305', C.grey), pa('M55 30 L140 100 C160 115 175 115 195 115 H295', C.blue, 4), pa('M195 150 H295', C.red, 3),
    pa('M140 100 V175', C.grey, 1), pa('M195 115 V175', C.grey, 1),
  ], [[20, 20, 45, 25, 'Np', 'Power number axis.'], [90, 45, 98, 66, 'Laminar', 'Np falls as Re rises.'], [165, 150, 168, 108, 'Transition', 'Between about 10 and 10,000.'],
    [250, 90, 250, 115, 'Turbulent', 'Np constant, about 5 to 6.'], [250, 170, 250, 150, 'Gassed', 'Lower power with aeration.'], [305, 190, 295, 176, 'Re', 'Reynolds number axis.']]),
  'bp-heat-control': note(['Draw a feedback loop with sensor, controller and valve.'], 'Control loop', [
    re(6, 75, 56, 50, 6, C.lblue, C.blue), re(90, 75, 56, 50, 6, C.lgreen, C.green), re(174, 75, 56, 50, 6, C.lamber, C.amber), re(258, 75, 56, 50, 6, C.lred, C.red),
    arrow(62, 100, 88), arrow(146, 100, 172), arrow(230, 100, 256), down(202, 30, 73), pa('M286 125 V165 H34 V129 l-5 7 m5 -7 l5 7', C.grey, 2.5),
  ], [[34, 40, 34, 78, 'Vessel', 'Broth that gains heat.'], [118, 40, 118, 78, 'Sensor', 'Pt100, pH or DO probe.'], [202, 12, 202, 30, 'Set point', 'Target value.'],
    [230, 150, 202, 120, 'Controller', 'On off or PID.'], [286, 40, 286, 78, 'Valve or pump', 'Cooling water, acid or base.'], [160, 190, 160, 165, 'Feedback', 'Closes the loop.']]),
  'bp-scale-up': note(['Draw three similar tanks and state the criterion kept constant.'], 'Geometrically similar vessels', [
    re(20, 140, 30, 45, 4, C.lblue, C.blue), pa('M35 150 V175 M28 175 H42', C.grey, 3),
    re(90, 110, 50, 75, 5, C.lblue, C.blue), pa('M115 120 V170 M103 170 H127', C.grey, 3),
    re(190, 50, 90, 135, 8, C.lblue, C.blue), pa('M235 65 V160 M213 160 H257', C.grey, 3),
    arrow(52, 165, 88), arrow(142, 150, 188),
  ], [[35, 110, 35, 140, 'Lab 10 L', 'Process is developed here.'], [115, 80, 115, 110, 'Pilot', 'Process is tested here.'], [235, 20, 235, 50, 'Plant 1000 L', 'Production scale.'],
    [60, 195, 70, 166, 'Scale-up', 'Hold one criterion constant.'], [290, 100, 238, 112, 'Impeller D', 'D grows by the cube root of V.'], [160, 190, 165, 150, 'Check', 'P over V, tip speed, Re, kLa.']]),
};
