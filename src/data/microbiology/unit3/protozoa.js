import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-protozoa",
  title: "Protozoa",
  summary: "Single-celled animal-like eukaryotes.",
  what: "Protozoa are single-celled eukaryotes that usually feed by taking in food and lack cell walls. Many move with flagella, cilia or pseudopodia. Some form resistant cysts. Most are free living, but several cause serious human diseases.",
  why: "Malaria, amoebiasis and sleeping sickness are protozoan diseases.",
  history: [
    {"year":"1880","event":"Alphonse Laveran sees the malaria parasite in blood."},
    {"year":"1897","event":"Ronald Ross shows mosquito transmission of bird and human malaria stages."},
    {"year":"1902","event":"Ross receives the Nobel Prize."},
  ],
  now: "Drugs and vector control fight protozoan diseases.",
  how: [
    "Trophozoites are the feeding form.",
    "Cysts survive outside the host.",
    "Food vacuoles digest what is taken in.",
    "Contractile vacuoles pump out water.",
    "Parasites often need two hosts.",
  ],
  production: [
    {"title":"Water treatment","text":"Protozoa graze bacteria in sewage."},
    {"title":"Disease control","text":"Testing water for Giardia and Cryptosporidium."},
    {"title":"Research","text":"Tetrahymena led to telomere and ribozyme discoveries."},
  ],
  keyPoints: [
    "Plasmodium causes malaria.",
    "Entamoeba histolytica causes amoebiasis.",
    "Grouped by movement in traditional schemes.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Amoeboid", '#3B82F6', "Pseudopodia.", "Flow of cytoplasm.", "Entamoeba.", "Changes shape."),
      node('n1', 170, 20, 130, 60, "Flagellates", '#EF4444', "Flagella.", "Whip-like beating.", "Giardia.", "Trypanosoma too."),
      node('n2', 20, 110, 130, 60, "Ciliates", '#F59E0B', "Cilia.", "Many short hairs.", "Paramecium.", "Two kinds of nuclei."),
      node('n3', 170, 110, 130, 60, "Apicomplexa", '#10B981', "No obvious movement organ in adults.", "Invade host cells.", "Plasmodium.", "All parasites."),
    ],
    edges: [],
    steps: [
      { title: "Amoeboid", text: "Pseudopodia. Flow of cytoplasm.", highlight: ['n0'] },
      { title: "Flagellates", text: "Flagella. Whip-like beating.", highlight: ['n1'] },
      { title: "Ciliates", text: "Cilia. Many short hairs.", highlight: ['n2'] },
      { title: "Apicomplexa", text: "No obvious movement organ in adults. Invade host cells.", highlight: ['n3'] },
    ],
  },
};
