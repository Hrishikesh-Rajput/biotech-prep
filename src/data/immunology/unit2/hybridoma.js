import { node } from '../../cellbiology/unit4/node';

export default {
  id: "im-hybridoma",
  title: "Hybridoma Technology and Monoclonal Antibodies",
  summary: "Making identical antibodies from one clone.",
  what: "Polyclonal antibodies are mixtures from many B-cell clones that recognize many epitopes. Monoclonal antibodies (mAbs) come from one clone and bind a single epitope. In 1975 Kohler and Milstein fused a specific antibody-producing B cell with an immortal myeloma cell to make a hybridoma that secretes one antibody forever. A mouse is immunized, spleen cells are fused with HGPRT-deficient myeloma cells using polyethylene glycol, and the cells are grown in HAT medium (hypoxanthine, aminopterin, thymidine). Aminopterin blocks the de novo pathway, so only hybrids with HGPRT from the B cell and immortality from the myeloma survive. Wells are screened by ELISA, the best are cloned by limiting dilution, expanded in culture and purified by protein A or G. Mouse mAbs cause the HAMA response, so chimeric (-ximab), humanized (-zumab) and fully human (-umab, by phage display or transgenic mice) antibodies were made. Uses are diagnosis, therapy, purification, imaging and research.",
  why: "Monoclonal antibodies are exact, unlimited tools for tests and a major class of modern medicines.",
  history: [
    {"year":"1975","event":"Kohler and Milstein produce the first hybridoma."},
    {"year":"1984","event":"Kohler, Milstein and Jerne share the Nobel Prize in Physiology or Medicine."},
    {"year":"1986","event":"Muromonab-CD3 becomes the first approved therapeutic mAb."},
  ],
  now: "Humanized and human mAbs such as trastuzumab, pembrolizumab and adalimumab treat cancer and autoimmune disease.",
  how: [
    "Immunize a mouse with antigen and adjuvant and give a final booster.",
    "Remove the spleen and fuse B cells with HGPRT-negative myeloma cells using PEG.",
    "Select hybrids in HAT medium; unfused myeloma and unfused B cells die.",
    "Screen supernatants by ELISA and keep positive wells.",
    "Clone by limiting dilution (under one cell per well) to get a single clone.",
    "Expand in culture or bioreactor, purify with protein A or G, and freeze stocks.",
  ],
  production: [
    {"title":"Diagnostics","text":"Pregnancy test (hCG), ELISA, blood typing and flow cytometry use mAbs."},
    {"title":"Therapy","text":"Rituximab (CD20), trastuzumab (HER2), pembrolizumab (PD-1), adalimumab (TNF), omalizumab (IgE)."},
    {"title":"Purification","text":"Immunoaffinity columns capture one protein from a mixture."},
  ],
  keyPoints: [
    "Hybridoma is B cell times myeloma by PEG fusion (Kohler and Milstein 1975).",
    "HAT selects hybrids because myeloma lacks HGPRT; aminopterin blocks de novo synthesis.",
    "Steps: immunize, fuse, HAT, screen, clone, expand, purify.",
    "HAMA is the mouse antibody response; chimeric -ximab, humanized -zumab, human -umab.",
    "Polyclonal is cheaper but varies; monoclonal has a single epitope and unlimited supply.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Immunize mouse", '#3B82F6', "Make specific B cells.", "Injection with adjuvant, then booster.", "BALB/c mouse.", "Check serum titre."),
      node('n1', 50, 74, 220, 40, "Fuse with myeloma", '#EF4444', "Hybrid cells.", "PEG fuses spleen B cells to HGPRT-negative myeloma.", "Low efficiency.", "B gives specificity."),
      node('n2', 50, 138, 220, 40, "HAT selection", '#F59E0B', "Kill the unfused.", "Aminopterin blocks de novo synthesis.", "Only hybrids grow.", "Learn HGPRT role."),
      node('n3', 50, 202, 220, 40, "Screen and clone", '#10B981', "Find the best clone.", "ELISA of supernatant; limiting dilution.", "Monoclonal line.", "Repeat twice."),
      node('n4', 50, 266, 220, 40, "Expand and purify", '#8B5CF6', "Make bulk antibody.", "Bioreactor culture; protein A or G.", "Therapeutic mAb.", "Freeze stocks."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Immunize mouse", text: "Make specific B cells. Injection with adjuvant, then booster.", highlight: ['n0'] },
      { title: "Fuse with myeloma", text: "Hybrid cells. PEG fuses spleen B cells to HGPRT-negative myeloma.", highlight: ['n1'] },
      { title: "HAT selection", text: "Kill the unfused. Aminopterin blocks de novo synthesis.", highlight: ['n2'] },
      { title: "Screen and clone", text: "Find the best clone. ELISA of supernatant; limiting dilution.", highlight: ['n3'] },
      { title: "Expand and purify", text: "Make bulk antibody. Bioreactor culture; protein A or G.", highlight: ['n4'] },
    ],
  },
};
