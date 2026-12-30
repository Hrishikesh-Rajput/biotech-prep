// Short revision notes and a labelled drawing for each Unit 1 topic.
import { ci, re, pa, arrow, note, C } from '../../molbio/draw';

const dash = (x1, y1, x2, y2, n, color) => {
  const dx = (x2 - x1) / (2 * n - 1), dy = (y2 - y1) / (2 * n - 1);
  return pa(Array.from({ length: n }, (_, i) => `M${x1 + 2 * i * dx} ${y1 + 2 * i * dy} l${dx} ${dy}`).join(' '), color, 3);
};

export default {
  'bc-water-interactions': note(['Draw two water molecules and show the hydrogen bond with δ+ and δ-.'], 'Water and the hydrogen bond', [
    pa('M120 120 L92 84 M120 120 L92 156', C.grey, 3), pa('M235 85 L203 103 M235 85 L203 67', C.grey, 3),
    dash(203, 103, 136, 117, 5, C.amber),
    ci(120, 120, 15, C.lred, C.red), ci(92, 84, 8, C.lblue, C.blue), ci(92, 156, 8, C.lblue, C.blue),
    ci(235, 85, 15, C.lred, C.red), ci(203, 103, 8, C.lblue, C.blue), ci(203, 67, 8, C.lblue, C.blue),
  ], [[40, 120, 105, 120, 'Oxygen δ-', 'Pulls electrons, partial negative charge.'], [30, 40, 90, 82, 'Hydrogen δ+', 'Partial positive charge.'],
    [60, 185, 106, 138, 'O-H covalent bond', 'About 460 kJ/mol.'], [160, 165, 168, 112, 'Hydrogen bond', 'About 20 kJ/mol; dashed line.'],
    [280, 140, 237, 98, 'Second water', 'Each water makes up to four H-bonds.'], [160, 30, 110, 105, 'Bond angle 104.5°', 'Bent molecule with a dipole.']]),
  'bc-ph-buffers': note(['Mark pKa at the half-way point and shade the buffer region.'], 'Titration curve of a weak acid', [
    re(85, 20, 95, 155, 0, C.lamber, C.lamber, 1), pa('M45 15 V175 H305', C.grey),
    pa('M50 150 C70 128 90 114 110 110 L170 100 C188 96 195 75 200 55 C205 38 235 33 300 30', C.blue, 4),
    pa('M45 105 H130 M130 105 V175', C.red, 2), ci(130, 105, 5, C.red, C.red),
  ], [[20, 25, 45, 30, 'pH axis', 'Vertical axis.'], [290, 160, 270, 175, 'OH⁻ added', 'Equivalents of base.'], [90, 75, 130, 105, 'pKa', 'Half neutralized: pH = pKa.'],
    [130, 195, 120, 140, 'Buffer region', 'Flat part, pKa ± 1.'], [250, 90, 200, 62, 'Equivalence point', 'Steep rise; all HA is A⁻.']]),
  'bc-spectroscopy': note(['Draw the light path from lamp to readout and label I₀ and I.'], 'Spectrophotometer', [
    pa('M45 100 H245', C.amber, 2), ci(30, 100, 15, C.lamber, C.amber), arrow(48, 100, 66), re(68, 82, 36, 36, 4, C.lblue, C.blue), arrow(106, 100, 124),
    re(128, 70, 30, 60, 3, C.lgreen, C.green), re(130, 95, 26, 33, 0, C.lamber, C.amber, 1), arrow(162, 100, 180), re(184, 82, 34, 36, 4, C.lviolet, C.violet),
    arrow(222, 100, 238), re(242, 78, 56, 44, 4, '#FFFFFF', C.grey), pa('M250 108 q10 -20 20 0 t20 0', C.red, 2),
  ], [[30, 40, 30, 85, 'Lamp', 'Deuterium for UV, tungsten for visible.'], [86, 155, 86, 118, 'Monochromator', 'Selects one wavelength.'],
    [143, 30, 143, 70, 'Cuvette', '1 cm path; quartz for UV.'], [201, 155, 201, 118, 'Detector', 'Measures transmitted light I.'],
    [270, 40, 270, 78, 'Readout', 'Shows A or %T.'], [120, 180, 107, 100, 'Light I₀ to I', 'A = log(I₀/I) = εcl.']]),
};
