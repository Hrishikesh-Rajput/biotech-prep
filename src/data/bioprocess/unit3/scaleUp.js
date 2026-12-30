import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-scale-up",
  title: "Scale-up and Scale-down",
  summary: "Scale-up criteria for P over V, kLa, tip speed, mixing time and Re with a worked example.",
  what: "Scale-up means moving a process that works in a small vessel to a larger production vessel while keeping cell growth and product the same. No single rule keeps everything constant, so engineers choose one criterion to hold constant. The common criteria are constant power per volume P over V, constant kLa, constant impeller tip speed pi N D, constant mixing time and constant Reynolds number. With geometric similarity, volume V is proportional to D cubed and P is proportional to N cubed D to the fifth, so P over V is proportional to N cubed D squared. Holding P over V constant therefore gives N2 = N1 (D1 over D2) to the two thirds, which is the same as N1 times (V1 over V2) to the two ninths. Each rule changes the others: keeping P over V constant makes tip speed and Re rise and mixing time longer, while keeping tip speed constant makes P over V fall. Scale-down is the opposite step, where a large scale problem is reproduced in a small reactor to find its cause. Pilot plants are used to test the process at an intermediate size before the final scale.",
  why: "Poor scale-up wastes money because a process that worked in the flask may fail at 1000 litres.",
  history: [
    {"year":"1966","event":"Oldshue reviews fermentation mixing scale-up techniques."},
    {"year":"1970s","event":"Scale-down models are used to study gradients in large reactors."},
    {"year":"1990s","event":"Computer simulation and CFD begin to support scale-up decisions."},
  ],
  now: "Scale-down mini bioreactors and digital twins are used to reduce pilot runs.",
  how: [
    "Fix geometric similarity so that H over D and D over T stay the same at both scales.",
    "Choose the criterion that matters most, for example kLa for oxygen demanding cultures.",
    "Derive the new speed from P over V proportional to N cubed D squared, or tip speed pi N D, or Re.",
    "Check the other quantities such as P over V, tip speed and mixing time at the new scale.",
    "Test in a pilot reactor and adjust aeration to keep kLa and DO right.",
    "Worked example, 10 L to 1000 L, constant P over V: the diameter ratio D2 over D1 is 100 to the one third = 4.64, so N2 = N1 x 4.64 to the minus two thirds = 0.359 N1. For N1 = 300 rpm, N2 = about 108 rpm. For constant tip speed N2 = N1 over 4.64 = about 65 rpm, and for constant Re N2 = N1 over 4.64 squared = about 14 rpm.",
  ],
  production: [
    {"title":"Pilot plant","text":"Culture conditions from the lab are checked at 100 L before the 10,000 L plant."},
    {"title":"Troubleshooting","text":"Scale-down vessels reproduce nutrient or oxygen gradients seen in production tanks."},
    {"title":"Process transfer","text":"The same criterion is used in tech transfer between sites."},
  ],
  keyPoints: [
    "With geometric similarity V is proportional to D cubed and P over V to N cubed D squared.",
    "Constant P over V gives N2 = N1 (D1 over D2) to the two thirds.",
    "Constant tip speed means N2 = N1 D1 over D2; constant Re means N2 = N1 (D1 over D2) squared.",
    "Constant mixing time (same N) needs far higher P over V on scale-up, about 21 times for a 100 fold volume increase.",
    "Scale-down reproduces large scale gradients in a small reactor.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Constant P over V", '#3B82F6', "Same power per volume.", "N2 = N1 times 100 to the minus two ninths.", "10 L to 1000 L gives 0.359 N1.", "Most common for oxygen transfer."),
      node('n1', 50, 74, 220, 40, "Constant kLa", '#EF4444', "Same oxygen transfer.", "Match power and gas rate to give equal kLa.", "Used for aerobic cultures.", "Stress when oxygen limits growth."),
      node('n2', 50, 138, 220, 40, "Constant tip speed", '#F59E0B', "Same pi N D.", "N2 = N1 D1 over D2.", "Used for shear sensitive cells.", "P over V falls on scale-up."),
      node('n3', 50, 202, 220, 40, "Constant mixing time", '#10B981', "Same blend time.", "Keep N the same.", "Needs about 21 times the P over V.", "Seldom practical at large scale."),
      node('n4', 50, 266, 220, 40, "Constant Re", '#8B5CF6', "Same Reynolds number.", "N2 = N1 (D1 over D2) squared.", "Gives a very low N.", "Rarely used in practice."),
      node('n5', 50, 330, 220, 40, "Scale-down", '#3B82F6', "Small model of a large scale problem.", "Mimic gradients in a small vessel.", "Two compartment reactor.", "Say why it saves cost."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Constant P over V", text: "Same power per volume. N2 = N1 times 100 to the minus two ninths.", highlight: ['n0'] },
      { title: "Constant kLa", text: "Same oxygen transfer. Match power and gas rate to give equal kLa.", highlight: ['n1'] },
      { title: "Constant tip speed", text: "Same pi N D. N2 = N1 D1 over D2.", highlight: ['n2'] },
      { title: "Constant mixing time", text: "Same blend time. Keep N the same.", highlight: ['n3'] },
      { title: "Constant Re", text: "Same Reynolds number. N2 = N1 (D1 over D2) squared.", highlight: ['n4'] },
      { title: "Scale-down", text: "Small model of a large scale problem. Mimic gradients in a small vessel.", highlight: ['n5'] },
    ],
  },
};
