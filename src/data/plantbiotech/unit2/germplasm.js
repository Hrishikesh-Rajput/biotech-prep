import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-germplasm",
  title: "Germplasm Conservation: Slow Growth, Cryopreservation, Gene Banks and Somaclonal Variation",
  summary: "Keeping plant genetic resources safe by slow growth, deep freezing and gene banks, and the variation that arises in culture.",
  what: "Germplasm is the living genetic material of a plant (seeds, tissues, plants) kept for breeding and research. Conservation can be in situ (in natural habitat) or ex situ (outside the habitat, such as seed banks, field gene banks, in vitro banks, DNA banks and pollen banks). Seeds that tolerate drying and cold are orthodox and are stored in seed banks. Recalcitrant seeds, such as coconut, cocoa and mango, cannot be dried, and vegetative crops like potato and banana need in vitro methods. In slow growth (minimal growth) storage, cultures are kept at low temperature (about 4 degrees C for temperate and 15 to 20 degrees C for tropical species), in low light, with osmotic agents (mannitol, sorbitol) or growth retardants or ABA, so subculturing is needed only every 1 to 2 years or longer. Cryopreservation stores cells, meristems, embryos or seeds in liquid nitrogen at minus 196 degrees C, where metabolism stops. Cryoprotectants such as DMSO (5 to 10 percent), glycerol or sucrose are used. Cooling can be slow and controlled (about 0.5 to 1 degree C per minute to minus 40 degrees C, then plunge into liquid nitrogen) or fast by vitrification, in which a strong solution forms a glass without ice. Samples are thawed quickly at about 40 degrees C and viability is checked, for example with TTC. In India the National Bureau of Plant Genetic Resources (NBPGR) in New Delhi holds the National Gene Bank. Somaclonal variation is the genetic or epigenetic variation among plants regenerated from culture (Larkin and Scowcroft 1981). Causes include chromosome changes, point mutations, transposon activation and DNA methylation changes, and it rises with long callus culture and high 2,4-D. It is a problem in conservation but a source of new variants in breeding.",
  why: "Crop diversity is lost with land use change and climate change, and stored germplasm keeps traits for future breeding.",
  history: [
    {"year":"1976","event":"India establishes the National Bureau of Plant Genetic Resources (NBPGR), New Delhi."},
    {"year":"1981","event":"Larkin and Scowcroft introduce the term somaclonal variation."},
    {"year":"2008","event":"The Svalbard Global Seed Vault in Norway opens as a backup for world seed collections."},
  ],
  now: "Cryopreservation and gene banks protect crops such as potato, banana and rice, while meristem-based storage avoids unwanted somaclonal change.",
  how: [
    "Collect germplasm and record details (passport data); clean and test it for disease.",
    "Seeds: dry orthodox seeds to a low moisture content and store them at low temperature (long-term gene banks use about minus 18 degrees C).",
    "Slow growth: put cultures at low temperature and light with mannitol or ABA; subculture every 1 to 2 years.",
    "Cryopreservation: pretreat meristems with sucrose, add cryoprotectant (DMSO), freeze slowly or vitrify, and plunge into liquid nitrogen (minus 196 degrees C).",
    "Recovery: thaw rapidly at about 40 degrees C, wash out the cryoprotectant, test viability (TTC) and regrow on medium.",
    "Monitor stored lines for genetic stability (markers) because somaclonal variation can appear in culture.",
  ],
  production: [
    {"title":"Seed and field gene banks","text":"NBPGR, IRRI and ICRISAT store thousands of accessions of crops."},
    {"title":"Cryobanking of vegetative crops","text":"Potato, banana and cassava are kept in liquid nitrogen where seeds are not suitable."},
    {"title":"Useful somaclones","text":"Selection of somaclonal variants gave disease resistant lines in potato and sugarcane."},
  ],
  keyPoints: [
    "Cryopreservation is at minus 196 degrees C in liquid nitrogen; cryoprotectants: DMSO, glycerol, sucrose.",
    "Slow growth uses low temperature, low light, osmotic agents, ABA and retardants.",
    "Orthodox seeds tolerate drying; recalcitrant seeds (coconut, cocoa) do not.",
    "NBPGR New Delhi holds the National Gene Bank; Svalbard is the global backup vault.",
    "Somaclonal variation (Larkin and Scowcroft 1981) is caused by long culture, 2,4-D, chromosome changes and epigenetic changes.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Seed gene bank", '#3B82F6', "Dry seed stored cold.", "Low moisture and low temperature; orthodox seeds.", "NBPGR National Gene Bank.", "Orthodox versus recalcitrant."),
      node('n1', 50, 74, 220, 40, "Slow growth", '#EF4444', "Reduce growth rate in vitro.", "Cold, low light, mannitol, ABA; subculture every 1 to 2 years.", "Banana shoot cultures.", "List the methods."),
      node('n2', 50, 138, 220, 40, "Cryoprotect", '#F59E0B', "Protect cells from ice damage.", "Add DMSO, glycerol or sucrose; pretreat.", "DMSO 5 to 10 percent.", "Name cryoprotectants."),
      node('n3', 50, 202, 220, 40, "Freeze", '#10B981', "Cool to stop metabolism.", "Slow cooling 0.5 to 1 degree C per minute, or vitrification, then liquid nitrogen.", "Potato meristem at minus 196 degrees C.", "Slow freezing versus vitrification."),
      node('n4', 50, 266, 220, 40, "Thaw and recover", '#8B5CF6', "Bring cells back to life.", "Thaw quickly at about 40 degrees C, test viability (TTC), regrow.", "Regenerated shoot tips.", "Fast thawing avoids ice crystals."),
      node('n5', 50, 330, 220, 40, "Somaclonal variation", '#3B82F6', "Change that appears in regenerated plants.", "From long culture, 2,4-D, chromosome and epigenetic changes.", "Sugarcane eyespot resistance.", "Give causes, one use, and one problem."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Seed gene bank", text: "Dry seed stored cold. Low moisture and low temperature; orthodox seeds.", highlight: ['n0'] },
      { title: "Slow growth", text: "Reduce growth rate in vitro. Cold, low light, mannitol, ABA; subculture every 1 to 2 years.", highlight: ['n1'] },
      { title: "Cryoprotect", text: "Protect cells from ice damage. Add DMSO, glycerol or sucrose; pretreat.", highlight: ['n2'] },
      { title: "Freeze", text: "Cool to stop metabolism. Slow cooling 0.5 to 1 degree C per minute, or vitrification, then liquid nitrogen.", highlight: ['n3'] },
      { title: "Thaw and recover", text: "Bring cells back to life. Thaw quickly at about 40 degrees C, test viability (TTC), regrow.", highlight: ['n4'] },
      { title: "Somaclonal variation", text: "Change that appears in regenerated plants. From long culture, 2,4-D, chromosome and epigenetic changes.", highlight: ['n5'] },
    ],
  },
};
