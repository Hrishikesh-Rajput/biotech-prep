// Short revision notes and a labelled drawing for each Unit 3 topic.
import { el, ci, re, pa, arrow, note, C } from '../../molbio/draw';

const hex = (x, y, fill, stroke) => pa(`M${x} ${y - 16} L${x + 14} ${y - 8} L${x + 14} ${y + 8} L${x} ${y + 16} L${x - 14} ${y + 8} L${x - 14} ${y - 8} Z`, stroke, 2, fill);

export default {
  'eb-principles-factors': note(['Draw a microbe surrounded by the factors that control bioremediation.', 'Write C:N:P = 100:10:1.'], 'Factors in bioremediation', [
    el(160, 100, 32, 22, C.lgreen, C.green), ci(150, 98, 6, C.cream, C.green), ci(172, 106, 4, C.cream, C.green),
    ci(60, 100, 18, C.lamber, C.amber), ci(60, 100, 7, C.amber, C.amber), pa('M80 100 H124 l-6 -5 m6 5 l-6 5', '#334155', 2),
    ci(145, 35, 7, C.lblue, C.blue), ci(165, 28, 5, C.lblue, C.blue), ci(180, 42, 6, C.lblue, C.blue), pa('M160 50 V74 l-5 -6 m5 6 l5 -6', '#334155', 2),
    re(240, 30, 12, 12, 2, C.lgreen, C.green), re(258, 40, 12, 12, 2, C.lgreen, C.green), re(246, 50, 12, 12, 2, C.lgreen, C.green),
    re(268, 115, 8, 45, 3, '#FFFFFF', C.grey), ci(272, 165, 9, C.red, C.red), re(270, 135, 4, 28, 1, C.red, C.red),
    pa('M10 170 H250', C.blue, 3), pa('M100 150 q20 12 40 0 t40 0', C.blue, 3),
  ], [[40, 40, 58, 85, 'Pollutant', 'Carbon and energy source; low bioavailability slows it.'], [105, 25, 143, 35, 'Electron acceptor', 'O2 first, then nitrate, Fe(III), sulfate, CO2.'],
    [225, 20, 244, 38, 'Nutrients', 'N and P at C:N:P 100:10:1.'], [225, 100, 185, 100, 'Microbes', 'Degraders with the right enzymes.'],
    [300, 100, 272, 140, 'Temperature', '15 to 30 C best; pH 6 to 8.'], [100, 185, 130, 155, 'Moisture', '40 to 80 percent of water holding capacity.']]),
  'eb-in-situ': note(['Draw soil layers, the water table, a vent well and a sparge well.', 'Show the pollutant plume.'], 'Bioventing and biosparging', [
    re(10, 50, 300, 55, 0, C.cream, C.amber), re(10, 105, 300, 80, 0, C.lblue, C.blue), pa('M10 105 H310', C.blue, 3),
    re(40, 20, 46, 22, 3, C.lviolet, C.violet), re(88, 38, 10, 70, 2, '#FFFFFF', C.grey), pa('M63 42 V60', C.grey, 2),
    re(215, 20, 46, 22, 3, C.lviolet, C.violet), re(235, 42, 10, 115, 2, '#FFFFFF', C.grey),
    el(160, 95, 40, 22, C.lamber, C.amber), ci(240, 168, 3, C.cream, C.blue), ci(250, 160, 3, C.cream, C.blue), ci(238, 150, 3, C.cream, C.blue),
    pa('M63 42 q0 8 25 20', C.blue, 2), pa('M180 100 q10 -20 0 -40', C.green, 2),
  ], [[20, 20, 63, 30, 'Blower', 'Pushes air down the well at a low rate.'], [120, 25, 93, 80, 'Vent well', 'Bioventing: air to unsaturated soil.'],
    [20, 80, 20, 105, 'Water table', 'Border of saturated zone.'], [175, 30, 160, 90, 'Plume', 'Polluted soil that is being degraded.'],
    [290, 70, 300, 80, 'Vadose zone', 'Unsaturated soil above the water table.'], [290, 150, 241, 155, 'Sparge well', 'Biosparging: air under the water table.']]),
  'eb-ex-situ': note(['Draw a landfarm, a biopile and a slurry reactor.', 'Mark liner, pipes and stirrer.'], 'Ex situ methods', [
    re(8, 130, 90, 20, 2, C.lamber, C.amber), pa('M8 154 H98', C.grey, 4), pa('M20 130 v-12 M45 130 v-12 M70 130 v-12', C.amber, 3),
    pa('M118 152 L155 90 L192 152 Z', C.green, 2, C.lgreen), pa('M130 134 H182 M138 118 H174', C.blue, 3), re(195, 135, 14, 14, 2, C.lviolet, C.violet), pa('M195 142 H182', C.blue, 2),
    re(228, 65, 80, 90, 8, C.lamber, C.amber), pa('M268 40 V120 M252 120 H284', C.grey, 3), ci(245, 140, 4, '#FFFFFF', C.amber), ci(290, 100, 4, '#FFFFFF', C.amber), ci(262, 85, 4, '#FFFFFF', C.amber),
    pa('M228 65 H308', C.blue, 3),
  ], [[30, 40, 45, 125, 'Tilled soil layer', 'Landfarming: thin bed tilled for oxygen.'], [30, 185, 50, 155, 'Liner', 'Stops leachate reaching the ground.'],
    [140, 40, 155, 100, 'Biopile', 'Soil heap with forced aeration.'], [140, 185, 150, 134, 'Perforated pipe', 'Air is drawn or blown through the pile.'],
    [205, 175, 202, 148, 'Blower', 'Supplies air to the pipes.'], [295, 30, 268, 90, 'Slurry reactor', 'Soil and water stirred with aeration.']]),
  'eb-phytoremediation': note(['Draw a plant with arrows for the four types.', 'Show roots in soil and roots in water.'], 'Types of phytoremediation', [
    re(8, 120, 200, 70, 0, C.cream, C.amber), pa('M60 120 V50', C.green, 4), pa('M60 90 q-25 -5 -30 -25 q22 2 30 25', C.green, 3, C.lgreen), pa('M60 70 q25 -5 30 -25 q-22 2 -30 25', C.green, 3, C.lgreen),
    pa('M60 120 q-25 20 -35 40 M60 120 q0 25 -5 50 M60 120 q25 20 35 40', C.amber, 3),
    ci(30, 150, 3, C.red, C.red), ci(88, 155, 3, C.red, C.red), ci(70, 170, 3, C.red, C.red),
    pa('M60 112 V60 l-5 8 m5 -8 l5 8', C.blue, 2), pa('M95 40 q8 -10 0 -18 q-8 -8 0 -16', C.violet, 2),
    re(225, 80, 85, 60, 4, C.lblue, C.blue), pa('M245 60 V100 M270 60 V105 M295 60 V100', C.green, 3), pa('M245 100 q-5 20 0 30 M270 105 q0 20 0 25 M295 100 q5 20 0 30', C.amber, 2),
    pa('M150 150 H190', C.blue, 2), ci(120, 135, 3, C.red, C.red),
  ], [[30, 20, 60, 55, 'Phytoextraction', 'Metals taken up and stored in harvestable shoots.'], [135, 22, 100, 25, 'Phytovolatilization', 'Pollutant released as vapour from leaves.'],
    [30, 185, 40, 158, 'Rhizodegradation', 'Root microbes degrade organics.'], [150, 185, 90, 165, 'Phytostabilization', 'Roots hold metals in the soil.'],
    [270, 30, 270, 70, 'Rhizofiltration', 'Roots in water adsorb metals.'], [240, 165, 250, 125, 'Polluted water', 'Hydroponic cleaning tank.']]),
  'eb-degradation-pathways': note(['Draw benzene to catechol, then ortho or meta cleavage to TCA intermediates.', 'Add the Hg(II) to Hg(0) step and a biosurfactant micelle.'], 'Degradation pathways', [
    hex(28, 40, C.lamber, C.amber), ci(28, 40, 6, '#FFFFFF', C.amber), arrow(50, 40, 76),
    hex(100, 40, C.lblue, C.blue), pa('M100 24 V14 M114 32 L122 26', C.blue, 3),
    pa('M118 40 H140 L150 24 H160 M140 40 L150 56 H160', '#334155', 2.5),
    re(162, 14, 50, 22, 4, C.lgreen, C.green), re(162, 46, 50, 22, 4, C.lgreen, C.green), pa('M212 25 H235 M212 57 H235 M235 25 V57 M235 41 H245', '#334155', 2.5),
    ci(272, 41, 24, C.lred, C.red), ci(272, 41, 14, '#FFFFFF', C.red),
    re(20, 110, 60, 28, 4, C.lviolet, C.violet), arrow(82, 124, 108), re(110, 110, 60, 28, 4, C.lgreen, C.green),
    ci(250, 140, 28, C.lblue, C.blue), ci(250, 140, 12, C.lamber, C.amber), pa('M250 112 V102 M250 168 V178 M222 140 H212 M278 140 H288 M230 120 l-6 -6 M270 120 l6 -6', C.blue, 3),
  ], [[28, 90, 28, 58, 'Benzene to catechol', 'Dioxygenase adds two OH groups.'], [125, 90, 120, 22, 'Ortho and meta', 'Catechol 1,2- and 2,3-dioxygenase open the ring.'],
    [180, 90, 190, 70, 'Ring-cleavage products', 'Muconate or hydroxymuconate semialdehyde.'], [260, 90, 268, 62, 'TCA cycle', 'Products end as CO2 and biomass.'],
    [50, 165, 50, 140, 'Hg(II)', 'Toxic mercuric ion.'], [140, 165, 140, 140, 'Hg(0) by MerA', 'Volatile, less toxic mercury.'],
    [190, 185, 232, 160, 'Biosurfactant micelle', 'Traps oil to raise its availability.']]),
};
