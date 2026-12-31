import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-screening",
  title: "Screening of Industrial Microbes",
  summary: "Primary and secondary screening from many isolates to the best producer.",
  what: "Screening means detecting and selecting, out of a large number of isolates, the few that make the wanted product and then choosing the best one. It begins with simple, cheap and fast tests and moves to detailed tests on fewer strains. Primary screening only detects producers and is qualitative. In the crowded plate technique a soil dilution is plated so densely that colonies touch, and a colony with a clear zone around it may make an antibiotic. Auxanography tests growth factors: a mutant that needs a vitamin or amino acid grows only around the disc or colony that supplies it. Enzyme zones appear on plates that contain the substrate: starch agar with iodine for amylase, skim milk agar for protease and tributyrin agar for lipase, and the hydrolysis ratio is zone diameter divided by colony diameter. Secondary qualitative screening grows the best isolates in shake flasks and uses chromatography, bioassay and spectra to show what the product is, and dereplication removes already known compounds. Secondary quantitative screening measures how much product is made, the titre in g per L, by HPLC, titration or enzyme assay. The chosen strain then goes to pilot-scale trials.",
  why: "Only a tiny fraction of isolates are useful, so a stepwise filter saves time and money.",
  history: [
    {"year":"1928","event":"Fleming notices a clear zone of bacterial killing around a Penicillium colony."},
    {"year":"1940s","event":"Waksman's team screens thousands of soil actinomycetes for antibiotics, which leads to streptomycin in 1943."},
    {"year":"1950s","event":"Shake flask and bioassay screening becomes the routine tool of antibiotic companies."},
  ],
  now: "Robotic plate readers and high-throughput assays screen thousands of strains a day.",
  how: [
    "Plate the isolates and run a primary test: crowded plate, auxanography or enzyme zone.",
    "Pick colonies with clear zones or growth around them and purify them.",
    "Grow these in shake flasks for secondary qualitative screening: chromatography, bioassay, dereplication.",
    "Measure the titre and yield in replicate flasks or small fermenters for secondary quantitative screening.",
    "Choose the best strain by yield, stability and safety, and send it to pilot-scale trial.",
  ],
  production: [
    {"title":"Antibiotic discovery","text":"Crowded plates and bioassays find new Streptomyces antibiotics."},
    {"title":"Enzyme producers","text":"Clear zones on starch, milk or tributyrin agar find amylase, protease and lipase makers."},
    {"title":"Vitamin and amino acid producers","text":"Auxanography finds organisms that make growth factors."},
  ],
  keyPoints: [
    "Screening goes from many to few strains and from cheap to detailed tests.",
    "Primary = detect (qualitative); secondary = confirm and measure.",
    "Hydrolysis ratio = zone diameter divided by colony diameter.",
    "Crowded plate: antibiotics. Auxanography: growth factors. Zones: enzymes.",
    "Dereplication avoids rediscovering known compounds.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Isolates", '#3B82F6', "Hundreds to thousands of colonies.", "From soil dilution plates.", "Soil colonies.", "Start of the funnel."),
      node('n1', 50, 74, 220, 40, "Primary screening", '#EF4444', "Detect producers on plates.", "Crowded plate, auxanography, enzyme zone.", "Clear zone around colony.", "Qualitative."),
      node('n2', 50, 138, 220, 40, "Secondary qualitative", '#F59E0B', "Identify the product.", "Shake flask, chromatography, bioassay.", "Dereplication.", "Is it new?"),
      node('n3', 50, 202, 220, 40, "Secondary quantitative", '#10B981', "Measure the amount.", "HPLC, titration, enzyme assay.", "Titre in g per L.", "Quantitative."),
      node('n4', 50, 266, 220, 40, "Pilot trial", '#8B5CF6', "Test the best strain at larger scale.", "Small fermenter run.", "Best strain chosen.", "Final selection."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Isolates", text: "Hundreds to thousands of colonies. From soil dilution plates.", highlight: ['n0'] },
      { title: "Primary screening", text: "Detect producers on plates. Crowded plate, auxanography, enzyme zone.", highlight: ['n1'] },
      { title: "Secondary qualitative", text: "Identify the product. Shake flask, chromatography, bioassay.", highlight: ['n2'] },
      { title: "Secondary quantitative", text: "Measure the amount. HPLC, titration, enzyme assay.", highlight: ['n3'] },
      { title: "Pilot trial", text: "Test the best strain at larger scale. Small fermenter run.", highlight: ['n4'] },
    ],
  },
};
