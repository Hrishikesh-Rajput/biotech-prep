import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bc-lipid-metabolism",
  title: "Lipid Metabolism",
  summary: "Beta oxidation, fatty acid synthesis and ketone bodies.",
  what: "Lipids store the most energy of all fuels. β-Oxidation breaks a fatty acid into acetyl-CoA by repeated oxidation at the β-carbon, in the mitochondrial matrix. A fatty acid is first activated in the cytosol by acyl-CoA synthetase (ATP gives AMP + PPi, a cost of 2 ATP equivalents). Long-chain acyl-CoA enters the mitochondrion by the carnitine shuttle (CPT-I, translocase, CPT-II), which is the rate-limiting and regulated step, blocked by malonyl-CoA. Each cycle has four steps: dehydrogenation (acyl-CoA dehydrogenase, FADH2), hydration (enoyl-CoA hydratase), second dehydrogenation (3-hydroxyacyl-CoA dehydrogenase, NADH) and thiolysis (thiolase), which removes acetyl-CoA. Palmitate (C16) needs 7 turns and gives 8 acetyl-CoA, 7 FADH2 and 7 NADH, a net of 106 ATP (modern values). Fatty acid synthesis is in the cytosol: acetyl-CoA carboxylase (biotin, citrate activates, rate-limiting) makes malonyl-CoA, and fatty acid synthase (FAS) adds two carbons per cycle using NADPH, giving palmitate (16C). Acetyl-CoA reaches the cytosol as citrate. In fasting or diabetes, the liver makes ketone bodies (acetoacetate, β-hydroxybutyrate and acetone) from excess acetyl-CoA, using HMG-CoA synthase, as fuel for brain, heart and muscle.",
  why: "Fat is the main long-term energy store, and ketone bodies keep the brain alive in fasting.",
  history: [
    {"year":"1904","event":"Franz Knoop proposes β-oxidation using labelled fatty acids."},
    {"year":"1950s","event":"Feodor Lynen shows that fatty acids are broken down as CoA esters."},
    {"year":"1964","event":"Konrad Bloch and Feodor Lynen receive the Nobel Prize for cholesterol and fatty acid metabolism."},
  ],
  now: "Fatty acid synthase and CPT-I are targets for obesity and cancer research.",
  how: [
    "Activation: fatty acid + CoA + ATP gives acyl-CoA + AMP + PPi (cytosol). Carnitine shuttle carries it into the matrix.",
    "Each β-oxidation cycle: FAD-linked dehydrogenation, hydration, NAD+-linked dehydrogenation, thiolysis. Each cycle makes 1 FADH2, 1 NADH and 1 acetyl-CoA and shortens the chain by 2 carbons.",
    "Energy yield of palmitate: 7 FADH2 x 1.5 = 10.5, 7 NADH x 2.5 = 17.5, 8 acetyl-CoA x 10 = 80, total 108, minus 2 for activation = 106 ATP. Number of turns = n/2 - 1.",
    "Fatty acid synthesis: acetyl-CoA to malonyl-CoA (ACC, ATP, biotin). FAS adds malonyl units: condensation, reduction (NADPH), dehydration, reduction (NADPH), repeated 7 times to give palmitate. NADPH comes from the PPP and malic enzyme.",
    "Ketogenesis in liver mitochondria: 2 acetyl-CoA gives acetoacetyl-CoA, then HMG-CoA (HMG-CoA synthase), then acetoacetate (HMG-CoA lyase). Acetoacetate gives β-hydroxybutyrate or acetone. Tissues use them by converting back to acetyl-CoA (the liver lacks thiophorase and cannot).",
    "Regulation: insulin activates ACC and lipogenesis; glucagon and adrenaline activate lipolysis and β-oxidation and inhibit ACC; malonyl-CoA blocks CPT-I so synthesis and oxidation do not run together.",
  ],
  production: [
    {"title":"Diabetes and fasting","text":"Ketoacidosis in uncontrolled diabetes lowers blood pH and gives acetone breath."},
    {"title":"Inherited diseases","text":"MCAD deficiency and carnitine deficiency block fatty acid oxidation and cause low blood sugar."},
    {"title":"Nutrition","text":"Excess carbohydrate is turned into fat in the liver and adipose tissue."},
  ],
  keyPoints: [
    "β-Oxidation in mitochondria; four steps; each cycle gives 1 FADH2, 1 NADH and 1 acetyl-CoA.",
    "Palmitate: 7 turns, 8 acetyl-CoA, net 106 ATP (older value 129).",
    "Carnitine shuttle with CPT-I is the regulated step; malonyl-CoA inhibits it.",
    "Fatty acid synthesis is cytosolic, uses NADPH and malonyl-CoA; ACC is rate-limiting (biotin).",
    "Ketone bodies are acetoacetate, β-hydroxybutyrate and acetone; the liver makes but cannot use them.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Activation", '#3B82F6', "Acyl-CoA synthetase in cytosol.", "Fatty acid + CoA + ATP to acyl-CoA + AMP + PPi.", "Costs 2 ATP equivalents.", "Happens on outer membrane."),
      node('n1', 50, 74, 220, 40, "Carnitine shuttle", '#EF4444', "Carries acyl group into matrix.", "CPT-I, translocase, CPT-II.", "Blocked by malonyl-CoA.", "Rate-limiting."),
      node('n2', 50, 138, 220, 40, "Beta oxidation", '#F59E0B', "Four-step cycle in matrix.", "Dehydrogenase, hydratase, dehydrogenase, thiolase.", "1 FADH2 + 1 NADH + 1 acetyl-CoA.", "Palmitate net 106 ATP."),
      node('n3', 50, 202, 220, 40, "Fatty acid synthesis", '#10B981', "Builds palmitate in cytosol.", "ACC then FAS with NADPH.", "Malonyl-CoA adds 2 C each time.", "Insulin activates."),
      node('n4', 50, 266, 220, 40, "Ketogenesis", '#8B5CF6', "Liver makes ketones.", "HMG-CoA synthase and lyase.", "Acetoacetate, β-hydroxybutyrate, acetone.", "Fasting and diabetes."),
      node('n5', 50, 330, 220, 40, "Regulation", '#3B82F6', "Hormones control the balance.", "Insulin builds, glucagon breaks.", "Malonyl-CoA blocks CPT-I.", "Prevents futile cycle."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Activation", text: "Acyl-CoA synthetase in cytosol. Fatty acid + CoA + ATP to acyl-CoA + AMP + PPi.", highlight: ['n0'] },
      { title: "Carnitine shuttle", text: "Carries acyl group into matrix. CPT-I, translocase, CPT-II.", highlight: ['n1'] },
      { title: "Beta oxidation", text: "Four-step cycle in matrix. Dehydrogenase, hydratase, dehydrogenase, thiolase.", highlight: ['n2'] },
      { title: "Fatty acid synthesis", text: "Builds palmitate in cytosol. ACC then FAS with NADPH.", highlight: ['n3'] },
      { title: "Ketogenesis", text: "Liver makes ketones. HMG-CoA synthase and lyase.", highlight: ['n4'] },
      { title: "Regulation", text: "Hormones control the balance. Insulin builds, glucagon breaks.", highlight: ['n5'] },
    ],
  },
};
