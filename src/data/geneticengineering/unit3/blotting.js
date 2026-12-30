import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-blotting",
  title: "Southern, Northern and Western Blotting",
  summary: "Transferring separated molecules to a membrane and detecting one with a probe.",
  what: "Blotting finds one particular molecule among thousands separated on a gel. After electrophoresis the molecules are moved onto a membrane, which keeps their pattern, and then a labelled probe or antibody is used to find the target. Southern blotting detects a specific DNA sequence and was invented by Edwin Southern in 1975. Northern blotting detects RNA and shows its size and amount. Western blotting detects a protein with an antibody. The membrane is usually nitrocellulose or nylon (nylon is stronger and can be reused; for proteins PVDF is also used). Transfer is by capillary action (a stack of paper towels draws buffer upward through the gel), by vacuum, or for proteins by electroblotting. A probe is a short labelled DNA or RNA that is complementary to the target and binds by hybridisation. Labels include radioactive 32P, biotin, digoxigenin and fluorescent dyes. Conditions of washing decide the stringency: high temperature and low salt keep only perfect matches.",
  why: "Blots confirm that a gene, its transcript or its protein is present and give its size.",
  history: [
    {"year":"1975","event":"Edwin Southern describes DNA transfer to a membrane and hybridisation."},
    {"year":"1977","event":"Alwine, Kemp and Stark develop the Northern blot for RNA."},
    {"year":"1979","event":"Towbin, Staehelin and Gordon describe protein transfer; Burnette names it Western blotting in 1981."},
  ],
  now: "Southern blots are mostly replaced by PCR and sequencing, while Western blots remain a daily tool for protein work.",
  how: [
    "Southern: cut DNA with restriction enzymes, run on agarose gel, treat with HCl to nick large fragments, then denature with NaOH to make single strands and neutralise.",
    "Transfer the DNA to a nitrocellulose or nylon membrane by capillary action with SSC buffer, then fix it by baking at 80 degrees C or UV crosslinking.",
    "Block the membrane with unrelated DNA, add the labelled single-strand probe and hybridise, then wash at suitable stringency.",
    "Detect the probe by autoradiography (X-ray film) for 32P or by colour or light for biotin and digoxigenin labels. A band shows where the target is.",
    "Northern: run RNA on a denaturing formaldehyde gel (no alkali, which would break RNA), transfer, hybridise to a probe. The band size gives transcript length and its intensity shows expression level.",
    "Western: separate proteins by SDS-PAGE, electroblot to PVDF or nitrocellulose, block with milk or BSA, add primary antibody then enzyme-linked secondary antibody (HRP or AP) and add a substrate to give light or colour.",
  ],
  production: [
    {"title":"Gene analysis","text":"Southern blot shows copy number, gene rearrangements and restriction maps."},
    {"title":"Expression studies","text":"Northern blot shows when and where a gene is transcribed."},
    {"title":"Diagnosis","text":"Western blot confirms HIV infection after a positive screening test."},
  ],
  keyPoints: [
    "Southern = DNA, Northern = RNA, Western = protein, named by a pun on Southern's name.",
    "Southern needs denaturation of DNA so that the probe can hybridise; Northern does not use NaOH.",
    "Probe is complementary and labelled; Western uses an antibody instead of a probe.",
    "Nylon binds nucleic acids more strongly and can be stripped and reprobed.",
    "Stringency is raised by high temperature and low salt.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Southern blot", '#3B82F6', "Detects a DNA sequence.", "Digest, gel, denature, transfer, DNA probe.", "Gene in a transgenic plant.", "Named after Edwin Southern."),
      node('n1', 170, 20, 130, 60, "Northern blot", '#EF4444', "Detects RNA.", "Denaturing gel, transfer, DNA or RNA probe.", "mRNA size and amount.", "Do not use NaOH."),
      node('n2', 20, 110, 130, 60, "Western blot", '#F59E0B', "Detects a protein.", "SDS-PAGE, transfer, antibody.", "Cloned protein.", "Probe is an antibody."),
      node('n3', 170, 110, 130, 60, "Membrane", '#10B981', "Holds the pattern.", "Nitrocellulose, nylon or PVDF.", "Nylon is reusable.", "Know which for protein."),
      node('n4', 20, 200, 130, 60, "Probe and detection", '#8B5CF6', "Labelled complementary strand.", "Hybridise, wash, then detect label.", "32P, biotin or digoxigenin.", "Wash decides stringency."),
    ],
    edges: [],
    steps: [
      { title: "Southern blot", text: "Detects a DNA sequence. Digest, gel, denature, transfer, DNA probe.", highlight: ['n0'] },
      { title: "Northern blot", text: "Detects RNA. Denaturing gel, transfer, DNA or RNA probe.", highlight: ['n1'] },
      { title: "Western blot", text: "Detects a protein. SDS-PAGE, transfer, antibody.", highlight: ['n2'] },
      { title: "Membrane", text: "Holds the pattern. Nitrocellulose, nylon or PVDF.", highlight: ['n3'] },
      { title: "Probe and detection", text: "Labelled complementary strand. Hybridise, wash, then detect label.", highlight: ['n4'] },
    ],
  },
};
