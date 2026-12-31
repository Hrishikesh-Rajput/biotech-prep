import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-biomonitoring",
  title: "Biomonitoring, Biosensors and Bioindicators",
  summary: "Using living organisms and biological sensors to detect and measure pollution.",
  what: "Biomonitoring means using living organisms or their responses to measure the quality of the environment over time, while chemical tests give only a snapshot at the moment of sampling. A bioindicator is a species or community whose presence, absence or condition shows an environmental state: lichens are sensitive to sulfur dioxide (few or no lichens in a city centre), stonefly, mayfly and caddisfly larvae (EPT group) live only in clean, oxygen-rich water, while sludge worms (Tubifex), bloodworms (chironomid larvae), rat-tailed maggots and Euglena survive in organic polluted water, and E. coli signals faecal pollution. Some plants such as tobacco variety Bel-W3 develop leaf spots in ozone, and mussels, which filter large water volumes and store metals, are used in Mussel Watch programmes as accumulation indicators. Indices summarise the data: the biotic index, saprobic index and BMWP score give water a quality class, and the Shannon diversity index falls as pollution rises. Bioassays expose test species (Daphnia, fish, algae, luminescent bacteria) to an effluent and measure the dose that kills half of them (LC50) or causes an effect in half (EC50). A biosensor is an analytical device that joins a biological recognition element (enzyme, antibody, whole cell, nucleic acid) to a transducer that changes the biological reaction into an electrical or optical signal, which is amplified and displayed. The first biosensor was the glucose oxidase enzyme electrode of Leland Clark and Lyons in 1962. Environmental examples are the BOD biosensor (yeast Trichosporon cutaneum on an oxygen electrode, result in about 15 to 30 minutes instead of 5 days), the Microtox test (bioluminescent Vibrio fischeri loses light when toxic chemicals are present), cholinesterase inhibition sensors for organophosphate and carbamate pesticides, whole-cell sensors for mercury (mer promoter fused to lux or GFP), arsenic (ars promoter) and aromatic hydrocarbons, and immunosensors for pesticides. Transducers may be electrochemical (amperometric, potentiometric), optical (fluorescence, luminescence), piezoelectric or thermal. Advantages are specificity, speed, small size and low cost; limits are the short life of biological material and interference.",
  why: "Biological responses show the actual harm to life and give early warning that instruments alone may miss.",
  history: [
    {"year":"1962","event":"Clark and Lyons describe the first enzyme electrode (glucose oxidase)."},
    {"year":"1977","event":"Karube and co-workers develop a microbial sensor for BOD estimation."},
    {"year":"1980s","event":"Microtox with Vibrio fischeri becomes a standard rapid toxicity test."},
  ],
  now: "Whole-cell biosensors, biochips and field kits give rapid on-site detection of metals and pesticides in water.",
  how: [
    "Choose a sensitive organism or bioreceptor suited to the pollutant.",
    "Expose it to the sample (field survey, bioassay or sensor chamber).",
    "The biological response (death, light loss, oxygen use, current change) is converted by the transducer into a signal.",
    "The signal is amplified, calibrated and read as concentration, index or toxicity (LC50).",
    "Worked example: if 50 percent of Daphnia die at a 25 percent effluent dilution after 48 hours, the 48 h LC50 is 25 percent effluent; a lower LC50 means more toxic.",
  ],
  production: [
    {"title":"Air monitoring","text":"Lichen maps show the SO2 zones of a city without any instrument."},
    {"title":"River quality","text":"Count of EPT insects and Tubifex gives a biotic index of a stream."},
    {"title":"Rapid toxicity and BOD","text":"Microtox and BOD biosensors give results in minutes for industrial effluent control."},
  ],
  keyPoints: [
    "Bioindicators: lichens for SO2, EPT insects for clean water, Tubifex and chironomids for organic pollution, E. coli for faecal pollution.",
    "Biosensor = bioreceptor + transducer + amplifier and display; first one was Clark's glucose electrode (1962).",
    "BOD biosensor uses Trichosporon cutaneum on an oxygen electrode and takes about 15 to 30 minutes.",
    "Microtox uses Vibrio fischeri light loss; whole-cell sensors use a promoter fused to lux or GFP.",
    "LC50 is the concentration that kills 50 percent of test organisms in a stated time; low LC50 means high toxicity.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Bioindicator", '#3B82F6', "Organism showing the state of the environment.", "Presence or absence is recorded in a survey.", "Lichens against SO2, Tubifex in sewage.", "Name one clean and one polluted indicator."),
      node('n1', 170, 20, 130, 60, "Bioassay", '#EF4444', "Test organisms exposed to a sample.", "Count deaths at several dilutions and find LC50.", "Daphnia 48 h test on effluent.", "Define LC50."),
      node('n2', 20, 110, 130, 60, "Bioreceptor", '#F59E0B', "The biological recognition part.", "Enzyme, antibody, whole cell or DNA binds the target.", "Acetylcholinesterase for pesticide.", "Specificity comes here."),
      node('n3', 170, 110, 130, 60, "Transducer", '#10B981', "Converts the reaction into a signal.", "Electrochemical, optical, piezoelectric or thermal.", "Oxygen electrode for BOD sensor.", "Name three types."),
      node('n4', 20, 200, 130, 60, "Amp and display", '#8B5CF6', "Strengthens and shows the signal.", "Signal processor gives a reading in units.", "Digital meter in a field kit.", "Draw as the last block."),
      node('n5', 170, 200, 130, 60, "Whole-cell sensor", '#3B82F6', "Engineered bacterium reports a pollutant.", "Promoter responds to metal and switches on lux or GFP.", "Mercury detection with mer-lux.", "Mention GM reporter genes."),
    ],
    edges: [],
    steps: [
      { title: "Bioindicator", text: "Organism showing the state of the environment. Presence or absence is recorded in a survey.", highlight: ['n0'] },
      { title: "Bioassay", text: "Test organisms exposed to a sample. Count deaths at several dilutions and find LC50.", highlight: ['n1'] },
      { title: "Bioreceptor", text: "The biological recognition part. Enzyme, antibody, whole cell or DNA binds the target.", highlight: ['n2'] },
      { title: "Transducer", text: "Converts the reaction into a signal. Electrochemical, optical, piezoelectric or thermal.", highlight: ['n3'] },
      { title: "Amp and display", text: "Strengthens and shows the signal. Signal processor gives a reading in units.", highlight: ['n4'] },
      { title: "Whole-cell sensor", text: "Engineered bacterium reports a pollutant. Promoter responds to metal and switches on lux or GFP.", highlight: ['n5'] },
    ],
  },
};
