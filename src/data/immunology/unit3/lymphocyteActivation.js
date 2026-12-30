import { node } from '../../cellbiology/unit4/node';

export default {
  id: "im-lymphocyte-activation",
  title: "T and B Cell Activation, Clonal Selection and Memory",
  summary: "The signals that switch on lymphocytes and leave memory behind.",
  what: "Activation is the process in which a naive lymphocyte meets its specific antigen plus extra signals, divides and becomes effector and memory cells. A naive T cell needs three signals in a lymph node or spleen. Signal 1 is the TCR-CD3 complex binding peptide-MHC, with CD4 or CD8 bringing in Lck, which phosphorylates the ITAMs of CD3. Signal 2 is co-stimulation: CD28 on the T cell binds B7 (CD80/CD86) on the APC. Signal 3 is cytokines from the APC that choose the type of effector cell. Signal 1 without signal 2 makes the cell anergic (unresponsive), which helps peripheral tolerance. After activation CTLA-4 and PD-1 act as brakes (immune checkpoints). CD4 cells become Th1 (IL-12, T-bet, IFN-gamma), Th2 (IL-4, GATA3), Th17 (TGF-beta + IL-6, RORgammat), Treg (FOXP3) or Tfh (BCL6, helps B cells); CD8 cytotoxic T cells kill with perforin-granzyme and Fas-FasL. B cells use the BCR with Ig-alpha/Ig-beta as signal 1; in a T-dependent response Tfh cells give CD40L and IL-4/IL-21, leading to germinal centres, class switching, plasma cells and memory B cells. T-independent antigens (LPS, polysaccharides) give mainly IgM and little memory. Burnet's clonal selection theory (1957): each lymphocyte has one receptor type made before antigen; antigen selects and expands that clone; effector and memory cells result. The secondary response is faster, bigger, mostly IgG and of higher affinity.",
  why: "Lymphocyte activation and memory are the basis of adaptive immunity, vaccination and immunotherapy.",
  history: [
    {"year":"1957","event":"Macfarlane Burnet proposes the clonal selection theory."},
    {"year":"1980s","event":"The two-signal model and CD28-B7 co-stimulation are established."},
    {"year":"2018","event":"Allison and Honjo win the Nobel Prize for CTLA-4 and PD-1 checkpoint therapy."},
  ],
  now: "Checkpoint blockade, CAR-T cells and booster vaccines all use these activation rules.",
  how: [
    "A dendritic cell carries antigen to a lymph node and shows peptide on MHC with B7 and cytokines.",
    "Signal 1: TCR-CD3 and co-receptor bind pMHC; Lck, ZAP-70, LAT and PLC-gamma pass the signal on.",
    "Signal 2: CD28-B7 raises IL-2 and survival; signal 3 cytokines pick Th1, Th2, Th17, Treg or Tfh.",
    "IL-2 drives clonal expansion; CTLs kill targets; Tfh help B cells in germinal centres.",
    "After the response most effector cells die; memory T cells, memory B cells and long-lived plasma cells remain.",
  ],
  production: [
    {"title":"Vaccines and boosters","text":"Memory cells give a faster, higher IgG response at the booster dose (tetanus, hepatitis B)."},
    {"title":"Checkpoint immunotherapy","text":"Ipilimumab (anti-CTLA-4), pembrolizumab and nivolumab (anti-PD-1) release T cells against cancer."},
    {"title":"Immunodeficiency diagnosis","text":"CD40L deficiency gives hyper-IgM; FOXP3 mutation gives IPEX; DiGeorge has no T cells."},
  ],
  keyPoints: [
    "T-cell activation: signal 1 (TCR-CD3 + pMHC), signal 2 (CD28-B7), signal 3 (cytokines). Signal 1 without 2 gives anergy.",
    "Th1: IL-12, T-bet, IFN-gamma. Th2: IL-4, GATA3. Th17: IL-6/TGF-beta, RORgammat. Treg: FOXP3, IL-10. Tfh: BCL6, IL-21.",
    "CTLs kill by perforin-granzyme and Fas-FasL; CTLA-4 and PD-1 are inhibitory checkpoints.",
    "T-dependent B-cell response needs CD40-CD40L and gives switching and memory; T-independent gives IgM only.",
    "Primary response: lag 5-10 days, IgM then IgG, low. Secondary: lag 1-3 days, mainly IgG, 10-100 times higher, higher affinity.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Signal 1: antigen", '#3B82F6', "TCR-CD3 binds pMHC; CD4 or CD8 helps.", "Lck phosphorylates ITAMs, then ZAP-70, LAT, PLC-gamma.", "Peptide-MHC II on a dendritic cell.", "Needed but not enough alone."),
      node('n1', 50, 74, 220, 40, "Signal 2: co-stimulation", '#EF4444', "CD28 on T cell binds B7 on APC.", "Gives IL-2 and survival.", "Without it: anergy.", "CTLA-4 binds B7 more strongly and switches off."),
      node('n2', 50, 138, 220, 40, "Signal 3: cytokines", '#F59E0B', "APC cytokines choose the T-cell type.", "IL-12 gives Th1; IL-4 gives Th2; TGF-beta + IL-6 gives Th17.", "Th1 helps macrophages vs TB.", "Match subset, master factor and cytokines."),
      node('n3', 50, 202, 220, 40, "Effector T cells", '#10B981', "Th cells help; CTLs kill; Treg suppress.", "CTL: perforin, granzyme B, Fas-FasL.", "Kills virus-infected cell.", "Tfh help B cells."),
      node('n4', 50, 266, 220, 40, "B-cell activation", '#8B5CF6', "BCR binds antigen; Ig-alpha/beta signal.", "Tfh give CD40L and IL-4/IL-21; germinal centre forms.", "Plasma cells and memory B cells.", "TI antigens give IgM only."),
      node('n5', 50, 330, 220, 40, "Clonal selection and memory", '#3B82F6', "Antigen selects the matching clone.", "Clone expands; memory cells persist.", "Secondary response is faster and bigger.", "Burnet 1957."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Signal 1: antigen", text: "TCR-CD3 binds pMHC; CD4 or CD8 helps. Lck phosphorylates ITAMs, then ZAP-70, LAT, PLC-gamma.", highlight: ['n0'] },
      { title: "Signal 2: co-stimulation", text: "CD28 on T cell binds B7 on APC. Gives IL-2 and survival.", highlight: ['n1'] },
      { title: "Signal 3: cytokines", text: "APC cytokines choose the T-cell type. IL-12 gives Th1; IL-4 gives Th2; TGF-beta + IL-6 gives Th17.", highlight: ['n2'] },
      { title: "Effector T cells", text: "Th cells help; CTLs kill; Treg suppress. CTL: perforin, granzyme B, Fas-FasL.", highlight: ['n3'] },
      { title: "B-cell activation", text: "BCR binds antigen; Ig-alpha/beta signal. Tfh give CD40L and IL-4/IL-21; germinal centre forms.", highlight: ['n4'] },
      { title: "Clonal selection and memory", text: "Antigen selects the matching clone. Clone expands; memory cells persist.", highlight: ['n5'] },
    ],
  },
};
