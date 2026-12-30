// Short revision notes and a labelled drawing for each Unit 5 topic.
import { el, ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'mc-industrial': note(['Draw stirrer, sparger, jacket and probes.'], 'Stirred tank fermenter', [
    re(95, 35, 130, 140, 18, C.cream, C.grey, 4), re(100, 80, 120, 90, 14, C.lamber, C.amber), pa('M160 10 V140', C.grey, 5), pa('M130 120 h60 M130 140 h60', C.grey, 6),
    pa('M40 165 H190', C.blue, 4), ci(140, 160, 3, '#FFFFFF', C.blue), ci(165, 155, 3, '#FFFFFF', C.blue), re(85, 75, 8, 90, 2, C.lblue, C.blue), pa('M205 35 V100', C.red, 3),
  ], [[235, 15, 163, 18, 'Motor shaft', 'Drives stirring.'], [260, 120, 190, 122, 'Impeller', 'Mixes.'], [30, 190, 60, 165, 'Air inlet', 'Sterile air.'],
    [40, 90, 88, 100, 'Cooling jacket', 'Controls temperature.'], [280, 60, 207, 70, 'Probe', 'Reads pH or oxygen.']]),
  'mc-food': note(['Show milk turning to curd.'], 'Milk to curd', [
    re(35, 60, 60, 100, 10, '#FFFFFF', C.grey), arrow(105, 110, 160), re(170, 60, 60, 100, 10, C.cream, C.amber), pa('M180 90 h40 M178 115 h45 M182 140 h36', C.amber),
    re(120, 40, 24, 10, 5, C.lgreen, C.green), re(132, 62, 24, 10, 5, C.lgreen, C.green),
  ], [[30, 25, 55, 90, 'Milk', 'Contains lactose.'], [130, 15, 132, 45, 'Lactic bacteria', 'Added as starter.'], [270, 40, 215, 90, 'Curd', 'Casein has set.'],
    [140, 185, 135, 112, 'Incubation', 'Acid builds up.']]),
  'mc-water': note(['Draw the plant as a flow chart.'], 'Sewage treatment flow', [
    pa('M30 70 V140 M42 70 V140 M54 70 V140', C.grey, 3), re(85, 80, 55, 55, 6, C.lamber, C.amber), re(170, 80, 55, 55, 6, C.lblue, C.blue), ci(280, 108, 25, C.lgreen, C.green),
    arrow(60, 108, 83), arrow(142, 108, 168), arrow(227, 108, 253), ci(185, 100, 3, '#FFFFFF', C.blue), ci(205, 115, 3, '#FFFFFF', C.blue), down(112, 137, 165), ci(112, 182, 14, C.lred, C.red),
  ], [[30, 35, 42, 70, 'Screens', 'Remove debris.'], [112, 35, 112, 80, 'Primary tank', 'Solids settle.'], [197, 35, 197, 80, 'Aeration tank', 'Microbes oxidise.'],
    [280, 35, 280, 84, 'Disinfection', 'Chlorine or UV.'], [200, 180, 126, 182, 'Sludge digester', 'Makes methane.']]),
  'mc-soil': note(['Label each arrow with an organism.'], 'Nitrogen cycle', [
    ci(160, 30, 24, C.lblue, C.blue), ci(265, 105, 24, C.lamber, C.amber), ci(210, 170, 24, C.lred, C.red), ci(70, 165, 24, C.lgreen, C.green), ci(55, 70, 24, C.lviolet, C.violet),
    pa('M182 45 L245 90 M252 127 L229 153 M184 170 L97 166 M67 140 L57 96 M76 57 L136 36 M241 82 L245 90 L236 89 M237 150 L229 153 L231 144 M105 171 L97 166 L105 162 M55 105 L57 96 L63 103 M127 35 L136 36 L130 43', C.grey, 2.5),
  ], [[225, 15, 182, 30, 'Nitrogen gas', 'In the air.'], [305, 55, 280, 90, 'Ammonia', 'From fixation and decay.'], [285, 185, 230, 175, 'Nitrite', 'First oxidation.'],
    [125, 130, 78, 155, 'Nitrate', 'Taken up by plants.'], [20, 20, 45, 55, 'Denitrification', 'Microbes turn nitrate back into N2.']]),
  'mc-flora': note(['Draw the chain of infection.'], 'Chain of infection', [
    ci(160, 30, 22, C.lred, C.red), ci(250, 90, 22, C.lamber, C.amber), ci(215, 170, 22, C.lgreen, C.green), ci(105, 170, 22, C.lblue, C.blue), ci(70, 90, 22, C.lviolet, C.violet),
    pa('M179 43 L231 79 M240 110 L225 148 M191 170 L129 170 M93 149 L79 112 M87 76 L140 41 M227 71 L231 79 L222 78 M232 142 L225 148 L224 139 M137 174 L129 170 L137 166 M78 121 L79 112 L86 118 M131 42 L140 41 L136 49', C.grey, 2.5),
  ], [[220, 15, 178, 28, 'Pathogen', 'The agent.'], [300, 50, 265, 80, 'Reservoir', 'Where it lives.'], [285, 185, 232, 178, 'Exit and spread', 'Transmission.'],
    [35, 185, 90, 178, 'Entry', 'Portal.'], [25, 45, 56, 75, 'Susceptible host', 'Can become ill.']]),
  'mc-vaccines': note(['Draw primary and secondary response curves.'], 'Antibody response', [
    pa('M35 15 V170 H305', C.grey), pa('M40 165 H65 C90 165 95 120 115 120 S140 160 170 160 C190 160 195 40 220 40 S260 80 300 85', C.blue, 4), pa('M60 180 v-10 M170 180 v-10', C.red, 3),
  ], [[20, 40, 35, 40, 'Antibody level', 'Vertical axis.'], [60, 140, 60, 172, 'First dose', 'Priming.'], [115, 80, 115, 120, 'Primary response', 'Small and slow.'],
    [195, 185, 170, 172, 'Booster', 'Second exposure.'], [265, 25, 228, 42, 'Secondary response', 'Faster and larger.']]),
  'mc-biofertilizers': note(['List organism, crop and action.'], 'Seed inoculation', [
    el(60, 90, 30, 22, C.lamber, C.amber), ci(48, 82, 4, C.green, C.green), ci(68, 95, 4, C.green, C.green), ci(75, 82, 4, C.green, C.green), arrow(100, 90, 145),
    pa('M155 120 H305', C.amber, 4), pa('M230 120 V50 M230 75 q-30 -5 -35 -30 q30 0 35 25 M230 65 q30 -5 35 -30 q-30 0 -35 25', C.green, 4), pa('M230 122 V180 M230 135 l-30 25 M230 148 l30 22', C.amber, 3), ci(203, 158, 7, C.lred, C.red),
  ], [[30, 40, 60, 75, 'Coated seed', 'Carrier with microbes.'], [50, 165, 50, 84, 'Inoculant cells', 'Chosen strain.'], [290, 30, 262, 38, 'Healthy plant', 'Better nutrition.'],
    [160, 185, 200, 160, 'Nodule', 'Fixes nitrogen.'], [305, 165, 258, 170, 'Root', 'Colonised.']]),
};
