import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-anaerobic-treatment",
  title: "Anaerobic Treatment and Biogas",
  summary: "How oxygen-free digestion cleans strong waste and makes methane.",
  what: "Anaerobic treatment breaks down organic matter without oxygen and ends in biogas, a mixture of about 60 to 70 percent methane and 30 to 40 percent CO2 with traces of H2S. It suits strong wastes (COD above about 1000 to 2000 mg/L) and sewage sludge. There are four steps done by a team of microbes. Hydrolysis: fermentative bacteria break polymers (carbohydrates, proteins, fats) into sugars, amino acids and fatty acids. Acidogenesis: these become volatile fatty acids, alcohols, H2 and CO2. Acetogenesis: acetogens convert the fatty acids to acetate, H2 and CO2. Methanogenesis: archaea make methane either from acetate (Methanosaeta, Methanosarcina; acetoclastic) or from H2 and CO2 (hydrogenotrophic). Methanogens are strict anaerobes, grow slowly and are sensitive to pH below 6.5, to temperature drops and to toxins. Standard digesters run at mesophilic 35 degrees C (30 to 38) or thermophilic 50 to 60 degrees C, with retention times of 15 to 30 days for sludge. The UASB (upflow anaerobic sludge blanket) reactor, developed by Lettinga, treats waste water in hours: it holds dense granules (1 to 3 mm) of microbes in a sludge blanket, and a gas-liquid-solid (GLS) separator at the top splits gas, water and sludge. Methane yield: one kg of COD removed gives about 0.35 m3 of methane at 0 degrees C and 1 atm (350 L CH4 per kg COD, from 64 g COD per mole CH4 and 22.4 L per mole).",
  why: "Anaerobic treatment needs no aeration energy, makes little sludge and gives methane as fuel.",
  history: [
    {"year":"1895","event":"Sewage gas from a septic tank is collected at Exeter, England, and used to light street lamps."},
    {"year":"1906","event":"Imhoff tank is introduced, separating settling from sludge digestion."},
    {"year":"1970s","event":"Gatze Lettinga and colleagues at Wageningen, Netherlands, develop the UASB reactor."},
  ],
  now: "UASB reactors are widely used for distillery, brewery and food waste water, and in India for sewage (Kanpur and Mirzapur plants).",
  how: [
    "Feed enters the digester. Hydrolytic bacteria break polymers into soluble monomers.",
    "Acidogens ferment them to volatile fatty acids, H2 and CO2. Acetogens turn the acids to acetate and H2.",
    "Methanogens make CH4: acetate gives CH4 plus CO2, and 4 H2 plus CO2 gives CH4 plus 2 H2O.",
    "In a UASB, feed is pumped in at the bottom, rises through the granular sludge blanket, and the GLS separator on top collects the biogas and lets the sludge settle back.",
    "Methane yield worked example: Q = 1000 m3/d, COD in = 5 kg/m3 and 80 percent removal. COD removed = 1000 x 5 x 0.8 = 4000 kg/d. CH4 = 0.35 x 4000 = 1400 m3/d. If biogas is 65 percent methane, biogas = 1400/0.65 = about 2150 m3/d.",
    "Control pH 6.8 to 7.4, temperature 35 degrees C and a steady feed; add alkalinity if volatile acids build up.",
  ],
  production: [
    {"title":"Sewage sludge digestion","text":"Primary and waste sludge is digested to cut volume and kill pathogens and to give biogas."},
    {"title":"Industrial effluents","text":"UASB plants treat strong waste from distilleries, sugar mills, dairies and breweries."},
    {"title":"Rural biogas","text":"Household digesters with cow dung give cooking gas and slurry manure."},
  ],
  keyPoints: [
    "Four stages: hydrolysis, acidogenesis, acetogenesis, methanogenesis.",
    "Biogas is about 60 to 70 percent CH4 and 30 to 40 percent CO2. Methanogens are archaea and strict anaerobes.",
    "Methane yield about 0.35 m3 CH4 per kg COD removed (STP). CH4 volume = 0.35 x COD removed.",
    "UASB: granular sludge blanket, GLS separator, HRT of hours. Mesophilic 35 degrees C, thermophilic 50 to 60 degrees C.",
    "Advantages: low energy, low sludge, biogas. Disadvantages: slow start-up and sensitive to toxins and pH.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Hydrolysis", '#3B82F6', "Polymers to monomers.", "Extracellular enzymes of fermenters.", "Starch to sugars, protein to amino acids.", "Often the slow step for solids."),
      node('n1', 170, 20, 130, 60, "Acidogenesis", '#EF4444', "Monomers to acids.", "Fermentation to VFA, alcohols, H2, CO2.", "Acetic, propionic, butyric acid.", "pH may fall here."),
      node('n2', 20, 110, 130, 60, "Acetogenesis", '#F59E0B', "Acids to acetate.", "Syntrophic bacteria give acetate, H2, CO2.", "Needs low H2 pressure.", "Partner with methanogens."),
      node('n3', 170, 110, 130, 60, "Methanogenesis", '#10B981', "Final CH4 production.", "Archaea use acetate or H2 plus CO2.", "Methanosaeta, Methanobacterium.", "Strict anaerobes, slow growth."),
      node('n4', 20, 200, 130, 60, "UASB reactor", '#8B5CF6', "Upflow granular sludge blanket.", "Feed at bottom, GLS separator at top.", "Treats waste water in hours.", "Draw granules and gas hood."),
      node('n5', 170, 200, 130, 60, "Digester", '#3B82F6', "Stirred heated tank.", "Sludge held 15 to 30 days at 35 degrees C.", "Gives biogas for heating.", "Name the gas parts."),
    ],
    edges: [],
    steps: [
      { title: "Hydrolysis", text: "Polymers to monomers. Extracellular enzymes of fermenters.", highlight: ['n0'] },
      { title: "Acidogenesis", text: "Monomers to acids. Fermentation to VFA, alcohols, H2, CO2.", highlight: ['n1'] },
      { title: "Acetogenesis", text: "Acids to acetate. Syntrophic bacteria give acetate, H2, CO2.", highlight: ['n2'] },
      { title: "Methanogenesis", text: "Final CH4 production. Archaea use acetate or H2 plus CO2.", highlight: ['n3'] },
      { title: "UASB reactor", text: "Upflow granular sludge blanket. Feed at bottom, GLS separator at top.", highlight: ['n4'] },
      { title: "Digester", text: "Stirred heated tank. Sludge held 15 to 30 days at 35 degrees C.", highlight: ['n5'] },
    ],
  },
};
