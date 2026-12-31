import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-recombinant-therapeutics",
  title: "Recombinant Therapeutics: Insulin, Growth Hormone, Interferon and EPO",
  summary: "How human protein drugs are made at factory scale and why the host cell is chosen with care.",
  what: "Biopharmaceuticals are protein drugs made by living cells carrying a human gene. Insulin, human growth hormone (hGH), interferons and erythropoietin (EPO) were the first big products. At industrial scale the main questions are which host cell to use, how to fold and modify the protein correctly, and how to purify it to injection grade. Simple proteins without sugar chains, such as insulin, hGH and interferon alpha, are made in microbes: E. coli or yeast (Saccharomyces, Pichia). Glycoproteins such as EPO and interferon beta need human-like sugar chains, so they are made in mammalian cells, mainly Chinese hamster ovary (CHO) cells, grown in stirred-tank bioreactors. Microbial hosts grow fast and cost little, but E. coli often makes inclusion bodies that must be solubilised and refolded. Mammalian cells fold and glycosylate well, but grow slowly, need costly media and give lower yields. After fermentation the drug is purified by several chromatography steps and filled as a sterile injection.",
  why: "These drugs treat diabetes, growth failure, hepatitis, cancer and anaemia and form the largest and fastest-growing part of the drug market.",
  history: [
    {"year":"1978","event":"Genentech makes human insulin chains in E. coli."},
    {"year":"1982","event":"Humulin, made by Eli Lilly, becomes the first recombinant drug approved for human use."},
    {"year":"1989","event":"Amgen's recombinant EPO (Epogen) is approved."},
  ],
  now: "Biosimilars, long-acting PEGylated and glycoengineered versions and cheaper CHO processes keep these drugs affordable.",
  how: [
    "Clone the human gene (cDNA) into an expression vector for E. coli, yeast or CHO cells.",
    "Build a master cell bank and working cell bank and check them for identity and purity.",
    "Grow the seed culture and scale up to a production bioreactor; use fed-batch for microbes and fed-batch or perfusion for CHO.",
    "Harvest and capture the protein: dissolve and refold inclusion bodies from E. coli, or clarify the medium for secreted protein.",
    "Purify by chromatography (ion exchange, hydrophobic, affinity, size), remove viruses and endotoxin, then formulate and fill sterile vials.",
  ],
  production: [
    {"title":"Insulin","text":"Human insulin has 51 amino acids in A and B chains. It is made as proinsulin in E. coli or yeast, and trypsin and carboxypeptidase B cut out the C-peptide. Analogues such as lispro, aspart and glargine act faster or longer."},
    {"title":"Growth hormone and interferon","text":"hGH has 191 amino acids and is made in E. coli, replacing the old pituitary extract that carried the risk of Creutzfeldt-Jakob disease. Interferon alpha-2b from E. coli treats hairy cell leukaemia and hepatitis, and interferon beta from CHO treats multiple sclerosis."},
    {"title":"Erythropoietin","text":"EPO is a glycoprotein of 165 amino acids with about 40 percent sugar by weight. It must be made in CHO cells because E. coli cannot add sugars, and it treats anaemia of kidney failure and cancer chemotherapy."},
  ],
  keyPoints: [
    "Non-glycosylated proteins (insulin, hGH, IFN alpha) can be made in E. coli or yeast; glycoproteins (EPO, IFN beta) need CHO cells.",
    "Humulin (1982) was the first approved recombinant therapeutic.",
    "Insulin is made as proinsulin and the C-peptide is removed by trypsin and carboxypeptidase B.",
    "E. coli products often form inclusion bodies that need solubilisation and refolding.",
    "A biosimilar is a follow-on version of an approved biologic; it is similar, not identical, so it needs comparability studies.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Host choice", '#3B82F6', "Pick the cell that can fold and modify the protein.", "Compare E. coli, yeast, CHO.", "Insulin in E. coli; EPO in CHO.", "Sugar chains decide the host."),
      node('n1', 170, 20, 130, 60, "Upstream", '#EF4444', "Grow the producing cells in a bioreactor.", "Seed train, then fed-batch.", "CHO at several thousand litres.", "Cell banks keep consistency."),
      node('n2', 20, 110, 130, 60, "Capture", '#F59E0B', "Pull the drug out of the broth or cells.", "Refold inclusion bodies or clarify medium.", "E. coli hGH refolding.", "Remove cells first."),
      node('n3', 170, 110, 130, 60, "Purification", '#10B981', "Reach injection grade purity.", "Several chromatography steps and virus removal.", "Insulin by ion exchange and RP-HPLC.", "Endotoxin and host protein limits."),
      node('n4', 20, 200, 130, 60, "Formulation", '#8B5CF6', "Make the drug stable and ready to inject.", "Buffers, stabilisers, sterile fill.", "Insulin pens.", "Cold chain storage."),
      node('n5', 170, 200, 130, 60, "Biosimilar", '#3B82F6', "Follow-on copy of a biologic.", "Show similarity in tests and trials.", "Biosimilar EPO and insulin.", "Not called generic."),
    ],
    edges: [],
    steps: [
      { title: "Host choice", text: "Pick the cell that can fold and modify the protein. Compare E. coli, yeast, CHO.", highlight: ['n0'] },
      { title: "Upstream", text: "Grow the producing cells in a bioreactor. Seed train, then fed-batch.", highlight: ['n1'] },
      { title: "Capture", text: "Pull the drug out of the broth or cells. Refold inclusion bodies or clarify medium.", highlight: ['n2'] },
      { title: "Purification", text: "Reach injection grade purity. Several chromatography steps and virus removal.", highlight: ['n3'] },
      { title: "Formulation", text: "Make the drug stable and ready to inject. Buffers, stabilisers, sterile fill.", highlight: ['n4'] },
      { title: "Biosimilar", text: "Follow-on copy of a biologic. Show similarity in tests and trials.", highlight: ['n5'] },
    ],
  },
};
