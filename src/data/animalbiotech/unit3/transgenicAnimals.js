import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-transgenic-animals",
  title: "Transgenic Animals: Pronuclear Microinjection, ES-Cell Method and Knock-out Mice",
  summary: "How animals with added or deleted genes are made and bred.",
  what: "A transgenic animal carries a foreign gene (transgene) in its germline, so it is passed to the next generation; the word transgenic was used by Gordon and Ruddle in 1981. In pronuclear microinjection, fertilised eggs are collected from superovulated donors and a few hundred copies of the DNA construct are injected into the male pronucleus; surviving embryos are transferred to a pseudopregnant foster mother, and pups are screened by PCR or Southern blot. Integration is random, usually in one site as a head-to-tail array, and only a few percent of injected embryos give transgenic founders, so the method suits adding genes (gain of function) rather than precise changes. The ES-cell method uses embryonic stem cells from the inner cell mass of a blastocyst (Evans and Kaufman, Martin, 1981). A targeting vector with homology arms is put into ES cells by electroporation, and homologous recombination replaces the target gene, for example with a neo cassette. Positive-negative selection is used: neo (G418) selects cells that took up DNA and the HSV-tk gene (ganciclovir) kills cells where the vector integrated randomly. Selected ES cells (often from 129 strain mice, agouti) are injected into a blastocyst of another strain (C57BL/6, black), which is implanted in a foster mother. The chimeric pups have patchy coats; chimeras are bred, and agouti offspring show germline transmission. Heterozygotes are crossed to give homozygous knock-out mice in which the gene is absent. Conditional knock-outs use the Cre-lox system so a gene is removed only in a chosen tissue or time, because some knock-outs are lethal in the embryo. Knock-out mice reveal gene function and model human diseases.",
  why: "Knock-out and transgenic mice show what genes do and give disease models for testing drugs.",
  history: [
    {"year":"1980","event":"Gordon and Ruddle inject DNA into mouse pronuclei and obtain mice that carry it."},
    {"year":"1987","event":"Thomas and Capecchi show gene targeting by homologous recombination in mouse ES cells."},
    {"year":"2007","event":"Capecchi, Evans and Smithies receive the Nobel Prize for gene targeting in mice."},
  ],
  now: "Mouse knock-out collections and CRISPR-made mutants are used worldwide to study disease genes.",
  how: [
    "Pronuclear method: inject the gene construct into the male pronucleus of a fertilised egg.",
    "Transfer the embryos into a pseudopregnant foster mother and screen the pups by PCR or Southern blot.",
    "ES method: electroporate the targeting vector into ES cells and select with G418 and ganciclovir.",
    "Inject the selected ES cells into a host blastocyst and implant it in a foster mother.",
    "Breed the chimeric pups; agouti coat colour in the offspring shows germline transmission.",
    "Cross heterozygotes (about 25 percent of the pups are homozygous) to get the knock-out mouse.",
  ],
  production: [
    {"title":"Disease models","text":"Knock-out mice such as the CFTR knock-out mouse model cystic fibrosis and p53 knock-out mice model cancer."},
    {"title":"Gene function","text":"Removing a gene and watching the phenotype shows its role in development, immunity or metabolism."},
    {"title":"Conditional and humanised mice","text":"Cre-lox mice delete a gene in one tissue; mice with human genes help test drugs and antibodies."},
  ],
  keyPoints: [
    "Pronuclear microinjection: DNA into male pronucleus, random integration, low efficiency, gain-of-function.",
    "ES-cell method: homologous recombination, neo and tk selection, chimera, germline transmission.",
    "Knock-out: both copies of a gene inactivated; knock-in: a new sequence put at a chosen locus.",
    "129 strain ES cells (agouti) injected into C57BL/6 (black) blastocysts allow coat colour tracking.",
    "Cre-lox gives conditional knock-outs when a full knock-out is lethal.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Gene construct", '#3B82F6', "Gene with promoter and poly-A signal.", "Cut from the vector, purified and diluted.", "Metallothionein promoter plus growth hormone gene.", "Linear DNA integrates better."),
      node('n1', 50, 74, 220, 40, "Microinjection", '#EF4444', "DNA goes into the male pronucleus.", "Holding pipette steadies the egg, fine needle injects.", "Mouse zygote.", "Name the pronucleus."),
      node('n2', 50, 138, 220, 40, "Foster mother", '#F59E0B', "Embryos grow in a pseudopregnant female.", "Mate female with a vasectomised male, then transfer embryos.", "Mouse oviduct transfer.", "Pseudopregnant is a key term."),
      node('n3', 50, 202, 220, 40, "ES cell targeting", '#10B981', "Gene replaced by recombination.", "Homology arms, neo and tk selection.", "Knock-out of a tumour suppressor.", "Positive-negative selection."),
      node('n4', 50, 266, 220, 40, "Chimera", '#8B5CF6', "Mouse made of two cell types.", "ES cells injected into a blastocyst.", "Black and agouti patches.", "Chimera is not yet transgenic line."),
      node('n5', 50, 330, 220, 40, "Germline transmission", '#3B82F6', "Gene passes through gametes.", "Breed chimera and check offspring.", "Agouti pups carry the knock-out.", "Cross heterozygotes for homozygotes."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Gene construct", text: "Gene with promoter and poly-A signal. Cut from the vector, purified and diluted.", highlight: ['n0'] },
      { title: "Microinjection", text: "DNA goes into the male pronucleus. Holding pipette steadies the egg, fine needle injects.", highlight: ['n1'] },
      { title: "Foster mother", text: "Embryos grow in a pseudopregnant female. Mate female with a vasectomised male, then transfer embryos.", highlight: ['n2'] },
      { title: "ES cell targeting", text: "Gene replaced by recombination. Homology arms, neo and tk selection.", highlight: ['n3'] },
      { title: "Chimera", text: "Mouse made of two cell types. ES cells injected into a blastocyst.", highlight: ['n4'] },
      { title: "Germline transmission", text: "Gene passes through gametes. Breed chimera and check offspring.", highlight: ['n5'] },
    ],
  },
};
