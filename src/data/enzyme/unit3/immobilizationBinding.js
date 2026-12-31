import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-immobilization-binding",
  title: "Why Immobilize: Adsorption, Ionic and Covalent Binding",
  summary: "Why enzymes are fixed on supports and how carrier binding methods work.",
  what: "Immobilization means confining an enzyme to a defined region or support so that it can be used again and again, while substrate and product can still move in and out. Free enzymes in a tank are lost with the product, so they are used once, but immobilized enzymes can be filtered off or held in a column and reused for weeks. Other gains are continuous operation, easy separation of the product from the enzyme, often better stability to heat, pH and solvents, and better control of the reaction. The disadvantages are the cost of the support and the work, some loss of activity, and mass transfer limits for large substrates. In adsorption the enzyme sticks to a water insoluble carrier such as alumina, silica, celite, charcoal or a porous resin by weak forces: van der Waals forces, hydrogen bonds and hydrophobic interactions. It is cheap, simple and keeps the enzyme active, but binding is weak so the enzyme can leak (desorb) when pH, ionic strength or temperature changes. Ionic binding uses an ion exchange carrier such as DEAE-cellulose (positive) or CM-cellulose (negative) that holds the enzyme by salt links at a pH where the two have opposite charges; it is stronger than adsorption, gentle, and the carrier can be reloaded when the enzyme dies. In covalent binding the enzyme side chains (amino groups of lysine, carboxyl, thiol, hydroxyl, phenol) form covalent bonds with an activated support, for example cyanogen bromide activated agarose, glutaraldehyde on an aminated carrier, carbodiimide coupling or epoxy activated resin (Eupergit). A spacer arm of a few atoms keeps the enzyme away from the surface so its active site stays free. Covalent binding is very strong with almost no leakage, but the chemistry can distort or block the active site, so the enzyme and the substrate or an inhibitor are often present during coupling to protect the active site.",
  why: "Immobilization turns a costly one-use enzyme into a reusable catalyst, which is what makes many enzyme processes affordable.",
  history: [
    {"year":"1916","event":"Nelson and Griffin show that invertase adsorbed on charcoal still hydrolyses sucrose."},
    {"year":"1953","event":"Grubhofer and Schleith bind enzymes covalently to a diazotised resin."},
    {"year":"1969","event":"Chibata's group in Japan runs the first industrial immobilized enzyme, aminoacylase on DEAE-Sephadex, for L-amino acids."},
  ],
  now: "Immobilized glucose isomerase, lipases and penicillin acylase are routine industrial biocatalysts.",
  how: [
    "Choose a support that is insoluble, inert, porous, cheap and safe, for example agarose, cellulose, silica or an acrylic resin.",
    "Adsorption: stir the enzyme solution with the carrier at the right pH, then wash away the unbound enzyme.",
    "Ionic binding: mix at a pH and low salt where enzyme and exchanger carry opposite charges, then wash.",
    "Covalent binding: activate the support (for example with glutaraldehyde or CNBr), add the enzyme, let amino groups react, then block the leftover groups.",
    "Measure the bound protein and the activity. Immobilization yield = protein bound / protein offered x 100, and activity retention = activity of the immobilized enzyme / activity of the enzyme that was bound x 100.",
    "Worked example: 100 mg enzyme offered and 20 mg left in the wash means 80 mg bound, so yield = 80/100 x 100 = 80 per cent. If the 80 mg should give 800 units but the support shows 400 units, activity retention = 50 per cent.",
  ],
  production: [
    {"title":"Fructose syrup","text":"Glucose isomerase on a solid carrier in packed beds turns glucose into fructose for high fructose corn syrup."},
    {"title":"Amino acid resolution","text":"Aminoacylase on DEAE-Sephadex splits N-acetyl-DL-amino acids so only the L form is released."},
    {"title":"Antibiotic making","text":"Penicillin G acylase bound to a resin makes 6-aminopenicillanic acid, the core of semisynthetic penicillins."},
  ],
  keyPoints: [
    "Advantages: reuse, continuous use, easy product separation, better stability. Disadvantages: cost, activity loss, diffusion limits.",
    "Adsorption is weak and reversible (van der Waals, H-bonds, hydrophobic); ionic binding uses salt links to an ion exchanger such as DEAE-cellulose.",
    "Covalent binding is the strongest with the least leakage, but may harm the active site, so protect it during coupling.",
    "A spacer arm reduces steric hindrance between support and enzyme.",
    "Immobilization yield = bound/offered x 100; activity retention = observed units/expected units x 100.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Adsorption", '#3B82F6', "Enzyme sticks to a carrier surface.", "Weak forces; mix, then wash.", "Celite, charcoal, resin.", "Cheap but leaks."),
      node('n1', 170, 20, 130, 60, "Ionic binding", '#EF4444', "Salt links to an ion exchanger.", "Opposite charges at set pH.", "DEAE-cellulose.", "Stronger than adsorption."),
      node('n2', 20, 110, 130, 60, "Covalent binding", '#F59E0B', "Bonds from enzyme side chains to support.", "Activate support, couple, block.", "Glutaraldehyde, CNBr, epoxy.", "No leakage; may lose activity."),
      node('n3', 170, 110, 130, 60, "Spacer arm", '#10B981', "Chain between support and enzyme.", "Moves enzyme from the surface.", "Hexamethylenediamine.", "Reduces steric hindrance."),
      node('n4', 20, 200, 130, 60, "Reuse and yield", '#8B5CF6', "Why we immobilize.", "Filter or hold in column.", "Yield 80 per cent example.", "Know the formulae."),
    ],
    edges: [],
    steps: [
      { title: "Adsorption", text: "Enzyme sticks to a carrier surface. Weak forces; mix, then wash.", highlight: ['n0'] },
      { title: "Ionic binding", text: "Salt links to an ion exchanger. Opposite charges at set pH.", highlight: ['n1'] },
      { title: "Covalent binding", text: "Bonds from enzyme side chains to support. Activate support, couple, block.", highlight: ['n2'] },
      { title: "Spacer arm", text: "Chain between support and enzyme. Moves enzyme from the surface.", highlight: ['n3'] },
      { title: "Reuse and yield", text: "Why we immobilize. Filter or hold in column.", highlight: ['n4'] },
    ],
  },
};
