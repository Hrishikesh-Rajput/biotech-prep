import { node } from '../../cellbiology/unit4/node';

export default {
  id: "im-immune-cells",
  title: "Cells of the Immune System",
  summary: "The white cells and their roles in defence.",
  what: "Immune cells are the leukocytes (white blood cells) and their tissue forms, all made from haematopoietic stem cells in bone marrow. Granulocytes have granules and lobed nuclei: neutrophils (50-70 percent of blood leukocytes, first phagocytes), eosinophils (1-4 percent, fight helminths and take part in allergy), basophils (below 1 percent) and tissue mast cells (histamine release in allergy through IgE bound to FcεRI). Monocytes (2-8 percent) become macrophages or dendritic cells in tissues. Macrophages phagocytose and present antigen; dendritic cells are the best antigen-presenting cells and the only ones that activate naive T cells. NK cells are large granular lymphocytes that kill cells with low MHC I using perforin and granzymes. Lymphocytes (20-40 percent) are T cells (CD4 helper and CD8 cytotoxic, from the thymus), B cells (from the bone marrow) and plasma cells, which secrete antibody.",
  why: "Each cell type has a special job, and doctors use cell counts and CD markers to diagnose infection, allergy and leukaemia.",
  history: [
    {"year":"1879","event":"Paul Ehrlich stains blood cells and names eosinophils, basophils and mast cells."},
    {"year":"1973","event":"Ralph Steinman discovers dendritic cells."},
    {"year":"1975","event":"Kiessling and Herberman describe natural killer cells."},
  ],
  now: "Flow cytometry with CD markers counts CD4 T cells in HIV and classifies leukaemia.",
  how: [
    "Take a blood film and stain it with Wright-Giemsa stain.",
    "Identify granulocytes by nucleus shape and granule colour: multilobed, bilobed with red granules, or dark blue granules.",
    "Separate mononuclear cells: monocyte (kidney nucleus) and lymphocyte (round nucleus).",
    "Use CD markers in flow cytometry: CD3 for T cells, CD4 or CD8 for subsets, CD19 or CD20 for B cells, CD56 for NK cells.",
    "Recall the differential count order: neutrophils, lymphocytes, monocytes, eosinophils, basophils.",
  ],
  production: [
    {"title":"Blood count","text":"A differential count shows neutrophilia in bacterial infection and eosinophilia in worms or allergy."},
    {"title":"HIV monitoring","text":"CD4 T cell count tracks the disease stage."},
    {"title":"Cancer therapy","text":"Anti-CD20 antibody (rituximab) and CAR-T cells target B-cell cancers."},
  ],
  keyPoints: [
    "Neutrophils 50-70, lymphocytes 20-40, monocytes 2-8, eosinophils 1-4, basophils 0.5-1 percent.",
    "Dendritic cells are the most potent APCs and activate naive T cells; macrophages and B cells also present antigen on MHC II.",
    "CD4 helper T cells see peptide on MHC II; CD8 cytotoxic T cells see peptide on MHC I.",
    "NK cells use perforin and granzymes and kill cells that lose MHC I (missing self); they also do ADCC.",
    "Plasma cells have eccentric nucleus, much rough ER and secrete about 2000 antibody molecules per second.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Neutrophil", '#3B82F6', "First responder.", "Phagocytosis, burst, NETs.", "Pus cells.", "Multilobed nucleus."),
      node('n1', 170, 20, 130, 60, "Eosinophil", '#EF4444', "Fights worms.", "Releases major basic protein.", "Allergy and parasites.", "Bilobed, red granules."),
      node('n2', 20, 110, 130, 60, "Basophil / Mast", '#F59E0B', "Histamine cells.", "IgE on FcεRI, degranulate.", "Anaphylaxis.", "Mast cell is in tissue."),
      node('n3', 170, 110, 130, 60, "Macrophage / DC", '#10B981', "Phagocyte and APC.", "Present peptide on MHC II.", "Kupffer, microglia.", "DC activates naive T."),
      node('n4', 20, 200, 130, 60, "NK cell", '#8B5CF6', "Innate killer.", "Perforin and granzyme kill low-MHC cells.", "Virus, tumour kill.", "CD56 positive."),
      node('n5', 170, 200, 130, 60, "T, B, plasma", '#3B82F6', "Adaptive cells.", "T help or kill; B make antibody.", "Plasma cell secretes Ig.", "CD3, CD19, CD138."),
    ],
    edges: [],
    steps: [
      { title: "Neutrophil", text: "First responder. Phagocytosis, burst, NETs.", highlight: ['n0'] },
      { title: "Eosinophil", text: "Fights worms. Releases major basic protein.", highlight: ['n1'] },
      { title: "Basophil / Mast", text: "Histamine cells. IgE on FcεRI, degranulate.", highlight: ['n2'] },
      { title: "Macrophage / DC", text: "Phagocyte and APC. Present peptide on MHC II.", highlight: ['n3'] },
      { title: "NK cell", text: "Innate killer. Perforin and granzyme kill low-MHC cells.", highlight: ['n4'] },
      { title: "T, B, plasma", text: "Adaptive cells. T help or kill; B make antibody.", highlight: ['n5'] },
    ],
  },
};
