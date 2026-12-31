import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-in-situ",
  title: "In Situ Bioremediation Methods",
  summary: "Treating polluted soil or groundwater where it lies: bioventing, biosparging, biostimulation, bioaugmentation.",
  what: "In situ bioremediation treats contaminated soil or groundwater in place, without digging it out, so it is cheaper and causes less disturbance. Bioventing pumps air at a very low rate through wells into the unsaturated (vadose) zone above the water table so that native microbes get oxygen; the flow is kept low to give time for degradation and to avoid stripping volatile compounds into the air, and nutrients or moisture may be added. Biosparging injects air under pressure into the saturated zone below the water table; air bubbles rise, add oxygen to groundwater and also strip some volatiles up to the vadose zone, where bioventing can handle them. Biostimulation means adding nutrients, oxygen sources or other additives to stimulate the native microbes. Bioaugmentation means adding selected or engineered microbes when the native population cannot degrade the pollutant, as with chlorinated solvents and Dehalococcoides. Related in situ options are natural attenuation, oxygen release compounds such as magnesium peroxide, hydrogen peroxide, and permeable reactive barriers. In situ methods suit permeable soils, and work poorly in tight clay where fluids do not flow.",
  why: "These methods clean large or deep sites such as under buildings or aquifers without costly excavation.",
  history: [
    {"year":"1988","event":"Hinchee and co-workers field test bioventing of fuel-contaminated soil at a US Air Force site."},
    {"year":"1989","event":"Biostimulation with oleophilic fertiliser is applied to Alaskan shores after the Exxon Valdez spill."},
    {"year":"1990s","event":"Bioaugmentation with Dehalococcoides is shown to dechlorinate tetrachloroethene and trichloroethene to ethene."},
  ],
  now: "Bioventing, sparging and stimulated or augmented anaerobic treatment are routine for fuel and solvent plumes.",
  how: [
    "Survey the site and install injection and monitoring wells in the polluted zone.",
    "For bioventing, blow air slowly into the vadose zone; for biosparging, inject air below the water table.",
    "For biostimulation, deliver nutrients, electron acceptors or electron donors through wells or by spraying.",
    "For bioaugmentation, inoculate a culture adapted to the pollutant, and give it food and suitable conditions.",
    "Measure soil gas (O2 falls, CO2 rises), groundwater and microbial counts until the target is reached.",
  ],
  production: [
    {"title":"Petrol station leaks","text":"Bioventing removes diesel and petrol residues from soil above the water table."},
    {"title":"Groundwater plumes","text":"Biosparging supplies oxygen to degrade BTEX in aquifers."},
    {"title":"Chlorinated solvents","text":"Donor addition plus Dehalococcoides gives complete dechlorination to harmless ethene."},
  ],
  keyPoints: [
    "Bioventing is for the vadose zone with low air flow; biosparging is for the saturated zone.",
    "Biostimulation adds nutrients or oxygen; bioaugmentation adds microbes.",
    "Success needs a permeable soil; tight clay limits delivery.",
    "Oxygen use and CO2 production in soil gas show that biodegradation is occurring.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Bioventing", '#3B82F6', "Air to the unsaturated soil.", "Low flow through vent wells; blower; O2 and moisture reach microbes.", "Diesel-spill soil above the water table.", "Low air flow avoids volatilisation."),
      node('n1', 50, 74, 220, 40, "Biosparging", '#EF4444', "Air into the saturated zone.", "Compressed air from sparge wells rises through groundwater.", "BTEX plume below a petrol station.", "Below the water table."),
      node('n2', 50, 138, 220, 40, "Biostimulation", '#F59E0B', "Feed the native microbes.", "Inject N, P, electron acceptors or donors.", "Fertiliser on oiled beaches.", "Native population is used."),
      node('n3', 50, 202, 220, 40, "Bioaugmentation", '#10B981', "Add special microbes.", "Inoculate degraders; supply nutrients and conditions.", "Dehalococcoides for TCE.", "Needed if no native degraders exist."),
      node('n4', 50, 266, 220, 40, "Other in situ aids", '#8B5CF6', "Support the main methods.", "Peroxide release compounds, permeable reactive barriers, natural attenuation.", "Magnesium peroxide in a trench.", "Mention natural attenuation."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Bioventing", text: "Air to the unsaturated soil. Low flow through vent wells; blower; O2 and moisture reach microbes.", highlight: ['n0'] },
      { title: "Biosparging", text: "Air into the saturated zone. Compressed air from sparge wells rises through groundwater.", highlight: ['n1'] },
      { title: "Biostimulation", text: "Feed the native microbes. Inject N, P, electron acceptors or donors.", highlight: ['n2'] },
      { title: "Bioaugmentation", text: "Add special microbes. Inoculate degraders; supply nutrients and conditions.", highlight: ['n3'] },
      { title: "Other in situ aids", text: "Support the main methods. Peroxide release compounds, permeable reactive barriers, natural attenuation.", highlight: ['n4'] },
    ],
  },
};
