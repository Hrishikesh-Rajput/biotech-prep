import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-history",
  title: "History, Scope, Advantages and Limits of Cell Culture",
  summary: "Growing animal cells outside the body: how it began, what it gives and where it falls short.",
  what: "Animal cell culture means growing cells taken from an animal in a dish or flask under controlled, sterile conditions, usually at 37 °C in a medium with nutrients and growth factors. Cells can be kept as a tissue piece (organ or explant culture) or as separate cells (cell culture). The idea began in 1907 when Ross Harrison grew frog nerve fibres in a clot of lymph, and Alexis Carrel later kept chick heart cells alive for years from 1912. Early work needed natural fluids such as plasma and embryo extract; in 1955 Harry Eagle defined the first synthetic medium, and the later tools were trypsin for passaging, antibiotics against contamination and Earle's L cell line (1943). The HeLa line (1951) and the poliovirus work of Enders (1949) made culture a major tool in virology and vaccines. The scope today covers virus and vaccine production, monoclonal antibodies and recombinant proteins, toxicity and drug testing, cancer research, tissue engineering, gene transfer and stem cells. The main advantages are control of the physical and chemical environment, uniform and reproducible samples, use of fewer animals, lower cost than animal experiments and direct study of one cell type. The limits are that cells lose some tissue features (dedifferentiation), the system lacks hormones, blood supply and cell-cell signals of the whole body, the work needs skill, sterile facilities and costly media, and large-scale growth is difficult.",
  why: "It is the base of vaccine production, biopharmaceuticals and most modern cell biology research.",
  history: [
    {"year":"1907","event":"Ross Harrison grows frog nerve fibres in a lymph clot and shows that cells can live and grow outside the body."},
    {"year":"1955","event":"Harry Eagle publishes a defined synthetic medium (Eagle's basal medium) that replaces natural fluids."},
    {"year":"1961","event":"Hayflick and Moorhead show that normal human fibroblasts divide only a limited number of times."},
  ],
  now: "Cell culture is routine in laboratories and factories that make vaccines, antibodies and therapeutic proteins.",
  how: [
    "Take tissue from an animal under sterile conditions.",
    "Break it into a cell suspension or keep it as small explants.",
    "Place the cells in a culture vessel with medium and serum or growth factors.",
    "Incubate at 37 °C in a humid atmosphere with 5 percent CO2.",
    "Feed the cells and subculture them when they become crowded.",
  ],
  production: [
    {"title":"Vaccines and viruses","text":"Polio, rabies and many other vaccine viruses are grown in cultured cells such as Vero cells."},
    {"title":"Biopharmaceuticals","text":"Antibodies and clotting factors are made by large cultures of CHO cells."},
    {"title":"Research and testing","text":"Drugs, chemicals and cosmetics are tested on cells, which reduces animal use."},
  ],
  keyPoints: [
    "Harrison (1907) started tissue culture; Carrel kept chick heart fibroblasts for years; Eagle (1955) made the first defined medium.",
    "Types: organ culture, explant (primary) culture and cell culture; cells may be adherent or in suspension.",
    "Advantages: controlled environment, reproducible samples, fewer animals, lower cost, single cell type study.",
    "Limits: dedifferentiation, no whole-body signals, risk of contamination, skill and cost needed.",
    "Scope: vaccines, monoclonal antibodies, recombinant proteins, toxicity testing, cancer research, tissue engineering.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "1907 Harrison", '#3B82F6', "Frog nerve fibre grown in a lymph clot.", "Hanging drop method with natural fluid.", "Showed that nerve fibres grow outward from the neuroblast.", "The first successful tissue culture."),
      node('n1', 50, 74, 220, 40, "1912 Carrel", '#EF4444', "Chick heart fibroblasts kept alive for years.", "Plasma clot and embryo extract, fed often.", "Claimed the cells were immortal.", "Aseptic technique began here."),
      node('n2', 50, 138, 220, 40, "1943 to 1951 L cells and HeLa", '#F59E0B', "First continuous lines.", "Earle (L cells 1943), Gey (HeLa 1951).", "HeLa from a cervical cancer patient.", "Cell lines became possible."),
      node('n3', 50, 202, 220, 40, "1949 Enders", '#10B981', "Poliovirus grown in non-nerve human cells.", "Cultured cells infected with virus.", "Led to the Salk and Sabin vaccines.", "Culture entered vaccine making."),
      node('n4', 50, 266, 220, 40, "1955 Eagle medium", '#8B5CF6', "First defined synthetic medium.", "Amino acids, vitamins, salts, glucose plus serum.", "Eagle's basal medium, then MEM.", "Replaced plasma and extract."),
      node('n5', 50, 330, 220, 40, "1961 Hayflick", '#3B82F6', "Normal cells have a finite life.", "About 50 doublings for human fibroblasts.", "The Hayflick limit.", "Explains senescence in culture."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "1907 Harrison", text: "Frog nerve fibre grown in a lymph clot. Hanging drop method with natural fluid.", highlight: ['n0'] },
      { title: "1912 Carrel", text: "Chick heart fibroblasts kept alive for years. Plasma clot and embryo extract, fed often.", highlight: ['n1'] },
      { title: "1943 to 1951 L cells and HeLa", text: "First continuous lines. Earle (L cells 1943), Gey (HeLa 1951).", highlight: ['n2'] },
      { title: "1949 Enders", text: "Poliovirus grown in non-nerve human cells. Cultured cells infected with virus.", highlight: ['n3'] },
      { title: "1955 Eagle medium", text: "First defined synthetic medium. Amino acids, vitamins, salts, glucose plus serum.", highlight: ['n4'] },
      { title: "1961 Hayflick", text: "Normal cells have a finite life. About 50 doublings for human fibroblasts.", highlight: ['n5'] },
    ],
  },
};
