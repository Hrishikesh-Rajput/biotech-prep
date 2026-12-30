import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-gene-transfer",
  title: "Transformation, Conjugation and Transduction",
  summary: "How bacteria swap DNA without sexual reproduction.",
  what: "Bacteria divide by binary fission, so they use horizontal gene transfer to exchange DNA with other cells. In transformation a competent cell takes up free DNA from its surroundings, as shown by Griffith in 1928 and by Avery, MacLeod and McCarty in 1944, who proved the transforming principle is DNA because only DNase destroys it. In conjugation a donor cell passes DNA through an F pilus to a recipient: an F plus cell transfers only the F plasmid, an Hfr cell has F integrated and transfers chromosomal genes in a fixed order, and an F prime cell carries host genes and makes the recipient a partial diploid. Interrupted mating (Wollman and Jacob) uses the time each marker enters the recipient to map genes in minutes, and the E. coli map is a circle of about 100 minutes. In transduction a bacteriophage carries bacterial DNA: generalized transduction by P1 or P22 packages random host DNA by mistake, while specialized transduction by lambda carries only gal or bio genes after imprecise excision. DNase blocks transformation but not conjugation or transduction, because that DNA is protected inside cells or phage heads.",
  why: "Gene transfer spreads antibiotic resistance and toxin genes and is the basis of bacterial gene mapping.",
  history: [
    {"year":"1928","event":"Griffith shows that a transforming substance passes from dead S pneumococci to live R cells."},
    {"year":"1946","event":"Lederberg and Tatum discover conjugation in E. coli."},
    {"year":"1952","event":"Zinder and Lederberg discover transduction in Salmonella with phage P22."},
  ],
  now: "Multi-drug resistance plasmids spreading by conjugation are a major hospital problem.",
  how: [
    "Transformation: competent cell binds double-stranded DNA, degrades one strand, takes in the other and RecA integrates it into the chromosome.",
    "Competence is natural (quorum signal in S. pneumoniae) or artificial (CaCl2 with heat shock at about 42 C, or electroporation).",
    "F plus x F minus: pilus contact, relaxase nicks one strand at oriT, the strand enters 5 prime end first and the recipient becomes F plus.",
    "Hfr x F minus: the chromosome enters from oriT in a fixed order; the bridge usually breaks, so the recipient stays F minus but may become recombinant.",
    "Interrupted mating: break the pairs with a blender at timed intervals; time of first entry of a marker gives its distance in minutes. Example: thr at 8 min and lac at 18 min means they are 18 minus 8 = 10 minutes apart.",
    "Transduction: phage packages host DNA (generalized, headful) or takes gal or bio with it on faulty excision (specialized); the particle injects this DNA into a new cell.",
  ],
  production: [
    {"title":"Cloning","text":"Plasmids are put into E. coli by CaCl2 heat shock or electroporation and selected on antibiotic plates."},
    {"title":"Gene mapping","text":"Hfr interrupted mating gives gene order in minutes; P1 cotransduction maps closely linked genes."},
    {"title":"Resistance spread","text":"R plasmids move by conjugation and phages carry toxin genes such as diphtheria toxin."},
  ],
  keyPoints: [
    "Transformation: naked DNA, needs competence, destroyed by DNase; Griffith 1928, Avery 1944.",
    "Conjugation: needs live cell contact via F pilus; F plus moves F only, Hfr moves chromosome, F prime gives a merodiploid.",
    "Interrupted mating gives gene order and map distance in minutes; E. coli map is about 100 minutes and circular.",
    "Generalized transduction (P1, P22): any gene, packaging error; specialized (lambda): only gal and bio, imprecise excision.",
    "Lysogenic conversion (phage toxin genes) differs from transduction of host genes.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Transformation", '#3B82F6', "Uptake of free DNA.", "Competent cell, RecA integrates.", "Griffith; Avery.", "Blocked by DNase."),
      node('n1', 170, 20, 130, 60, "F plus cell", '#EF4444', "F plasmid free.", "Pilus; transfers F only.", "F plus x F minus.", "Recipient becomes F plus."),
      node('n2', 20, 110, 130, 60, "Hfr cell", '#F59E0B', "F inside chromosome.", "Transfers genes from oriT.", "Interrupted mating.", "Recipient stays F minus."),
      node('n3', 170, 110, 130, 60, "F prime cell", '#10B981', "F carrying host genes.", "Imprecise F excision.", "F prime lac.", "Partial diploid."),
      node('n4', 20, 200, 130, 60, "Generalized", '#8B5CF6', "Any host gene.", "Headful packaging mistake.", "P1, P22.", "No lysogeny."),
      node('n5', 170, 200, 130, 60, "Specialized", '#3B82F6', "Genes beside prophage.", "Imprecise lambda excision.", "Lambda dgal, dbio.", "Hybrid DNA."),
    ],
    edges: [],
    steps: [
      { title: "Transformation", text: "Uptake of free DNA. Competent cell, RecA integrates.", highlight: ['n0'] },
      { title: "F plus cell", text: "F plasmid free. Pilus; transfers F only.", highlight: ['n1'] },
      { title: "Hfr cell", text: "F inside chromosome. Transfers genes from oriT.", highlight: ['n2'] },
      { title: "F prime cell", text: "F carrying host genes. Imprecise F excision.", highlight: ['n3'] },
      { title: "Generalized", text: "Any host gene. Headful packaging mistake.", highlight: ['n4'] },
      { title: "Specialized", text: "Genes beside prophage. Imprecise lambda excision.", highlight: ['n5'] },
    ],
  },
};
