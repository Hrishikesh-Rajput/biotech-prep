import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-stem-cells",
  title: "Stem Cells",
  summary: "Embryonic, adult and induced pluripotent stem cells.",
  what: "Stem cells can renew themselves by division and can differentiate into specialised cells. Potency describes how many cell types they can form. A zygote and early blastomeres are totipotent and can form a whole organism including the placenta. Embryonic stem cells (ESCs) come from the inner cell mass of the blastocyst, are pluripotent and can form almost every body cell type, but not the placenta. Adult (tissue) stem cells, such as haematopoietic stem cells in bone marrow, are multipotent and give a limited range of related cells, while unipotent cells give only one type. Induced pluripotent stem cells (iPSCs) are made by reprogramming ordinary body cells such as skin fibroblasts with four factors, Oct4, Sox2, Klf4 and c-Myc (the Yamanaka factors). This avoids destroying embryos and can give patient-matched cells. Differentiation is directed by growth factors, cytokines and culture conditions, for example ESCs to cardiomyocytes or neurons. Uses include cell therapy, disease modelling, drug screening and the study of development. Risks include teratoma formation from undifferentiated cells and immune rejection.",
  why: "Stem cells give a source of replacement cells and realistic human cell models for disease and drug testing.",
  history: [
    {"year":"1981","event":"Evans and Kaufman, and Martin, isolate mouse embryonic stem cells."},
    {"year":"1998","event":"James Thomson derives human embryonic stem cell lines."},
    {"year":"2006","event":"Takahashi and Yamanaka create iPSCs from mouse fibroblasts; human iPSCs follow in 2007."},
  ],
  now: "iPSC-derived cells are used in disease models, drug screening and early clinical trials; Yamanaka and Gurdon share the 2012 Nobel Prize.",
  how: [
    "Choose the source: embryo inner cell mass for ESCs, or a patient skin or blood sample for iPSCs.",
    "Reprogram somatic cells by introducing Oct4, Sox2, Klf4 and c-Myc, for example with viral vectors, then culture in ESC medium.",
    "Pick and expand iPSC colonies and check pluripotency markers and ability to form all three germ layers.",
    "Direct differentiation by changing growth factors and medium to make the cell type needed, such as neurons or cardiac cells.",
    "Test the cells and use them for therapy, disease models or drug screening.",
  ],
  production: [
    {"title":"Cell therapy","text":"Haematopoietic stem cell transplant treats leukaemia and some blood disorders."},
    {"title":"Disease modelling","text":"Patient iPSCs show disease features in the dish."},
    {"title":"Drug testing","text":"Stem cell derived heart and liver cells test drug safety."},
  ],
  keyPoints: [
    "Totipotent: whole organism; pluripotent: all body cell types; multipotent: related types; unipotent: one type.",
    "ESCs come from the inner cell mass of the blastocyst.",
    "iPSCs use Oct4, Sox2, Klf4 and c-Myc (Yamanaka factors).",
    "Adult stem cells are multipotent, such as haematopoietic stem cells.",
    "Risks: teratoma and immune rejection; ESC use raises ethical issues.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Totipotent", '#3B82F6', "Zygote and early cells.", "Form embryo and placenta.", "Zygote.", "Highest potency."),
      node('n1', 170, 20, 130, 60, "Pluripotent", '#EF4444', "ESCs from blastocyst.", "Form all three germ layers.", "Inner cell mass.", "Not the placenta."),
      node('n2', 20, 110, 130, 60, "Multipotent", '#F59E0B', "Adult stem cells.", "Form related cell types.", "Haematopoietic stem cell.", "Limited range."),
      node('n3', 170, 110, 130, 60, "iPSC", '#10B981', "Reprogrammed body cells.", "Add Oct4 Sox2 Klf4 c-Myc.", "Skin fibroblast to iPSC.", "No embryo needed."),
      node('n4', 20, 200, 130, 60, "Differentiation", '#8B5CF6', "Directed specialisation.", "Growth factors guide fate.", "iPSC to neurons.", "Uses: therapy, models."),
    ],
    edges: [],
    steps: [
      { title: "Totipotent", text: "Zygote and early cells. Form embryo and placenta.", highlight: ['n0'] },
      { title: "Pluripotent", text: "ESCs from blastocyst. Form all three germ layers.", highlight: ['n1'] },
      { title: "Multipotent", text: "Adult stem cells. Form related cell types.", highlight: ['n2'] },
      { title: "iPSC", text: "Reprogrammed body cells. Add Oct4 Sox2 Klf4 c-Myc.", highlight: ['n3'] },
      { title: "Differentiation", text: "Directed specialisation. Growth factors guide fate.", highlight: ['n4'] },
    ],
  },
};
