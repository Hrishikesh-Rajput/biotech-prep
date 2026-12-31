import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-pollution-types",
  title: "Water, Air and Soil Pollution: Sources, Effects and Standards",
  summary: "What pollutes water, air and soil, the harm it causes and the limits set to control it.",
  what: "Pollution is the addition of any substance or energy to the environment at a rate faster than it can be dispersed, broken down or made harmless, so that it harms living things. Water pollution comes from point sources (a drain or factory pipe) and non-point sources (farm runoff, rain washing roads). The main water pollutants are domestic sewage and organic waste, industrial effluent with heavy metals and chemicals, fertilisers and pesticides, oil, heat, and disease-causing microbes. Effects include oxygen loss and fish death, eutrophication (algal bloom caused by nitrate and phosphate), diseases like cholera and typhoid, fluorosis from excess fluoride, arsenic poisoning, and blue baby syndrome from nitrate. Air pollutants are particulate matter (PM10 and PM2.5), sulfur dioxide, nitrogen oxides, carbon monoxide, ozone, volatile organic compounds and greenhouse gases; sources are vehicles, power plants, industry, burning of crop residue and household fuel. Their effects are lung and heart disease, acid rain (SO2 and NOx), smog, global warming (CO2, CH4, N2O) and ozone layer damage by CFCs; the 1984 Bhopal gas tragedy, caused by methyl isocyanate leakage, is a major industrial air disaster. Soil pollution is caused by pesticides, chemical fertilisers, heavy metals (lead, cadmium, mercury, arsenic), industrial and mining waste, plastics and solid waste, and by salt build-up from irrigation; it lowers fertility, enters crops and groundwater, and harms soil microbes. Examples of heavy metal disease are Minamata disease (methylmercury) and Itai-itai disease (cadmium). Standards give the highest safe levels, set in India by the Bureau of Indian Standards (IS 10500 for drinking water), the Central Pollution Control Board (CPCB) and in the world by WHO. Typical drinking water limits are pH 6.5 to 8.5, total dissolved solids 500 mg/L desirable, nitrate 45 mg/L, fluoride 1.0 mg/L desirable (1.5 mg/L permissible), arsenic 0.01 mg/L, and no E. coli in 100 mL. Indian National Ambient Air Quality Standards (2009) give annual averages of 40 micrograms per cubic metre for PM2.5, 60 for PM10, 50 for SO2 and 40 for NO2.",
  why: "Without knowing the source, effect and legal limit of each pollutant, no treatment or control plan can be designed.",
  history: [
    {"year":"1952","event":"The Great London Smog kills thousands and leads to the first Clean Air Act (1956)."},
    {"year":"1956","event":"Minamata disease is officially identified in Japan and later traced to methylmercury in factory waste."},
    {"year":"1984","event":"The Bhopal gas tragedy releases methyl isocyanate; India passes the Environment Protection Act in 1986."},
  ],
  now: "Air quality indices, river quality monitoring and zero liquid discharge rules are used to enforce standards in Indian cities and industries.",
  how: [
    "Identify the source: point source (pipe) or non-point source (runoff).",
    "Sample the water, air or soil using standard methods.",
    "Measure the pollutant (pH, BOD, metals, PM, gases) in the laboratory or by instrument.",
    "Compare the result with the standard (for example nitrate 45 mg/L in drinking water).",
    "If the limit is exceeded, choose control: treatment, cleaner process, or ban.",
  ],
  production: [
    {"title":"Water quality control","text":"BIS IS 10500 and CPCB discharge standards decide whether treated water can be drunk or released into rivers."},
    {"title":"Air quality management","text":"Monitoring of PM2.5, PM10, SO2 and NO2 against NAAQS values triggers traffic and industry restrictions."},
    {"title":"Soil health","text":"Soil tests for heavy metals and pesticide residue guide use of bioremediation and safe crop choice."},
  ],
  keyPoints: [
    "Point source = single identifiable discharge; non-point source = diffuse runoff.",
    "Eutrophication = nutrient (N and P) enrichment causing algal bloom, oxygen loss and fish death.",
    "Air pollutants: PM, SO2, NOx, CO, O3, VOCs, greenhouse gases; acid rain from SO2 and NOx; ozone depletion from CFCs.",
    "Minamata = mercury, Itai-itai = cadmium, blue baby = nitrate, fluorosis = fluoride, Bhopal = methyl isocyanate.",
    "Standards: BIS IS 10500 (drinking water), CPCB (effluent, air), NAAQS 2009; WHO gives international guidelines.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Domestic sewage", '#3B82F6', "Organic matter, nutrients and microbes from homes.", "Drains to rivers; uses up oxygen.", "Cholera and typhoid outbreak.", "Cause is organic load."),
      node('n1', 170, 20, 130, 60, "Factory effluent", '#EF4444', "Metals, acids, solvents and dyes from factories.", "Released at a point source.", "Mercury giving Minamata disease.", "Name metal and disease."),
      node('n2', 20, 110, 130, 60, "Farm runoff", '#F59E0B', "Fertiliser, pesticide and soil washed by rain.", "Non-point source, enters lakes and groundwater.", "Algal bloom in a pond.", "Link with eutrophication."),
      node('n3', 170, 110, 130, 60, "Air emissions", '#10B981', "PM, SO2, NOx, CO, CFC and CO2.", "Released by vehicles, power plants and burning.", "Acid rain and smog.", "Give pollutant and effect pairs."),
      node('n4', 20, 200, 130, 60, "Soil contamination", '#8B5CF6', "Pesticides, metals, plastic and salts in soil.", "Deposited by waste, mining and irrigation.", "Cadmium in rice giving Itai-itai disease.", "Mention food chain entry."),
    ],
    edges: [],
    steps: [
      { title: "Domestic sewage", text: "Organic matter, nutrients and microbes from homes. Drains to rivers; uses up oxygen.", highlight: ['n0'] },
      { title: "Factory effluent", text: "Metals, acids, solvents and dyes from factories. Released at a point source.", highlight: ['n1'] },
      { title: "Farm runoff", text: "Fertiliser, pesticide and soil washed by rain. Non-point source, enters lakes and groundwater.", highlight: ['n2'] },
      { title: "Air emissions", text: "PM, SO2, NOx, CO, CFC and CO2. Released by vehicles, power plants and burning.", highlight: ['n3'] },
      { title: "Soil contamination", text: "Pesticides, metals, plastic and salts in soil. Deposited by waste, mining and irrigation.", highlight: ['n4'] },
    ],
  },
};
