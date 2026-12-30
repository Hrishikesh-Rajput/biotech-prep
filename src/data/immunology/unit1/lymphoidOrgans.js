import { node } from '../../cellbiology/unit4/node';

export default {
  id: "im-lymphoid-organs",
  title: "Primary and Secondary Lymphoid Organs",
  summary: "Where immune cells are made and where they meet antigen.",
  what: "Lymphoid organs are where lymphocytes are made, mature and respond. Primary (central) organs are the bone marrow and the thymus. Lymphocytes develop here without antigen. B cells mature in the marrow; T cells mature in the thymus, where positive selection (cortex) teaches MHC restriction and negative selection (medulla, with AIRE) removes self-reactive cells. Only about 2-5 percent of thymocytes survive. Secondary (peripheral) organs are the lymph nodes, spleen and mucosa-associated lymphoid tissue (MALT, including Peyer's patches and tonsils). Here naive lymphocytes meet antigen and are activated. A lymph node has a cortex with B-cell follicles and germinal centres, a paracortex T-cell zone with high endothelial venules, and a medulla with plasma cells. The spleen filters blood and has white pulp and red pulp. MALT guards mucosal surfaces and makes IgA.",
  why: "Knowing the organs explains where tolerance is built, where responses start and why removal of an organ causes disease.",
  history: [
    {"year":"1961","event":"Jacques Miller shows that the thymus is needed for immune function."},
    {"year":"1956","event":"Bruce Glick shows in chickens that the bursa of Fabricius is needed for antibody production (B cells)."},
    {"year":"1677","event":"Johann Peyer describes the lymphoid patches of the small intestine."},
  ],
  now: "Sentinel node biopsy stages cancer and thymus or marrow transplants treat immune deficiency.",
  how: [
    "Stem cells from marrow give B cells that rearrange antibody genes in the marrow.",
    "Pro-T cells enter the thymus, become CD4 and CD8 double positive, then undergo positive and negative selection.",
    "Mature naive cells leave and circulate through blood into secondary organs.",
    "Lymph flows afferent vessel, subcapsular sinus, medullary sinus and efferent vessel; naive cells enter nodes through high endothelial venules.",
    "Dendritic cells bring antigen to the T zone, B cells meet T helper cells at the follicle edge, and germinal centres form.",
  ],
  production: [
    {"title":"Cancer staging","text":"Sentinel lymph node biopsy shows whether tumour has spread."},
    {"title":"Transplant","text":"Bone marrow transplant cures leukaemia and some immune deficiencies."},
    {"title":"Mucosal vaccines","text":"Oral polio and intranasal flu vaccines work through MALT."},
  ],
  keyPoints: [
    "Primary organs: bone marrow and thymus; secondary: lymph nodes, spleen, MALT.",
    "Thymus: cortex has immature cells and positive selection; medulla has Hassall's corpuscles and negative selection (AIRE).",
    "Lymph node: cortex B follicles, paracortex T zone with HEV, medulla plasma cells.",
    "Spleen filters blood, has no afferent lymphatics; white pulp is immune, red pulp removes old red cells.",
    "MALT has M cells, makes secretory IgA and holds about half of all lymphocytes; Waldeyer's ring includes the tonsils.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Bone marrow", '#3B82F6', "Primary organ.", "Makes all blood cells and B cells.", "Central tolerance of B cells.", "Also houses plasma cells."),
      node('n1', 170, 20, 130, 60, "Thymus", '#EF4444', "Primary organ for T cells.", "Positive then negative selection.", "DiGeorge syndrome lacks it.", "2-5 percent survive."),
      node('n2', 20, 110, 130, 60, "Lymph node", '#F59E0B', "Filters lymph.", "Cortex B, paracortex T, medulla plasma cells.", "Swollen in infection.", "HEV bring naive cells."),
      node('n3', 170, 110, 130, 60, "Spleen", '#10B981', "Filters blood.", "White pulp PALS and follicles; red pulp removes old RBC.", "Asplenia raises risk.", "No afferent lymph."),
      node('n4', 20, 200, 130, 60, "MALT and tonsils", '#8B5CF6', "Guard mucosa.", "M cells carry antigen to Peyer's patches; IgA made.", "Waldeyer's ring.", "Common mucosal system."),
    ],
    edges: [],
    steps: [
      { title: "Bone marrow", text: "Primary organ. Makes all blood cells and B cells.", highlight: ['n0'] },
      { title: "Thymus", text: "Primary organ for T cells. Positive then negative selection.", highlight: ['n1'] },
      { title: "Lymph node", text: "Filters lymph. Cortex B, paracortex T, medulla plasma cells.", highlight: ['n2'] },
      { title: "Spleen", text: "Filters blood. White pulp PALS and follicles; red pulp removes old RBC.", highlight: ['n3'] },
      { title: "MALT and tonsils", text: "Guard mucosa. M cells carry antigen to Peyer's patches; IgA made.", highlight: ['n4'] },
    ],
  },
};
