import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-counting-viability",
  title: "Cell Counting and Viability",
  summary: "Haemocytometer, trypan blue and MTT.",
  what: "Before seeding or experiments we must know how many cells there are and how many are alive. The haemocytometer is a thick glass slide with a counting chamber etched with a grid. The central large square (the Neubauer grid) is 1 mm by 1 mm, and the coverslip leaves a depth of 0.1 mm, so each large square holds 0.1 mm3, which is 10^-4 mL. Counting cells in several large squares and taking the mean gives cells per square, and the formula is: cells per mL = mean count per large square x dilution factor x 10^4. Viability is found with trypan blue, a dye that only enters cells with broken membranes. Dead cells look blue and live cells stay clear and bright. Viability percent = live cells / total cells x 100. Mixing equal volumes of cells and 0.4 percent trypan blue gives a dilution factor of 2. Healthy cultures usually show over 90 percent viability. The MTT assay measures metabolic activity rather than membrane integrity: living cells with active mitochondrial dehydrogenases reduce yellow MTT to purple formazan crystals. These are dissolved in DMSO and read at about 570 nm, so the colour is proportional to the number of viable cells.",
  why: "Accurate counts and viability give correct seeding density, drug doses and yield, and show whether a culture is healthy.",
  history: [
    {"year":"1874","event":"Louis-Charles Malassez designs an early counting chamber for blood cells."},
    {"year":"1904","event":"Paul Ehrlich introduces trypan blue as a dye for trypanosomes; it later becomes the dye-exclusion stain."},
    {"year":"1983","event":"Tim Mosmann publishes the MTT colorimetric assay."},
  ],
  now: "Automated cell counters and plate readers give quick counts, but the manual chamber remains the standard teaching and reference method.",
  how: [
    "Mix the cell suspension with an equal volume of 0.4 percent trypan blue (dilution factor 2) and wait about a minute.",
    "Place the coverslip on the chamber and load about 10 microlitres by capillary action; do not overfill.",
    "Count live (clear) and dead (blue) cells in the large squares under the microscope, counting cells touching two chosen edges only.",
    "Calculate. Worked example: counts of 40, 44, 36 and 40 live cells in four large squares give a mean of 40. Cells/mL = 40 x 2 x 10^4 = 8 x 10^5 cells per mL.",
    "Viability. Worked example: 160 live and 40 blue dead cells counted. Viability = 160 / 200 x 100 = 80 percent.",
    "MTT assay: add MTT to wells, incubate 2 to 4 hours, dissolve formazan in DMSO and read absorbance near 570 nm; higher absorbance means more viable cells.",
  ],
  production: [
    {"title":"Seeding cells","text":"Counts decide how many cells go in each flask or well."},
    {"title":"Drug and toxicity testing","text":"MTT shows how a compound reduces cell viability."},
    {"title":"Quality control","text":"Viability is checked before freezing or production."},
  ],
  keyPoints: [
    "Neubauer large square is 1 mm x 1 mm x 0.1 mm = 10^-4 mL.",
    "Cells/mL = mean count x dilution factor x 10^4.",
    "Viability percent = live / total x 100.",
    "Trypan blue stains dead cells blue; live cells exclude it.",
    "MTT is reduced by mitochondrial dehydrogenase to purple formazan, read near 570 nm.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Trypan blue stain", '#3B82F6', "Dye mixed 1:1 with cells.", "Dead cells with leaky membranes take it up.", "Blue is dead, clear is live.", "Dilution factor is 2."),
      node('n1', 50, 74, 220, 40, "Load chamber", '#EF4444', "Fill under the coverslip.", "Capillary action pulls it in.", "About 10 microlitres.", "Do not overfill."),
      node('n2', 50, 138, 220, 40, "Count squares", '#F59E0B', "Count the large squares.", "Use live cells and dead cells separately.", "Mean of four squares.", "Count edges consistently."),
      node('n3', 50, 202, 220, 40, "Calculate", '#10B981', "Apply the formula.", "Mean x dilution x 10^4.", "40 x 2 x 10^4 = 8 x 10^5 per mL.", "Always show units."),
      node('n4', 50, 266, 220, 40, "Viability", '#8B5CF6', "Share of live cells.", "Live over total times 100.", "160 of 200 gives 80 percent.", "Needs about 90 percent or more."),
      node('n5', 50, 330, 220, 40, "MTT assay", '#3B82F6', "Measures metabolic activity.", "Yellow MTT to purple formazan.", "Read at 570 nm.", "Higher colour means more live cells."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Trypan blue stain", text: "Dye mixed 1:1 with cells. Dead cells with leaky membranes take it up.", highlight: ['n0'] },
      { title: "Load chamber", text: "Fill under the coverslip. Capillary action pulls it in.", highlight: ['n1'] },
      { title: "Count squares", text: "Count the large squares. Use live cells and dead cells separately.", highlight: ['n2'] },
      { title: "Calculate", text: "Apply the formula. Mean x dilution x 10^4.", highlight: ['n3'] },
      { title: "Viability", text: "Share of live cells. Live over total times 100.", highlight: ['n4'] },
      { title: "MTT assay", text: "Measures metabolic activity. Yellow MTT to purple formazan.", highlight: ['n5'] },
    ],
  },
};
