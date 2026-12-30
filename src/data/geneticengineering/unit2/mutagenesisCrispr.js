import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-mutagenesis-crispr",
  title: "Site-Directed Mutagenesis and CRISPR-Cas9",
  summary: "Changing DNA at chosen sites.",
  what: "Site-directed mutagenesis makes a planned change in a cloned gene. A short synthetic oligonucleotide carries the desired mismatch (a point change, small insertion or deletion), is annealed to the template, and a polymerase extends it to copy the whole plasmid. The original methylated template is removed, for example by DpnI digestion in the QuikChange method, and the mutated plasmid is transformed. It is used to study which amino acid matters, make better enzymes, or change a protein stability. CRISPR-Cas9 edits the genome itself. In bacteria CRISPR is an adaptive immune system that stores spacers of viral DNA. In the engineered tool a single guide RNA (sgRNA, a fusion of crRNA and tracrRNA) has a 20-nucleotide guide that pairs with the DNA target. Cas9 from Streptococcus pyogenes only cuts when the target is followed by a PAM, 5'-NGG-3', next to the protospacer. Cas9 makes a double-strand break (DSB) about 3 bp upstream of the PAM with its HNH and RuvC nuclease domains. The cell repairs the break in two ways. Non-homologous end joining (NHEJ) is fast and error prone, adding or deleting bases (indels) that often knock out the gene. Homology-directed repair (HDR) uses a donor template with homology arms to make a precise change or insertion, and works mainly in dividing cells. Off-target cutting is a concern, and high-fidelity Cas9, base editors and prime editors reduce it.",
  why: "Mutagenesis tests gene function and CRISPR can correct disease-causing mutations in cells.",
  history: [
    {"year":"1978","event":"Hutchison, Smith and co-workers make oligonucleotide-directed mutations in phage phi X174; Michael Smith shares the 1993 Nobel Prize."},
    {"year":"2012","event":"Jinek, Chylinski, Doudna and Charpentier show that Cas9 is an RNA-guided DNA nuclease; they receive the 2020 Nobel Prize in Chemistry."},
    {"year":"2013","event":"Cong, Zhang and Church groups use CRISPR-Cas9 to edit human cells."},
  ],
  now: "The first CRISPR therapy, for sickle cell disease and beta thalassaemia, was approved in 2023 (Casgevy).",
  how: [
    "Site-directed mutagenesis: design primers with the mismatch in the middle, flanked by 10 to 15 matching bases on each side.",
    "Run PCR or primer extension around the plasmid with a high-fidelity polymerase to copy it with the change.",
    "Digest the parental template with DpnI (it cuts methylated DNA), transform E. coli and confirm the mutation by sequencing.",
    "CRISPR: design a 20 nt guide next to an NGG PAM, make sgRNA and Cas9 (as plasmid, mRNA or protein) and deliver to cells.",
    "Cas9-sgRNA binds the target and makes a double-strand break 3 bp upstream of the PAM.",
    "Repair by NHEJ gives indels and knockouts; HDR with a donor template gives precise edits; check by sequencing.",
  ],
  production: [
    {"title":"Protein engineering","text":"Single amino acid changes improve enzyme stability or activity."},
    {"title":"Gene knockout","text":"CRISPR with NHEJ disables genes in cells, plants and animals."},
    {"title":"Therapy and crops","text":"CRISPR corrects mutations in cells and makes disease-resistant plants."},
  ],
  keyPoints: [
    "PAM for SpCas9 is 5'-NGG-3'; the cut is about 3 bp upstream of it.",
    "sgRNA = crRNA plus tracrRNA; guide length is 20 nt.",
    "NHEJ is error prone and gives knockouts; HDR is precise and needs a template.",
    "Site-directed mutagenesis uses a mismatched primer; DpnI removes methylated template.",
    "Cas9 has two nuclease domains: HNH cuts the target strand and RuvC the other.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Mutagenic primer", '#3B82F6', "Carries the desired change.", "Anneals with a central mismatch.", "Point mutation by oligo.", "Note it is complementary except at the change."),
      node('n1', 50, 74, 220, 40, "Copy and select", '#EF4444', "Make a mutant plasmid.", "PCR then DpnI removes parent DNA.", "QuikChange method.", "Parental DNA is methylated."),
      node('n2', 50, 138, 220, 40, "Guide RNA", '#F59E0B', "Finds the target.", "20 nt guide pairs with DNA.", "sgRNA with Cas9.", "Needs a PAM beside it."),
      node('n3', 50, 202, 220, 40, "PAM and Cas9 cut", '#10B981', "Cas9 recognises NGG.", "Cas9 makes a blunt double-strand break.", "3 bp upstream of PAM.", "Name the two nuclease domains."),
      node('n4', 50, 266, 220, 40, "NHEJ repair", '#8B5CF6', "Joins ends quickly.", "Error prone, adds indels.", "Gene knockout.", "No template needed."),
      node('n5', 50, 330, 220, 40, "HDR repair", '#3B82F6', "Copies from a template.", "Donor DNA with homology arms.", "Precise correction or insertion.", "Mostly in S and G2 phase."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Mutagenic primer", text: "Carries the desired change. Anneals with a central mismatch.", highlight: ['n0'] },
      { title: "Copy and select", text: "Make a mutant plasmid. PCR then DpnI removes parent DNA.", highlight: ['n1'] },
      { title: "Guide RNA", text: "Finds the target. 20 nt guide pairs with DNA.", highlight: ['n2'] },
      { title: "PAM and Cas9 cut", text: "Cas9 recognises NGG. Cas9 makes a blunt double-strand break.", highlight: ['n3'] },
      { title: "NHEJ repair", text: "Joins ends quickly. Error prone, adds indels.", highlight: ['n4'] },
      { title: "HDR repair", text: "Copies from a template. Donor DNA with homology arms.", highlight: ['n5'] },
    ],
  },
};
