import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-strain-improvement",
  title: "Strain Improvement",
  summary: "Mutation, auxotrophs, analogue resistance, protoplast fusion and rDNA methods.",
  what: "Strain improvement means changing the genes of a production microbe so that it gives more product or works better than the wild type. Wild strains make little product because feedback control keeps the amount low. Classical methods use random mutation: spores are treated with UV light, which makes thymine dimers, or with chemicals such as NTG, EMS and nitrous acid, then plated and every colony is tested, and the best becomes the parent for the next round. An auxotroph is a mutant that cannot make a nutrient and needs it in the medium; it is found by replica plating, where colonies copied from a complete plate fail to grow on minimal medium. Blocking a branch of a pathway removes a feedback inhibitor, so a homoserine auxotroph of Corynebacterium glutamicum gives lysine. An analogue-resistant mutant survives a false feedback inhibitor such as AEC, usually because its enzyme no longer responds to the true end product, so it overproduces it. In protoplast fusion the wall is digested in an osmotic stabiliser (0.5 to 0.6 M sorbitol), protoplasts of two strains are fused with polyethylene glycol and calcium, and recombinants are regenerated. Recombinant DNA technology cuts a gene, joins it to a vector with ligase and puts it in the host, which gives precise changes.",
  why: "A better strain is the cheapest way to raise yield and cut cost.",
  history: [
    {"year":"1940s","event":"UV and X-ray mutation of Penicillium raises penicillin yield from milligrams to grams per litre."},
    {"year":"1973","event":"Cohen and Boyer make the first recombinant DNA molecules."},
    {"year":"1982","event":"Human insulin from recombinant E. coli is approved."},
  ],
  now: "Genome shuffling, metabolic engineering and CRISPR now speed up strain design.",
  how: [
    "Mutation: treat spores with a mutagen to kill most cells, plate survivors, screen every colony and use the best as the next parent.",
    "Auxotrophs: replica-plate colonies from complete medium onto minimal medium and pick those that do not grow.",
    "Analogue resistance: plate cells on medium with an analogue and keep the survivors that overproduce the metabolite.",
    "Protoplast fusion: remove wall with lysozyme or chitinase in sorbitol, fuse with PEG and calcium, regenerate on stabilised agar.",
    "Recombinant DNA: cut the gene with a restriction enzyme, ligate it into a vector, transform the host and select with a marker.",
  ],
  production: [
    {"title":"Penicillin and citric acid","text":"Repeated mutation and selection raised titres hugely."},
    {"title":"Amino acids","text":"Auxotrophs and analogue-resistant strains of C. glutamicum overproduce lysine and glutamate."},
    {"title":"Recombinant drugs","text":"E. coli and yeast make insulin and growth hormone after gene transfer."},
  ],
  keyPoints: [
    "Mutagens: UV (thymine dimers), NTG, EMS, nitrous acid.",
    "Auxotroph needs a nutrient; replica plating finds it.",
    "Analogue-resistant mutants escape feedback inhibition.",
    "Protoplast fusion: stabiliser, PEG with Ca2+, regeneration.",
    "rDNA is precise and targeted; mutation is random and needs large screening.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Mutation and selection", '#3B82F6', "Random DNA changes then screen.", "UV or NTG, plate, test colonies.", "Penicillium.", "Repeat the cycle."),
      node('n1', 50, 74, 220, 40, "Auxotrophs", '#EF4444', "Mutants needing a nutrient.", "Replica plating.", "Lysine strain.", "Blocked branch."),
      node('n2', 50, 138, 220, 40, "Analogue resistance", '#F59E0B', "Escape false feedback inhibitor.", "Plate with analogue such as AEC.", "Lysine overproducer.", "Feedback lost."),
      node('n3', 50, 202, 220, 40, "Protoplast fusion", '#10B981', "Wall-less cells joined.", "Lysozyme, sorbitol, PEG, regenerate.", "Hybrid yeast.", "Osmotic stabiliser."),
      node('n4', 50, 266, 220, 40, "rDNA technology", '#8B5CF6', "Cut, join, insert genes.", "Restriction enzyme, ligase, vector.", "Insulin in E. coli.", "Targeted change."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Mutation and selection", text: "Random DNA changes then screen. UV or NTG, plate, test colonies.", highlight: ['n0'] },
      { title: "Auxotrophs", text: "Mutants needing a nutrient. Replica plating.", highlight: ['n1'] },
      { title: "Analogue resistance", text: "Escape false feedback inhibitor. Plate with analogue such as AEC.", highlight: ['n2'] },
      { title: "Protoplast fusion", text: "Wall-less cells joined. Lysozyme, sorbitol, PEG, regenerate.", highlight: ['n3'] },
      { title: "rDNA technology", text: "Cut, join, insert genes. Restriction enzyme, ligase, vector.", highlight: ['n4'] },
    ],
  },
};
