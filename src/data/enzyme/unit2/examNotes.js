// Short revision notes and a labelled drawing for each Enzyme Technology Unit 2 topic.
import { pa, note, C } from '../../molbio/draw';

export default {
  'en-michaelis-menten': note(['Draw v against [S] and mark Vmax, Vmax/2 and Km.', 'Write v = Vmax[S]/(Km + [S]) and kcat = Vmax/[E]t.'], 'Michaelis-Menten hyperbola', [
    pa('M45 15 V175 H305', C.grey),
    pa('M45 35 H305', C.red, 1.5), pa('M45 105 H80 V175', C.violet, 1.5),
    pa('M45 175 C62 90 120 60 305 45', C.blue, 3),
    pa('M45 175 L100 120', C.green, 2),
  ], [[20, 190, 80, 177, 'Km', '[S] giving half of Vmax; concentration unit.'], [270, 15, 250, 36, 'Vmax', 'Rate at saturation = kcat x [E]t.'],
    [20, 105, 60, 105, 'Vmax/2', 'Half-maximal velocity.'], [20, 60, 46, 60, 'v', 'Initial velocity (µmol/min).'],
    [210, 110, 170, 64, 'Hyperbola', 'v = Vmax[S]/(Km + [S]).'], [130, 150, 70, 145, 'Initial slope', 'Slope = Vmax/Km, linked to kcat/Km.'],
    [290, 190, 280, 176, '[S]', 'Substrate concentration (mM).']]),
  'en-linear-plots': note(['Draw 1/v against 1/[S] as a straight line.', 'Mark y-intercept 1/Vmax, x-intercept -1/Km and slope Km/Vmax.'], 'Lineweaver-Burk plot', [
    pa('M110 10 V185', C.grey), pa('M20 150 H300', C.grey),
    pa('M45 175 L270 20', C.blue, 3),
    pa('M45 150 V175', C.violet, 1.5),
  ], [[20, 175, 62, 150, '-1/Km', 'x-intercept, where 1/v = 0.'], [150, 175, 110, 133, '1/Vmax', 'y-intercept at 1/[S] = 0.'],
    [20, 25, 108, 25, '1/v', 'Vertical axis: reciprocal of rate.'], [290, 130, 285, 149, '1/[S]', 'Horizontal axis.'],
    [250, 70, 200, 62, 'Slope Km/Vmax', 'Rise over run of the line.'], [60, 100, 80, 137, 'Extrapolated', 'Line is extended to the left of the axis.']]),
  'en-inhibition-use': note(['Draw four Lineweaver-Burk lines.', 'Competitive meets control on the y-axis; non-competitive on the x-axis; uncompetitive is parallel.'], 'Inhibition on Lineweaver-Burk plot', [
    pa('M120 10 V185', C.grey), pa('M10 150 H305', C.grey),
    pa('M70 150 L280 16', C.green, 3),
    pa('M100 150 L180 22', C.red, 3),
    pa('M70 150 L170 22', C.violet, 3),
    pa('M20 150 L220 22', C.amber, 3),
  ], [[285, 40, 270, 23, 'No inhibitor', 'Control line.'], [200, 12, 178, 28, 'Competitive', 'Same Vmax, Km(app) higher.'],
    [150, 12, 170, 28, 'Non-competitive', 'Same Km, Vmax lower.'], [235, 55, 215, 26, 'Uncompetitive', 'Parallel; Km and Vmax both lower.'],
    [30, 180, 20, 151, '-1/Km', 'Moves right of x-intercept with Km changes.'], [150, 175, 120, 120, '1/Vmax', 'Raised by non-competitive.'], [20, 20, 118, 20, '1/v', 'Vertical axis.']]),
  'en-ph-temperature': note(['Draw the pH bell curve and the exponential decay of activity.', 'Mark the optimum pH and the half-life t1/2 = 0.693/kd.'], 'pH optimum and thermal half-life', [
    pa('M25 15 V170 H150', C.grey), pa('M185 15 V170 H305', C.grey),
    pa('M30 168 C55 168 62 40 88 40 C114 40 122 168 145 168', C.blue, 3),
    pa('M190 30 L200 50 L210 71 L220 87 L230 100 L250 120 L270 135 L290 145 L305 151', C.red, 3),
    pa('M185 100 H230 V170', C.violet, 1.5),
  ], [[20, 190, 88, 172, 'pH', 'Horizontal axis of the bell curve.'], [60, 15, 88, 40, 'Optimum pH', 'Top of the bell; activity is highest.'],
    [135, 90, 125, 110, 'Low and high pH', 'Ionisation changes and unfolding reduce rate.'], [160, 190, 230, 172, 't1/2', 'Time to lose half of the activity.'],
    [165, 85, 187, 100, 'A0/2', 'Half of the starting activity.'], [280, 100, 262, 128, 'A = A0 e^(-kd t)', 'First-order decay of activity.'], [230, 30, 195, 32, 'A0', 'Start activity.']]),
  'en-multi-substrate-allosteric': note(['Draw a sigmoid curve beside a hyperbola.', 'Mark K0.5 and say n above 1 means cooperativity.'], 'Allosteric sigmoid curve', [
    pa('M40 15 V175 H305', C.grey),
    pa('M40 40 H305', C.red, 1.5), pa('M40 107 H165 V175', C.violet, 1.5),
    pa('M40 175 Q70 95 110 70 T305 44', C.blue, 2),
    pa('M40 172 C110 170 130 150 165 107 S240 48 305 42', C.green, 3),
  ], [[20, 190, 165, 177, 'K0.5', '[S] giving half Vmax on the sigmoid.'], [270, 15, 250, 38, 'Vmax', 'Maximum velocity.'],
    [20, 107, 40, 107, 'Vmax/2', 'Half maximal rate.'], [250, 120, 215, 70, 'Sigmoid', 'Cooperative allosteric enzyme; Hill n above 1.'],
    [150, 40, 135, 75, 'Hyperbola', 'Michaelis-Menten enzyme for comparison.'], [60, 130, 80, 170, 'Low [S]', 'Little activity at first, then a steep rise.'], [290, 190, 280, 176, '[S]', 'Substrate concentration.']]),
};
