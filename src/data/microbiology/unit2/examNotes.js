// Short revision notes and a labelled drawing for each Unit 2 topic.
import { ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

const L = 'l6 -5 m-6 5 l6 5'; // arrow head for a line that ends moving left

export default {
  'mb-fermentation-types': note(['Draw a stirred tank, a tray with a surface mat and a bed of moist solid.'], 'Three fermentation set-ups', [
    re(15, 50, 85, 110, 10, C.lblue, C.blue), pa('M57 35 V125 M40 125 H75', C.grey, 3), ci(30, 148, 4, '#fff', C.blue, 1.5), ci(50, 150, 4, '#fff', C.blue, 1.5), ci(70, 148, 4, '#fff', C.blue, 1.5), ci(85, 150, 4, '#fff', C.blue, 1.5), ci(45, 95, 3, '#fff', C.blue, 1.5), ci(75, 85, 3, '#fff', C.blue, 1.5),
    re(120, 120, 85, 40, 4, C.lamber, C.amber), pa('M122 120 H203', C.green, 6),
    re(225, 95, 85, 65, 4, C.cream, C.amber), ci(240, 140, 7, '#fff', C.amber, 1.5), ci(262, 130, 7, '#fff', C.amber, 1.5), ci(285, 142, 7, '#fff', C.amber, 1.5), ci(250, 112, 7, '#fff', C.amber, 1.5), ci(278, 108, 7, '#fff', C.amber, 1.5), pa('M236 128 l6 -8 M258 120 l6 -8 M290 130 l8 -6', C.green, 2),
  ], [[40, 20, 40, 75, 'Submerged', 'Cells grow inside a stirred, aerated liquid.'], [105, 185, 75, 125, 'Impeller', 'Mixes liquid and breaks air into bubbles.'], [150, 60, 160, 118, 'Surface mat', 'Cells form a layer on top of a shallow liquid.'],
    [165, 185, 165, 155, 'Liquid in tray', 'Oxygen enters from the air above.'], [265, 60, 262, 100, 'Moist particles', 'Bran or husk with no free water.'], [295, 185, 290, 135, 'Fungal hyphae', 'Hyphae grow into the solid.']]),

  'mb-fermentation-modes': note(['Draw a chemostat and a turbidostat with feed and outflow arrows.'], 'Chemostat and turbidostat', [
    re(35, 60, 90, 100, 12, C.lblue, C.blue), pa('M80 45 V120 M62 120 H98', C.grey, 3), down(80, 8, 45), arrow(125, 135, 165),
    re(195, 60, 80, 100, 12, C.lgreen, C.green), ci(210, 110, 6, C.amber, C.amber), ci(230, 130, 5, C.amber, C.amber), down(235, 8, 60), arrow(275, 140, 310),
    re(276, 90, 24, 24, 4, C.lamber, C.amber), pa('M288 90 V32 H243 ' + 'l6 -5 m-6 5 l6 5', C.red, 2),
  ], [[15, 25, 80, 25, 'Feed F', 'Fresh medium enters at constant flow.'], [15, 180, 60, 150, 'Culture V', 'Constant volume; D = F/V.'], [145, 165, 145, 135, 'Outflow F', 'Cells leave at the same rate.'],
    [190, 25, 235, 25, 'Feed pump', 'Runs when the sensor says cells are dense.'], [235, 185, 235, 150, 'Turbidostat', 'Cell density is held constant.'], [305, 70, 295, 100, 'Sensor', 'Turbidity probe controls the feed.']]),

  'mb-growth-kinetics': note(['Draw the growth curve with lag, log, stationary and death phases.'], 'Batch growth curve', [
    pa('M45 15 V175 H305', C.grey), pa('M95 30 V175 M170 30 V175 M240 30 V175', '#CBD5E1', 1.5),
    pa('M45 150 H85 C100 148 105 140 115 120 L165 60 C180 42 195 38 215 38 H235 C255 42 270 70 295 120', C.blue, 4),
  ], [[65, 190, 65, 150, 'Lag', 'Cells adapt; little growth.'], [135, 190, 140, 90, 'Log phase', 'Constant mu; ln X is a straight line.'], [205, 18, 205, 38, 'Stationary', 'Growth equals death; antibiotics made.'],
    [285, 18, 280, 105, 'Death', 'Death exceeds growth.'], [20, 20, 45, 20, 'ln X', 'Log of biomass.'], [290, 190, 290, 175, 'Time', 'Hours.']]),

  'mb-bioreactors': note(['Draw a stirred tank and label motor, baffles, impeller, sparger, jacket and probe.'], 'Stirred-tank fermenter', [
    re(85, 35, 130, 140, 16, C.lblue, C.blue), re(133, 8, 34, 16, 3, C.lamber, C.amber), pa('M150 24 V135', C.grey, 4), pa('M122 135 H178', C.red, 5), pa('M95 50 V150 M205 50 V150', C.green, 4),
    pa('M110 165 H190', C.violet, 4), ci(125, 158, 3, '#fff', C.blue, 1.5), ci(150, 150, 3, '#fff', C.blue, 1.5), ci(175, 158, 3, '#fff', C.blue, 1.5), ci(130, 105, 3, '#fff', C.blue, 1.5), ci(172, 100, 3, '#fff', C.blue, 1.5),
    pa('M80 55 V170 M220 55 V170', C.amber, 2), pa('M185 35 V90', C.red, 2),
  ], [[35, 15, 133, 16, 'Motor', 'Turns the shaft.'], [35, 90, 95, 95, 'Baffle', 'Stops vortex; gives up-down mixing.'], [35, 170, 112, 165, 'Sparger', 'Releases sterile air at the base.'],
    [270, 15, 185, 55, 'Probes', 'pH, DO and temperature sensors.'], [270, 105, 178, 135, 'Impeller', 'Rushton turbine breaks bubbles.'], [270, 175, 220, 160, 'Jacket', 'Water jacket for cooling or heating.']]),

  'mb-oxygen-control': note(['Draw the control loop: sensor, PID controller, actuator and fermenter.'], 'Fermenter control loop', [
    re(20, 70, 90, 70, 10, C.lblue, C.blue), pa('M65 70 V30 H125 l-6 -5 m6 5 l-6 5', C.grey, 2.5), re(125, 10, 80, 40, 6, C.lamber, C.amber),
    pa('M205 30 H260 V170 H205 ' + L, C.grey, 2.5), re(125, 150, 80, 40, 6, C.lgreen, C.green), pa('M125 170 H65 V140 l-5 6 m5 -6 l5 6', C.grey, 2.5),
    ci(45, 105, 4, '#fff', C.blue, 1.5), ci(80, 115, 4, '#fff', C.blue, 1.5), ci(60, 128, 4, '#fff', C.blue, 1.5),
  ], [[20, 25, 65, 45, 'Sensor', 'Probe reads T, pH, DO or foam.'], [165, 80, 165, 50, 'PID controller', 'Compares reading with set point.'], [195, 118, 165, 150, 'Actuator', 'Valve, pump or stirrer acts.'],
    [20, 175, 40, 135, 'Fermenter', 'Culture to be controlled.'], [290, 100, 260, 100, 'Feedback', 'Result is measured again.'], [290, 30, 205, 30, 'Set point', 'Wanted value, e.g. pH 6.5.']]),

  'mb-media-design': note(['Draw a six-box chart: carbon, nitrogen, minerals, precursors, inducers, antifoams.'], 'Medium formulation chart', [
    re(15, 25, 90, 55, 8, C.lamber, C.amber), re(115, 25, 90, 55, 8, C.lblue, C.blue), re(215, 25, 90, 55, 8, C.lgreen, C.green),
    re(15, 120, 90, 55, 8, C.lviolet, C.violet), re(115, 120, 90, 55, 8, C.lred, C.red), re(215, 120, 90, 55, 8, C.cream, C.grey),
    ci(45, 52, 10, C.amber, C.amber), ci(75, 52, 10, C.amber, C.amber), ci(145, 52, 9, C.blue, C.blue), ci(175, 52, 9, C.blue, C.blue), ci(235, 52, 5, C.green, C.green), ci(255, 52, 5, C.green, C.green), ci(275, 52, 5, C.green, C.green),
    ci(45, 148, 8, C.violet, C.violet), ci(75, 148, 8, C.violet, C.violet), ci(145, 148, 8, C.red, C.red), ci(175, 148, 8, C.red, C.red), pa('M235 135 q10 -10 20 0 t20 0 M235 160 q10 -10 20 0 t20 0', C.grey, 2.5),
  ], [[60, 100, 60, 80, 'Carbon', 'Molasses, starch, whey: energy.'], [160, 100, 160, 80, 'Nitrogen', 'Corn steep liquor, soy meal.'], [260, 100, 260, 80, 'Minerals', 'P, Mg, K and trace metals.'],
    [60, 190, 60, 175, 'Precursors', 'Built into product, e.g. phenylacetic acid.'], [160, 190, 160, 175, 'Inducers', 'Switch on genes, e.g. starch, IPTG.'], [260, 190, 260, 175, 'Antifoams', 'Silicone or PPG; lowers kLa.']]),

  'mb-sterilization-kinetics': note(['Draw log N against time as a straight line and mark D.'], 'Death curve and D-value', [
    pa('M45 15 V175 H305', C.grey), pa('M45 30 L285 170', C.red, 4), pa('M105 65 H165 V100', C.blue, 2), pa('M45 30 H105', '#CBD5E1', 1.5), pa('M285 170 V175', C.grey, 1.5),
  ], [[20, 30, 45, 30, 'N0', 'Starting number of spores.'], [305, 140, 285, 170, 'N', 'Survivors after time t.'], [135, 40, 135, 65, 'D-value', 'Time for one log (90 percent) kill.'],
    [255, 105, 235, 137, 'Slope = -k', 'ln(N0/N) = kt.'], [20, 110, 45, 110, 'log N', 'Viable count, log scale.'], [170, 192, 170, 175, 'Time', 'Minutes at 121 C.']]),

  'mb-downstream': note(['Draw the downstream train as a flow chart from broth to dry product.'], 'Downstream process train', [
    re(10, 35, 60, 40, 6, C.lblue, C.blue), arrow(70, 55, 90), re(90, 35, 60, 40, 6, C.lamber, C.amber), arrow(150, 55, 170), re(170, 35, 60, 40, 6, C.lgreen, C.green), arrow(230, 55, 250), re(250, 35, 60, 40, 6, C.lviolet, C.violet),
    down(280, 75, 130), re(250, 130, 60, 40, 6, C.lred, C.red), pa('M250 150 H232 ' + L, C.grey, 2.5), re(170, 130, 60, 40, 6, C.cream, C.grey), pa('M170 150 H152 ' + L, C.grey, 2.5), re(90, 130, 60, 40, 6, C.lblue, C.blue), pa('M90 150 H72 ' + L, C.grey, 2.5), ci(40, 150, 20, C.lgreen, C.green),
  ], [[40, 14, 40, 35, 'Filter/centrifuge', 'Removes cells from broth.'], [120, 14, 120, 35, 'Cell disruption', 'Releases intracellular product.'], [200, 14, 200, 35, 'Extraction', 'Solvent takes up product.'],
    [280, 14, 280, 35, 'Precipitation', 'Salt, solvent or pH.'], [280, 190, 280, 170, 'Chromatography', 'Charge, size or affinity.'], [200, 190, 200, 170, 'Crystallization', 'Supersaturation gives crystals.'], [120, 190, 120, 170, 'Drying', 'Spray or freeze dryer.']]),
};
