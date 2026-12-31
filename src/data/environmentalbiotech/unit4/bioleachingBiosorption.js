import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-bioleaching-biosorption",
  title: "Bioleaching, Biomining and Biosorption",
  summary: "Using microbes to win metals and to clean metals from water.",
  what: "Bioleaching is the use of microbes to dissolve metals from low grade ores, and biomining is the wider use of microbes in mining. The main organisms are acidophilic iron and sulphur oxidisers such as Acidithiobacillus ferrooxidans, Acidithiobacillus thiooxidans and Leptospirillum ferrooxidans, which work at pH 1.5 to 2.5 and 25 to 35 °C, and thermophilic archaea such as Sulfolobus for hot reactors. In the indirect mechanism the microbes oxidise ferrous iron to ferric iron, and ferric iron then attacks the metal sulphide: CuS + Fe2(SO4)3 gives CuSO4 + 2 FeSO4 + S. In the direct mechanism the cells attach to the mineral and oxidise it. Methods are dump leaching, heap leaching, in situ (stope) leaching and tank (reactor) leaching. Copper is recovered from the leach liquor by cementation on scrap iron or by solvent extraction and electrowinning; gold in arsenopyrite is freed by biooxidation. Biosorption is the passive binding of metal ions to dead or living biomass such as algae (Sargassum), fungi and bacteria through carboxyl, hydroxyl, phosphate and amino groups of the cell wall, and it is used to remove metals from effluents. It differs from bioaccumulation, which needs living cells and energy.",
  why: "Bioleaching saves metals from poor ores with little energy, and biosorption removes toxic metals from wastewater cheaply.",
  history: [
    {"year":"1947","event":"Colmer and Hinkle isolate the iron oxidising bacterium Thiobacillus ferrooxidans from acid mine water."},
    {"year":"1958","event":"Kennecott's patent describes copper leaching from dumps using microbes."},
    {"year":"1986","event":"First commercial biooxidation plant for gold (BIOX) starts at Fairview, South Africa."},
  ],
  now: "Much of the world's copper and a growing share of gold and cobalt come from biomining, and biosorbents are used to polish industrial effluent.",
  how: [
    "Crush the ore, pile it as a heap on an impermeable pad and spray dilute acid to keep pH low.",
    "Microbes oxidise Fe2+ to Fe3+ (4 FeSO4 + O2 + 2 H2SO4 gives 2 Fe2(SO4)3 + 2 H2O) and sulphur to sulphuric acid, with air supplied.",
    "Ferric ion oxidises the metal sulphide to a soluble sulphate, which drains as pregnant leach liquor.",
    "Recover the metal from the liquor by cementation, solvent extraction and electrowinning; recycle the barren liquor.",
    "Biosorption: mix biomass with effluent, let metal bind, then separate and desorb with acid. Capacity q = V(C0 - Ce) / m in mg per g; removal percent = (C0 - Ce) / C0 x 100. Example: 100 mg per L falls to 20 mg per L gives 80 percent removal.",
  ],
  production: [
    {"title":"Copper and uranium","text":"Heap and dump leaching of low grade ores avoids smelting."},
    {"title":"Refractory gold","text":"Biooxidation of arsenopyrite releases locked gold for cyanide leaching."},
    {"title":"Effluent clean up","text":"Algal and fungal biomass remove Cd, Pb, Cu and Cr from industrial water."},
  ],
  keyPoints: [
    "Acidithiobacillus ferrooxidans oxidises both Fe2+ and sulphur; it is acidophilic and chemolithoautotrophic.",
    "Indirect leaching: ferric iron is the oxidant; direct leaching: cell contact with mineral.",
    "Acid mine drainage is uncontrolled bioleaching and a serious pollutant.",
    "Biosorption is passive and works with dead biomass; bioaccumulation needs living cells.",
    "Biosorption data are fitted with the Langmuir isotherm, q = qmax b Ce / (1 + b Ce).",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Ore preparation", '#3B82F6', "Crush and stack ore.", "Heap on lined pad.", "Low grade copper.", "Heap, dump, in situ, tank."),
      node('n1', 50, 74, 220, 40, "Microbial oxidation", '#EF4444', "Iron and sulphur oxidisers act.", "Fe2+ to Fe3+ with air.", "A. ferrooxidans.", "Write the equation."),
      node('n2', 50, 138, 220, 40, "Leach liquor", '#F59E0B', "Metal now in solution.", "Ferric attacks sulphide.", "CuSO4 solution.", "Called pregnant liquor."),
      node('n3', 50, 202, 220, 40, "Metal recovery", '#10B981', "Win pure metal.", "Cementation or SX-EW.", "Cu cathode.", "Barren liquor recycled."),
      node('n4', 50, 266, 220, 40, "Biosorption bed", '#8B5CF6', "Biomass binds ions.", "Pass effluent through column.", "Sargassum for Pb.", "Passive and fast."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Ore preparation", text: "Crush and stack ore. Heap on lined pad.", highlight: ['n0'] },
      { title: "Microbial oxidation", text: "Iron and sulphur oxidisers act. Fe2+ to Fe3+ with air.", highlight: ['n1'] },
      { title: "Leach liquor", text: "Metal now in solution. Ferric attacks sulphide.", highlight: ['n2'] },
      { title: "Metal recovery", text: "Win pure metal. Cementation or SX-EW.", highlight: ['n3'] },
      { title: "Biosorption bed", text: "Biomass binds ions. Pass effluent through column.", highlight: ['n4'] },
    ],
  },
};
