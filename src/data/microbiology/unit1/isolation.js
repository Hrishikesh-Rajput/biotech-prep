import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-isolation",
  title: "Isolation of Industrial Microbes",
  summary: "Sampling, enrichment, serial dilution, streak, spread and pour plate methods.",
  what: "Isolation means separating the wanted microbe from a mixed natural population to get a pure culture, which is a population grown from a single cell and containing one kind of organism. The steps are sampling, enrichment, dilution, plating and purification. For sampling, soil is the best source for antibiotic and enzyme producers, taken about 5 to 15 cm deep with a sterile spatula; compost, water, sewage and hot springs are other sources. In enrichment culture the sample is grown in a liquid medium that favours the target microbe, for example starch as sole carbon source for amylase producers, so it becomes dominant. In serial dilution 1 mL is moved into 9 mL of sterile saline again and again to make ten-fold dilutions, and plates with 30 to 300 colonies are counted. The streak plate thins cells over the agar surface to give single colonies and is used for purification. The spread plate puts 0.1 mL of a dilution on the agar surface with a bent glass rod, and the pour plate mixes 1 mL with molten agar at 45 to 50 degrees C so colonies grow inside and on the agar. The count is given as colony-forming units per mL, CFU per mL.",
  why: "A pure culture is the starting point for screening, strain improvement and all later work.",
  history: [
    {"year":"1881","event":"Robert Koch uses gelatin and then solid plates to grow pure cultures."},
    {"year":"1882","event":"Fanny and Walther Hesse introduce agar as a gelling agent in Koch's laboratory."},
    {"year":"1887","event":"Julius Petri designs the Petri dish."},
  ],
  now: "Selective media and plate counts remain the routine way to isolate and count microbes in industry and food testing.",
  how: [
    "Collect soil or water with a sterile tool and record place, date, pH and temperature.",
    "Enrich the sample in selective liquid medium for a few days, transferring 1 mL to fresh medium two or three times.",
    "Make serial ten-fold dilutions by moving 1 mL into 9 mL of sterile saline each time.",
    "Plate by streak, spread or pour method and incubate.",
    "Pick a well-separated colony and re-streak until all colonies look the same, then check under the microscope. Worked example: 150 colonies from 0.1 mL of the 10 to the minus 4 dilution give CFU per mL = 150 divided by 0.1 times 0.0001 = 1.5 times 10 to the 7.",
  ],
  production: [
    {"title":"Antibiotic and enzyme hunting","text":"Soil isolates give new Streptomyces and Bacillus strains that make drugs and enzymes."},
    {"title":"Counting","text":"Viable counts of food, water and fermentation broth use spread and pour plates."},
    {"title":"Stock cultures","text":"A single isolated colony becomes the pure stock kept in a culture collection."},
  ],
  keyPoints: [
    "Order: sampling, enrichment, dilution, plating, purification.",
    "Countable plates have 30 to 300 colonies.",
    "CFU per mL = colonies divided by (volume plated in mL times dilution factor).",
    "Streak plate purifies; spread and pour plates count.",
    "Pour plate uses molten agar at 45 to 50 degrees C, which can harm heat-sensitive cells.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Sampling", '#3B82F6', "Take a sample from a rich natural source.", "Sterile spatula, 5 to 15 cm soil.", "Soil for Streptomyces.", "Record place and date."),
      node('n1', 50, 74, 220, 40, "Enrichment", '#EF4444', "Make the target microbe dominant.", "Selective liquid medium and transfers.", "Starch medium for amylase.", "Selective conditions."),
      node('n2', 50, 138, 220, 40, "Serial dilution", '#F59E0B', "Thin the sample.", "1 mL into 9 mL saline each step.", "10 to the minus 1 to minus 6.", "Count 30 to 300 colonies."),
      node('n3', 50, 202, 220, 40, "Streak plate", '#10B981', "Get single colonies.", "Loop spreads cells in sections.", "Pure culture.", "For purification."),
      node('n4', 50, 266, 220, 40, "Spread plate", '#8B5CF6', "Count surface colonies.", "0.1 mL spread with glass rod.", "CFU per mL.", "No heat exposure."),
      node('n5', 50, 330, 220, 40, "Pour plate", '#3B82F6', "Count colonies inside and on agar.", "1 mL mixed with agar at 45 to 50 degrees C.", "Low count samples.", "Heat risk."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Sampling", text: "Take a sample from a rich natural source. Sterile spatula, 5 to 15 cm soil.", highlight: ['n0'] },
      { title: "Enrichment", text: "Make the target microbe dominant. Selective liquid medium and transfers.", highlight: ['n1'] },
      { title: "Serial dilution", text: "Thin the sample. 1 mL into 9 mL saline each step.", highlight: ['n2'] },
      { title: "Streak plate", text: "Get single colonies. Loop spreads cells in sections.", highlight: ['n3'] },
      { title: "Spread plate", text: "Count surface colonies. 0.1 mL spread with glass rod.", highlight: ['n4'] },
      { title: "Pour plate", text: "Count colonies inside and on agar. 1 mL mixed with agar at 45 to 50 degrees C.", highlight: ['n5'] },
    ],
  },
};
