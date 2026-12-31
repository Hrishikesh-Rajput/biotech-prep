import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-aerobic-treatment",
  title: "Secondary Aerobic Treatment",
  summary: "How microbes with oxygen remove dissolved organic matter in sewage.",
  what: "Secondary treatment uses aerobic microbes to turn dissolved and colloidal organic matter into CO2, water and new cells (floc or biofilm). Aeration gives the oxygen. In the activated sludge process, sewage mixes with a flocculent culture of bacteria, protozoa and filamentous organisms in an aeration tank. The mixed liquor goes to a secondary clarifier where the floc settles, and part of the settled sludge is returned (return activated sludge, RAS) to keep the cell concentration high. The rest is wasted (WAS). Two design numbers are used. The F/M ratio = Q S0 / (V X), where Q is flow (m3/d), S0 is influent BOD (mg/L), V is tank volume (m3) and X is MLVSS (mg/L); it is in kg BOD per kg MLVSS per day. The SRT (sludge age) = V X / (Qw Xw), where Qw is the wasting flow and Xw is the waste sludge concentration; it is in days. Conventional plants run at F/M 0.2 to 0.4 and SRT 5 to 15 days, while extended aeration has low F/M (0.05 to 0.15) and long SRT. Other aerobic systems are the trickling filter (sewage trickles over rock or plastic media coated with a biofilm), oxidation ponds (algae supply oxygen to bacteria by photosynthesis) and the sequencing batch reactor (SBR), which does fill, react, settle and decant in a single tank by time sequence.",
  why: "Aerobic secondary treatment removes 85 to 95 percent of BOD and brings sewage to a safe discharge level.",
  history: [
    {"year":"1893","event":"Joseph Corbett at Salford, England, runs one of the first trickling-type biological filters for sewage."},
    {"year":"1914","event":"Ardern and Lockett at Manchester show that aerating sewage with its settled sludge purifies it, and name it activated sludge."},
    {"year":"1970s","event":"Sequencing batch reactors are revived with modern controls and spread for small and variable flows."},
  ],
  now: "Activated sludge is the most used biological process in the world, with variants like MBR and nutrient removal designs.",
  how: [
    "Primary effluent enters the aeration tank. Diffusers or surface aerators supply oxygen and mix the liquor. Bacteria use BOD and form flocs.",
    "Mixed liquor flows to the secondary clarifier. The floc settles by gravity. Treated clear water goes out to tertiary or discharge.",
    "Part of the thick sludge is returned (RAS) to the tank to hold MLSS near 1500 to 3000 mg/L. The excess is wasted (WAS) to control SRT.",
    "F/M worked example: Q = 1000 m3/d, S0 = 200 mg/L BOD, V = 500 m3, X = 2000 mg/L. F/M = (1000 x 200)/(500 x 2000) = 0.2 per day. HRT = V/Q = 0.5 d = 12 h.",
    "SRT worked example: V X = 500 x 2000 = 1,000,000 g. If Qw = 20 m3/d and Xw = 10,000 mg/L, wasted solids = 200,000 g/d. SRT = 1,000,000/200,000 = 5 days.",
    "Other systems: trickling filter has a distributor arm, a media bed with biofilm and an underdrain with recirculation; an oxidation pond is 1 to 2 m deep and algae give O2 to bacteria; SBR repeats fill, react, settle, decant, idle.",
  ],
  production: [
    {"title":"Municipal plants","text":"Conventional and extended aeration activated sludge treat city sewage."},
    {"title":"Small towns and rural areas","text":"Oxidation ponds and trickling filters need little power and skilled staff."},
    {"title":"Industry","text":"SBRs treat variable batch effluents from dairies, breweries and food units."},
  ],
  keyPoints: [
    "Activated sludge: aeration tank plus secondary clarifier plus sludge return (RAS) and waste (WAS).",
    "F/M = Q S0/(V X) in kg BOD per kg MLVSS per day. Conventional 0.2 to 0.4; extended aeration 0.05 to 0.15.",
    "SRT = V X/(Qw Xw) in days. Conventional 5 to 15 days. Long SRT helps nitrifiers grow.",
    "Trickling filter uses an attached biofilm. Oxidation ponds use algae and bacteria together. SBR works in time, not space.",
    "Sludge bulking is caused by filamentous bacteria and shows a high SVI (above about 150 mL/g).",
  ],
  diagram: {
    width: 320,
    height: 444,
    nodes: [
      node('n0', 50, 10, 220, 40, "Aeration tank", '#3B82F6', "Mixed liquor of sewage and microbes with oxygen.", "Diffusers give air; bacteria oxidize BOD.", "Conventional MLSS 1500 to 3000 mg/L.", "Give F/M and SRT here."),
      node('n1', 50, 74, 220, 40, "Secondary clarifier", '#EF4444', "Separates floc from clear water.", "Gravity settling for about 2 to 3 hours.", "Settled sludge is thick.", "Poor settling means bulking."),
      node('n2', 50, 138, 220, 40, "Return sludge RAS", '#F59E0B', "Sludge pumped back to the tank.", "Keeps cell concentration high.", "Return ratio about 25 to 100 percent of Q.", "Name it when drawing."),
      node('n3', 50, 202, 220, 40, "Waste sludge WAS", '#10B981', "Excess sludge removed.", "Wasting rate sets the SRT.", "Goes to the digester.", "SRT = V X/(Qw Xw)."),
      node('n4', 50, 266, 220, 40, "Trickling filter", '#8B5CF6', "Fixed-film process.", "Sewage sprays over rock or plastic media with slime layer.", "Air moves up by natural draft.", "Biofilm sloughs off and is settled."),
      node('n5', 50, 330, 220, 40, "Oxidation pond", '#3B82F6', "Algae-bacteria system.", "Algae give O2 by photosynthesis and bacteria give CO2.", "Facultative pond 1 to 2 m deep.", "Cheap but needs large land."),
      node('n6', 50, 394, 220, 40, "SBR", '#EF4444', "One tank, five steps.", "Fill, react (aerate), settle, decant, idle.", "No clarifier or return pump.", "Good for small, variable flows."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }, { from: 'n5', to: 'n6' }],
    steps: [
      { title: "Aeration tank", text: "Mixed liquor of sewage and microbes with oxygen. Diffusers give air; bacteria oxidize BOD.", highlight: ['n0'] },
      { title: "Secondary clarifier", text: "Separates floc from clear water. Gravity settling for about 2 to 3 hours.", highlight: ['n1'] },
      { title: "Return sludge RAS", text: "Sludge pumped back to the tank. Keeps cell concentration high.", highlight: ['n2'] },
      { title: "Waste sludge WAS", text: "Excess sludge removed. Wasting rate sets the SRT.", highlight: ['n3'] },
      { title: "Trickling filter", text: "Fixed-film process. Sewage sprays over rock or plastic media with slime layer.", highlight: ['n4'] },
      { title: "Oxidation pond", text: "Algae-bacteria system. Algae give O2 by photosynthesis and bacteria give CO2.", highlight: ['n5'] },
      { title: "SBR", text: "One tank, five steps. Fill, react (aerate), settle, decant, idle.", highlight: ['n6'] },
    ],
  },
};
