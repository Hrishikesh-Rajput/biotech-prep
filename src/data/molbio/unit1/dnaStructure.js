import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-dna-structure",
  title: "Structure of DNA",
  summary: "The double helix and its forms.",
  what: "DNA, deoxyribonucleic acid, is a long polymer of nucleotides. Each nucleotide has a deoxyribose sugar, a phosphate group and one of four bases: adenine, guanine, cytosine or thymine. Two strands run in opposite directions and wind into a double helix. Adenine pairs with thymine by two hydrogen bonds and guanine with cytosine by three.",
  why: "The structure shows how information is stored and how it can be copied.",
  history: [
    {"year":"1950","event":"Erwin Chargaff reports that A equals T and G equals C."},
    {"year":"1952","event":"Rosalind Franklin and Raymond Gosling record the clear X-ray image called Photo 51."},
    {"year":"1953","event":"Watson and Crick propose the double helix."},
    {"year":"1979","event":"The left-handed Z form is described from a crystal structure."},
  ],
  now: "Structural knowledge guides primer design, drug design and DNA nanotechnology.",
  how: [
    "Sugars and phosphates form the backbone on the outside.",
    "Bases stack inside and pair across the two strands.",
    "The strands are antiparallel: one runs 5' to 3', the other 3' to 5'.",
    "B-DNA is right-handed with about 10.5 base pairs per turn in solution.",
    "A-DNA is a shorter, wider right-handed form; Z-DNA is left-handed.",
  ],
  production: [
    {"title":"Primer design","text":"G-C content affects how strongly primers bind."},
    {"title":"Drugs","text":"Some anticancer drugs slip between bases or bind the grooves."},
    {"title":"Forensics","text":"Sequence differences identify individuals."},
  ],
  keyPoints: [
    "Chargaff: A = T and G = C in double-stranded DNA.",
    "Major and minor grooves let proteins read the bases.",
    "Textbooks give 10 or 10.5 base pairs per turn for B-DNA.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Nucleotide", '#3B82F6', "The building unit.", "Base, sugar and phosphate joined together.", "dATP, dGTP, dCTP, dTTP.", "Nucleoside has no phosphate."),
      node('n1', 50, 74, 220, 40, "Backbone", '#EF4444', "The outer sugar-phosphate chain.", "Phosphodiester bonds join 3' and 5' carbons.", "It gives DNA its negative charge.", "This is why DNA moves to the positive electrode."),
      node('n2', 50, 138, 220, 40, "Base pairs", '#F59E0B', "The inner rungs.", "Hydrogen bonds and stacking hold them.", "A-T two bonds, G-C three.", "More G-C means higher melting temperature."),
      node('n3', 50, 202, 220, 40, "Double helix", '#10B981', "The twisted ladder.", "Antiparallel strands coil together.", "B form in cells.", "Right-handed except Z-DNA."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Nucleotide", text: "The building unit. Base, sugar and phosphate joined together.", highlight: ['n0'] },
      { title: "Backbone", text: "The outer sugar-phosphate chain. Phosphodiester bonds join 3' and 5' carbons.", highlight: ['n1'] },
      { title: "Base pairs", text: "The inner rungs. Hydrogen bonds and stacking hold them.", highlight: ['n2'] },
      { title: "Double helix", text: "The twisted ladder. Antiparallel strands coil together.", highlight: ['n3'] },
    ],
  },
};
