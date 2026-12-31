import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-pharmacogenomics",
  title: "Pharmacogenomics, Personalised Medicine and Biomarkers",
  summary: "How a person's genes change drug response, and how biomarkers guide the choice of treatment.",
  what: "Pharmacogenomics studies how variants across the genome change the way a person responds to a drug, covering metabolism, transport, targets and side effects. Pharmacogenetics is the older term for the effect of single genes. Many drugs are broken down by cytochrome P450 enzymes, and gene variants make people poor, intermediate, normal or ultrarapid metabolisers. CYP2D6 converts the prodrug codeine into morphine, so ultrarapid metabolisers risk morphine toxicity and poor metabolisers get no pain relief; CYP2D6 also activates tamoxifen to endoxifen. CYP2C19 activates the prodrug clopidogrel, so poor metabolisers get less antiplatelet effect and a higher risk of clot events. TPMT inactivates thiopurines such as azathioprine and 6-mercaptopurine, and people with low TPMT activity develop severe bone marrow suppression unless the dose is reduced. HLA-B*57:01 carriers can have a serious hypersensitivity reaction to the HIV drug abacavir, so patients are screened before treatment, and HLA-B*15:02 is linked to carbamazepine skin reactions in some Asian groups. A biomarker is a measurable indicator of a biological state. A diagnostic biomarker detects disease, a prognostic one predicts outcome, a predictive one predicts response to a drug, and a pharmacodynamic one shows the drug effect. A companion diagnostic is a test required to use a drug, such as HER2 testing before trastuzumab. Personalised (precision) medicine uses this information to select the drug and dose for each patient.",
  why: "It reduces side effects and failed treatments by matching the drug and dose to the patient's genotype and disease biology.",
  history: [
    {"year":"1959","event":"Friedrich Vogel coins the term pharmacogenetics."},
    {"year":"1998","event":"Trastuzumab is approved with HER2 testing, an early companion diagnostic."},
    {"year":"2008","event":"The PREDICT-1 trial shows that HLA-B*57:01 screening prevents abacavir hypersensitivity."},
  ],
  now: "Guidelines from CPIC and the database PharmGKB tell doctors how to change a dose for a given genotype, and preemptive panel testing is entering hospitals.",
  how: [
    "Collect a blood or saliva sample and genotype the gene by PCR, array or sequencing.",
    "Convert the genotype to a diplotype and then to a phenotype, using the activity score of each allele, for example CYP2D6 poor, intermediate, normal or ultrarapid metabolizer.",
    "Look up the guideline (CPIC or PharmGKB) for that drug and phenotype.",
    "Choose another drug or change the dose; for a prodrug a poor metaboliser needs an alternative, for an active drug a poor metaboliser needs a lower dose.",
    "Monitor the patient and the biomarker, and record the result in the health record for later prescriptions.",
  ],
  production: [
    {"title":"Cancer therapy","text":"HER2 positive breast cancer gets trastuzumab, EGFR mutated lung cancer gets EGFR inhibitors and BRCA mutated tumours respond to PARP inhibitors."},
    {"title":"Safe prescribing","text":"TPMT testing guides thiopurine dosing, HLA-B*57:01 testing prevents abacavir reactions, and CYP2C19 genotype guides clopidogrel use."},
    {"title":"Warfarin dosing","text":"CYP2C9 and VKORC1 variants explain much of the dose difference between patients."},
  ],
  keyPoints: [
    "Poor, intermediate, normal and ultrarapid metaboliser are the four usual phenotypes of a drug-metabolising gene.",
    "CYP2D6: codeine to morphine and tamoxifen to endoxifen; CYP2C19: clopidogrel activation; TPMT: thiopurine toxicity; HLA-B*57:01: abacavir hypersensitivity.",
    "Biomarker types: diagnostic, prognostic, predictive, pharmacodynamic; a companion diagnostic is needed to prescribe the drug.",
    "A prodrug needs activation, so a poor metaboliser gets no effect; an active drug cleared slowly in a poor metaboliser builds up and causes toxicity.",
    "PharmGKB and CPIC give genotype-based dosing guidelines.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Patient sample", '#3B82F6', "Blood or saliva.", "Extract DNA.", "Cheek swab.", "Start of the flow."),
      node('n1', 50, 74, 220, 40, "Genotyping", '#EF4444', "Find the gene variant.", "PCR, array or sequencing.", "CYP2D6 alleles.", "Name the gene and method."),
      node('n2', 50, 138, 220, 40, "Phenotype call", '#F59E0B', "Genotype to metaboliser class.", "Activity score.", "Poor metaboliser.", "Four classes."),
      node('n3', 50, 202, 220, 40, "Guideline", '#10B981', "Drug and dose advice.", "CPIC, PharmGKB.", "Lower TPMT dose.", "Know one gene drug pair."),
      node('n4', 50, 266, 220, 40, "Treatment", '#8B5CF6', "Drug or dose chosen.", "Alternative drug or adjusted dose.", "Avoid abacavir if HLA-B*57:01.", "Personalised medicine."),
      node('n5', 50, 330, 220, 40, "Monitoring", '#3B82F6', "Check response.", "Biomarker and side effects.", "Blood count on thiopurine.", "Close the loop."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Patient sample", text: "Blood or saliva. Extract DNA.", highlight: ['n0'] },
      { title: "Genotyping", text: "Find the gene variant. PCR, array or sequencing.", highlight: ['n1'] },
      { title: "Phenotype call", text: "Genotype to metaboliser class. Activity score.", highlight: ['n2'] },
      { title: "Guideline", text: "Drug and dose advice. CPIC, PharmGKB.", highlight: ['n3'] },
      { title: "Treatment", text: "Drug or dose chosen. Alternative drug or adjusted dose.", highlight: ['n4'] },
      { title: "Monitoring", text: "Check response. Biomarker and side effects.", highlight: ['n5'] },
    ],
  },
};
