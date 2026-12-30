import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-mutagens",
  title: "Spontaneous and Induced Mutations, Mutagens and the Ames Test",
  summary: "How DNA changes by itself or by chemicals and radiation, and how it is tested.",
  what: "Spontaneous mutations arise without treatment from normal events such as tautomeric shifts, depurination, deamination, oxidative damage, replication slippage and transposons. Induced mutations are caused by mutagens, which are chemical or physical agents that raise the mutation rate. Chemical mutagens include base analogues (5-bromouracil, 2-aminopurine), base modifiers (nitrous acid, hydroxylamine, alkylating agents such as EMS) and intercalating agents (acridines, proflavin, ethidium bromide) that cause frameshifts. Physical mutagens are UV light, which forms thymine dimers, and ionizing radiation such as X-rays, which breaks DNA strands. Pro-mutagens such as aflatoxin B1 and benzo[a]pyrene become active only after liver enzymes act on them. The Ames test uses histidine-requiring (His minus) Salmonella strains and counts His plus revertant colonies on minimal agar, with rat liver extract (S9) added, to find mutagens and likely carcinogens.",
  why: "Knowing how DNA is damaged explains cancer and allows chemicals to be screened for safety.",
  history: [
    {"year":"1927","event":"Muller induces mutations in Drosophila with X-rays."},
    {"year":"1943","event":"Luria and Delbruck show that bacterial mutations arise at random before selection."},
    {"year":"1970s","event":"Bruce Ames develops the Salmonella reversion test for mutagens."},
  ],
  now: "The Ames test is a standard first screen for new drugs, food additives and chemicals.",
  how: [
    "Tautomer: a base shifts to a rare form and pairs wrongly, giving a transition after replication.",
    "5-BU (thymine analogue) pairs with A in keto form and with G in enol form, so A:T becomes G:C.",
    "EMS makes O6-ethylguanine, which pairs with T, so G:C becomes A:T; nitrous acid removes amino groups.",
    "Acridines slip between base pairs and cause +1 or -1 frameshifts; UV joins adjacent pyrimidines into dimers.",
    "Ames test: mix His minus Salmonella (TA98, TA100) with the chemical plus S9 in soft agar with a trace of histidine.",
    "Pour on minimal glucose agar, incubate at 37 C for 48 hours, and count revertant colonies against controls; mutagenic if about two-fold or more above control and rising with dose.",
  ],
  production: [
    {"title":"Safety testing","text":"Drugs, food additives, cosmetics and pesticides are screened with the Ames test."},
    {"title":"Mutation breeding","text":"EMS and radiation produce improved crop varieties; UV and nitrosoguanidine improve Penicillium strains."},
    {"title":"Cancer prevention","text":"Aflatoxin, tobacco smoke and UV are identified as mutagens, supporting bans and sunscreen use."},
  ],
  keyPoints: [
    "Spontaneous causes: tautomerism, depurination (AP site), deamination (C to U), oxidation and slippage.",
    "5-BU gives A:T to G:C transitions; EMS gives G:C to A:T; acridines give frameshifts; UV gives thymine dimers; X-rays give breaks.",
    "5-methylcytosine deaminates to thymine, so CpG sites are hot spots.",
    "S9 liver extract activates pro-mutagens in the Ames test; about 90 percent of carcinogens are Ames positive.",
    "Luria and Delbruck showed that mutations occur before selection.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Base analogues", '#3B82F6', "5-BU and 2-aminopurine.", "Built into DNA and mispair.", "5-BU pairs with G.", "Transitions."),
      node('n1', 170, 20, 130, 60, "Alkylating", '#EF4444', "EMS, MMS, mustards.", "Add alkyl groups to bases.", "EMS gives G:C to A:T.", "Mustards cross-link."),
      node('n2', 20, 110, 130, 60, "Intercalating", '#F59E0B', "Acridine, proflavin, EtBr.", "Slip between base pairs.", "Add or lose one base.", "Frameshift."),
      node('n3', 170, 110, 130, 60, "UV light", '#10B981', "About 260 nm.", "Joins adjacent pyrimidines.", "Thymine dimer.", "Skin cancer link."),
      node('n4', 20, 200, 130, 60, "Ionizing rays", '#8B5CF6', "X-rays and gamma rays.", "Make radicals and breaks.", "Double-strand breaks.", "Deletions, translocations."),
      node('n5', 170, 200, 130, 60, "Ames test", '#3B82F6', "His minus Salmonella.", "Count His plus revertants.", "TA98 and TA100 with S9.", "Two-fold over control."),
    ],
    edges: [],
    steps: [
      { title: "Base analogues", text: "5-BU and 2-aminopurine. Built into DNA and mispair.", highlight: ['n0'] },
      { title: "Alkylating", text: "EMS, MMS, mustards. Add alkyl groups to bases.", highlight: ['n1'] },
      { title: "Intercalating", text: "Acridine, proflavin, EtBr. Slip between base pairs.", highlight: ['n2'] },
      { title: "UV light", text: "About 260 nm. Joins adjacent pyrimidines.", highlight: ['n3'] },
      { title: "Ionizing rays", text: "X-rays and gamma rays. Make radicals and breaks.", highlight: ['n4'] },
      { title: "Ames test", text: "His minus Salmonella. Count His plus revertants.", highlight: ['n5'] },
    ],
  },
};
