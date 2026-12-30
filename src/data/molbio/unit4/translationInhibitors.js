import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-translation-inhibitors",
  title: "Antibiotics that Block Translation",
  summary: "Drugs that stop protein synthesis.",
  what: "Translation inhibitors are substances that interfere with protein synthesis on ribosomes. Many useful antibiotics target the bacterial 70S ribosome and act much less on the human 80S ribosome. Different drugs stop different steps, such as tRNA entry, bond formation or movement. Mitochondrial ribosomes resemble bacterial ones, which explains some side effects.",
  why: "They are among the most important medicines and a key tool in cloning selection.",
  history: [
    {"year":"1943","event":"Streptomycin is discovered."},
    {"year":"1947","event":"Chloramphenicol is isolated."},
    {"year":"1948","event":"The first tetracycline is reported."},
    {"year":"1952","event":"Erythromycin is introduced."},
  ],
  now: "Antibiotic resistance is a major public health concern.",
  how: [
    "Streptomycin binds the 30S subunit and causes misreading.",
    "Tetracycline blocks tRNA entry to the A site.",
    "Chloramphenicol blocks peptide bond formation.",
    "Erythromycin blocks the exit tunnel.",
    "Puromycin mimics aminoacyl-tRNA and ends the chain early in all cells.",
  ],
  production: [
    {"title":"Infection treatment","text":"Chosen according to the organism and patient."},
    {"title":"Selection markers","text":"Resistance genes select transformed cells."},
    {"title":"Research","text":"Cycloheximide stops eukaryotic translation."},
  ],
  keyPoints: [
    "30S drugs: streptomycin, tetracycline.",
    "50S drugs: chloramphenicol, erythromycin.",
    "Never take antibiotics for viral infections.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Streptomycin", '#3B82F6', "30S drug.", "Causes misreading.", "Tuberculosis, with others.", "Aminoglycoside."),
      node('n1', 170, 20, 130, 60, "Tetracycline", '#EF4444', "30S drug.", "Blocks the A site.", "Selection marker.", "Stops tRNA binding."),
      node('n2', 20, 110, 130, 60, "Chloramphenicol", '#F59E0B', "50S drug.", "Blocks peptidyl transferase.", "Selection marker.", "Can affect mitochondria."),
      node('n3', 170, 110, 130, 60, "Erythromycin", '#10B981', "50S drug.", "Blocks the growing chain's exit.", "Macrolide.", "Used in some penicillin allergy."),
    ],
    edges: [],
    steps: [
      { title: "Streptomycin", text: "30S drug. Causes misreading.", highlight: ['n0'] },
      { title: "Tetracycline", text: "30S drug. Blocks the A site.", highlight: ['n1'] },
      { title: "Chloramphenicol", text: "50S drug. Blocks peptidyl transferase.", highlight: ['n2'] },
      { title: "Erythromycin", text: "50S drug. Blocks the growing chain's exit.", highlight: ['n3'] },
    ],
  },
};
