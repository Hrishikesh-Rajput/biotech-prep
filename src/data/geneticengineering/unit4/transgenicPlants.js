import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-transgenic-plants",
  title: "Transgenic Plants: Agrobacterium, Ti Plasmid, Gene Gun and Crop Traits",
  summary: "How foreign genes are put into plants and what useful crops result.",
  what: "A transgenic plant carries a foreign gene (transgene) that is stably inherited. The main natural gene vector is the soil bacterium Agrobacterium tumefaciens, which causes crown gall disease. Its large Ti (tumour-inducing) plasmid has a T-DNA region flanked by two 25 bp border repeats, and a vir (virulence) region. When a wounded plant releases phenolics such as acetosyringone, the vir genes switch on: VirD1/VirD2 nick the borders, a single-stranded T-strand is released, coated with VirE2 and exported through a VirB type IV secretion system into the plant cell, where it integrates into the nuclear genome. Wild T-DNA carries genes for auxin, cytokinin and opine synthesis, so it makes a tumour. For biotechnology the tumour genes are removed (a disarmed Ti plasmid) and the gene of interest is placed between the borders. In a binary vector system the T-DNA sits on a small plasmid that replicates in both E. coli and Agrobacterium, while the vir genes stay on a separate helper Ti plasmid. In the leaf-disc method, discs cut from leaves are soaked with Agrobacterium, then grown on medium with auxin and cytokinin plus a selective agent, and whole plants regenerate by totipotency. Monocots such as maize and wheat were once hard for Agrobacterium, so the gene gun (biolistics) is used: gold or tungsten particles coated with DNA are shot into cells or embryos. Transformed cells are picked using selectable markers such as nptII (kanamycin), hpt (hygromycin) or bar (herbicide), and reporter genes such as gusA or GFP show where the gene is active. Useful traits include insect resistance (Bt cotton), vitamin A (Golden Rice), herbicide tolerance and virus resistance.",
  why: "Transgenic crops can raise yield, cut pesticide use and improve nutrition, and the same tools are used to study plant gene function.",
  history: [
    {"year":"1983","event":"First transgenic plants (tobacco with antibiotic resistance) made using Agrobacterium."},
    {"year":"1987","event":"John Sanford and colleagues invent the particle gun (biolistic) method."},
    {"year":"2002","event":"Bt cotton approved for commercial growing in India after review by GEAC."},
  ],
  now: "Herbicide-tolerant and insect-resistant crops are grown on hundreds of millions of hectares worldwide, and genome editing is now used alongside transgenesis.",
  how: [
    "Isolate the gene and place it, with a plant promoter and a selectable marker, between the T-DNA borders of a binary vector.",
    "Move the binary vector into disarmed Agrobacterium that also has the vir genes on a helper plasmid.",
    "Wounded leaf discs release acetosyringone, so the vir genes cut and transfer the T-strand into plant cells (or shoot DNA-coated gold particles with a gene gun).",
    "Culture discs on medium with auxin, cytokinin and the selective agent (for example kanamycin) plus an antibiotic to kill Agrobacterium.",
    "Transformed cells form callus, then shoots and roots, giving whole plants by regeneration.",
    "Confirm the transgene by PCR, Southern blot and expression tests, then grow and test progeny for stable inheritance.",
  ],
  production: [
    {"title":"Bt cotton","text":"Contains the cry gene (cry1Ac) from Bacillus thuringiensis; the Cry protein is a crystal toxin that kills bollworm larvae in their alkaline gut, reducing insecticide spraying."},
    {"title":"Golden Rice","text":"Carries phytoene synthase (psy, from daffodil or maize) and a bacterial carotene desaturase (crtI), so the grain makes beta-carotene, the precursor of vitamin A."},
    {"title":"Herbicide and virus resistance","text":"Glyphosate tolerance uses a resistant EPSPS enzyme, glufosinate tolerance uses the bar gene; coat-protein genes protect papaya from papaya ringspot virus."},
  ],
  keyPoints: [
    "Ti plasmid: T-DNA between 25 bp left and right borders, vir genes, opine genes; acetosyringone induces vir.",
    "Disarmed vector: tumour genes (auxin, cytokinin) removed; binary vector = T-DNA plasmid plus separate vir helper plasmid.",
    "Leaf-disc method uses Agrobacterium and regeneration; gene gun (biolistics) works for monocots and organelles.",
    "Selectable markers: nptII (kanamycin), hpt (hygromycin), bar (herbicide); reporters: gusA, GFP.",
    "Bt cotton: cry1Ac against bollworm; Golden Rice: psy plus crtI for beta-carotene.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Wounded plant cell", '#3B82F6', "Releases signal phenolics.", "Acetosyringone activates VirA and VirG.", "Tobacco leaf disc.", "Say what induces vir."),
      node('n1', 50, 74, 220, 40, "vir genes act", '#EF4444', "Cut out and move T-DNA.", "VirD1/D2 nick the borders, VirE2 coats the T-strand, VirB channel exports it.", "Single-stranded T-strand.", "Know the roles of VirD2 and VirE2."),
      node('n2', 50, 138, 220, 40, "T-DNA integration", '#F59E0B', "Gene enters the nucleus and joins the chromosome.", "Random integration into plant DNA.", "Transgene stays after mitosis.", "T-DNA lies between the borders."),
      node('n3', 50, 202, 220, 40, "Selection", '#10B981', "Only transformed cells survive.", "Grow on kanamycin or hygromycin medium.", "nptII gives kanamycin resistance.", "Name one marker."),
      node('n4', 50, 266, 220, 40, "Regeneration", '#8B5CF6', "Whole plant from one cell.", "Callus, shoot on cytokinin, root on auxin.", "Transgenic tobacco plantlet.", "Totipotency is the key idea."),
      node('n5', 50, 330, 220, 40, "Trait testing", '#3B82F6', "Check gene and effect.", "PCR, Southern blot, field trials.", "Bt cotton bollworm test.", "Biosafety approval needed."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Wounded plant cell", text: "Releases signal phenolics. Acetosyringone activates VirA and VirG.", highlight: ['n0'] },
      { title: "vir genes act", text: "Cut out and move T-DNA. VirD1/D2 nick the borders, VirE2 coats the T-strand, VirB channel exports it.", highlight: ['n1'] },
      { title: "T-DNA integration", text: "Gene enters the nucleus and joins the chromosome. Random integration into plant DNA.", highlight: ['n2'] },
      { title: "Selection", text: "Only transformed cells survive. Grow on kanamycin or hygromycin medium.", highlight: ['n3'] },
      { title: "Regeneration", text: "Whole plant from one cell. Callus, shoot on cytokinin, root on auxin.", highlight: ['n4'] },
      { title: "Trait testing", text: "Check gene and effect. PCR, Southern blot, field trials.", highlight: ['n5'] },
    ],
  },
};
