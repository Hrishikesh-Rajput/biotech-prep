// Short revision notes and a labelled drawing for each Unit 3 topic.
import { ci, re, pa, down, note, C } from '../../molbio/draw';

const bands = (x, ys, w, color) => ys.map((y) => re(x - w / 2, y, w, 4, 1, color, color, 1));

const dot = (x, y, c) => ci(x, y, 8, c, C.grey, 1);
const RED = '#DC2626', GRN = '#16A34A', YEL = '#EAB308', BLK = '#1E293B';
const grid = [
  [RED, GRN, YEL, BLK, RED], [GRN, YEL, RED, GRN, BLK], [YEL, RED, BLK, RED, GRN], [BLK, GRN, GRN, YEL, RED],
];

export default {
  'gx-electrophoresis': note(['Draw the gel with wells at the top, the cathode above and the anode below.', 'Smaller fragments run further.'], 'Agarose gel', [
    re(50, 15, 220, 165, 6, C.lblue, C.blue, 3),
    ...[80, 130, 180, 230].map((x) => re(x - 14, 25, 28, 8, 1, '#FFFFFF', C.grey, 1)),
    ...bands(80, [50, 75, 100, 125, 150], 24, C.amber),
    ...bands(130, [62, 108], 24, C.red),
    ...bands(180, [88], 24, C.red),
    ...bands(230, [52, 140], 24, C.red),
    down(296, 25, 140), pa('M289 165 h14 M296 158 v14', C.red, 3), pa('M289 12 h14', C.blue, 3),
  ], [[22, 20, 66, 29, 'Well', 'Sample is loaded here.'], [22, 100, 68, 100, 'Marker ladder', 'Bands of known size.'],
    [22, 165, 126, 108, 'Sample band', 'Size is read against the ladder.'], [210, 192, 230, 142, 'Small fragment', 'Runs furthest.'],
    [180, 8, 230, 54, 'Large fragment', 'Stays near the wells.'], [300, 190, 296, 165, 'Anode (+)', 'DNA moves towards it.']]),
  'gx-blotting': note(['Show the stack from bottom to top: buffer, gel, membrane, paper, weight.', 'Buffer flows up and carries DNA to the membrane.'], 'Capillary transfer', [
    re(40, 150, 240, 30, 4, C.lblue, C.blue, 2), re(95, 138, 130, 12, 1, C.lamber, C.amber), re(95, 127, 130, 6, 1, C.lgreen, C.green),
    re(95, 90, 130, 36, 1, C.cream, C.amber), re(120, 62, 80, 26, 3, '#CBD5E1', C.grey, 2),
    pa('M60 150 V140 H95', C.blue, 3), pa('M130 160 V148 M160 160 V148 M190 160 V148', C.blue, 2),
  ], [[25, 20, 126, 70, 'Weight', 'Keeps the stack in contact.'], [295, 20, 215, 108, 'Paper towels', 'Draw buffer upward.'], [20, 100, 110, 129, 'Membrane', 'Nitrocellulose or nylon traps DNA.'],
    [295, 105, 220, 142, 'Gel', 'Contains the separated DNA.'], [20, 188, 60, 165, 'Buffer (SSC)', 'Flows up by capillary action.'], [250, 190, 245, 150, 'Tray', 'Holds the transfer buffer.']]),
  'gx-sequencing': note(['Draw template, primer, new strand ending in a ddNTP, then the colour peaks.', 'Coverage = L x N / G.'], 'Chain termination and read-out', [
    pa('M30 40 H285', C.blue, 4), pa('M30 66 H190', C.green, 4), ci(194, 66, 6, '#EF4444', C.red, 2), re(30, 59, 36, 14, 3, C.lamber, C.amber, 2),
    pa('M30 170 H290', C.grey, 2),
    pa('M50 170 V150 M90 170 V135 M130 170 V145 M170 170 V120 M210 170 V138 M250 170 V128', C.green, 5),
    pa('M90 170 V135 M210 170 V138', C.red, 5), pa('M130 170 V145', C.blue, 5), pa('M250 170 V128', C.amber, 5),
  ], [[20, 18, 60, 40, 'Template', 'Strand to be read.'], [20, 92, 45, 66, 'Primer', 'Gives a 3-OH start for polymerase.'],
    [290, 92, 196, 69, 'ddNTP', 'No 3-OH, so the chain stops.'], [160, 92, 120, 66, 'New strand', 'Grows 5 prime to 3 prime.'],
    [40, 125, 50, 150, 'Peak colour', 'Each base has its own dye.'], [290, 125, 250, 130, 'Read order', 'Shortest fragment gives the first base.']]),
  'gx-fingerprinting-microarray': note(['Left: paternity gel; every child band comes from a parent.', 'Right: microarray, red = high in test, green = high in control.'], 'STR gel and microarray', [
    re(10, 20, 125, 150, 5, C.lblue, C.blue, 2),
    ...[35, 72, 109].map((x) => re(x - 11, 26, 22, 6, 1, '#FFFFFF', C.grey, 1)),
    ...bands(35, [60, 100, 130], 20, C.amber), ...bands(72, [60, 80, 130], 20, C.red), ...bands(109, [80, 100], 20, C.green),
    re(170, 20, 140, 150, 5, C.lviolet, C.violet, 2),
    ...grid.flatMap((row, r) => row.map((c, k) => dot(192 + k * 27, 45 + r * 32, c))),
  ], [[25, 188, 35, 62, 'Mother', 'Passes half the bands.'], [72, 188, 72, 82, 'Child', 'Each band matches mother or father.'], [120, 188, 109, 100, 'Father', 'Gives the other bands.'],
    [160, 10, 192, 45, 'Red spot', 'Higher in the test sample.'], [300, 188, 192, 77, 'Green spot', 'Higher in the control.'], [250, 10, 246, 45, 'Yellow spot', 'Equal expression.']]),
};
