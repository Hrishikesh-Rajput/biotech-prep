import { node } from '../../cellbiology/unit4/node';

export default {
  id: "im-innate-adaptive",
  title: "Innate and Adaptive Immunity, Barriers, Inflammation and Phagocytosis",
  summary: "The body's fast first defences and its slow, specific, remembering defence.",
  what: "Immunity is the ability of the body to resist infection and remove foreign or abnormal material. Innate immunity is the fast, non-specific defence present from birth. It uses germline receptors called pattern recognition receptors (PRRs), such as Toll-like receptors, which bind conserved microbial patterns (PAMPs) like LPS, flagellin and viral dsRNA. It has no true memory. Adaptive immunity is slower (4-7 days at first exposure) but highly specific, because T and B lymphocytes make receptors by gene rearrangement. It leaves memory cells, so a second exposure gives a faster and bigger response. The first line of defence is barriers: physical (skin, mucus, cilia), chemical (lysozyme, gastric acid, defensins, sebum) and biological (normal flora). If microbes get through, inflammation brings neutrophils and plasma proteins to the site, and phagocytes engulf and kill microbes by phagocytosis.",
  why: "Layered defence stops most infections, and innate cells alert the adaptive system so that memory is formed.",
  history: [
    {"year":"1882","event":"Elie Metchnikoff describes phagocytosis in starfish larvae."},
    {"year":"1908","event":"Metchnikoff shares the Nobel Prize with Paul Ehrlich."},
    {"year":"1996","event":"Toll receptor role in defence found in flies; human TLRs follow soon after."},
  ],
  now: "TLR ligands are used as vaccine adjuvants and anti-inflammatory drugs such as anti-TNF and NSAIDs treat inflammation.",
  how: [
    "Barriers (skin, mucus, acid, normal flora) block most microbes at the entrance.",
    "Tissue macrophages and mast cells detect PAMPs through PRRs and release histamine, TNF-alpha, IL-1, IL-6 and prostaglandins.",
    "Vasodilation and leaky vessels cause redness, heat and swelling (rubor, calor, tumor); nerve stimulation causes pain (dolor).",
    "Neutrophils leave the blood in four steps: rolling (selectins), activation by chemokine IL-8, firm adhesion (integrins with ICAM-1), diapedesis and chemotaxis.",
    "Phagocyte binds the microbe (helped by opsonins C3b and IgG), engulfs it into a phagosome, which fuses with a lysosome to form a phagolysosome.",
    "Killing uses the respiratory burst (NADPH oxidase makes superoxide, then H2O2 and HOCl by myeloperoxidase) plus lysozyme, defensins and low pH; antigen is then shown to T cells.",
  ],
  production: [
    {"title":"Diagnosis","text":"CRP, ESR and white cell count show inflammation; the NBT test detects chronic granulomatous disease (failed respiratory burst)."},
    {"title":"Drugs","text":"NSAIDs block cyclooxygenase, steroids and anti-TNF antibodies reduce inflammation, and antihistamines block histamine."},
    {"title":"Vaccine adjuvants","text":"Monophosphoryl lipid A (TLR4) and CpG DNA (TLR9) boost vaccine responses."},
  ],
  keyPoints: [
    "Innate: immediate, non-specific, germline PRRs, no memory. Adaptive: slow, specific, TCR and BCR, memory.",
    "PAMPs (LPS, flagellin, dsRNA, CpG DNA) bind PRRs; TLR4 binds LPS, TLR5 flagellin, TLR9 CpG; signalling via MyD88 and NF-kB.",
    "Cardinal signs: rubor, calor, tumor, dolor, functio laesa; acute cells are mainly neutrophils.",
    "Opsonins C3b and IgG make phagocytosis efficient; CGD is a defect of NADPH oxidase.",
    "Active immunity (natural or artificial) uses own response; passive immunity gives ready-made antibodies.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Barriers", '#3B82F6', "First line of defence.", "Skin keratin, mucus, cilia, acid, lysozyme, normal flora.", "Gastric acid pH 1-2.", "Physical, chemical, biological."),
      node('n1', 170, 20, 130, 60, "PRR detection", '#EF4444', "Innate sensing of microbes.", "TLRs bind PAMPs and signal by MyD88 to NF-kB.", "TLR4 sees LPS.", "PAMP plus PRR pair."),
      node('n2', 20, 110, 130, 60, "Inflammation", '#F59E0B', "Local protective response.", "Vasodilation, permeability, neutrophil extravasation.", "Pus, swelling, fever.", "Five cardinal signs."),
      node('n3', 170, 110, 130, 60, "Extravasation", '#10B981', "Neutrophil exit from blood.", "Rolling, activation, adhesion, diapedesis.", "Selectin then ICAM-1.", "Learn the four steps."),
      node('n4', 20, 200, 130, 60, "Phagocytosis", '#8B5CF6', "Eating and killing microbes.", "Attach, engulf, phagolysosome, burst.", "Macrophage kills bacteria.", "Opsonins help."),
      node('n5', 170, 200, 130, 60, "Adaptive link", '#3B82F6', "Starts the specific response.", "DC and macrophages present peptide on MHC II.", "Memory after infection.", "Innate alerts adaptive."),
    ],
    edges: [],
    steps: [
      { title: "Barriers", text: "First line of defence. Skin keratin, mucus, cilia, acid, lysozyme, normal flora.", highlight: ['n0'] },
      { title: "PRR detection", text: "Innate sensing of microbes. TLRs bind PAMPs and signal by MyD88 to NF-kB.", highlight: ['n1'] },
      { title: "Inflammation", text: "Local protective response. Vasodilation, permeability, neutrophil extravasation.", highlight: ['n2'] },
      { title: "Extravasation", text: "Neutrophil exit from blood. Rolling, activation, adhesion, diapedesis.", highlight: ['n3'] },
      { title: "Phagocytosis", text: "Eating and killing microbes. Attach, engulf, phagolysosome, burst.", highlight: ['n4'] },
      { title: "Adaptive link", text: "Starts the specific response. DC and macrophages present peptide on MHC II.", highlight: ['n5'] },
    ],
  },
};
