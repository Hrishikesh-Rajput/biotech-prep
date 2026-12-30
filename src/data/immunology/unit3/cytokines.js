import { node } from '../../cellbiology/unit4/node';

export default {
  id: "im-cytokines",
  title: "Cytokines and Receptors",
  summary: "The chemical messengers of the immune system and how their receptors signal.",
  what: "Cytokines are small soluble proteins (about 5-25 kDa) made mainly by immune cells that act as messengers by binding specific receptors on target cells. They work in very small amounts, are short-lived and usually act locally. They can be autocrine (act on the producer, like IL-2 on a T cell), paracrine (nearby cells) or endocrine (distant organs, like IL-1, IL-6 and TNF-alpha on the hypothalamus and liver). The families are interleukins, interferons (type I alpha/beta, type II gamma, type III lambda), tumour necrosis factors, colony-stimulating factors (GM-CSF, G-CSF, M-CSF, erythropoietin), chemokines (CXCL8, CCL2, CCL5) and the TGF-beta family. Receptor families are class I cytokine receptors (WSXWS motif, shared chains such as the common gamma chain for IL-2, 4, 7, 9, 15, 21), class II cytokine receptors (IFN, IL-10), TNF receptors (death domain, TRAF), IL-1/Toll-like receptors (TIR domain, MyD88, NF-kB), chemokine receptors (G-protein-coupled receptors) and TGF-beta receptors (serine/threonine kinase, SMADs). Class I and II receptors signal through JAK-STAT: the cytokine brings receptor chains together, JAKs phosphorylate each other and the receptor, STATs dock by SH2 domains, are phosphorylated, form dimers, enter the nucleus and switch on genes; SOCS proteins switch the signal off. Cytokine action shows pleiotropy (many effects), redundancy (different cytokines, same effect), synergy and antagonism.",
  why: "Cytokines coordinate every immune response, and drugs that block or mimic them treat many diseases.",
  history: [
    {"year":"1957","event":"Isaacs and Lindenmann discover interferon."},
    {"year":"1975","event":"Carswell and colleagues describe tumour necrosis factor."},
    {"year":"1990s","event":"JAK-STAT signalling is worked out and the common gamma chain is linked to X-linked SCID."},
  ],
  now: "Anti-TNF, anti-IL-6R and JAK inhibitors are widely used drugs.",
  how: [
    "A cell is triggered by antigen or another cytokine and secretes cytokine for a short time.",
    "The cytokine binds its receptor on the target cell, which brings receptor chains together.",
    "Receptor-linked JAKs (JAK1, JAK2, JAK3, TYK2) phosphorylate each other and the receptor tails.",
    "STAT proteins dock by their SH2 domains and are phosphorylated, then form dimers and move to the nucleus.",
    "STAT dimers bind DNA (GAS or ISRE sites) and switch on genes; SOCS proteins and phosphatases switch the signal off.",
  ],
  production: [
    {"title":"Cytokine therapy","text":"IFN-alpha for hepatitis B/C, IFN-beta for multiple sclerosis, IL-2 for kidney cancer and melanoma, G-CSF for low neutrophils, erythropoietin for anaemia."},
    {"title":"Cytokine blockers","text":"Infliximab, adalimumab and etanercept (anti-TNF), tocilizumab (anti-IL-6R), tofacitinib (JAK inhibitor) treat rheumatoid arthritis."},
    {"title":"Disease links","text":"Cytokine storm in sepsis and CAR-T therapy; HIV uses CCR5 and CXCR4; JAK3 or gamma-c defects cause SCID."},
  ],
  keyPoints: [
    "Cytokines: small signalling proteins; autocrine, paracrine, endocrine; short-lived.",
    "Families: interleukins, interferons, TNF, CSFs, chemokines, TGF-beta.",
    "Receptor families: class I and II cytokine receptors (JAK-STAT), TNFR, IL-1R/TLR, chemokine GPCRs, TGF-beta receptors.",
    "JAK-STAT: cytokine, JAK phosphorylation, STAT dimer, gene transcription; SOCS inhibits.",
    "Pleiotropy, redundancy, synergy, antagonism; the common gamma chain is shared by IL-2, 4, 7, 9, 15 and 21.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Interleukins", '#3B82F6', "IL-1 to IL-38; talk between leukocytes.", "IL-2 grows T cells; IL-4 drives Th2.", "IL-6 acute phase.", "Learn function of IL-2, 4, 6, 10, 12."),
      node('n1', 170, 20, 130, 60, "Interferons", '#EF4444', "Type I (alpha, beta), II (gamma), III (lambda).", "Make an antiviral state and raise MHC.", "IFN-gamma activates macrophages.", "IFN-alpha treats hepatitis."),
      node('n2', 20, 110, 130, 60, "TNF family", '#F59E0B', "TNF-alpha and lymphotoxin.", "Cause inflammation and cell death.", "Septic shock; anti-TNF drugs.", "Receptor has death domain."),
      node('n3', 170, 110, 130, 60, "CSFs", '#10B981', "GM-CSF, G-CSF, M-CSF, EPO.", "Grow blood cell progenitors.", "G-CSF for neutropenia.", "Made by stromal cells and T cells."),
      node('n4', 20, 200, 130, 60, "Chemokines", '#8B5CF6', "Chemotactic cytokines CXC, CC, C, CX3C.", "Act through GPCRs to guide cells.", "CXCL8 calls neutrophils.", "CCR5 and CXCR4 are HIV co-receptors."),
      node('n5', 170, 200, 130, 60, "JAK-STAT pathway", '#3B82F6', "Main signal for class I and II receptors.", "JAK, STAT, dimer, nucleus, gene.", "IL-4 uses JAK1/3 and STAT6.", "SOCS switches it off."),
    ],
    edges: [],
    steps: [
      { title: "Interleukins", text: "IL-1 to IL-38; talk between leukocytes. IL-2 grows T cells; IL-4 drives Th2.", highlight: ['n0'] },
      { title: "Interferons", text: "Type I (alpha, beta), II (gamma), III (lambda). Make an antiviral state and raise MHC.", highlight: ['n1'] },
      { title: "TNF family", text: "TNF-alpha and lymphotoxin. Cause inflammation and cell death.", highlight: ['n2'] },
      { title: "CSFs", text: "GM-CSF, G-CSF, M-CSF, EPO. Grow blood cell progenitors.", highlight: ['n3'] },
      { title: "Chemokines", text: "Chemotactic cytokines CXC, CC, C, CX3C. Act through GPCRs to guide cells.", highlight: ['n4'] },
      { title: "JAK-STAT pathway", text: "Main signal for class I and II receptors. JAK, STAT, dimer, nucleus, gene.", highlight: ['n5'] },
    ],
  },
};
