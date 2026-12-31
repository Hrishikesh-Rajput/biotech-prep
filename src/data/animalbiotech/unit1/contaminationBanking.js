import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-contamination-banking",
  title: "Contamination (Bacteria, Fungi, Mycoplasma), Cryopreservation, Cell Banks",
  summary: "Finding and avoiding contamination, and storing cells frozen for the future.",
  what: "Contamination is the biggest practical problem in cell culture. Bacterial contamination makes the medium cloudy and the pH falls quickly (phenol red turns yellow); under the microscope small moving rods or cocci are seen. Fungal contamination shows as fine filaments (moulds) or budding oval cells (yeast) and the pH may rise; fungi are often brought by air or by dirty water baths. Mycoplasma are the smallest self-replicating bacteria (0.1 to 0.3 micrometre), have no cell wall, pass through 0.45 micrometre filters, do not make the medium turbid and are not seen with an ordinary microscope; they change cell growth, metabolism and chromosomes and are found by Hoechst or DAPI staining, PCR or ELISA. Chemical contamination (endotoxin, detergent traces) and cross-contamination by other cell lines (for example HeLa) are also known. Prevention is by good aseptic technique, filtered media, quarantine of new cell lines and regular testing. Short-term antibiotics can help but long-term use hides infection. Cryopreservation stores cells at very low temperature, where metabolism stops: cells in log phase are mixed in freezing medium with serum and a cryoprotectant, 10 percent DMSO (or glycerol), cooled slowly at about 1 °C per minute to -80 °C, and then moved to liquid nitrogen at -196 °C (liquid) or about -135 °C (vapour). Cells are thawed quickly at 37 °C and the DMSO is diluted out. Cell banks keep a master cell bank (first, fully tested stock from the original seed) and a working cell bank (made from the master and used for routine work), so that the line stays the same.",
  why: "Contamination ruins weeks of work, and cell banks guard the cells against loss and drift.",
  history: [
    {"year":"1950s","event":"Slow freezing with glycerol is used to preserve cells, and DMSO is found to be a better protectant in 1959."},
    {"year":"1956","event":"Mycoplasma contamination is first reported in cultured cells."},
    {"year":"1990s","event":"Cell banks such as ATCC and ECACC make tested and authenticated lines available to labs."},
  ],
  now: "Regulated bio-manufacturing relies on tested master and working cell banks kept in more than one site.",
  how: [
    "Look at the culture each day for turbidity, colour change and floating particles.",
    "Confirm with the microscope and discard or autoclave infected cultures.",
    "Test regularly for mycoplasma by DNA staining, PCR or ELISA.",
    "To freeze, collect healthy log-phase cells, count them, and resuspend at about 1 million cells per mL in freezing medium with 10 percent DMSO.",
    "Cool slowly at 1 °C per minute to -80 °C in a freezing container, then move to liquid nitrogen.",
    "To thaw, warm the vial fast at 37 °C, dilute out the DMSO into fresh medium and plate the cells.",
  ],
  production: [
    {"title":"Quality control","text":"Routine mycoplasma tests protect the validity of research."},
    {"title":"Seed stocks","text":"Master and working banks keep a constant starting culture for years."},
    {"title":"Manufacturing","text":"Biopharma uses fully characterised banks for each production batch."},
  ],
  keyPoints: [
    "Bacteria: cloudy medium, fast fall in pH, yellow phenol red. Fungi: filaments or yeast buds. Mycoplasma: no turbidity, 0.1 to 0.3 micrometre, pass 0.45 micrometre filter.",
    "Mycoplasma detection: Hoechst or DAPI stain, PCR, ELISA.",
    "Cryopreservation: 10 percent DMSO, slow cooling 1 °C per minute, store at -196 °C in liquid nitrogen.",
    "Thaw quickly and dilute out the cryoprotectant.",
    "Master cell bank is the first tested stock; working cell bank is made from it for daily use.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Bacterial infection", '#3B82F6', "Rapid growth, cloudy medium.", "pH falls; yellow phenol red.", "Moving rods under the microscope.", "Discard culture."),
      node('n1', 50, 74, 220, 40, "Fungal infection", '#EF4444', "Mould threads or yeast.", "Slower; fluffy growth.", "Dirty water bath or air.", "Antifungal or discard."),
      node('n2', 50, 138, 220, 40, "Mycoplasma", '#F59E0B', "Hidden, no turbidity.", "Detect by DAPI stain, PCR, ELISA.", "Very small and cell wall free.", "Pass 0.45 micrometre filter."),
      node('n3', 50, 202, 220, 40, "Freezing medium", '#10B981', "Protects the cell from ice.", "Medium with serum and 10 percent DMSO.", "1 million cells per mL.", "Cryoprotectant."),
      node('n4', 50, 266, 220, 40, "Slow cooling and storage", '#8B5CF6', "Prevents ice crystals.", "1 °C per minute to -80 °C, then liquid nitrogen at -196 °C.", "Freezing container.", "Slow freeze, fast thaw."),
      node('n5', 50, 330, 220, 40, "Master and working bank", '#3B82F6', "Safe stock system.", "Master is stored; working is used.", "Vial for each batch.", "Tested for mycoplasma."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Bacterial infection", text: "Rapid growth, cloudy medium. pH falls; yellow phenol red.", highlight: ['n0'] },
      { title: "Fungal infection", text: "Mould threads or yeast. Slower; fluffy growth.", highlight: ['n1'] },
      { title: "Mycoplasma", text: "Hidden, no turbidity. Detect by DAPI stain, PCR, ELISA.", highlight: ['n2'] },
      { title: "Freezing medium", text: "Protects the cell from ice. Medium with serum and 10 percent DMSO.", highlight: ['n3'] },
      { title: "Slow cooling and storage", text: "Prevents ice crystals. 1 °C per minute to -80 °C, then liquid nitrogen at -196 °C.", highlight: ['n4'] },
      { title: "Master and working bank", text: "Safe stock system. Master is stored; working is used.", highlight: ['n5'] },
    ],
  },
};
