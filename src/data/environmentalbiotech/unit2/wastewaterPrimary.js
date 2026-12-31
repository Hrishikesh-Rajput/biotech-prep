import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-wastewater-primary",
  title: "Waste Water Characteristics and Primary Treatment",
  summary: "What sewage contains and how screens, grit and settling clean up the first part.",
  what: "Waste water is used water from homes, industry and runoff. Domestic sewage is more than 99 percent water; the rest is dissolved and suspended organic matter, nutrients (nitrogen and phosphorus), salts and microbes including pathogens. Its strength is measured by BOD, COD, total suspended solids (TSS), total nitrogen and total phosphorus. Medium-strength sewage has a BOD of about 200 mg/L, a COD of about 500 mg/L and TSS of about 200 mg/L (Metcalf and Eddy). Industrial effluents from food, dairy, distillery or tannery can be 10 to 100 times stronger. Treatment is done in stages. Preliminary treatment uses bar screens to remove rags and plastics and a grit chamber (flow velocity about 0.3 m/s) to settle sand and gravel. Primary treatment is plain sedimentation in a clarifier for 1.5 to 2.5 hours, which removes about 60 percent of suspended solids and 25 to 40 percent of BOD. The settled solid is raw primary sludge and floating grease is skimmed off. Oil and grease are also removed by skimming tanks, and flow is evened out in an equalization tank.",
  why: "Primary treatment removes the easy settleable load cheaply, so the biological stage that follows is smaller and works better.",
  history: [
    {"year":"1858","event":"The Great Stink of London leads to Bazalgette's big sewer system that carries sewage away from the city."},
    {"year":"1906","event":"Karl Imhoff designs the Imhoff tank for settling and digesting sludge in one unit."},
    {"year":"1974","event":"India passes the Water (Prevention and Control of Pollution) Act and sets up pollution control boards."},
  ],
  now: "Primary treatment is the first unit in every sewage treatment plant, and effluent must meet pollution control board standards before discharge.",
  how: [
    "Raw sewage enters through coarse and fine bar screens. Screenings are removed and sent to landfill.",
    "The flow passes through a grit chamber. Sand and gravel settle because they are heavy, while organic matter stays suspended.",
    "An equalization tank evens out flow and strength so the later units get a steady load.",
    "In the primary clarifier the water moves slowly for 1.5 to 2.5 hours. Solids settle to the cone as primary sludge and grease floats up and is skimmed.",
    "Primary sludge (about 3 to 6 percent solids) is pumped to the digester. Clarified primary effluent goes to secondary treatment.",
    "Worked example: sewage BOD is 250 mg/L. If primary settling removes 30 percent, the BOD going to the next stage is 250 x 0.70 = 175 mg/L. TSS 220 mg/L with 60 percent removal leaves 88 mg/L.",
  ],
  production: [
    {"title":"Sewage treatment plants","text":"Screens, grit chambers and clarifiers are the standard first units in municipal plants."},
    {"title":"Industrial pretreatment","text":"Dairies, slaughterhouses and tanneries use oil and grease traps and equalization before sending effluent to a common plant."},
    {"title":"Septic systems","text":"Septic tanks and Imhoff tanks do primary settling for houses and small colonies."},
  ],
  keyPoints: [
    "Waste water is over 99 percent water. Strength is judged by BOD, COD, TSS, nitrogen and phosphorus.",
    "Medium sewage: BOD about 200 mg/L, COD about 500 mg/L, TSS about 200 mg/L.",
    "Preliminary: screens plus grit chamber. Primary: sedimentation for 1.5 to 2.5 h.",
    "Primary settling removes about 60 percent of TSS and 25 to 40 percent of BOD.",
    "Primary sludge goes to digestion. Primary treatment is purely physical, with no microbes working.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Raw sewage", '#3B82F6', "Water with organic matter, nutrients and microbes.", "Flows by gravity to the plant inlet.", "BOD about 200 mg/L.", "Quote typical BOD, COD and TSS values."),
      node('n1', 50, 74, 220, 40, "Bar screens", '#EF4444', "Remove large objects like rags and plastic.", "Parallel bars with 15 to 50 mm gaps catch debris.", "Screenings go to landfill.", "Protects pumps from clogging."),
      node('n2', 50, 138, 220, 40, "Grit chamber", '#F59E0B', "Settles sand, gravel and silt.", "Velocity kept near 0.3 m/s so only heavy grit drops.", "Prevents wear of pumps.", "Organic matter must stay suspended."),
      node('n3', 50, 202, 220, 40, "Primary clarifier", '#10B981', "Settles suspended solids.", "Retention 1.5 to 2.5 h, scrapers move sludge to hopper.", "Removes 60 percent TSS and 30 percent BOD.", "Name the output: primary sludge."),
      node('n4', 50, 266, 220, 40, "Primary sludge", '#8B5CF6', "Wet solid from the clarifier.", "Pumped to thickener and digester.", "Biogas is made from it.", "Link to anaerobic treatment."),
      node('n5', 50, 330, 220, 40, "To secondary", '#3B82F6', "Clarified effluent with dissolved BOD left.", "Flows to aeration tank or filter.", "About 70 percent of BOD still present.", "Shows why biology is needed next."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Raw sewage", text: "Water with organic matter, nutrients and microbes. Flows by gravity to the plant inlet.", highlight: ['n0'] },
      { title: "Bar screens", text: "Remove large objects like rags and plastic. Parallel bars with 15 to 50 mm gaps catch debris.", highlight: ['n1'] },
      { title: "Grit chamber", text: "Settles sand, gravel and silt. Velocity kept near 0.3 m/s so only heavy grit drops.", highlight: ['n2'] },
      { title: "Primary clarifier", text: "Settles suspended solids. Retention 1.5 to 2.5 h, scrapers move sludge to hopper.", highlight: ['n3'] },
      { title: "Primary sludge", text: "Wet solid from the clarifier. Pumped to thickener and digester.", highlight: ['n4'] },
      { title: "To secondary", text: "Clarified effluent with dissolved BOD left. Flows to aeration tank or filter.", highlight: ['n5'] },
    ],
  },
};
