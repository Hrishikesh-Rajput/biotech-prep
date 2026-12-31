// Short revision notes and a labelled drawing for each Unit 2 topic.
import { ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'eb-wastewater-primary': note(['Draw the flow: screen, grit chamber, primary clarifier.', 'Label primary sludge at the cone.'], 'Preliminary and primary treatment', [
    arrow(2, 90, 18), re(20, 55, 26, 70, 3, '#FFFFFF', C.grey), pa('M28 55 V125 M33 55 V125 M38 55 V125', C.grey),
    arrow(48, 90, 72), pa('M75 70 H130 L115 115 H90 Z', C.amber, 2, C.lamber), arrow(132, 90, 162),
    re(165, 60, 80, 50, 4, C.lblue, C.blue), pa('M165 110 L205 145 L245 110 Z', C.amber, 2, C.lamber), down(205, 148, 172), arrow(247, 80, 300),
  ], [[32, 25, 32, 62, 'Bar screen', 'Removes rags and plastics.'], [102, 25, 102, 92, 'Grit chamber', 'Settles sand at about 0.3 m/s.'],
    [205, 25, 205, 85, 'Primary clarifier', 'Retention 1.5 to 2.5 h; 60 percent TSS removed.'], [260, 150, 205, 135, 'Primary sludge', 'Sent to the digester.'],
    [290, 35, 275, 79, 'Primary effluent', 'Goes to secondary treatment.'], [20, 150, 12, 91, 'Raw sewage', 'BOD about 200 mg/L.']]),
  'eb-aerobic-treatment': note(['Draw the activated sludge loop with RAS and WAS.', 'Write F/M = Q S0/(V X) and SRT = V X/(Qw Xw).'], 'Activated sludge process', [
    arrow(2, 95, 18), re(20, 60, 100, 75, 6, C.lblue, C.blue), pa('M30 128 H110', C.grey, 3), ci(45, 112, 4, '#FFFFFF', C.blue), ci(70, 100, 4, '#FFFFFF', C.blue), ci(95, 115, 4, '#FFFFFF', C.blue),
    arrow(122, 95, 188), re(190, 55, 90, 70, 6, C.lgreen, C.green), re(190, 100, 90, 25, 4, C.lamber, C.amber), arrow(282, 70, 315),
    pa('M235 127 V170 H70 V137 l-5 -6 m5 6 l5 -6', C.red, 2.5), pa('M235 152 H300 l-6 -5 m6 5 l-6 5', C.amber, 2.5),
  ], [[10, 30, 10, 90, 'Influent', 'Primary effluent with BOD.'], [70, 30, 70, 68, 'Aeration tank', 'Mixed liquor with air; MLSS 1500 to 3000 mg/L.'],
    [235, 25, 235, 72, 'Secondary clarifier', 'Floc settles by gravity.'], [140, 190, 140, 171, 'RAS', 'Return sludge keeps cells high.'],
    [300, 30, 295, 69, 'Effluent', 'Clear treated water.'], [290, 190, 285, 154, 'WAS', 'Waste sludge sets the SRT.'], [45, 190, 46, 115, 'Air bubbles', 'Supply oxygen.']]),
  'eb-anaerobic-treatment': note(['Draw a UASB reactor with granules and the GLS separator.', 'Write the four digestion stages.'], 'UASB reactor', [
    re(100, 30, 110, 150, 6, C.lblue, C.blue, 3), re(100, 110, 110, 70, 4, C.lamber, C.amber), ci(125, 150, 6, C.cream, C.amber), ci(155, 135, 6, C.cream, C.amber), ci(185, 155, 6, C.cream, C.amber),
    ci(135, 125, 5, C.cream, C.amber), ci(175, 125, 5, C.cream, C.amber), pa('M115 80 L155 55 L195 80', C.grey, 3), ci(130, 95, 3, '#FFFFFF', C.green), ci(180, 98, 3, '#FFFFFF', C.green),
    arrow(15, 170, 98), pa('M155 30 V10 H240 l-6 -5 m6 5 l-6 5', C.green, 3), pa('M210 65 H265 l-6 -5 m6 5 l-6 5', C.blue, 2.5),
  ], [[30, 130, 50, 169, 'Influent', 'Fed in at the bottom.'], [290, 150, 190, 153, 'Granular sludge', 'Dense granules of 1 to 3 mm hold the microbes.'],
    [30, 55, 125, 68, 'GLS separator', 'Splits gas, liquid and solid.'], [290, 20, 240, 10, 'Biogas', 'About 60 to 70 percent methane.'], [290, 85, 262, 66, 'Effluent', 'Treated water leaves over weirs.'],
    [30, 95, 130, 95, 'Gas bubbles', 'Rise to the hood.']]),
  'eb-tertiary-treatment': note(['Draw the nitrogen path: NH4+ to NO2- to NO3- to N2.', 'Tag each step with its organism.'], 'Nitrogen removal path', [
    ci(40, 100, 24, C.lblue, C.blue), ci(120, 100, 24, C.lamber, C.amber), ci(200, 100, 24, C.lamber, C.amber), ci(280, 100, 24, C.lgreen, C.green),
    arrow(66, 100, 94), arrow(146, 100, 174), arrow(226, 100, 254),
  ], [[40, 30, 40, 76, 'Ammonium NH4+', 'Present in secondary effluent.'], [120, 30, 120, 76, 'Nitrite NO2-', 'Intermediate.'], [200, 30, 200, 76, 'Nitrate NO3-', 'End of nitrification.'],
    [280, 30, 280, 76, 'Nitrogen gas N2', 'Escapes to air.'], [80, 175, 80, 104, 'Nitrosomonas', 'Aerobic autotroph: NH4+ to NO2-.'], [160, 175, 160, 104, 'Nitrobacter', 'Aerobic autotroph: NO2- to NO3-.'],
    [240, 175, 240, 104, 'Denitrifiers', 'Anoxic heterotrophs such as Pseudomonas need organic carbon.']]),
  'eb-solid-waste': note(['Draw landfill layers from the base liner to the final cap.', 'Show the gas well and leachate drain.'], 'Sanitary landfill cross-section', [
    re(30, 165, 260, 25, 2, C.lamber, C.amber), pa('M30 162 H290', C.blue, 4),
    re(40, 90, 240, 55, 2, C.cream, C.amber), pa('M40 108 H280 M40 126 H280', C.amber, 3), re(40, 68, 240, 22, 4, C.lgreen, C.green), pa('M200 15 V130', C.grey, 4), ci(160, 153, 5, '#FFFFFF', C.grey), pa('M60 153 H155', C.grey, 3), pa('M195 15 q5 -12 10 0', C.red),
  ], [[15, 40, 60, 78, 'Final cap', 'Clay and soil seal with vegetation.'], [15, 112, 60, 98, 'Waste cells', 'Compacted waste placed in layers.'], [300, 30, 200, 50, 'Gas well', 'Collects methane for energy or flaring.'],
    [300, 100, 260, 110, 'Daily cover', 'Soil layer stops smell and pests.'], [300, 150, 250, 162, 'Liner', 'Clay with HDPE sheet protects groundwater.'], [15, 185, 100, 152, 'Leachate drain', 'Collects polluted liquid for treatment.']]),
};
