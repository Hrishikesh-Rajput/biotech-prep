// Short revision notes and a labelled drawing for each Unit 1 topic.
import { el, ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'mc-history': note(['Give names, years and one contribution each.'], "Pasteur's swan-neck flask", [
    el(110, 130, 55, 50, C.lblue, C.blue), pa('M95 83 V55 C95 30 130 30 150 55 C175 100 195 100 215 60 L230 45', C.grey, 6),
    pa('M62 130 q48 -12 96 0', C.blue), ci(180, 88, 4, C.lred, C.red), ci(188, 91, 4, C.lred, C.red), ci(195, 87, 3, C.lred, C.red), pa('M240 40 h30 M245 30 h30', C.grey),
  ], [[25, 100, 75, 140, 'Broth', 'Boiled to kill microbes.'], [40, 35, 95, 60, 'Neck', 'Long and curved.'], [190, 150, 188, 92, 'Trapped dust', 'Microbes settle in the bend.'],
    [290, 70, 232, 45, 'Open end', 'Air still enters.']]),
  'mc-koch': note(['Draw the four steps as a cycle.', 'Add limitations.'], "Koch's postulates cycle", [
    el(60, 55, 35, 25, C.lred, C.red), ci(260, 55, 30, C.cream, C.amber), el(260, 155, 35, 25, C.lred, C.red), ci(60, 155, 30, C.cream, C.amber),
    arrow(105, 55, 220), down(260, 90, 122), pa('M220 155 H105 l6 -5 m-6 5 l6 5', C.grey, 2.5), pa('M60 120 V88 l-5 6 m5 -6 l5 6', C.grey, 2.5),
    ci(252, 50, 4, C.violet, C.violet), ci(268, 62, 4, C.violet, C.violet), ci(50, 150, 4, C.violet, C.violet), ci(70, 160, 4, C.violet, C.violet),
  ], [[20, 20, 45, 45, 'Diseased host', 'Organism is present.'], [305, 20, 275, 45, 'Pure culture', 'Isolated on media.'],
    [305, 190, 285, 165, 'Healthy host infected', 'Same disease appears.'], [20, 190, 40, 170, 'Re-isolation', 'Same organism again.']]),
  'mc-classification': note(['Draw the three-domain tree.'], 'Three domain tree', [
    pa('M160 180 V130 L70 50 M160 130 V100 L140 50 M160 100 L250 50', C.grey, 4), el(70, 35, 40, 18, C.lblue, C.blue), el(150, 35, 35, 18, C.lamber, C.amber), el(250, 35, 40, 18, C.lgreen, C.green),
  ], [[20, 75, 55, 40, 'Bacteria', 'Peptidoglycan walls.'], [110, 75, 145, 45, 'Archaea', 'Ether lipids.'], [300, 80, 260, 42, 'Eukarya', 'Has a nucleus.'],
    [220, 170, 160, 160, 'Common ancestor', 'Root of the tree.']]),
  'mc-microscopy': note(['Label the light path from lamp to eye.'], 'Compound light microscope', [
    re(150, 15, 30, 45, 4, C.lblue, C.blue), re(155, 60, 20, 35, 3, C.lamber, C.amber), re(100, 110, 130, 10, 2, C.grey, C.grey), re(145, 125, 40, 18, 4, C.lviolet, C.violet),
    ci(165, 165, 12, C.lamber, C.amber), pa('M230 180 H100 M215 180 C250 150 250 60 182 40', C.grey, 7),
  ], [[90, 20, 152, 25, 'Eyepiece', 'Usually 10x.'], [90, 75, 157, 80, 'Objective', 'Up to 100x.'], [50, 115, 105, 115, 'Stage', 'Holds the slide.'],
    [90, 150, 147, 135, 'Condenser', 'Focuses light.'], [280, 165, 175, 168, 'Light source', 'Illuminates.']]),
  'mc-staining': note(['Show colour after each reagent for both groups.'], 'Gram stain colours', [
    ci(50, 60, 20, C.lviolet, C.violet), ci(130, 60, 20, C.violet, C.violet), ci(210, 60, 20, C.violet, C.violet), ci(280, 60, 20, C.violet, C.violet),
    re(30, 130, 40, 22, 11, C.lviolet, C.violet), re(110, 130, 40, 22, 11, C.violet, C.violet), re(190, 130, 40, 22, 11, '#FFFFFF', C.grey), re(260, 130, 40, 22, 11, '#F472B6', C.red),
  ], [[50, 20, 50, 45, 'Crystal violet', 'All purple.'], [130, 20, 130, 45, 'Iodine', 'Complex forms.'], [210, 185, 210, 150, 'After alcohol', 'Gram-negative is colourless.'],
    [305, 20, 285, 45, 'Gram-positive result', 'Stays purple.'], [290, 185, 282, 150, 'Gram-negative result', 'Pink after safranin.']]),
  'mc-bacterial-structure': note(['Draw a rod and label seven parts.'], 'Bacterial cell', [
    re(60, 55, 180, 90, 45, C.lgreen, C.green), re(68, 63, 164, 74, 37, C.lamber, C.amber), re(75, 70, 150, 60, 30, C.cream, C.blue),
    pa('M110 100 q20 -25 45 0 t40 0 q-20 25 -45 5 t-40 -5', C.violet, 3), ci(200, 115, 6, 'none', C.red), pa('M240 100 q15 -20 25 0 t25 0', C.grey, 3),
    ci(95, 90, 2.5, C.grey, C.grey), ci(105, 115, 2.5, C.grey, C.grey),
  ], [[30, 30, 70, 70, 'Capsule', 'Outer layer.'], [110, 25, 115, 66, 'Cell wall', 'Peptidoglycan.'], [190, 25, 180, 72, 'Membrane', 'Selective barrier.'],
    [130, 180, 140, 100, 'Nucleoid', 'DNA region.'], [220, 180, 200, 118, 'Plasmid', 'Extra DNA.'], [300, 150, 280, 102, 'Flagellum', 'Movement.'], [40, 165, 95, 92, 'Ribosome', 'Makes protein.']]),
};
