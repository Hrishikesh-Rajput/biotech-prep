// Short revision notes and a labelled drawing for each Unit 3 topic.
import { re, pa, down, note, C } from '../../molbio/draw';

export default {
  'bc-enzyme-basics': note(['Draw the energy profile with and without enzyme.', 'Mark Ea and show that ΔG is unchanged.'], 'Energy profile of a reaction', [
    pa('M30 10 V175 H305', C.grey),
    pa('M40 140 C80 140 95 35 150 35 C205 35 220 120 290 120', C.red, 3),
    pa('M40 140 C80 140 100 85 150 85 C200 85 220 120 290 120', C.green, 3),
    pa('M150 35 V85', C.violet, 2),
  ], [[20, 190, 40, 170, 'Reaction progress', 'Horizontal axis.'], [15, 30, 31, 40, 'Free energy', 'Vertical axis.'],
    [215, 25, 152, 38, 'Uncatalysed Ea', 'High barrier, slow.'], [250, 75, 190, 85, 'Catalysed Ea', 'Lower barrier with enzyme.'],
    [60, 100, 55, 138, 'Substrate', 'Starting level.'], [290, 160, 280, 121, 'Product', 'ΔG is the same with or without enzyme.']]),
  'bc-enzyme-kinetics': note(['Draw v against [S] and mark Vmax and Km.'], 'Michaelis-Menten curve', [
    pa('M45 15 V175 H305', C.grey),
    pa('M45 35 H305', C.red, 1.5), pa('M45 105 H85 V175', C.violet, 1.5),
    pa('M45 175 Q70 110 85 105 T125 82 T205 63 T305 54', C.blue, 3),
  ], [[20, 190, 100, 177, 'Km', '[S] giving half of Vmax.'], [270, 15, 250, 36, 'Vmax', 'Maximum velocity at saturation.'],
    [20, 105, 60, 105, 'Vmax/2', 'Half-maximal velocity.'], [20, 70, 46, 60, 'v', 'Initial velocity.'],
    [200, 120, 150, 80, 'Hyperbola', 'v = Vmax[S]/(Km + [S]).'], [290, 190, 280, 176, '[S]', 'Substrate concentration.']]),
  'bc-enzyme-regulation': note(['Draw three Lineweaver-Burk lines.', 'Show where each inhibitor changes the lines.'], 'Lineweaver-Burk plot with inhibitors', [
    pa('M160 10 V190', C.grey), pa('M40 150 H300', C.grey),
    pa('M100 150 L240 33', C.green, 3),
    pa('M130 150 L190 50 L205 25', C.red, 3),
    pa('M100 150 L190 15', C.blue, 3),
  ], [[285, 20, 238, 35, 'No inhibitor', 'Control line.'], [235, 10, 203, 28, 'Competitive', 'Same y-intercept, steeper slope.'],
    [255, 75, 175, 38, 'Non-competitive', 'Same x-intercept, higher y-intercept.'], [20, 20, 158, 40, '1/v', 'Vertical axis.'],
    [290, 170, 280, 151, '1/[S]', 'Horizontal axis.'], [60, 175, 100, 152, '-1/Km', 'x-intercept.']]),
  'bc-bioenergetics': note(['Show ATP at a high level and ADP + Pi lower.', 'Mark ΔG°′ = -30.5 kJ/mol.'], 'Free energy of ATP hydrolysis', [
    pa('M25 10 V180', C.grey),
    re(50, 45, 90, 14, 4, C.lamber, C.amber), re(190, 125, 90, 14, 4, C.lgreen, C.green),
    pa('M140 52 C160 52 165 28 175 52 C185 76 185 130 190 132', C.blue, 2.5),
    down(240, 55, 122),
  ], [[20, 190, 38, 150, 'Free energy', 'Vertical axis.'], [60, 20, 90, 47, 'ATP + H2O', 'High free energy reactants.'],
    [300, 170, 270, 138, 'ADP + Pi', 'Lower free energy products.'], [200, 20, 175, 38, 'Activation barrier', 'Lowered by the enzyme.'],
    [290, 70, 242, 90, 'ΔG°′ -30.5', 'kJ/mol released, exergonic.']]),
};
