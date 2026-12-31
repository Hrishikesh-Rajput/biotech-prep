// Short revision notes and a labelled drawing for each Unit 4 topic.
import { ci, re, pa, note, C } from '../../molbio/draw';

// Arrow with a head from (x1, y1) to (x2, y2).
const ah = (x1, y1, x2, y2, col = C.grey) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 7;
  const p = (t) => `${(-h * Math.cos(a + t)).toFixed(1)} ${(-h * Math.sin(a + t)).toFixed(1)}`;
  return pa(`M${x1} ${y1} L${x2} ${y2} M${x2} ${y2} l${p(0.5)} M${x2} ${y2} l${p(-0.5)}`, col, 2.5);
};

export default {
  'eb-biogas-bioethanol': note(['Draw a fixed dome digester with inlet, outlet and gas pipe.'], 'Biogas plant', [
    pa('M10 100 H310', C.amber, 2),
    re(90, 100, 140, 80, 12, C.lamber, C.amber, 3),
    pa('M100 100 A60 45 0 0 1 220 100 Z', C.grey, 3, C.lblue),
    pa('M160 55 V30 H265', C.grey, 4),
    ci(275, 32, 9, C.lred, C.red),
    pa('M25 70 L45 70 L105 140', C.green, 6),
    pa('M225 150 H265 V125', C.green, 6),
    re(250, 108, 50, 18, 4, C.lgreen, C.green),
    ci(125, 150, 4, C.red, C.red), ci(160, 160, 4, C.red, C.red), ci(190, 145, 4, C.red, C.red),
  ], [[30, 30, 40, 70, 'Inlet', 'Dung and water slurry enters.'], [145, 15, 160, 40, 'Gas pipe', 'Carries methane to the stove.'],
    [285, 65, 275, 32, 'Burner', 'Biogas burns for cooking.'], [160, 192, 160, 160, 'Digester', 'Anaerobic microbes make CH4.'],
    [100, 75, 140, 85, 'Gas holder', 'Collects the gas.'], [285, 175, 275, 120, 'Slurry outlet', 'Manure for fields.']]),

  'eb-biodiesel-hydrogen-fuel-cells': note(['Draw two chambers joined by a membrane and an external circuit.'], 'Microbial fuel cell', [
    re(35, 60, 105, 110, 8, C.lamber, C.amber, 3),
    re(180, 60, 105, 110, 8, C.lblue, C.blue, 3),
    re(146, 60, 28, 110, 0, C.lgreen, C.green, 3),
    re(110, 78, 7, 70, 2, C.grey, C.grey), re(203, 78, 7, 70, 2, C.grey, C.grey),
    pa('M113 78 V30 H206 V78', C.grey, 3),
    re(145, 22, 30, 16, 2, '#FFFFFF', C.grey),
    ah(70, 30, 108, 30),
    ci(55, 105, 6, C.lred, C.red), ci(80, 135, 6, C.lred, C.red), ci(60, 150, 6, C.lred, C.red), ci(88, 100, 6, C.lred, C.red),
    pa('M235 110 q8 -10 16 0 t16 0', C.blue, 3),
  ], [[35, 190, 70, 130, 'Anode chamber', 'Bacteria oxidise waste.'], [160, 190, 160, 120, 'Membrane', 'Lets protons pass.'],
    [290, 190, 260, 130, 'Cathode chamber', 'O2 + 4H+ + 4e- gives water.'], [160, 12, 160, 30, 'External circuit', 'Electrons give current.'],
    [20, 25, 55, 105, 'Exoelectrogens', 'Geobacter, Shewanella.'], [300, 30, 207, 70, 'Cathode', 'Electron acceptor.']]),

  'eb-bioleaching-biosorption': note(['Draw a heap with sprinklers, liner pad and leach pond.'], 'Heap bioleaching', [
    pa('M110 38 H210', C.blue, 4),
    pa('M120 44 v10 M150 44 v10 M180 44 v10 M205 44 v10', C.blue, 3),
    pa('M55 150 L105 70 L215 70 L265 150 Z', C.amber, 3, C.lamber),
    ci(120, 110, 5, C.red, C.red), ci(160, 95, 5, C.red, C.red), ci(190, 120, 5, C.red, C.red), ci(145, 130, 5, C.red, C.red),
    re(30, 150, 250, 8, 2, C.grey, C.grey),
    pa('M280 154 H295 V145', C.blue, 4),
    re(262, 163, 50, 28, 6, C.lblue, C.blue, 3),
  ], [[30, 45, 108, 38, 'Sprinkler', 'Sprays dilute acid.'], [150, 15, 150, 46, 'Acid drip', 'Keeps pH 1.5 to 2.5.'],
    [290, 70, 215, 100, 'Ore heap', 'Microbes oxidise Fe and S.'], [90, 180, 120, 154, 'Liner pad', 'Stops leakage.'],
    [225, 185, 262, 177, 'Leach pond', 'Pregnant liquor with CuSO4.'], [20, 120, 118, 110, 'Bacteria', 'A. ferrooxidans.']]),

  'eb-biofertilizers-agriculture': note(['Draw the nitrogen cycle and mark where each microbe acts.'], 'Nitrogen cycle', [
    ci(160, 32, 24, C.lblue, C.blue, 3), ci(50, 100, 24, C.lgreen, C.green, 3), ci(160, 168, 24, C.lamber, C.amber, 3), ci(270, 100, 24, C.lviolet, C.violet, 3),
    ah(144, 50, 66, 86, C.green), ah(58, 123, 142, 158, C.amber), ah(178, 142, 178, 58, C.red), ah(182, 156, 252, 116, C.violet),
    pa('M150 26 h20 M160 20 v12', C.blue, 2), pa('M262 105 q8 -20 16 0 M270 105 v-15', C.violet, 3),
  ], [[20, 25, 100, 70, 'N fixation', 'Rhizobium, Azotobacter, Anabaena.'], [20, 175, 95, 140, 'Nitrification', 'Nitrosomonas then Nitrobacter.'],
    [235, 160, 218, 138, 'Plant uptake', 'Roots absorb nitrate.'], [255, 40, 178, 95, 'Denitrification', 'Pseudomonas returns N2.'],
    [300, 150, 270, 110, 'Crop', 'Gets less chemical N.'], [105, 20, 160, 32, 'Atmospheric N2', '78 percent of air.']]),

  'eb-eia-laws-climate': note(['Draw the EIA steps as a snake of six boxes.'], 'EIA process', [
    re(20, 40, 80, 40, 6, C.lblue, C.blue, 3), re(120, 40, 80, 40, 6, C.lgreen, C.green, 3), re(220, 40, 80, 40, 6, C.lamber, C.amber, 3),
    re(220, 120, 80, 40, 6, C.lviolet, C.violet, 3), re(120, 120, 80, 40, 6, C.lred, C.red, 3), re(20, 120, 80, 40, 6, C.cream, C.grey, 3),
    ah(102, 60, 118, 60), ah(202, 60, 218, 60), ah(260, 82, 260, 118), ah(218, 140, 202, 140), ah(118, 140, 102, 140),
  ], [[60, 22, 60, 55, 'Screening and scoping', 'Is EIA needed; set terms.'], [160, 22, 160, 55, 'Baseline and prediction', 'Survey site, model impacts.'],
    [260, 22, 260, 55, 'Mitigation and EMP', 'Plan to reduce harm.'], [260, 185, 260, 145, 'Public hearing', 'People give views.'],
    [160, 185, 160, 145, 'Appraisal', 'Expert committee reviews.'], [60, 185, 60, 145, 'Decision and monitoring', 'Clearance, then compliance checks.']]),
};
