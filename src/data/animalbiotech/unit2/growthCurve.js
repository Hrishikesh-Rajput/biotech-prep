import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-growth-curve",
  title: "Growth Curve and Population Doubling",
  summary: "Phases of a cell culture and the doubling-time formula.",
  what: "When cells are seeded in a flask and followed over time, their number changes in a typical pattern called the growth curve, plotted as log cell number against time. First comes the lag phase, when cells recover from trypsin, attach and adapt. Then the log (exponential) phase, when cells divide at a steady rate and are healthiest, so this is the best time for experiments and subculture. Next is the plateau (stationary) phase, when nutrients run out, waste builds up or cells touch each other. Normal cells show contact inhibition and anchorage dependence, while transformed cells keep growing to higher saturation density. At last cells enter the decline phase and die if not subcultured. The population doubling time (PDT) is the time needed for cell number to double during log phase. The formula is PDT = t x ln2 / ln(Nf / Ni), where t is time in hours between two counts, Ni is the initial and Nf the final cell number. Many cultured lines double in roughly 12 to 24 hours, while primary cells are often slower. Population doubling level (PDL) counts how many doublings a culture has undergone in total.",
  why: "The curve shows when to seed, feed, harvest and subculture, and PDT compares how fast different cells or conditions grow.",
  history: [
    {"year":"1951","event":"George Gey establishes HeLa, a line that grows far beyond normal limits."},
    {"year":"1955","event":"Harry Eagle defines minimal essential medium, enabling reproducible growth studies."},
    {"year":"1961","event":"Hayflick and Moorhead show normal human cells divide only a limited number of times."},
  ],
  now: "Growth curves and doubling times are used to compare media, optimise bioreactor feeding and screen drugs that slow growth.",
  how: [
    "Seed equal numbers of cells in several wells or flasks and count one at fixed time intervals, such as every 24 hours.",
    "Plot log of cell number on the y axis against time on the x axis and mark lag, log, plateau and decline.",
    "Choose two points in the straight log phase and read Ni and Nf with the time t between them.",
    "Apply PDT = t x ln2 / ln(Nf / Ni), with ln2 equal to 0.693.",
    "Worked example: cells grow from 2 x 10^5 to 1.6 x 10^6 in 72 hours. Ratio is 8 and ln8 is 2.079. PDT = 72 x 0.693 / 2.079 = 24 hours (three doublings in 72 hours).",
    "Subculture or harvest at late log phase, before cells reach plateau.",
  ],
  production: [
    {"title":"Planning","text":"The curve tells when to feed and subculture."},
    {"title":"Comparing conditions","text":"PDT shows how a new medium or drug changes growth rate."},
    {"title":"Process optimisation","text":"Production runs aim to keep cells in log phase."},
  ],
  keyPoints: [
    "Phases: lag, log, plateau, decline.",
    "PDT = t ln2 / ln(Nf/Ni); t in hours, N is cell number.",
    "Log phase cells are healthiest and used for experiments.",
    "Normal cells show contact inhibition; transformed cells do not.",
    "Plateau comes from nutrient loss, waste and crowding.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Lag phase", '#3B82F6', "Cells adapt after seeding.", "Attach and recover from trypsin.", "Little rise in number.", "Longer for low density."),
      node('n1', 50, 74, 220, 40, "Log phase", '#EF4444', "Steady exponential growth.", "Doubling at constant PDT.", "Straight line on log graph.", "Use cells here."),
      node('n2', 50, 138, 220, 40, "Plateau phase", '#F59E0B', "Growth stops or slows.", "Nutrients used and crowding.", "Contact inhibition.", "Subculture before it."),
      node('n3', 50, 202, 220, 40, "Decline phase", '#10B981', "Cells die.", "Waste and starvation.", "Cell number falls.", "Avoid by passaging."),
      node('n4', 50, 266, 220, 40, "Doubling time", '#8B5CF6', "Time to double.", "t ln2 / ln(Nf/Ni).", "2 x 10^5 to 1.6 x 10^6 in 72 h gives 24 h.", "Show the formula steps."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Lag phase", text: "Cells adapt after seeding. Attach and recover from trypsin.", highlight: ['n0'] },
      { title: "Log phase", text: "Steady exponential growth. Doubling at constant PDT.", highlight: ['n1'] },
      { title: "Plateau phase", text: "Growth stops or slows. Nutrients used and crowding.", highlight: ['n2'] },
      { title: "Decline phase", text: "Cells die. Waste and starvation.", highlight: ['n3'] },
      { title: "Doubling time", text: "Time to double. t ln2 / ln(Nf/Ni).", highlight: ['n4'] },
    ],
  },
};
