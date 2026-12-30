import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-gene-therapy-ethics",
  title: "Gene Therapy, Biosafety, GMO Regulation and Ethics",
  summary: "Treating disease by gene transfer and the rules and ethics of genetic engineering.",
  what: "Gene therapy treats disease by adding, replacing or editing genes. In ex vivo therapy, cells such as blood stem cells or T cells are removed, modified in the lab and returned. In vivo therapy delivers the gene directly into the body, for example into the retina. Somatic gene therapy changes body cells and is not inherited, while germline therapy changes eggs, sperm or embryos and would pass to future generations, so it is widely prohibited. Viral vectors are the main carriers: retroviruses and lentiviruses integrate into the genome and are used for dividing cells, adenovirus gives strong but short expression and can cause strong immune reactions, and adeno-associated virus (AAV) is mostly non-integrating and widely used in vivo. Non-viral delivery uses liposomes or lipid nanoparticles. The first trial in 1990 treated a girl with ADA-SCID (adenosine deaminase deficiency) by ex vivo retroviral transfer into her T cells. CAR-T therapy engineers a patient's T cells with a chimeric antigen receptor, for example against CD19 in B-cell leukaemia. CRISPR therapy edits genes; the ex vivo product exa-cel (Casgevy) treats sickle cell disease and beta-thalassaemia. Risks include insertional mutagenesis (leukaemia seen in X-SCID trials), immune reaction and, in 1999, the death of Jesse Gelsinger after an adenoviral vector. Biosafety levels BSL-1 to BSL-4 match the danger of the organism, and containment uses physical measures (safety cabinets, filtered air) and biological measures (weakened hosts that cannot survive outside). The Cartagena Protocol on Biosafety (2000, in force 2003) governs transboundary movement of living modified organisms using advance informed agreement and the precautionary approach. In India, GM organisms are regulated under the Environment (Protection) Act 1986 and the 1989 Rules, with the Genetic Engineering Appraisal Committee (GEAC) approving release and the Review Committee on Genetic Manipulation (RCGM) under the DBT overseeing research. Ethical issues include safety, consent, equity and cost, germline editing, designer babies, patents on life, labelling of GM food and environmental risks such as gene flow.",
  why: "Gene therapy can cure inherited disease, and strict biosafety and ethical rules make sure that genetic engineering protects people and the environment.",
  history: [
    {"year":"1990","event":"First gene therapy trial for ADA-SCID is carried out at the US National Institutes of Health."},
    {"year":"2000","event":"Cartagena Protocol on Biosafety adopted (in force 2003)."},
    {"year":"2017","event":"FDA approves the first CAR-T therapy (tisagenlecleucel) and the first in vivo gene therapy for an inherited disease (voretigene for RPE65 retinal disease)."},
  ],
  now: "CRISPR-based therapies, AAV products and CAR-T cells are approved or in trials, and committees keep revising the rules for editing.",
  how: [
    "Choose the target disease, the gene and the right cell type.",
    "Pack the gene in a vector (retrovirus, lentivirus, adenovirus, AAV or lipid nanoparticle).",
    "Ex vivo: collect patient cells, transduce them, test them and infuse them back; in vivo: inject the vector into the tissue or blood.",
    "Monitor the patient for gene expression, immune reaction and insertional mutagenesis.",
    "For any GM organism, review by the institutional biosafety committee, then RCGM and GEAC in India, before trial or release.",
  ],
  production: [
    {"title":"ADA-SCID","text":"Gene-corrected T cells or stem cells restore adenosine deaminase and immunity, and corrected stem cell treatment is now very successful."},
    {"title":"CAR-T therapy","text":"T cells with a CD19 chimeric antigen receptor kill leukaemia cells; it is an ex vivo, somatic therapy."},
    {"title":"CRISPR and AAV therapies","text":"Exa-cel edits blood stem cells to raise fetal haemoglobin in sickle cell disease and thalassaemia, and AAV products treat retinal disease and spinal muscular atrophy."},
  ],
  keyPoints: [
    "Ex vivo: cells modified outside the body and returned; in vivo: vector given directly into the patient.",
    "Somatic therapy is not inherited and is accepted; germline editing is inherited and is banned or restricted in most countries.",
    "Vectors: retrovirus and lentivirus integrate; adenovirus is transient and immunogenic; AAV is mostly non-integrating.",
    "Biosafety levels 1 to 4: BSL-1 harmless, BSL-2 moderate (Staphylococcus), BSL-3 serious airborne (Mycobacterium tuberculosis), BSL-4 deadly (Ebola).",
    "Cartagena Protocol: living modified organisms, advance informed agreement, precaution; India: EPA 1986, GEAC, RCGM, DBT.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Ex vivo route", '#3B82F6', "Cells treated outside the body.", "Collect, transduce, check, infuse.", "ADA-SCID T cells; CAR-T.", "Easier to control."),
      node('n1', 50, 74, 220, 40, "In vivo route", '#EF4444', "Vector goes into the patient.", "Inject into the tissue, blood or retina.", "AAV for retinal disease.", "Immune reaction risk."),
      node('n2', 50, 138, 220, 40, "Viral vectors", '#F59E0B', "Efficient gene carriers.", "Retro and lenti integrate, AAV mostly does not.", "Lentivirus in CAR-T.", "Compare their features."),
      node('n3', 50, 202, 220, 40, "Biosafety levels", '#10B981', "Risk based containment.", "BSL-1 to BSL-4 with cabinets and filters.", "BSL-3 for tuberculosis.", "Match level to organism."),
      node('n4', 50, 266, 220, 40, "Regulation", '#8B5CF6', "Legal control of GMOs.", "Cartagena Protocol and Indian GEAC and RCGM.", "Bt cotton approval.", "Know full forms."),
      node('n5', 50, 330, 220, 40, "Ethics", '#3B82F6', "Moral questions.", "Consent, equity, germline limits, patents.", "2018 germline edited babies controversy.", "Give both benefit and risk."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Ex vivo route", text: "Cells treated outside the body. Collect, transduce, check, infuse.", highlight: ['n0'] },
      { title: "In vivo route", text: "Vector goes into the patient. Inject into the tissue, blood or retina.", highlight: ['n1'] },
      { title: "Viral vectors", text: "Efficient gene carriers. Retro and lenti integrate, AAV mostly does not.", highlight: ['n2'] },
      { title: "Biosafety levels", text: "Risk based containment. BSL-1 to BSL-4 with cabinets and filters.", highlight: ['n3'] },
      { title: "Regulation", text: "Legal control of GMOs. Cartagena Protocol and Indian GEAC and RCGM.", highlight: ['n4'] },
      { title: "Ethics", text: "Moral questions. Consent, equity, germline limits, patents.", highlight: ['n5'] },
    ],
  },
};
