// Short revision notes and a labelled drawing for each Unit 3 topic.
import { ci, re, pa, down, note, C } from '../../molbio/draw';

export default {
  'en-immobilization-binding': note(['Draw a support bar with an adsorbed, an ionically bound and a covalently bound enzyme.'], 'Carrier binding methods', [
    re(15, 145, 290, 20, 4, C.lamber, C.amber),
    ci(60, 129, 16, C.lblue, C.blue),
    ci(160, 103, 16, C.lblue, C.blue), ci(152, 138, 4, C.lred, C.red), ci(168, 138, 4, C.lgreen, C.green), pa('M152 134 V122 M168 134 V122', C.grey, 1.5),
    ci(255, 70, 16, C.lblue, C.blue), pa('M255 86 V120 L248 130 L262 138 L255 145', C.violet, 3),
  ], [[20, 30, 20, 150, 'Support', 'Insoluble, porous carrier.'], [60, 30, 60, 113, 'Adsorption', 'Weak forces; enzyme can leak.'], [160, 30, 160, 87, 'Ionic binding', 'Opposite charges, as on DEAE-cellulose.'],
    [210, 130, 160, 138, 'Salt link', 'Between + and - groups.'], [300, 30, 255, 54, 'Enzyme', 'Active site must stay free.'], [300, 125, 255, 118, 'Spacer arm', 'Covalent link keeps enzyme off the surface.'], [160, 190, 255, 144, 'Covalent bond', 'Strongest, no leakage.']]),
  'en-entrapment-crosslinking': note(['Draw a gel bead, a microcapsule and a cross-linked chain of enzymes.'], 'Entrapment methods', [
    ci(65, 90, 48, C.lamber, C.amber), pa('M30 70 L100 110 M30 110 L100 70 M65 45 V135', C.amber, 1.5),
    ci(55, 85, 5, C.blue, C.blue), ci(80, 100, 5, C.blue, C.blue), ci(70, 70, 5, C.blue, C.blue), ci(50, 108, 5, C.blue, C.blue),
    ci(170, 90, 38, C.lblue, C.green, 5), ci(160, 85, 5, C.blue, C.blue), ci(180, 98, 5, C.blue, C.blue), ci(172, 75, 5, C.blue, C.blue),
    ci(240, 60, 12, C.lblue, C.blue), ci(285, 90, 12, C.lblue, C.blue), ci(250, 125, 12, C.lblue, C.blue), ci(290, 150, 12, C.lblue, C.blue),
    pa('M247 70 L278 82 M276 100 L258 116 M258 135 L282 142', C.red, 3),
  ], [[20, 185, 65, 138, 'Gel bead', 'Alginate or polyacrylamide net.'], [110, 20, 80, 100, 'Enzyme in gel', 'Caged but free to work.'], [140, 185, 170, 128, 'Microcapsule', 'Semipermeable membrane shell.'],
    [200, 15, 175, 55, 'Membrane', 'Lets substrate in, keeps enzyme.'], [300, 20, 240, 48, 'Enzyme', 'Linked to its neighbours.'], [220, 185, 270, 108, 'Cross-link', 'Glutaraldehyde bridge, no carrier.']]),
  'en-immobilized-kinetics': note(['Draw the substrate concentration from bulk, across the film and into the bead.'], 'Concentration profile', [
    re(110, 20, 20, 140, 0, C.cream, C.grey, 1), re(130, 20, 170, 140, 0, C.lamber, C.amber, 1),
    pa('M30 15 V165 H305', C.grey), pa('M30 45 H110 L130 70 C180 78 250 105 300 135', C.blue, 4), pa('M130 70 H300', C.grey, 1),
  ], [[20, 190, 30, 168, 'Distance', 'From bulk to bead centre.'], [60, 20, 60, 45, 'Bulk Sb', 'Well mixed substrate level.'], [120, 190, 120, 100, 'Film', 'Stagnant layer; external limit.'],
    [175, 20, 135, 70, 'Surface Ss', 'Lower than the bulk.'], [230, 20, 215, 90, 'Pore diffusion', 'Substrate used up on the way in.'], [290, 185, 296, 135, 'Centre', 'Lowest concentration.']]),
  'en-enzyme-reactors': note(['Draw the five reactor types side by side with their flow arrows.'], 'Enzyme reactors', [
    re(12, 55, 44, 85, 6, C.lblue, C.blue), pa('M34 55 V115', C.grey, 3), re(24, 113, 20, 5, 1, C.green, C.green),
    re(76, 65, 44, 75, 6, C.lblue, C.blue), pa('M98 65 V115', C.grey, 3), re(88, 113, 20, 5, 1, C.green, C.green), down(98, 25, 63),
    re(142, 45, 40, 100, 3, C.cream, C.amber), ci(152, 60, 4, C.amber, C.amber), ci(172, 60, 4, C.amber, C.amber), ci(152, 85, 4, C.amber, C.amber), ci(172, 85, 4, C.amber, C.amber), ci(152, 110, 4, C.amber, C.amber), ci(172, 110, 4, C.amber, C.amber), ci(152, 132, 4, C.amber, C.amber), ci(172, 132, 4, C.amber, C.amber),
    re(206, 45, 40, 100, 3, C.lblue, C.blue), ci(215, 120, 4, C.amber, C.amber), ci(235, 100, 4, C.amber, C.amber), ci(220, 78, 4, C.amber, C.amber), ci(238, 62, 4, C.amber, C.amber), ci(226, 135, 4, C.amber, C.amber),
    re(268, 50, 44, 90, 6, C.lblue, C.blue), pa('M290 50 V140', C.red, 4), ci(278, 80, 4, C.amber, C.amber), ci(280, 110, 4, C.amber, C.amber), ci(276, 128, 4, C.amber, C.amber),
  ], [[34, 175, 34, 142, 'Batch', 'Filled once, emptied after the run.'], [98, 175, 98, 140, 'CSTR', 'Well mixed; tau = V/Q.'], [162, 175, 162, 146, 'Packed bed', 'Fixed beads, plug flow.'],
    [226, 175, 226, 146, 'Fluidized bed', 'Upflow keeps particles loose.'], [290, 175, 290, 142, 'Membrane', 'Keeps enzyme, product passes.'], [200, 20, 160, 44, 'Enzyme beads', 'Immobilized catalyst particles.']]),
  'en-enzyme-engineering': note(['Draw the directed evolution cycle as four boxes in a loop.'], 'Directed evolution cycle', [
    re(115, 10, 90, 34, 6, C.lblue, C.blue), re(225, 83, 80, 34, 6, C.lamber, C.amber), re(115, 156, 90, 34, 6, C.lgreen, C.green), re(15, 83, 80, 34, 6, C.lviolet, C.violet),
    pa('M205 27 H265 V81 l-5 -6 m5 6 l5 -6', C.grey, 2.5), pa('M265 117 V173 H207 l6 -5 m-6 5 l6 5', C.grey, 2.5), pa('M115 173 H55 V119 l-5 6 m5 -6 l5 6', C.grey, 2.5), pa('M55 83 V27 H113 l-6 -5 m6 5 l-6 5', C.grey, 2.5),
  ], [[160, 66, 160, 44, 'Parent gene', 'Start with a gene for the enzyme.'], [200, 100, 225, 100, 'Mutate', 'Error-prone PCR or DNA shuffling.'], [160, 134, 160, 156, 'Screen', 'Test thousands of variants.'],
    [120, 100, 95, 100, 'Best variant', 'Selected as the next parent.'], [290, 40, 265, 60, 'Repeat', 'Cycle until the goal is met.']]),
};
