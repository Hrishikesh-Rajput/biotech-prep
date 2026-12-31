import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-binary-vectors",
  title: "Binary and Co-integrate Vectors, Ri Plasmid and Leaf-disc Method",
  summary: "Small cloning plasmids that make Ti plasmid easy to use.",
  what: "The wild Ti plasmid is too large to handle, so it is split or disarmed. In a co-integrate vector system a disarmed Ti plasmid (oncogenes removed, borders and vir kept, as in pGV3850) is joined by one homologous recombination to a small E. coli plasmid carrying the gene. The two form a single plasmid inside Agrobacterium. In a binary vector system, such as pBIN19 (Bevan 1984), two separate plasmids are used. The small binary plasmid has LB and RB, a multiple cloning site, a plant selectable marker (often nptII), a bacterial marker and an origin that works in both E. coli and Agrobacterium. A helper plasmid with only the vir genes (no T-DNA) in strains such as LBA4404, EHA105 or GV3101 acts in trans. Binary vectors are far easier because they can be cloned in E. coli and moved in by triparental mating or electroporation. Super-binary vectors add extra vir genes from the virulent plasmid pTiBo542 to help transform cereals. Agrobacterium rhizogenes carries the Ri (root-inducing) plasmid, whose T-DNA includes rol genes and causes hairy root disease. Hairy roots grow fast without hormones and make secondary metabolites. In the leaf-disc method of Horsch (1985) discs are cut from sterile leaves, dipped in a culture of Agrobacterium and co-cultivated for 2 to 3 days. They are then moved to regeneration medium with a selective agent and an antibiotic such as cefotaxime that kills the bacterium, and shoots and roots form by totipotency.",
  why: "Binary vectors made plant transformation routine in any laboratory.",
  history: [
    {"year":"1983","event":"Co-integrate Ti vector systems are reported by Zambryski and Fraley groups."},
    {"year":"1984","event":"Bevan publishes the binary vector pBIN19."},
    {"year":"1985","event":"Horsch and colleagues at Monsanto develop the leaf-disc transformation method."},
  ],
  now: "Modern binary vectors are modular and are also used for CRISPR constructs in plants.",
  how: [
    "Clone the gene between LB and RB of the binary vector in E. coli.",
    "Move the binary vector into Agrobacterium that has a disarmed helper Ti plasmid.",
    "Cut sterile leaf discs and co-cultivate them with the bacteria for 2 to 3 days.",
    "Transfer discs to medium with cytokinin and auxin, a selective agent and cefotaxime.",
    "Shoots form from the cut edges, then are rooted and hardened.",
    "Test regenerated plants by PCR and Southern blot.",
  ],
  production: [
    {"title":"Hairy root cultures","text":"Ri plasmid hairy roots make tropane alkaloids and other metabolites."},
    {"title":"Rice and maize","text":"Super-binary vectors are used for monocot transformation."},
    {"title":"Gene stacking","text":"Large binary vectors carry several genes in one T-DNA."},
  ],
  keyPoints: [
    "Co-integrate: one plasmid made by homologous recombination.",
    "Binary: T-DNA plasmid plus separate vir helper plasmid.",
    "pBIN19 has nptII, lacZ cloning site, LB and RB.",
    "Ri plasmid of A. rhizogenes gives hairy roots through rol genes.",
    "Cefotaxime or carbenicillin removes Agrobacterium after co-cultivation.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Co-integrate", '#3B82F6', "One recombined plasmid.", "Homology with disarmed Ti.", "pGV3850.", "Difficult and rare."),
      node('n1', 170, 20, 130, 60, "Binary", '#EF4444', "Two plasmids.", "Vector plus vir helper.", "pBIN19 and LBA4404.", "Most used today."),
      node('n2', 20, 110, 130, 60, "Super-binary", '#F59E0B', "Extra vir genes.", "From pTiBo542.", "Cereal work.", "Higher efficiency."),
      node('n3', 170, 110, 130, 60, "Ri plasmid", '#10B981', "Root inducing.", "rol genes cause roots.", "Hairy roots.", "From A. rhizogenes."),
      node('n4', 20, 200, 130, 60, "Leaf-disc", '#8B5CF6', "Explant method.", "Dip, co-culture, select.", "Tobacco.", "Horsch 1985."),
    ],
    edges: [],
    steps: [
      { title: "Co-integrate", text: "One recombined plasmid. Homology with disarmed Ti.", highlight: ['n0'] },
      { title: "Binary", text: "Two plasmids. Vector plus vir helper.", highlight: ['n1'] },
      { title: "Super-binary", text: "Extra vir genes. From pTiBo542.", highlight: ['n2'] },
      { title: "Ri plasmid", text: "Root inducing. rol genes cause roots.", highlight: ['n3'] },
      { title: "Leaf-disc", text: "Explant method. Dip, co-culture, select.", highlight: ['n4'] },
    ],
  },
};
