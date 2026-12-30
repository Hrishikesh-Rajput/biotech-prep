// Unit 1 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'im-u1-exam',
  title: 'Exam: Unit 1',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Which feature belongs to innate immunity?","options":["Highly specific memory","Immediate response with germline receptors","Receptors made by V(D)J joining","Response starting after 7 days"],"answer":1,"why":"PRRs are inherited, not rearranged."},
      {"q":"TLR4 recognizes","options":["LPS of Gram-negative bacteria","Flagellin","Unmethylated CpG DNA","Double-stranded RNA"],"answer":0,"why":"TLR5 binds flagellin and TLR9 binds CpG."},
      {"q":"Which is a chemical barrier?","options":["Cilia of the trachea","Normal gut flora","Keratin of skin","Lysozyme in tears"],"answer":3,"why":"Lysozyme breaks peptidoglycan."},
      {"q":"Which is NOT a cardinal sign of inflammation?","options":["Rubor","Calor","Cyanosis","Dolor"],"answer":2,"why":"The signs are rubor, calor, tumor, dolor and functio laesa."},
      {"q":"In neutrophil extravasation, rolling is mediated by","options":["ICAM-1 only","selectins","PECAM-1","perforin"],"answer":1,"why":"Selectins bind sialyl-Lewis x on neutrophils."},
      {"q":"Chronic granulomatous disease is caused by a defect in","options":["NADPH oxidase","Myeloperoxidase gene deletion only","Perforin","Lysozyme"],"answer":0,"why":"Phagocytes cannot make superoxide."},
      {"q":"The most abundant white cell in normal blood is the","options":["eosinophil","basophil","monocyte","neutrophil"],"answer":3,"why":"Neutrophils are 50-70 percent."},
      {"q":"Which cell is the best activator of naive T cells?","options":["Neutrophil","Eosinophil","Dendritic cell","Mast cell"],"answer":2,"why":"DC express MHC II and CD80/86 strongly."},
      {"q":"NK cells kill target cells that","options":["express high MHC class I","have low MHC class I","are covered with IgM only","lack all antigens"],"answer":1,"why":"Missing self triggers perforin and granzymes."},
      {"q":"T cells mature in the","options":["thymus","bone marrow","spleen","Peyer's patch"],"answer":0,"why":"T for thymus."},
      {"q":"Negative selection in the thymus removes thymocytes that","options":["cannot bind self-MHC","have no TCR genes","express too much CD4 only","bind self-antigen strongly"],"answer":3,"why":"This gives central tolerance."},
      {"q":"High endothelial venules allow entry of naive lymphocytes into the","options":["spleen red pulp","thymic cortex","lymph node paracortex","bone marrow sinus"],"answer":2,"why":"HEV use L-selectin and CCR7 signals."},
      {"q":"M cells are found over","options":["The thymus medulla","Peyer's patches","Lymph node cortex","Splenic red pulp"],"answer":1,"why":"They take up gut antigen by transcytosis."},
      {"q":"Erythropoietin is mainly made by the","options":["kidney","spleen","thymus","bone marrow plasma cells"],"answer":0,"why":"Hypoxia raises EPO through HIF."},
      {"q":"The common lymphoid progenitor gives rise to","options":["Red cells and platelets","Neutrophils and eosinophils","Monocytes and mast cells","B, T and NK cells"],"answer":3,"why":"The CMP gives the other lines."},
    ],
    theory: [
      {"marks":2,"q":"Define innate immunity and give two examples of its components.","points":["non-specific","present from birth","immediate","no memory","skin barrier","phagocytes","complement"],"more":{"what":"Fast first defence.","where":"At barriers and in tissues.","how":"Receptors bind microbial patterns.","real":"Skin, phagocytes, NK cells."}},
      {"marks":5,"q":"Write short notes on phagocytosis.","points":["chemotaxis","opsonins C3b and IgG","engulfment","phagosome","phagolysosome","respiratory burst","CGD"],"more":{"what":"Engulfment and killing of microbes.","where":"Neutrophils, macrophages, DC.","how":"Steps from attachment to killing and exocytosis.","real":"CGD diagnosed by NBT test."}},
      {"marks":5,"q":"Differentiate between primary and secondary lymphoid organs.","points":["primary: marrow and thymus","secondary: node, spleen, MALT","maturation versus activation","antigen independent versus dependent","examples"],"more":{"what":"Organs of lymphocyte life.","where":"Marrow and thymus; nodes and spleen.","how":"Cells develop in one, respond in the other.","real":"Thymectomy and splenectomy."}},
      {"marks":5,"q":"Describe the differential count of white blood cells and function of each cell.","points":["neutrophil 50-70","lymphocyte 20-40","monocyte 2-8","eosinophil 1-4","basophil below 1","functions"],"more":{"what":"Types of leukocytes.","where":"Blood.","how":"Counted in a stained film.","real":"Blood test report."}},
      {"marks":10,"q":"Describe acute inflammation, including neutrophil extravasation.","points":["recognition by TLRs","mast cell mediators","vasodilation","permeability","cardinal signs","rolling","adhesion","diapedesis","chemotaxis","resolution"],"more":{"what":"Local response to injury or infection.","where":"Vascularized tissue.","how":"Mediators change vessels and attract neutrophils.","real":"Appendicitis, wound infection, anti-TNF."}},
      {"marks":10,"q":"Describe haematopoiesis with a lineage diagram and the factors that control each lineage.","points":["HSC","CMP","CLP","MEP","GMP","EPO","TPO","G-CSF","IL-5","IL-7","niche","transplant"],"more":{"what":"Formation of blood cells from stem cells.","where":"Yolk sac, liver, then bone marrow.","how":"Stem cell divides and differentiates under cytokines.","real":"EPO, G-CSF drugs and HSC transplant."}},
    ],
  },
};
