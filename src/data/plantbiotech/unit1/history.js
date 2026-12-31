import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-history",
  title: "History, Totipotency, Differentiation and Scope",
  summary: "How plant tissue culture began and why a single cell can regrow a plant.",
  what: "Plant tissue culture is the growth of plant cells, tissues or organs on a sterile nutrient medium under controlled conditions. It rests on the idea of the cell theory (Schleiden and Schwann, 1838 to 1839), which says that every cell is a living unit. Totipotency is the ability of a living plant cell to regenerate a complete plant when given the right signals. Gottlieb Haberlandt predicted this in 1902 and is called the father of plant tissue culture. In a plant, cells become specialised by differentiation, for example into xylem, phloem or root hair cells. Differentiation is usually reversible: a mature cell can dedifferentiate, divide into a callus, and then redifferentiate into shoots, roots or embryos (redifferentiation). Cells that are competent respond to hormones and wounding. Competence means the ability to respond to a signal, and determination means the cell has committed to a fate. Scope covers micropropagation, virus-free plants, haploids, protoplast fusion, secondary metabolites, germplasm storage and genetic transformation. Animal cells are mostly not totipotent, which is why cloning is much harder in animals.",
  why: "Totipotency is the foundation of all crop propagation, transformation and breeding by tissue culture.",
  history: [
    {"year":"1902","event":"Haberlandt proposes totipotency and tries to culture isolated cells."},
    {"year":"1934","event":"White grows tomato root tips indefinitely in culture."},
    {"year":"1957","event":"Skoog and Miller show that the auxin to cytokinin ratio controls shoot and root formation."},
  ],
  now: "Tissue culture supplies millions of disease-free plantlets and is the base for genetic engineering of crops.",
  how: [
    "A plant part (explant) is cut and surface sterilised.",
    "It is placed on a medium with sugar, salts and hormones.",
    "Cells at the cut surface dedifferentiate and divide into a callus.",
    "Hormone levels in the medium redirect the callus to form shoots, roots or embryos.",
    "Rooted plantlets are hardened and moved to soil.",
  ],
  production: [
    {"title":"Mass propagation","text":"Banana, orchids and sugarcane are produced in millions."},
    {"title":"Crop improvement","text":"Haploids, somatic hybrids and transgenic plants are regenerated."},
    {"title":"Drugs and conservation","text":"Shikonin and taxol are made in cultures, and rare species are stored."},
  ],
  keyPoints: [
    "Totipotency means a cell can form a whole plant.",
    "Haberlandt gave the concept in 1902; White (1934) and Gautheret cultured tissues.",
    "Dedifferentiation then redifferentiation is the basis of regeneration.",
    "Skoog and Miller (1957) found the cytokinin and auxin ratio effect.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "1902 Haberlandt", '#3B82F6', "Predicts totipotency.", "Tries cells on Knop solution.", "Cells grew but did not divide.", "Name and year are asked."),
      node('n1', 50, 74, 220, 40, "1934 to 1939", '#EF4444', "First lasting cultures.", "White roots; Gautheret and Nobecourt callus.", "Tomato roots, carrot and tobacco callus.", "Cultures could be subcultured."),
      node('n2', 50, 138, 220, 40, "1957 Skoog and Miller", '#F59E0B', "Hormone control.", "Auxin to cytokinin ratio.", "Tobacco pith.", "Basis of organogenesis."),
      node('n3', 50, 202, 220, 40, "1962 Murashige and Skoog", '#10B981', "Best salt medium.", "MS medium.", "Tobacco.", "Used worldwide."),
      node('n4', 50, 266, 220, 40, "Totipotent cell", '#8B5CF6', "Cell able to make a plant.", "Dedifferentiate, divide, redifferentiate.", "Carrot root cell.", "Draw the cycle."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "1902 Haberlandt", text: "Predicts totipotency. Tries cells on Knop solution.", highlight: ['n0'] },
      { title: "1934 to 1939", text: "First lasting cultures. White roots; Gautheret and Nobecourt callus.", highlight: ['n1'] },
      { title: "1957 Skoog and Miller", text: "Hormone control. Auxin to cytokinin ratio.", highlight: ['n2'] },
      { title: "1962 Murashige and Skoog", text: "Best salt medium. MS medium.", highlight: ['n3'] },
      { title: "Totipotent cell", text: "Cell able to make a plant. Dedifferentiate, divide, redifferentiate.", highlight: ['n4'] },
    ],
  },
};
