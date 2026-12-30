import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bc-carb-metabolism",
  title: "Carbohydrate Metabolism",
  summary: "Glycolysis, PDH and TCA cycle, pentose phosphate pathway, gluconeogenesis and glycogen.",
  what: "Carbohydrate metabolism converts glucose into energy and building blocks and makes glucose when it is short. Glycolysis in the cytosol has 10 steps, converts glucose (6C) to 2 pyruvate, and gives a net 2 ATP and 2 NADH (anaerobic gain is only 2 ATP). The three irreversible steps are catalysed by hexokinase (glucokinase in liver), phosphofructokinase-1 (PFK-1, the main control point) and pyruvate kinase. Under aerobic conditions pyruvate enters the mitochondrion and pyruvate dehydrogenase (PDH, 5 cofactors: TPP, lipoate, CoA, FAD, NAD+) makes acetyl-CoA, CO2 and NADH. The TCA (Krebs) cycle in the matrix oxidises acetyl-CoA, and each turn gives 3 NADH, 1 FADH2, 1 GTP and 2 CO2, about 10 ATP. The pentose phosphate pathway (PPP) in the cytosol gives NADPH and ribose 5-phosphate with no ATP, and its rate-limiting enzyme is glucose 6-phosphate dehydrogenase (G6PD). Gluconeogenesis makes glucose from lactate, glycerol and amino acids in the liver and kidney, using the glycolysis reactions in reverse plus four bypass enzymes: pyruvate carboxylase, PEP carboxykinase, fructose 1,6-bisphosphatase and glucose 6-phosphatase. Glycogen is stored by glycogen synthase (UDP-glucose) and broken down by glycogen phosphorylase and debranching enzyme, under control of insulin, glucagon and adrenaline.",
  why: "These pathways supply ATP, NADPH and glucose for every tissue, and faults cause diabetes and storage diseases.",
  history: [
    {"year":"1937","event":"Hans Krebs describes the citric acid cycle."},
    {"year":"1940","event":"Embden, Meyerhof and Parnas complete the glycolysis pathway."},
    {"year":"1947","event":"Carl and Gerty Cori receive the Nobel Prize for the glycogen pathway."},
  ],
  now: "Glycolysis and PPP are targets in cancer metabolism and in diabetes therapy.",
  how: [
    "Glycolysis investment phase: glucose to glucose 6-P (hexokinase, uses ATP), to fructose 6-P, to fructose 1,6-bisphosphate (PFK-1, uses ATP). Aldolase splits it into two 3-carbon sugars.",
    "Glycolysis payoff phase: glyceraldehyde 3-P to 1,3-bisphosphoglycerate (NADH), to 3-phosphoglycerate (ATP), to PEP, to pyruvate (pyruvate kinase, ATP). Net 2 ATP + 2 NADH per glucose.",
    "PDH makes acetyl-CoA. TCA cycle: acetyl-CoA + oxaloacetate gives citrate (citrate synthase), isocitrate, α-ketoglutarate (NADH, CO2), succinyl-CoA (NADH, CO2), succinate (GTP), fumarate (FADH2), malate, oxaloacetate (NADH). Control at citrate synthase, isocitrate DH and α-KG DH.",
    "PPP oxidative phase: G6P gives 6-phosphogluconolactone then 6-phosphogluconate then ribulose 5-P, with 2 NADPH and 1 CO2. The non-oxidative phase (transketolase with TPP, transaldolase) interconverts sugars and returns fructose 6-P and glyceraldehyde 3-P.",
    "Gluconeogenesis: pyruvate to oxaloacetate (pyruvate carboxylase, biotin, acetyl-CoA activates), to PEP (PEPCK), then reverse glycolysis to fructose 1,6-BP, to fructose 6-P (fructose 1,6-bisphosphatase), to glucose 6-P, to glucose (glucose 6-phosphatase). It costs 4 ATP + 2 GTP + 2 NADH per glucose.",
    "Complete glucose oxidation gives about 30 to 32 ATP (glycolysis 2, 2 NADH 3 to 5, PDH 5, TCA 20); older books say 36 to 38. Insulin favours glycogen synthesis and glycolysis, glucagon and adrenaline favour glycogen breakdown and gluconeogenesis.",
  ],
  production: [
    {"title":"Diabetes","text":"Faulty glucose control and low insulin raise gluconeogenesis and blood sugar; metformin lowers gluconeogenesis."},
    {"title":"G6PD deficiency","text":"Low NADPH in red cells causes haemolysis on drugs such as primaquine or on fava beans."},
    {"title":"Glycogen storage diseases","text":"Von Gierke disease (glucose 6-phosphatase) and McArdle disease (muscle phosphorylase) show the need for these enzymes."},
  ],
  keyPoints: [
    "Glycolysis: 10 steps, net 2 ATP + 2 NADH; regulated at hexokinase, PFK-1 (main) and pyruvate kinase.",
    "PFK-1 inhibited by ATP, citrate, H+; activated by AMP and fructose 2,6-bisphosphate.",
    "TCA per acetyl-CoA: 3 NADH, 1 FADH2, 1 GTP, 2 CO2 = about 10 ATP.",
    "PPP gives NADPH and ribose 5-P; G6PD is rate-limiting. No ATP used or made.",
    "Gluconeogenesis bypasses three irreversible steps with four enzymes; glycogen synthase and phosphorylase are reciprocally controlled.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Glycolysis", '#3B82F6', "Glucose to 2 pyruvate in cytosol.", "Hexokinase, PFK-1, pyruvate kinase.", "Net 2 ATP and 2 NADH.", "PFK-1 is main control."),
      node('n1', 50, 74, 220, 40, "PDH link reaction", '#EF4444', "Pyruvate to acetyl-CoA.", "PDH complex, 5 cofactors.", "1 NADH and 1 CO2 per pyruvate.", "Irreversible; ATP and NADH inhibit."),
      node('n2', 50, 138, 220, 40, "TCA cycle", '#F59E0B', "Acetyl-CoA oxidised to 2 CO2.", "Citrate synthase to malate DH.", "3 NADH, 1 FADH2, 1 GTP.", "About 10 ATP per turn."),
      node('n3', 50, 202, 220, 40, "Pentose phosphate", '#10B981', "NADPH and ribose 5-P.", "G6PD and 6-PG dehydrogenase.", "2 NADPH per G6P.", "Active in liver, RBC, adipose."),
      node('n4', 50, 266, 220, 40, "Gluconeogenesis", '#8B5CF6', "New glucose from non-sugars.", "4 bypass enzymes in liver.", "Costs 6 high-energy bonds.", "Activated by glucagon."),
      node('n5', 50, 330, 220, 40, "Glycogen", '#3B82F6', "Storage form of glucose.", "Synthase vs phosphorylase.", "Insulin builds, glucagon breaks.", "Liver gives blood glucose."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Glycolysis", text: "Glucose to 2 pyruvate in cytosol. Hexokinase, PFK-1, pyruvate kinase.", highlight: ['n0'] },
      { title: "PDH link reaction", text: "Pyruvate to acetyl-CoA. PDH complex, 5 cofactors.", highlight: ['n1'] },
      { title: "TCA cycle", text: "Acetyl-CoA oxidised to 2 CO2. Citrate synthase to malate DH.", highlight: ['n2'] },
      { title: "Pentose phosphate", text: "NADPH and ribose 5-P. G6PD and 6-PG dehydrogenase.", highlight: ['n3'] },
      { title: "Gluconeogenesis", text: "New glucose from non-sugars. 4 bypass enzymes in liver.", highlight: ['n4'] },
      { title: "Glycogen", text: "Storage form of glucose. Synthase vs phosphorylase.", highlight: ['n5'] },
    ],
  },
};
