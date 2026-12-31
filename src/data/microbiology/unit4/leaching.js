import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-leaching",
  title: "Microbial Leaching (Bioleaching)",
  summary: "Using acid-loving bacteria to dissolve metals from low-grade ores.",
  what: "Microbial leaching (bioleaching) is the extraction of metals from ores or mine waste by microbes that oxidise insoluble metal sulfides into soluble metal sulfates. The microbes are acidophilic chemolithoautotrophs: they live at pH 1.5 to 3, get energy from oxidising Fe2+ or reduced sulfur and fix CO2. Acidithiobacillus ferrooxidans (formerly Thiobacillus) oxidises both Fe2+ and sulfur; A. thiooxidans oxidises sulfur to sulfuric acid; Leptospirillum ferrooxidans oxidises Fe2+; moderate thermophiles (Sulfobacillus) and thermophilic archaea (Sulfolobus, Acidianus) work at higher temperature. In direct leaching, attached bacteria oxidise the mineral with oxygen (2 FeS2 + 7 O2 + 2 H2O gives 2 FeSO4 + 2 H2SO4). In indirect leaching, bacteria make ferric iron (4 FeSO4 + O2 + 2 H2SO4 gives 2 Fe2(SO4)3 + 2 H2O), the ferric sulfate chemically oxidises the sulfide (CuS + Fe2(SO4)3 gives CuSO4 + 2 FeSO4 + S), and bacteria reoxidise the Fe2+ and the sulfur to sulfuric acid, so the iron cycles. Methods are dump leaching (waste rock, no crushing), heap leaching (crushed ore on a lined pad), in situ leaching (solution pumped into the ore body) and stirred-tank leaching (fast, controlled, costly). In heap leaching the ore is crushed to 1 to 2 cm, stacked on a plastic-lined pad with air pipes, and sprinkled with acid solution of pH 1.5 to 2 containing bacteria; the copper-rich pregnant leach solution drains to a pond, copper is recovered by solvent extraction and electrowinning (or cementation on scrap iron), and the barren solution is recycled. Optimum conditions are pH 1.5 to 2.5, 25 to 40 C, good aeration and nutrients. Biooxidation of refractory gold ores frees gold locked in pyrite before cyanide leaching, and uranium is dissolved as UO2SO4 by ferric sulfate.",
  why: "It recovers metal from low-grade ores and mine waste that are not worth smelting, using little energy and no sulfur dioxide.",
  history: [
    {"year":"1947","event":"Colmer and Hinkle isolate the iron-oxidising bacterium (later Acidithiobacillus ferrooxidans) from acid mine drainage."},
    {"year":"1958","event":"Zimmerley and colleagues patent bacterial leaching of copper at the Kennecott mines, Utah."},
    {"year":"1986","event":"The first commercial biooxidation of refractory gold ore (BIOX process) starts at Fairview, South Africa."},
  ],
  now: "A large share of world copper comes from heap and dump leaching, and the method is being tested for e-waste and mine tailings.",
  how: [
    "Crush the ore to 1 to 2 cm pieces so the solution can reach the mineral.",
    "Build a heap on an impermeable plastic (HDPE) liner with drainage pipes and air supply at the base.",
    "Sprinkle acid solution (pH 1.5 to 2) with nutrients and bacteria on top for months; bacteria make Fe3+ and acid that dissolve the sulfide.",
    "Collect the pregnant leach solution (1 to 5 g/L Cu) in a pond.",
    "Recover copper by solvent extraction and electrowinning, or cementation: Cu2+ + Fe gives Cu + Fe2+.",
    "Return the barren solution (raffinate) to the top of the heap.",
  ],
  production: [
    {"title":"Copper production","text":"Heap and dump leaching of low-grade copper sulfide ores give a large share of world copper (Chile, USA, Peru)."},
    {"title":"Gold","text":"Stirred-tank biooxidation (BIOX) with A. ferrooxidans and Leptospirillum at about 40 C frees gold from pyrite and arsenopyrite before cyanidation."},
    {"title":"Uranium and urban mining","text":"Ferric sulfate from bacteria dissolves uranium; bioleaching also recovers metals from electronic waste and tailings."},
  ],
  keyPoints: [
    "Bioleaching organisms are acidophilic chemolithoautotrophs: A. ferrooxidans, A. thiooxidans, Leptospirillum, Sulfolobus.",
    "Direct (contact) and indirect (Fe3+ cycle) mechanisms; products are soluble metal sulfate and H2SO4.",
    "Methods: dump, heap, in situ and stirred tank; heap = crushed ore on liner, sprinkling, pond, solvent extraction and electrowinning.",
    "Conditions: pH 1.5 to 2.5, 25 to 40 C for mesophiles, aeration, nutrients (9K medium).",
    "Advantages: cheap, low energy, low-grade ore; limits: slow, acid mine drainage risk.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Bioleaching microbes", '#3B82F6', "Acid-loving iron and sulfur oxidisers.", "A. ferrooxidans, A. thiooxidans, Leptospirillum, Sulfolobus.", "Copper heaps at 25 to 40 C.", "Say they are chemolithoautotrophs."),
      node('n1', 50, 74, 220, 40, "Direct mechanism", '#EF4444', "Attached bacteria oxidise the sulfide with O2.", "2 FeS2 + 7 O2 + 2 H2O gives 2 FeSO4 + 2 H2SO4.", "Pyrite on mineral surface.", "Contrast with indirect."),
      node('n2', 50, 138, 220, 40, "Indirect mechanism", '#F59E0B', "Ferric iron oxidises the mineral and bacteria regenerate it.", "Fe2+ to Fe3+ by bacteria; MS + Fe2(SO4)3 gives MSO4 + 2 FeSO4 + S.", "Copper sulfide dissolving.", "Draw the iron cycle."),
      node('n3', 50, 202, 220, 40, "Heap leaching", '#10B981', "Crushed ore on a lined pad sprinkled with acid and bacteria.", "Pregnant solution to pond, SX-EW, raffinate recycled.", "Low-grade copper ore.", "Label liner, sprinkler, pond."),
      node('n4', 50, 266, 220, 40, "Dump and in situ leaching", '#8B5CF6', "Uncrushed waste dumps or underground ore irrigated with solution.", "Very slow, years; solution collected in wells or ditches.", "Waste rock; deep uranium ore.", "State why no crushing."),
      node('n5', 50, 330, 220, 40, "Stirred tank (BIOX)", '#3B82F6', "Aerated tank for concentrates and refractory gold.", "Fast, controlled, costly.", "Gold in arsenopyrite.", "Give the use of biooxidation."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Bioleaching microbes", text: "Acid-loving iron and sulfur oxidisers. A. ferrooxidans, A. thiooxidans, Leptospirillum, Sulfolobus.", highlight: ['n0'] },
      { title: "Direct mechanism", text: "Attached bacteria oxidise the sulfide with O2. 2 FeS2 + 7 O2 + 2 H2O gives 2 FeSO4 + 2 H2SO4.", highlight: ['n1'] },
      { title: "Indirect mechanism", text: "Ferric iron oxidises the mineral and bacteria regenerate it. Fe2+ to Fe3+ by bacteria; MS + Fe2(SO4)3 gives MSO4 + 2 FeSO4 + S.", highlight: ['n2'] },
      { title: "Heap leaching", text: "Crushed ore on a lined pad sprinkled with acid and bacteria. Pregnant solution to pond, SX-EW, raffinate recycled.", highlight: ['n3'] },
      { title: "Dump and in situ leaching", text: "Uncrushed waste dumps or underground ore irrigated with solution. Very slow, years; solution collected in wells or ditches.", highlight: ['n4'] },
      { title: "Stirred tank (BIOX)", text: "Aerated tank for concentrates and refractory gold. Fast, controlled, costly.", highlight: ['n5'] },
    ],
  },
};
