import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-culture-media",
  title: "Culture Media: Natural and Synthetic, Serum, Serum-free Media, Buffer System",
  summary: "What the cells eat and how the pH is kept steady.",
  what: "A culture medium supplies everything the cells need: water, inorganic salts, glucose, amino acids, vitamins, and a pH buffer, plus growth factors and hormones from serum or added separately. Natural media are biological fluids such as plasma clots, serum, embryo extract and lymph; they support growth well but vary from batch to batch and are poorly defined. Synthetic media are defined mixtures of pure chemicals; examples are Eagle's MEM (1955), Dulbecco's modified Eagle's medium DMEM (higher amino acid and glucose), Ham's F12 (1965), RPMI 1640 and Medium 199. Synthetic media are usually supplemented with 5 to 20 percent serum, most often 10 percent foetal bovine serum (FBS), which supplies growth factors, attachment factors such as fibronectin, carrier proteins such as albumin, and hormones. Serum has drawbacks: batch variation, cost, risk of virus or mycoplasma, ethical concern and interference with product purification. Serum-free media replace serum with defined additives such as insulin, transferrin, selenium and albumin; they give better reproducibility and easier downstream purification but are often specific to a cell type. The medium needs a buffer to hold pH 7.2 to 7.4. The usual bicarbonate system works with 5 percent CO2 in the incubator (CO2 + H2O to H2CO3 to H+ and bicarbonate), while HEPES (10 to 25 mM) is an organic buffer that works without extra CO2. Phenol red is the pH indicator: red at pH 7.4, yellow when acidic and purple when alkaline. Antibiotics (penicillin and streptomycin) and L-glutamine (about 2 mM) are common additives.",
  why: "The medium decides how well and how consistently the cells grow and what they produce.",
  history: [
    {"year":"1955","event":"Eagle publishes a defined medium of amino acids, vitamins, salts and glucose with dialysed serum."},
    {"year":"1959","event":"Dulbecco and Freeman use a modified Eagle's medium with higher nutrient levels, later named DMEM."},
    {"year":"1965","event":"Ham publishes F12, a serum-poor medium for clonal growth of Chinese hamster ovary cells."},
  ],
  now: "Serum-free and chemically defined media are standard for making therapeutic proteins and vaccines.",
  how: [
    "Choose the basal medium for the cell type, for example DMEM for fibroblasts or RPMI 1640 for blood cells.",
    "Dissolve powder in water, add sodium bicarbonate and adjust the pH.",
    "Sterilise by filtering through a 0.22 micrometre membrane, since heat destroys vitamins and growth factors.",
    "Add serum (often 10 percent FBS), glutamine and antibiotics.",
    "Check the colour of phenol red; red means correct pH, yellow means acid and purple means alkaline.",
    "Store at 4 °C in the dark and warm to 37 °C before use.",
  ],
  production: [
    {"title":"Natural media","text":"Plasma clot and embryo extract were used in early culture and for special tissue cultures."},
    {"title":"Synthetic media","text":"MEM, DMEM, RPMI 1640 and F12 support most cell lines and are bought as ready powders."},
    {"title":"Serum-free media","text":"Used for antibody and vaccine production because they avoid serum proteins and viruses."},
  ],
  keyPoints: [
    "Natural media: plasma, serum, lymph, embryo extract; variable. Synthetic: defined, e.g. MEM, DMEM, F12, RPMI 1640.",
    "Serum (5 to 20 percent, usually 10 percent FBS) gives growth factors, attachment factors, transport proteins and hormones.",
    "Serum-free media use defined additives such as insulin, transferrin and selenium.",
    "Bicarbonate buffer needs 5 percent CO2; HEPES works without CO2.",
    "Phenol red: red pH 7.4, yellow acid, purple alkaline; filter-sterilise with 0.22 micrometre membrane.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Basal medium", '#3B82F6', "Salts, glucose, amino acids, vitamins.", "Chosen for cell type.", "DMEM, MEM, RPMI 1640.", "Defined chemically."),
      node('n1', 50, 74, 220, 40, "Serum", '#EF4444', "Growth factors, hormones, attachment proteins.", "Added at 5 to 20 percent.", "10 percent FBS.", "Batch variation is a drawback."),
      node('n2', 50, 138, 220, 40, "Buffer system", '#F59E0B', "Holds pH 7.2 to 7.4.", "Bicarbonate with 5 percent CO2; or HEPES.", "NaHCO3 in the medium.", "Know both buffers."),
      node('n3', 50, 202, 220, 40, "Phenol red", '#10B981', "pH indicator.", "Colour changes with pH.", "Yellow means acid from cell waste.", "Red 7.4, purple alkaline."),
      node('n4', 50, 266, 220, 40, "Supplements", '#8B5CF6', "Extra needs of the cells.", "Added fresh before use.", "L-glutamine 2 mM, penicillin and streptomycin.", "Glutamine breaks down on storage."),
      node('n5', 50, 330, 220, 40, "Serum-free option", '#3B82F6', "Defined replacement for serum.", "Insulin, transferrin, selenium, albumin.", "CHO cells in protein-free medium.", "Easier purification."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Basal medium", text: "Salts, glucose, amino acids, vitamins. Chosen for cell type.", highlight: ['n0'] },
      { title: "Serum", text: "Growth factors, hormones, attachment proteins. Added at 5 to 20 percent.", highlight: ['n1'] },
      { title: "Buffer system", text: "Holds pH 7.2 to 7.4. Bicarbonate with 5 percent CO2; or HEPES.", highlight: ['n2'] },
      { title: "Phenol red", text: "pH indicator. Colour changes with pH.", highlight: ['n3'] },
      { title: "Supplements", text: "Extra needs of the cells. Added fresh before use.", highlight: ['n4'] },
      { title: "Serum-free option", text: "Defined replacement for serum. Insulin, transferrin, selenium, albumin.", highlight: ['n5'] },
    ],
  },
};
