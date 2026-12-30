// Short revision notes and a labelled drawing for each Unit 4 topic.
import { el, ci, re, pa, arrow, down, wave, note, C } from '../../molbio/draw';

export default {
  'ge-gene-transfer': note(['Draw an Hfr donor and an F minus recipient joined by a pilus.', 'Show the chromosome entering at oriT.'], 'Hfr conjugation', [
    el(75, 100, 60, 50, C.lblue, C.blue), ci(75, 100, 30, 'none', C.blue, 2), re(100, 94, 10, 12, 2, C.amber, C.amber),
    pa('M135 100 H185', C.grey, 4), el(245, 100, 60, 50, C.lgreen, C.green), ci(250, 100, 28, 'none', C.green, 2),
    pa('M185 100 C200 92 215 110 232 100', C.red, 3),
  ], [[40, 35, 60, 70, 'Hfr donor', 'F is part of the chromosome.'], [105, 165, 105, 106, 'Integrated F', 'Its oriT starts transfer of chromosome genes.'],
    [160, 45, 160, 98, 'F pilus', 'Brings the cells into contact.'], [285, 35, 270, 70, 'F minus recipient', 'Usually stays F minus because the bridge breaks.'],
    [215, 165, 212, 104, 'Transferred DNA', 'Single strand enters in a fixed gene order.']]),
  'ge-operons': note(['Draw the lac operon with repressor on the operator.', 'Add CAP-cAMP, mRNA and the four states.'], 'lac operon', [
    pa('M8 100 H312', C.grey, 2), re(12, 88, 36, 24, 3, C.lviolet, C.violet), re(70, 88, 22, 24, 3, C.lamber, C.amber), re(94, 88, 22, 24, 3, C.lgreen, C.green), re(118, 88, 16, 24, 3, C.lred, C.red),
    re(140, 88, 70, 24, 3, C.lblue, C.blue), re(212, 88, 52, 24, 3, C.lblue, C.blue), re(266, 88, 42, 24, 3, C.lblue, C.blue),
    ci(126, 60, 16, C.lviolet, C.violet), ci(81, 62, 11, C.lamber, C.amber), wave(140, 140, 8, C.red, 2.5),
  ], [[20, 25, 30, 88, 'lacI', 'Gene for the repressor.'], [60, 25, 81, 54, 'CAP and cAMP', 'Positive control when glucose is low.'],
    [150, 22, 128, 46, 'Repressor on O', 'Blocks RNA polymerase when lactose is absent.'], [230, 25, 237, 88, 'lacZ, lacY, lacA', 'Beta-galactosidase, permease, transacetylase.'],
    [105, 178, 105, 112, 'Promoter and operator', 'RNA polymerase binds at P; the operator O overlaps it.'], [230, 175, 230, 144, 'mRNA', 'One polycistronic transcript.']]),
  'ge-hardy-weinberg': note(['Draw the Punnett square with side lengths p and q.', 'Write AA = p squared, Aa = 2pq, aa = q squared.'], 'Hardy-Weinberg square', [
    re(40, 20, 90, 90, 0, C.lgreen, C.green), re(130, 20, 60, 90, 0, C.lamber, C.amber), re(40, 110, 90, 60, 0, C.lamber, C.amber), re(130, 110, 60, 60, 0, C.lred, C.red),
    pa('M205 170 H302', C.grey, 2), re(215, 98, 20, 72, 0, C.lgreen, C.green), re(243, 74, 20, 96, 0, C.lamber, C.amber), re(271, 138, 20, 32, 0, C.lred, C.red),
  ], [[20, 65, 60, 65, 'AA = p squared', 'Large square with both sides p.'], [160, 10, 160, 50, 'Aa = pq', 'One of the two heterozygote boxes.'],
    [20, 140, 70, 140, 'aA = pq', 'The other box, so 2pq in all.'], [160, 187, 160, 145, 'aa = q squared', 'Small square with sides q.'],
    [240, 40, 253, 74, 'Genotype bars', 'Bar heights show p squared, 2pq and q squared.'], [90, 187, 90, 171, 'Gamete widths', 'Side lengths are p and q, with p plus q equal to 1.']]),
  'ge-evolutionary-forces': note(['Draw the gene pool with four arrows acting on it.', 'Add the formula beside each force.'], 'Forces on the gene pool', [
    re(110, 70, 100, 60, 12, C.lviolet, C.violet), ci(135, 90, 5, C.blue, C.blue), ci(155, 110, 5, C.red, C.red), ci(175, 92, 5, C.blue, C.blue), ci(190, 112, 5, C.green, C.green), ci(142, 114, 5, C.blue, C.blue),
    arrow(30, 100, 108), down(160, 20, 68), pa('M160 182 V132 l-5 6 m5 -6 l5 6', C.grey, 2.5), pa('M290 100 H212 l6 -5 m-6 5 l6 5', C.grey, 2.5),
  ], [[230, 50, 190, 78, 'Gene pool', 'All alleles of the population.'], [200, 25, 162, 40, 'Selection', 'Fitter genotypes leave more offspring.'],
    [40, 65, 60, 100, 'Migration', 'Delta q equals m times (qm minus q).'], [220, 170, 160, 160, 'Mutation', 'New alleles arise at a very low rate.'],
    [290, 60, 250, 100, 'Drift', 'Random sampling loss in small populations.']]),
};
