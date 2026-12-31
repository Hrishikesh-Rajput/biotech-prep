// Short revision notes and a labelled drawing for each Unit 3 topic.
import { el, ci, re, pa, arrow, down, wave, note, C } from '../../molbio/draw';

export default {
  'ib-recombinant-therapeutics': note(['Draw the chain from gene to vial.', 'Label vector, host cell, bioreactor, column and vial.'], 'Recombinant protein production chain', [
    ci(35, 100, 18, C.lviolet, C.violet, 3), ci(35, 100, 8, '#FFFFFF', C.violet), arrow(58, 100, 74),
    el(100, 100, 22, 16, C.lgreen, C.green), ci(100, 100, 5, C.lviolet, C.violet), arrow(126, 100, 142),
    re(145, 65, 50, 75, 10, C.lblue, C.blue), pa('M170 75 V125 M158 122 H182', C.grey, 3), arrow(198, 100, 213),
    re(215, 65, 26, 75, 6, C.lamber, C.amber), arrow(244, 100, 262),
    re(268, 80, 26, 50, 6, '#FFFFFF', C.grey), re(270, 100, 22, 28, 4, C.lred, C.red),
  ], [[35, 40, 35, 83, 'Vector with gene', 'Plasmid carrying the human gene.'], [100, 165, 100, 116, 'Host cell', 'E. coli, yeast or CHO.'],
    [170, 40, 170, 65, 'Bioreactor', 'Cells make the protein.'], [228, 165, 228, 140, 'Purification', 'Chromatography columns.'],
    [281, 40, 281, 80, 'Final vial', 'Sterile injectable drug.']]),
  'ib-vaccines-antibodies': note(['Draw the four product types side by side.'], 'Vaccine platforms and antibody', [
    ci(40, 100, 20, C.lred, C.red, 3), pa('M40 70 V78 M40 122 V130 M10 100 H18 M62 100 H70 M19 79 l5 5 M61 79 l-5 5 M19 121 l5 -5 M61 121 l-5 -5', C.red, 3),
    ci(120, 100, 22, C.lgreen, C.green, 3), ci(112, 94, 5, '#FFFFFF', C.green), ci(128, 94, 5, '#FFFFFF', C.green), ci(112, 108, 5, '#FFFFFF', C.green), ci(128, 108, 5, '#FFFFFF', C.green),
    ci(200, 100, 24, C.lamber, C.amber, 3), pa('M186 100 q7 -10 14 0 t14 0', C.violet, 3),
    pa('M280 135 V105 L262 75 M280 105 L298 75', C.blue, 7),
  ], [[40, 40, 40, 80, 'Whole virus', 'Live attenuated or inactivated vaccine.'], [120, 165, 120, 126, 'Subunit particle', 'Recombinant HBsAg or HPV VLP.'],
    [200, 40, 200, 76, 'mRNA in LNP', 'Message packed in lipid coat.'], [245, 170, 216, 117, 'Lipid coat', 'Protects the mRNA.'],
    [280, 165, 280, 130, 'IgG antibody', 'Therapeutic mAb from CHO cells.']]),
  'ib-industrial-enzymes': note(['Show starch to fructose in three enzyme steps.'], 'Starch to fructose syrup', [
    wave(12, 100, 3, C.amber, 3), arrow(78, 100, 98),
    wave(102, 90, 2, C.amber, 3), wave(102, 110, 2, C.amber, 3), arrow(144, 100, 160),
    ci(172, 90, 8, C.lblue, C.blue), ci(190, 90, 8, C.lblue, C.blue), ci(181, 108, 8, C.lblue, C.blue), arrow(204, 100, 222),
    pa('M245 85 L260 95 L254 112 L236 112 L230 95 Z', C.green, 3, C.lgreen),
  ], [[40, 40, 45, 98, 'Starch', 'Long glucose polymer.'], [88, 160, 88, 100, 'Alpha-amylase', 'About 95 degrees C, pH 6.'],
    [120, 40, 120, 90, 'Dextrins', 'Short chains.'], [152, 160, 152, 100, 'Glucoamylase', 'About 60 degrees C, pH 4.5.'],
    [190, 40, 186, 82, 'Glucose', 'Sweet monomer.'], [213, 160, 213, 100, 'Glucose isomerase', 'Immobilised enzyme.'],
    [250, 40, 245, 90, 'Fructose syrup', 'High fructose corn syrup.']]),
  'ib-biopolymers': note(['Draw the pentasaccharide repeat.', 'Show branches on alternate glucose units.'], 'Xanthan repeating unit', [
    pa('M50 110 H230', C.blue, 4), pa('M110 98 V34 M230 98 V34', C.grey, 3),
    ci(50, 110, 12, C.lblue, C.blue), ci(110, 110, 12, C.lblue, C.blue), ci(170, 110, 12, C.lblue, C.blue), ci(230, 110, 12, C.lblue, C.blue),
    ci(110, 80, 9, C.lamber, C.amber), ci(110, 57, 9, C.lviolet, C.violet), ci(110, 34, 9, C.lamber, C.amber),
    ci(230, 80, 9, C.lamber, C.amber), ci(230, 57, 9, C.lviolet, C.violet), ci(230, 34, 9, C.lamber, C.amber),
  ], [[30, 160, 50, 120, 'Glucose backbone', 'Beta-1,4 chain like cellulose.'], [100, 165, 80, 112, 'Beta-1,4 bond', 'Links the glucose units.'],
    [155, 85, 119, 80, 'Inner mannose', 'First sugar of the side chain.'], [155, 57, 119, 57, 'Glucuronic acid', 'Gives negative charge.'],
    [155, 30, 119, 34, 'Outer mannose', 'Often carries pyruvate.'], [270, 160, 230, 122, 'Alternate glucose', 'Only every second glucose is branched.']]),
  'ib-scp-probiotics': note(['Draw the airlift fermenter and the harvest step.'], 'Airlift fermenter for SCP', [
    re(100, 25, 110, 150, 16, C.lamber, C.grey, 3), re(140, 50, 30, 105, 0, C.lgreen, C.green),
    ci(148, 145, 3, '#FFFFFF', C.grey), ci(162, 130, 3, '#FFFFFF', C.grey), ci(148, 112, 3, '#FFFFFF', C.grey), ci(162, 92, 3, '#FFFFFF', C.grey), ci(148, 72, 3, '#FFFFFF', C.grey),
    down(120, 60, 130), down(190, 60, 130), arrow(214, 100, 232),
    re(235, 70, 55, 60, 6, C.lblue, C.blue), ci(252, 92, 5, C.lamber, C.amber), ci(270, 100, 5, C.lamber, C.amber), ci(255, 112, 5, C.lamber, C.amber),
  ], [[50, 30, 104, 45, 'Airlift vessel', 'No stirrer; air moves the broth.'], [50, 95, 140, 95, 'Draft tube', 'Broth rises inside it.'],
    [50, 165, 148, 147, 'Air sparger', 'Bubbles supply oxygen.'], [240, 165, 193, 110, 'Downflow', 'Broth sinks outside the tube.'],
    [205, 30, 222, 98, 'Product stream', 'Biomass leaves for harvest.'], [275, 30, 262, 70, 'Harvest and heat', 'Separate cells; heat lowers RNA.']]),
};
