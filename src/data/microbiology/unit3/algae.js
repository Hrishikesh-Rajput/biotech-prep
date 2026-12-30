import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-algae",
  title: "Algae",
  summary: "Simple photosynthetic organisms.",
  what: "Algae are mostly aquatic eukaryotes that carry out photosynthesis but lack true roots, stems and leaves. They range from single cells to large seaweeds. They are grouped partly by their pigments. Blue-green algae are actually bacteria, the cyanobacteria.",
  why: "They produce much of the world's oxygen and give food, gels and fuels.",
  history: [
    {"year":"1836","event":"William Harvey groups algae by colour."},
    {"year":"1882","event":"Agar from red algae enters microbiology."},
    {"year":"1950s","event":"Calvin uses Chlorella to trace carbon fixation."},
  ],
  now: "Algae are studied for biofuel and nutrition.",
  how: [
    "Chloroplasts capture light.",
    "Carbon dioxide is fixed into sugar.",
    "Some swim using flagella.",
    "They reproduce by division, spores or gametes.",
    "Excess nutrients cause algal blooms.",
  ],
  production: [
    {"title":"Gels","text":"Agar, alginate and carrageenan."},
    {"title":"Food","text":"Nori and Chlorella."},
    {"title":"Fuel research","text":"Oil-rich strains."},
  ],
  keyPoints: [
    "Green, brown and red algae differ in pigments.",
    "Diatoms have silica walls.",
    "Cyanobacteria are prokaryotes.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Green algae", '#3B82F6', "Chlorophyll a and b.", "Store starch.", "Chlamydomonas.", "Related to plants."),
      node('n1', 170, 20, 130, 60, "Brown algae", '#EF4444', "Fucoxanthin.", "Mostly marine.", "Kelp.", "Source of alginate."),
      node('n2', 20, 110, 130, 60, "Red algae", '#F59E0B', "Phycobilins.", "Live at depth too.", "Gelidium.", "Source of agar."),
      node('n3', 170, 110, 130, 60, "Diatoms", '#10B981', "Silica shell.", "Float in plankton.", "Diatomaceous earth.", "Used in filters."),
    ],
    edges: [],
    steps: [
      { title: "Green algae", text: "Chlorophyll a and b. Store starch.", highlight: ['n0'] },
      { title: "Brown algae", text: "Fucoxanthin. Mostly marine.", highlight: ['n1'] },
      { title: "Red algae", text: "Phycobilins. Live at depth too.", highlight: ['n2'] },
      { title: "Diatoms", text: "Silica shell. Float in plankton.", highlight: ['n3'] },
    ],
  },
};
