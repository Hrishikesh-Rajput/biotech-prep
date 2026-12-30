import { node } from '../../cellbiology/unit4/node';

export default {
  id: "im-antibodies",
  title: "Antibody Structure, Classes, Affinity and Avidity",
  summary: "The Y-shaped molecule and its five classes.",
  what: "Antibodies (immunoglobulins) are glycoproteins made by plasma cells that bind a specific antigen. The basic unit is a Y-shaped molecule of about 150 kDa with two identical heavy chains and two identical light chains joined by disulfide bonds. Each chain has a variable (V) domain at the tip and constant (C) domains. Three hypervariable loops (CDR1-3) in VH and VL together form the paratope, so one molecule has two binding sites. Papain cuts above the hinge to give two Fab fragments and one Fc; pepsin gives one F(ab')2. Fab binds antigen; Fc binds Fc receptors, complement C1q and, for IgG, FcRn. The five classes are IgG (monomer, about 75 percent of serum Ig, crosses the placenta), IgM (pentamer with J chain, ten sites, first in a primary response, best complement activator), IgA (secretory dimer with secretory component in mucosa and milk), IgE (allergy and worms, binds FcεRI) and IgD (BCR on naive B cells). Affinity is the strength of one paratope-epitope bond; avidity is the total strength of all sites together.",
  why: "Antibody structure explains how antibodies bind, how each class protects, and how tests and drugs are made.",
  history: [
    {"year":"1890","event":"Behring and Kitasato show that serum antitoxin protects against diphtheria and tetanus."},
    {"year":"1959","event":"Rodney Porter cleaves IgG with papain into Fab and Fc."},
    {"year":"1969","event":"Gerald Edelman and colleagues determine the full amino acid sequence of an IgG."},
  ],
  now: "IgG-based therapeutic antibodies and Fc-fusion drugs are among the best-selling medicines.",
  how: [
    "Plasma cells make heavy and light chains that fold into Ig domains.",
    "Two heavy and two light chains join by disulfide bonds into the Y shape.",
    "The paratope of both arms binds epitopes; the hinge lets arms move.",
    "The Fc region binds receptors on phagocytes or C1q to start complement.",
    "IgA dimers cross epithelium by pIgR transcytosis and receive the secretory component.",
    "Avidity: all binding sites bind together, so multivalent IgM binds far more tightly than its single sites suggest.",
  ],
  production: [
    {"title":"Passive immunity","text":"IgG crosses the placenta and IgA in colostrum protects the infant."},
    {"title":"Diagnosis","text":"IgM shows recent infection; IgG shows past infection or immunity."},
    {"title":"Therapy","text":"Fab and F(ab')2 fragments (antivenom), IVIG and anti-IgE omalizumab."},
  ],
  keyPoints: [
    "Antibody has 2 heavy plus 2 light chains; each V domain has three CDRs; C domains decide class.",
    "Papain gives 2 Fab plus Fc; pepsin gives F(ab')2.",
    "IgG crosses placenta; IgM pentamer, first and best complement fixer; sIgA is mucosal; IgE binds mast cells; IgD is a BCR.",
    "Heavy chains are gamma, mu, alpha, delta and epsilon; light chains are kappa or lambda.",
    "Affinity is one site, avidity is all sites; cross-reactivity is binding of a related epitope.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "IgG", '#3B82F6', "Main serum class.", "Monomer, 4 subclasses, crosses placenta.", "Secondary response.", "About 75 percent of Ig."),
      node('n1', 170, 20, 130, 60, "IgM", '#EF4444', "First antibody.", "Pentamer with J chain, 10 sites.", "Primary response.", "Best complement activator."),
      node('n2', 20, 110, 130, 60, "IgA", '#F59E0B', "Mucosal class.", "Dimer plus secretory component.", "Milk, saliva, gut.", "Transcytosis by pIgR."),
      node('n3', 170, 110, 130, 60, "IgE", '#10B981', "Allergy class.", "Binds FcεRI of mast cells.", "Hay fever, worms.", "Lowest serum level."),
      node('n4', 20, 200, 130, 60, "IgD", '#8B5CF6', "Naive B cell BCR.", "Monomer on cell surface with IgM.", "Trace in serum.", "Role in activation."),
      node('n5', 170, 200, 130, 60, "Fab and Fc", '#3B82F6', "Fragments.", "Papain cuts the hinge region.", "Fab binds antigen.", "Fc has effector roles."),
    ],
    edges: [],
    steps: [
      { title: "IgG", text: "Main serum class. Monomer, 4 subclasses, crosses placenta.", highlight: ['n0'] },
      { title: "IgM", text: "First antibody. Pentamer with J chain, 10 sites.", highlight: ['n1'] },
      { title: "IgA", text: "Mucosal class. Dimer plus secretory component.", highlight: ['n2'] },
      { title: "IgE", text: "Allergy class. Binds FcεRI of mast cells.", highlight: ['n3'] },
      { title: "IgD", text: "Naive B cell BCR. Monomer on cell surface with IgM.", highlight: ['n4'] },
      { title: "Fab and Fc", text: "Fragments. Papain cuts the hinge region.", highlight: ['n5'] },
    ],
  },
};
