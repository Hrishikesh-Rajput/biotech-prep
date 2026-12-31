import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-quality-gmp",
  title: "Quality: GMP, GLP, Validation, QA/QC and ISO",
  summary: "Systems that make sure products are safe, consistent and traceable.",
  what: "Quality in the industry means a product that is safe, effective and the same every batch. Good Manufacturing Practice (GMP) is the set of rules for making medicines, vaccines and foods; the World Health Organization published GMP guidelines, and in India GMP for drugs is in Schedule M of the Drugs and Cosmetics Rules, 1945 (inspected by CDSCO and state authorities). Current GMP (cGMP) means that up-to-date methods must be used. GMP covers premises and cleanrooms (air grades A to D, with grade A the cleanest for filling), trained people, equipment, materials, written procedures (SOPs), records, cleaning, complaints and recalls. Good Laboratory Practice (GLP) governs non-clinical safety studies in animals and labs so that data are reliable and traceable (OECD principles); Good Clinical Practice (GCP) governs human trials. Validation is documented proof that a process or equipment consistently does what it should: installation qualification (IQ), operational qualification (OQ) and performance qualification (PQ). Quality assurance (QA) is the overall system and prevention (audits, document control, approving batch release, change control, deviations, CAPA), while quality control (QC) is testing of raw materials, in-process samples and finished product against specifications. ISO is the International Organization for Standardization: ISO 9001 is quality management, ISO 14001 environmental management, ISO 13485 medical devices, ISO 17025 competence of testing and calibration laboratories and ISO 22000 food safety. Certification is by audit of an accredited body and is valid for a fixed period. Regulators include CDSCO and DCGI (India), US FDA, EMA (Europe) and WHO prequalification for vaccines.",
  why: "A single contaminated or mislabelled batch can harm patients, so quality systems are a legal condition for selling any bioproduct.",
  history: [
    {"year":"1963","event":"The United States issues its first GMP regulations for drugs, after the thalidomide disaster."},
    {"year":"1978","event":"US GLP regulations are issued after data faults were found in safety testing labs."},
    {"year":"1987","event":"ISO 9001 is first published as an international quality management standard."},
  ],
  now: "Companies use quality by design, electronic batch records and data integrity audits, and India has revised Schedule M to match WHO GMP.",
  how: [
    "Write SOPs for every operation and train staff; keep clean, controlled premises with trained personnel.",
    "Validate equipment and process: IQ checks installation, OQ checks it works over its operating range, PQ checks it works with the real product.",
    "Test incoming materials, in-process samples and final product in QC; record every result in a batch record.",
    "QA reviews the batch record, deviations and test results, and only then releases the batch.",
    "Handle deviations and complaints by investigation, corrective and preventive action (CAPA), and change control; audit regularly and keep the ISO certificate.",
  ],
  production: [
    {"title":"Vaccine and insulin release","text":"Each lot is tested for identity, potency, sterility and endotoxin before QA releases it."},
    {"title":"Preclinical studies","text":"GLP toxicology data are accepted by regulators for approval of a new biologic."},
    {"title":"Certification for export","text":"ISO and GMP certificates and WHO prequalification let Indian companies sell abroad."},
  ],
  keyPoints: [
    "GMP: premises, people, equipment, materials, SOPs, records; Schedule M is the Indian GMP.",
    "GLP = non-clinical safety studies; GCP = human trials.",
    "Validation = IQ (installed correctly), OQ (operates correctly), PQ (performs with product).",
    "QA is system and release; QC is testing of samples.",
    "ISO 9001 quality, 14001 environment, 13485 devices, 17025 labs, 22000 food.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "GMP", '#3B82F6', "Rules for making products.", "SOPs, clean rooms, records.", "Schedule M.", "Expand GMP."),
      node('n1', 170, 20, 130, 60, "GLP", '#EF4444', "Rules for safety studies.", "Protocols, archiving.", "Toxicology.", "Not for clinical."),
      node('n2', 20, 110, 130, 60, "Validation", '#F59E0B', "Documented proof.", "IQ, then OQ, then PQ.", "Autoclave.", "Explain each."),
      node('n3', 170, 110, 130, 60, "QA", '#10B981', "System, prevention.", "Audit, CAPA, release.", "Batch release.", "Contrast with QC."),
      node('n4', 20, 200, 130, 60, "QC", '#8B5CF6', "Testing.", "Sample and assay.", "Sterility test.", "Give examples."),
      node('n5', 170, 200, 130, 60, "ISO", '#3B82F6', "Standards.", "Audit and certificate.", "ISO 9001.", "Match number to scope."),
    ],
    edges: [],
    steps: [
      { title: "GMP", text: "Rules for making products. SOPs, clean rooms, records.", highlight: ['n0'] },
      { title: "GLP", text: "Rules for safety studies. Protocols, archiving.", highlight: ['n1'] },
      { title: "Validation", text: "Documented proof. IQ, then OQ, then PQ.", highlight: ['n2'] },
      { title: "QA", text: "System, prevention. Audit, CAPA, release.", highlight: ['n3'] },
      { title: "QC", text: "Testing. Sample and assay.", highlight: ['n4'] },
      { title: "ISO", text: "Standards. Audit and certificate.", highlight: ['n5'] },
    ],
  },
};
