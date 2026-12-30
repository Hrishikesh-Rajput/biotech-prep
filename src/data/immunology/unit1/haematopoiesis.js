import { node } from '../../cellbiology/unit4/node';

export default {
  id: "im-haematopoiesis",
  title: "Haematopoiesis",
  summary: "How all blood cells arise from stem cells.",
  what: "Haematopoiesis is the formation of all blood cells from haematopoietic stem cells (HSC). It happens in the yolk sac of the embryo, then the fetal liver and spleen, and after birth in the bone marrow. HSC are rare, CD34 positive, and have two properties: self-renewal and multipotency. They live in a marrow niche with stromal cells that give SCF and CXCL12. An HSC gives the common myeloid progenitor (CMP) and the common lymphoid progenitor (CLP). The CMP forms the megakaryocyte-erythroid line (red cells with EPO, platelets with TPO) and the granulocyte-monocyte line (neutrophils with G-CSF, eosinophils with IL-5, monocytes and macrophages with M-CSF, dendritic cells). The CLP forms B cells, T cells and NK cells with IL-7 and IL-15. Growth factors and transcription factors such as GATA-1, PU.1 and PAX5 control the choice of lineage.",
  why: "Understanding the lineage tree explains blood diseases and allows stem cell transplants and growth factor drugs.",
  history: [
    {"year":"1961","event":"Till and McCulloch show that single marrow cells form spleen colonies in mice."},
    {"year":"1988","event":"Weissman group isolates mouse haematopoietic stem cells."},
    {"year":"1990","event":"E. Donnall Thomas receives the Nobel Prize for bone marrow transplantation."},
  ],
  now: "Stem cell transplants, EPO, G-CSF and gene therapy for sickle cell disease use these principles.",
  how: [
    "HSC in the niche divide: some self-renew and some become progenitors.",
    "Early factors (SCF, FLT3L, IL-3, TPO) keep progenitors alive and cycling.",
    "The cell chooses myeloid or lymphoid fate using transcription factors such as PU.1, GATA-1 and PAX5.",
    "Late lineage factors drive final maturation: EPO for red cells, G-CSF for neutrophils, M-CSF for monocytes, IL-5 for eosinophils, IL-7 for B and T cells.",
    "Mature cells enter blood through the marrow sinusoids; lymphocyte precursors may finish in the thymus.",
  ],
  production: [
    {"title":"Transplant","text":"Autologous or allogeneic HSC transplants treat leukaemia, thalassaemia and SCID."},
    {"title":"Growth factor drugs","text":"Epoetin treats kidney anaemia and filgrastim treats neutropenia."},
    {"title":"Stem cell collection","text":"G-CSF mobilizes HSC into blood for collection by apheresis."},
  ],
  keyPoints: [
    "HSC are CD34 positive, self-renew and are multipotent; sites: yolk sac, liver, spleen, then marrow.",
    "CMP gives red cells, platelets, granulocytes, monocytes, DC and mast cells; CLP gives B, T and NK cells.",
    "EPO from kidney drives red cells; TPO platelets; G-CSF neutrophils; IL-5 eosinophils; IL-7 B and T cells; IL-15 NK cells.",
    "Transcription factors: GATA-1 erythroid, PU.1 myeloid, PAX5 B cell, GATA-3 and Notch1 T cell.",
    "Disorders: leukaemia, aplastic anaemia and SCID; HSC transplant risks include graft-versus-host disease.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "HSC", '#3B82F6', "Stem cell with self-renewal.", "Sits in the marrow niche.", "CD34 positive.", "Multipotent."),
      node('n1', 50, 74, 220, 40, "CMP", '#EF4444', "Myeloid progenitor.", "Splits to MEP and GMP.", "Gives red cells and neutrophils.", "Early factors SCF, IL-3."),
      node('n2', 50, 138, 220, 40, "MEP lineage", '#F59E0B', "Red cells and platelets.", "EPO and TPO drive them.", "Kidney makes EPO.", "Hypoxia raises EPO."),
      node('n3', 50, 202, 220, 40, "GMP lineage", '#10B981', "Granulocytes and monocytes.", "G-CSF, IL-5, M-CSF, GM-CSF.", "Neutrophil, eosinophil, macrophage.", "Learn factor to cell."),
      node('n4', 50, 266, 220, 40, "CLP lineage", '#8B5CF6', "Lymphoid progenitor.", "IL-7 and IL-15.", "B, T and NK cells.", "T cells finish in thymus."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "HSC", text: "Stem cell with self-renewal. Sits in the marrow niche.", highlight: ['n0'] },
      { title: "CMP", text: "Myeloid progenitor. Splits to MEP and GMP.", highlight: ['n1'] },
      { title: "MEP lineage", text: "Red cells and platelets. EPO and TPO drive them.", highlight: ['n2'] },
      { title: "GMP lineage", text: "Granulocytes and monocytes. G-CSF, IL-5, M-CSF, GM-CSF.", highlight: ['n3'] },
      { title: "CLP lineage", text: "Lymphoid progenitor. IL-7 and IL-15.", highlight: ['n4'] },
    ],
  },
};
