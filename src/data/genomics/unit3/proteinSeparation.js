import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-protein-separation",
  title: "Sample Preparation and Protein Separation (1-DE and 2-DE)",
  summary: "Extract proteins, then separate them by size or by charge and size.",
  what: "The proteome is the full set of proteins made by a cell, tissue or organism under a given condition, and it changes with time, tissue and stress. Proteomics studies it on a large scale. Good sample preparation comes first: cells are broken by sonication, bead beating, homogenisation or detergent lysis in a buffer that keeps proteins soluble and intact. The buffer carries protease and phosphatase inhibitors, and DNase and RNase remove nucleic acids that smear gels. Salts and lipids are removed by TCA-acetone precipitation, dialysis or desalting, and abundant proteins such as albumin in serum can be depleted. For 2-DE the proteins are denatured and solubilised with 8 M urea, 2 M thiourea, a zwitterionic detergent such as CHAPS and a reducing agent such as DTT. In one-dimensional electrophoresis (1-DE, SDS-PAGE) SDS coats proteins with negative charge so that they separate by size only, as a band ladder in a polyacrylamide gel. In two-dimensional electrophoresis (2-DE) the first dimension is isoelectric focusing (IEF), which separates by pI on an immobilised pH gradient (IPG) strip, and the second dimension is SDS-PAGE, which separates by molecular mass. Each spot is one protein or one protein form, so thousands of proteins can be resolved on one gel.",
  why: "Clean extraction and high-resolution separation decide how many proteins can be seen and identified later by mass spectrometry.",
  history: [
    {"year":"1975","event":"O'Farrell and Klose independently publish two-dimensional gel electrophoresis of proteins."},
    {"year":"1982","event":"Bjellqvist introduces immobilised pH gradient strips, which make 2-DE reproducible."},
    {"year":"1994","event":"Marc Wilkins coins the word proteome at a meeting in Siena, Italy."},
  ],
  now: "Gel-free LC-MS now handles most large studies, but 2-DE and DIGE are still used to see intact protein forms and to compare samples visually.",
  how: [
    "Lyse the cells in a buffer with urea, thiourea, CHAPS, DTT and protease inhibitors, then clean up to remove salts, lipids and nucleic acids.",
    "Measure protein concentration (for example Bradford assay) and load about the same amount on each gel.",
    "Rehydrate the IPG strip with the sample and run IEF; each protein moves until its net charge is zero at its isoelectric point (pI).",
    "Equilibrate the strip in SDS buffer with DTT (reduce) and then iodoacetamide (alkylate cysteines).",
    "Place the strip on an SDS-polyacrylamide gel and run the second dimension to separate by molecular mass.",
    "Stain with Coomassie, silver or a fluorescent dye, scan the gel, compare spots by software, then cut spots for in-gel trypsin digestion and MS.",
  ],
  production: [
    {"title":"Comparing healthy and diseased samples","text":"Spot patterns of normal and tumour tissue are compared to find proteins that are up or down."},
    {"title":"2-D DIGE","text":"Samples labelled with Cy3 and Cy5 and an internal Cy2 standard run on one gel, which removes gel to gel variation."},
    {"title":"Purity and quality check","text":"1-DE is a quick check of purity, size and expression in protein work and before MS."},
  ],
  keyPoints: [
    "Proteome is dynamic, unlike the genome, and differs between cell types and conditions.",
    "IEF separates by pI (charge) in the first dimension; SDS-PAGE separates by Mr (size) in the second.",
    "Sample prep uses chaotropes (urea, thiourea), detergent (CHAPS), reductant (DTT), alkylation (iodoacetamide) and protease inhibitors.",
    "Limits of 2-DE: poor for very acidic or basic, very large or small, hydrophobic membrane proteins and low-abundance proteins.",
    "Stains in rising sensitivity: Coomassie, then silver and fluorescent dyes such as SYPRO Ruby; DIGE uses Cy dyes.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Cell lysis", '#3B82F6', "Breaks cells and releases proteins.", "Sonication, bead beating, detergent, with protease inhibitors.", "Lysis buffer with urea and CHAPS.", "Keep samples cold."),
      node('n1', 50, 74, 220, 40, "Clean-up", '#EF4444', "Removes salts, lipids, DNA.", "TCA-acetone precipitation, dialysis, nuclease.", "Serum albumin depletion.", "Salt disturbs IEF."),
      node('n2', 50, 138, 220, 40, "First dimension: IEF", '#F59E0B', "Separates by pI.", "Voltage on an IPG strip until proteins stop at net charge zero.", "Strip of pH 3 to 10.", "Charge-based."),
      node('n3', 50, 202, 220, 40, "Equilibration", '#10B981', "Makes proteins SDS-coated and reduced.", "SDS with DTT, then iodoacetamide.", "Strip soaked 15 min each.", "Needed before dimension two."),
      node('n4', 50, 266, 220, 40, "Second dimension: SDS-PAGE", '#8B5CF6', "Separates by molecular mass.", "Strip laid on top of the gel and run.", "Large proteins stay on top.", "Size-based."),
      node('n5', 50, 330, 220, 40, "Stain and picking", '#3B82F6', "Makes spots visible and selects them.", "Coomassie, silver or fluorescent dye, image analysis, spot cutting.", "Spot cut for trypsin digestion.", "Leads on to MS."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Cell lysis", text: "Breaks cells and releases proteins. Sonication, bead beating, detergent, with protease inhibitors.", highlight: ['n0'] },
      { title: "Clean-up", text: "Removes salts, lipids, DNA. TCA-acetone precipitation, dialysis, nuclease.", highlight: ['n1'] },
      { title: "First dimension: IEF", text: "Separates by pI. Voltage on an IPG strip until proteins stop at net charge zero.", highlight: ['n2'] },
      { title: "Equilibration", text: "Makes proteins SDS-coated and reduced. SDS with DTT, then iodoacetamide.", highlight: ['n3'] },
      { title: "Second dimension: SDS-PAGE", text: "Separates by molecular mass. Strip laid on top of the gel and run.", highlight: ['n4'] },
      { title: "Stain and picking", text: "Makes spots visible and selects them. Coomassie, silver or fluorescent dye, image analysis, spot cutting.", highlight: ['n5'] },
    ],
  },
};
