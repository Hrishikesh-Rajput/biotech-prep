// Short revision notes and a labelled drawing for each Unit 4 topic.
import { ci, re, pa, note, C } from '../../molbio/draw';

export default {
  'bp-cell-disruption-separation': note(['Draw a disc-stack or tubular centrifuge tube.', 'Label the pellet, supernatant and the force direction.'], 'Centrifugation of cell broth', [
    re(110, 30, 100, 130, 10, C.lblue, C.blue),
    re(110, 120, 100, 40, 10, C.lamber, C.amber),
    ...[[130, 140], [150, 148], [170, 140], [190, 148], [140, 130], [180, 130]].map(([x, y]) => ci(x, y, 6, '#FDE68A', C.amber, 1.5)),
    pa('M60 60 V150 l-5 -6 m5 6 l5 -6', C.red, 2.5),
    pa('M260 60 V150 l-5 -6 m5 6 l5 -6', C.red, 2.5),
  ], [[25, 40, 62, 90, 'Centrifugal force', 'omega^2 r pushes particles outward.'], [295, 40, 210, 70, 'Supernatant', 'Clear liquid with the product.'],
    [25, 180, 135, 145, 'Pellet', 'Packed cells and debris.'], [295, 180, 190, 140, 'Cells', 'Settle by Stokes law.'], [160, 15, 160, 32, 'Tube', 'Holds the broth.']]),
  'bp-product-recovery': note(['Draw a chromatography column with bands.', 'Label the sample, resin, buffer and eluate.'], 'Column chromatography', [
    re(135, 40, 50, 105, 6, '#FFFFFF', C.grey),
    re(137, 90, 46, 53, 3, C.lgreen, C.green, 1),
    re(137, 70, 46, 8, 2, C.lred, C.red, 1), re(137, 80, 46, 8, 2, C.lblue, C.blue, 1),
    pa('M160 145 V165', C.grey, 3),
    re(145, 168, 30, 24, 4, '#FFFFFF', C.grey),
    pa('M160 8 V38 l-5 -6 m5 6 l5 -6', C.blue, 2.5),
  ], [[40, 20, 158, 15, 'Buffer in', 'Mobile phase flows down the column.'], [290, 30, 185, 75, 'Sample bands', 'Molecules separate as they move.'],
    [40, 110, 140, 115, 'Resin bed', 'Ion exchange, gel, affinity or HIC beads.'], [290, 120, 160, 155, 'Outlet', 'Fractions leave the column.'], [290, 180, 178, 182, 'Fraction tube', 'Collect and assay the product.']]),
  'bp-finishing': note(['Draw a spray dryer.', 'Label the feed, atomiser, hot air, chamber and cyclone.'], 'Spray dryer', [
    pa('M110 40 H210 V110 L170 170 H150 L110 110 Z', C.blue, 3, C.lblue),
    pa('M160 5 V38', C.grey, 3),
    ci(160, 50, 8, C.lamber, C.amber),
    pa('M30 45 H105 l-6 -5 m6 5 l-6 5', C.red, 2.5),
    pa('M210 85 H250 V110 H290 V170', C.violet, 2.5),
    ci(270, 150, 14, C.lviolet, C.violet),
    re(145, 170, 30, 22, 3, '#FFFFFF', C.grey),
  ], [[25, 15, 160, 20, 'Liquid feed', 'Concentrated product solution.'], [30, 80, 70, 45, 'Hot air', 'Heated inlet air dries droplets.'],
    [280, 30, 190, 55, 'Drying chamber', 'Droplets lose water in seconds.'], [290, 185, 272, 160, 'Cyclone', 'Separates powder from air.'], [95, 185, 148, 182, 'Powder out', 'Dry product collected.']]),
  'bp-economics-gmp': note(['Draw cost bars split into capital and running costs.', 'Mark payback where cumulative cash reaches zero.'], 'Payback of a plant', [
    pa('M40 15 V170 H305', C.grey),
    pa('M45 150 L100 160 L150 135 L200 100 L250 55 L295 20', C.blue, 3),
    pa('M45 170 V150', C.red, 4),
    pa('M45 112 H300', C.green, 2),
    ci(183, 112, 6, C.lamber, C.amber),
    pa('M183 112 V170', C.amber, 2),
  ], [[25, 60, 45, 150, 'Capital outlay', 'Money spent first (negative cash).'], [100, 188, 100, 160, 'Running costs', 'Operating costs slow early recovery.'],
    [295, 130, 160, 120, 'Cumulative cash', 'Rises with yearly net cash flow.'], [260, 150, 183, 112, 'Payback point', 'Capital = cash returned, here 4 years.'], [290, 185, 270, 170, 'Time axis', 'Years of operation.']]),
};
