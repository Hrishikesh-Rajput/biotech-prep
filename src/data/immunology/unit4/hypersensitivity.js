import { node } from '../../cellbiology/unit4/node';

export default {
  id: "im-hypersensitivity",
  title: "Hypersensitivity Types I to IV",
  summary: "Harmful over-reactions of the immune system, classified by Gell and Coombs.",
  what: "Hypersensitivity is an exaggerated or wrong immune response to an antigen that damages tissue in a sensitised person: the first exposure sensitises and the later exposure harms. Gell and Coombs (1963) divided it into four types. Types I, II and III are antibody mediated; type IV is T-cell mediated. Type I (immediate, IgE): Th2 cells make IL-4 and IL-13, B cells switch to IgE, IgE binds FcepsilonRI on mast cells and basophils; on re-exposure the allergen cross-links IgE and the cells degranulate in minutes, releasing histamine, leukotrienes, prostaglandin D2 and PAF. The early phase is in 15-30 minutes and the late phase in 4-8 hours. Examples are hay fever, asthma, urticaria, food allergy and systemic anaphylaxis, treated first with adrenaline. Type II (cytotoxic): IgG or IgM against cell or matrix antigens causes complement lysis, phagocytosis, ADCC or receptor stimulation or blockade; examples are ABO transfusion reaction, haemolytic disease of the newborn, autoimmune haemolytic anaemia, Goodpasture syndrome, Graves disease and myasthenia gravis. Rh-negative mothers carrying an Rh-positive fetus make anti-D; prevention is anti-D immunoglobulin at 28 weeks and within 72 hours of delivery. Type III (immune complex): soluble antigen-antibody complexes deposit in tissues, activate complement (C3a, C5a), attract neutrophils and cause vasculitis; examples are the Arthus reaction (hours), serum sickness (7-14 days), SLE and post-streptococcal glomerulonephritis. Type IV (delayed, 24-72 hours): Th1 cells release IFN-gamma and TNF and activate macrophages, and CD8 cells kill cells; examples are the Mantoux test, contact dermatitis, granuloma and graft rejection. No antibody or complement is needed.",
  why: "These reactions cause allergy, transfusion accidents, autoimmune and kidney disease, and skin tests that help diagnosis.",
  history: [
    {"year":"1906","event":"Clemens von Pirquet coins the word allergy."},
    {"year":"1921","event":"Prausnitz and Kustner transfer allergy with serum, showing a serum factor (later IgE)."},
    {"year":"1963","event":"Gell and Coombs publish the four-type classification."},
  ],
  now: "Omalizumab (anti-IgE), allergen immunotherapy and anti-D prophylaxis are standard treatments.",
  how: [
    "Type I: sensitisation makes Th2, IL-4 and IgE; IgE coats mast cells through FcepsilonRI; the allergen cross-links IgE and the cell releases histamine and leukotrienes within minutes.",
    "Type II: IgG or IgM binds an antigen on a cell, then complement (MAC), phagocytes or NK cells (ADCC) destroy the cell; some antibodies only stimulate or block a receptor.",
    "Type III: excess soluble antigen-antibody complexes deposit in kidney, joints and vessels; C3a and C5a bring neutrophils, which release enzymes and damage the wall.",
    "Type IV: antigen is shown by APCs; sensitised T cells act 24-72 hours later: Th1 cells give IFN-gamma and TNF, and CD8 cells kill with perforin and granzyme.",
    "Anaphylaxis is a systemic type I reaction: widespread degranulation causes falling blood pressure, laryngeal oedema and bronchospasm; give adrenaline intramuscularly first, then oxygen, fluids, antihistamine and steroid.",
    "Tests: skin prick test and specific IgE for type I; Coombs test for type II; low C3 and C4 with granular deposits for type III; Mantoux and patch tests for type IV (read the Mantoux induration at 48-72 hours, about 10 mm or more is positive).",
  ],
  production: [
    {"title":"Allergy care","text":"Avoid allergens, antihistamines, inhaled steroids, montelukast, adrenaline auto-injector, omalizumab and allergen immunotherapy (desensitisation)."},
    {"title":"Blood bank and obstetrics","text":"ABO matching and cross-match prevent transfusion reactions; anti-D immunoglobulin prevents Rh haemolytic disease of the newborn."},
    {"title":"Diagnosis","text":"The Mantoux test shows past TB infection; patch tests find contact allergens such as nickel; granular versus linear immunofluorescence separates type III from type II."},
  ],
  keyPoints: [
    "Type I: IgE, mast cells, minutes, histamine and leukotrienes; adrenaline for anaphylaxis; skin prick test.",
    "Type II: IgG or IgM against cell antigens; complement, phagocytosis, ADCC; ABO reaction, HDN, Graves, myasthenia gravis.",
    "Type III: soluble immune complexes; complement and neutrophils; Arthus (hours), serum sickness (7-14 days), SLE.",
    "Type IV: T-cell mediated, 24-72 hours, no antibody; Mantoux test, contact dermatitis, granuloma.",
    "Time order: type I minutes, type II minutes to hours, type III hours to days, type IV days; Rh prophylaxis anti-D at 28 weeks and within 72 hours.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 20, 20, 130, 60, "Type I: IgE", '#3B82F6', "Immediate allergy; IgE on mast cells.", "Allergen cross-links IgE; degranulation in minutes.", "Hay fever, asthma, food allergy.", "Histamine, leukotrienes; early and late phase."),
      node('n1', 170, 20, 130, 60, "Type II: IgG/IgM", '#EF4444', "Antibody against cell-surface antigen.", "Complement lysis, phagocytosis, ADCC or receptor change.", "Transfusion reaction, Graves disease.", "Direct Coombs test is positive."),
      node('n2', 20, 110, 130, 60, "Type III complex", '#F59E0B', "Soluble antigen-antibody complexes deposit.", "C3a and C5a bring neutrophils; vasculitis.", "Serum sickness, SLE, Arthus.", "Granular deposits; low C3 and C4."),
      node('n3', 170, 110, 130, 60, "Type IV: T cell", '#10B981', "Delayed reaction mediated by T cells.", "Th1 give IFN-gamma and TNF; CD8 kill cells.", "Mantoux test, nickel dermatitis.", "24-72 hours; no antibody or complement."),
      node('n4', 20, 200, 130, 60, "Anaphylaxis", '#8B5CF6', "Systemic type I reaction.", "Mass degranulation: shock, laryngeal oedema.", "Bee sting, penicillin, peanut.", "Adrenaline intramuscularly first."),
      node('n5', 170, 200, 130, 60, "Rh and HDN", '#3B82F6', "Rh-negative mother, Rh-positive baby.", "Anti-D IgG crosses the placenta and destroys fetal red cells.", "Anaemia, jaundice, kernicterus.", "Anti-D at 28 weeks and within 72 hours."),
      node('n6', 20, 290, 130, 60, "Mantoux test", '#EF4444', "PPD 5 TU in 0.1 mL injected under the skin.", "Measure induration at 48-72 hours.", "About 10 mm or more is positive.", "Shows exposure, not necessarily active TB."),
    ],
    edges: [],
    steps: [
      { title: "Type I: IgE", text: "Immediate allergy; IgE on mast cells. Allergen cross-links IgE; degranulation in minutes.", highlight: ['n0'] },
      { title: "Type II: IgG/IgM", text: "Antibody against cell-surface antigen. Complement lysis, phagocytosis, ADCC or receptor change.", highlight: ['n1'] },
      { title: "Type III complex", text: "Soluble antigen-antibody complexes deposit. C3a and C5a bring neutrophils; vasculitis.", highlight: ['n2'] },
      { title: "Type IV: T cell", text: "Delayed reaction mediated by T cells. Th1 give IFN-gamma and TNF; CD8 kill cells.", highlight: ['n3'] },
      { title: "Anaphylaxis", text: "Systemic type I reaction. Mass degranulation: shock, laryngeal oedema.", highlight: ['n4'] },
      { title: "Rh and HDN", text: "Rh-negative mother, Rh-positive baby. Anti-D IgG crosses the placenta and destroys fetal red cells.", highlight: ['n5'] },
      { title: "Mantoux test", text: "PPD 5 TU in 0.1 mL injected under the skin. Measure induration at 48-72 hours.", highlight: ['n6'] },
    ],
  },
};
