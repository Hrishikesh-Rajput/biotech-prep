import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-screening",
  title: "Screening and Selection of Recombinant Clones",
  summary: "Finding the clone that carries the right gene.",
  what: "After cloning or library making, the right clone must be found among thousands. Selection allows only wanted cells to grow, for example antibiotic selection of cells with a plasmid. Screening checks many clones to find the correct one. In colony hybridization (Grunstein and Hogness 1975) colonies are lifted onto a nitrocellulose or nylon membrane, lysed, the DNA is denatured and fixed, then a labelled single-stranded probe is added; bound probe shows on autoradiography or a colour signal and is matched back to the master plate. Plaque hybridization (Benton and Davis 1977) does the same with phage plaques. The probe may be a labelled cDNA, an oligonucleotide designed from protein sequence, or a gene from another species. Expression libraries, such as lambda gt11 (Young and Davis 1983), are screened with an antibody: the clone makes the protein, the filter binds it, and a labelled secondary antibody shows the spot. Insertional inactivation means that an insert breaks a marker gene, for example lacZ alpha (white colonies) or an antibiotic gene such as tet in pBR322, so recombinants are found by replica plating on two plates. Positive selection systems make only recombinants grow, for example when the insert disrupts a lethal gene such as ccdB or sacB. Negative selection kills cells that still carry the unwanted marker. PCR of colonies and restriction digests confirm the final clone.",
  why: "A library has thousands of clones, so a quick and reliable screen saves time and cost.",
  history: [
    {"year":"1975","event":"Grunstein and Hogness describe colony hybridization."},
    {"year":"1977","event":"Benton and Davis develop plaque hybridization."},
    {"year":"1983","event":"Young and Davis screen the lambda gt11 expression library with antibodies."},
  ],
  now: "PCR colony screening and automated colony pickers are common.",
  how: [
    "Grow clones on a master plate and press a nitrocellulose or nylon membrane on it to take a replica.",
    "Lyse the colonies on the membrane, denature DNA with alkali and fix it by baking or UV.",
    "Add a labelled probe (radioactive, or digoxigenin or biotin) under conditions that allow hybridization, then wash off unbound probe.",
    "Detect the label by autoradiography or colour, and match positive spots to the master plate.",
    "For an expression library, probe the filter with a primary antibody and a labelled secondary antibody instead.",
    "Pick the clone and confirm it by PCR, restriction digest and sequencing.",
  ],
  production: [
    {"title":"Gene isolation","text":"A cDNA probe picks the matching genomic clone from a library."},
    {"title":"Protein-based cloning","text":"Antibody screening finds genes for which only the protein is known."},
    {"title":"Routine cloning","text":"Blue-white screening and colony PCR check inserts quickly."},
  ],
  keyPoints: [
    "Selection allows only desired cells to grow; screening examines all and identifies the desired ones.",
    "Colony hybridization uses a labelled DNA probe; expression libraries use antibodies.",
    "Insertional inactivation of lacZ alpha, tet or cat marks recombinants.",
    "Positive selection means only recombinants survive, for example ccdB or sacB.",
    "Replica plating compares growth on two media, such as ampicillin and tetracycline.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Selection", '#3B82F6', "Only wanted cells survive.", "Antibiotic in the medium.", "AmpR plasmid host.", "Do not confuse with screening."),
      node('n1', 50, 74, 220, 40, "Colony hybridization", '#EF4444', "DNA probe finds colonies.", "Replica, lyse, denature, hybridize.", "Grunstein-Hogness 1975.", "Draw the filter and master plate."),
      node('n2', 50, 138, 220, 40, "Plaque hybridization", '#F59E0B', "Same for phage plaques.", "Plaque lift onto membrane.", "Benton-Davis 1977.", "Used with lambda libraries."),
      node('n3', 50, 202, 220, 40, "Antibody screening", '#10B981', "Finds the protein made.", "Primary and labelled secondary antibody.", "Lambda gt11 library.", "Needs expression of the insert."),
      node('n4', 50, 266, 220, 40, "Insertional inactivation", '#8B5CF6', "Insert breaks a marker.", "Check loss of a phenotype.", "White colony or tetracycline sensitivity.", "Replica plate to compare."),
      node('n5', 50, 330, 220, 40, "Positive selection", '#3B82F6', "Only recombinants grow.", "Insert disrupts a lethal gene.", "ccdB or sacB.", "No need for a colour test."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Selection", text: "Only wanted cells survive. Antibiotic in the medium.", highlight: ['n0'] },
      { title: "Colony hybridization", text: "DNA probe finds colonies. Replica, lyse, denature, hybridize.", highlight: ['n1'] },
      { title: "Plaque hybridization", text: "Same for phage plaques. Plaque lift onto membrane.", highlight: ['n2'] },
      { title: "Antibody screening", text: "Finds the protein made. Primary and labelled secondary antibody.", highlight: ['n3'] },
      { title: "Insertional inactivation", text: "Insert breaks a marker. Check loss of a phenotype.", highlight: ['n4'] },
      { title: "Positive selection", text: "Only recombinants grow. Insert disrupts a lethal gene.", highlight: ['n5'] },
    ],
  },
};
