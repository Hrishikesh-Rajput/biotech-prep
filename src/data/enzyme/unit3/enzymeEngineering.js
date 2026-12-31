import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-enzyme-engineering",
  title: "Enzyme Engineering: Mutagenesis, Directed Evolution, Abzymes and Ribozymes",
  summary: "Changing enzymes by design or by evolution, and catalytic antibodies and RNA.",
  what: "Enzyme (protein) engineering changes the amino acid sequence of an enzyme to improve its stability, activity, specificity or tolerance to heat, solvent or pH. In site-directed mutagenesis a known residue is changed on purpose: a short oligonucleotide primer with the wanted mismatch is annealed to the gene on a plasmid, extended by DNA polymerase, and the new mutant gene is cloned and expressed. It is a rational design method that needs structure or mechanism knowledge, and was used to make an oxidation resistant subtilisin and to alter substrate specificity. Directed evolution mimics natural selection in the lab and needs no structural information: random mutations are made (error-prone PCR) or genes are mixed (DNA shuffling), a library of variants is built, a screen or selection picks the best, and the cycle is repeated. Protein engineering is the wider field that combines both, with computational design, and also adds disulphide bonds, changes surface charge, or fuses domains. Abzymes (catalytic antibodies) are antibodies raised against a stable transition state analogue of a reaction, so the binding site stabilises the real transition state and catalyses the reaction; their rates are usually modest. Ribozymes are RNA molecules with catalytic activity, such as the self-splicing group I intron of Tetrahymena, RNase P RNA and the hammerhead ribozyme, showing that not all catalysts are proteins. Together these topics show how enzymes can be tailored for industry and medicine.",
  why: "Natural enzymes seldom suit harsh industrial conditions, so engineering makes them stable, specific and efficient.",
  history: [
    {"year":"1978","event":"Michael Smith's oligonucleotide directed mutagenesis opens site-directed protein engineering; he shares the 1993 Nobel Prize in Chemistry."},
    {"year":"1986","event":"Lerner and Schultz independently report catalytic antibodies raised against transition state analogues."},
    {"year":"1993","event":"Frances Arnold applies directed evolution to subtilisin E to work in organic solvent; she shares the 2018 Nobel Prize in Chemistry."},
  ],
  now: "Evolved and designed enzymes are used in laundry, biofuels, drug synthesis such as sitagliptin, and gene editing tools.",
  how: [
    "Site-directed mutagenesis: design a mutagenic primer, anneal it to the template plasmid, extend and ligate the new strand, transform bacteria and sequence the clones.",
    "Check the mutant by assay: compare activity, stability and kinetic constants with the wild type.",
    "Directed evolution step 1: make diversity by error-prone PCR or DNA shuffling.",
    "Step 2: express the variants in a host and screen thousands of clones, for example on plates or in microtitre wells.",
    "Step 3: select the best variant, use it as the template of the next round, and repeat until the goal is met.",
  ],
  production: [
    {"title":"Stable detergent enzymes","text":"Evolved proteases and lipases work at high temperature, alkaline pH and with bleach."},
    {"title":"Catalytic antibodies","text":"Abzymes are tested for prodrug activation and for reactions without natural enzymes."},
    {"title":"Ribozymes in medicine","text":"Engineered ribozymes are studied to cut viral or disease RNA."},
  ],
  keyPoints: [
    "Site-directed mutagenesis is rational (needs knowledge of structure); directed evolution is random plus selection (no structure needed).",
    "Directed evolution cycle: mutate, express, screen or select, then repeat with the best.",
    "Error-prone PCR adds random point mutations; DNA shuffling recombines genes.",
    "Abzymes: antibodies raised against a transition state analogue; ribozymes: catalytic RNA (Cech and Altman, Nobel 1989).",
    "Protein engineering can add disulphide bonds, change surface charge or fuse domains to raise stability.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Site-directed", '#3B82F6', "Change one chosen codon.", "Mutagenic primer and PCR.", "Met222 of subtilisin.", "Rational design."),
      node('n1', 170, 20, 130, 60, "Directed evolution", '#EF4444', "Lab version of evolution.", "Mutate, screen, repeat.", "Subtilisin in DMF.", "No structure needed."),
      node('n2', 20, 110, 130, 60, "Protein design", '#F59E0B', "Overall redesign of enzymes.", "Mutation plus computing.", "Added disulphide bond.", "Raise stability."),
      node('n3', 170, 110, 130, 60, "Abzyme", '#10B981', "Antibody that catalyses.", "Raise against analogue.", "Phosphonate analogue.", "Binds transition state."),
      node('n4', 20, 200, 130, 60, "Ribozyme", '#8B5CF6', "RNA enzyme.", "Folds to cut or splice RNA.", "Tetrahymena intron.", "Cech and Altman."),
    ],
    edges: [],
    steps: [
      { title: "Site-directed", text: "Change one chosen codon. Mutagenic primer and PCR.", highlight: ['n0'] },
      { title: "Directed evolution", text: "Lab version of evolution. Mutate, screen, repeat.", highlight: ['n1'] },
      { title: "Protein design", text: "Overall redesign of enzymes. Mutation plus computing.", highlight: ['n2'] },
      { title: "Abzyme", text: "Antibody that catalyses. Raise against analogue.", highlight: ['n3'] },
      { title: "Ribozyme", text: "RNA enzyme. Folds to cut or splice RNA.", highlight: ['n4'] },
    ],
  },
};
