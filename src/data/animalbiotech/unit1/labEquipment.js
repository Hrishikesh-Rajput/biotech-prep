import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-lab-equipment",
  title: "Laboratory and Equipment: CO2 Incubator, Laminar Flow Hood, Aseptic Technique",
  summary: "The clean room, hood, incubator and habits that keep cultures sterile.",
  what: "A cell culture laboratory is arranged so that clean work is kept apart from dirty work. It usually has a sterile area for handling cells, an area for media preparation and washing, a storage area and an area for liquid nitrogen. The key instruments are the laminar flow hood, the CO2 incubator, an inverted microscope, a centrifuge, a water bath at 37 °C, an autoclave, a refrigerator and freezer, and liquid nitrogen storage. The laminar flow hood blows air through a HEPA filter, which removes 99.97 percent of particles of 0.3 micrometre, over the work surface in smooth layers, so that the work area stays sterile. A Class II biosafety cabinet also protects the worker, because it draws room air in at the front and filters the exhaust; a plain horizontal laminar flow hood protects only the culture. The CO2 incubator keeps 37 °C, high humidity (to stop evaporation) and 5 percent CO2, which with the bicarbonate in the medium holds pH near 7.4. The inverted microscope lets the worker look at cells growing on the bottom of the flask. Aseptic technique means all the habits that keep micro-organisms out: wiping surfaces and gloved hands with 70 percent ethanol, working slowly and not talking over open vessels, not passing the hand over open bottles, flame-free handling with sterile pipettes, using sterile disposables, autoclaving glassware and liquids at 121 °C, filtering heat-sensitive media through a 0.22 micrometre filter and cleaning spills at once.",
  why: "Almost every failed culture comes from a break in aseptic technique or a faulty incubator, so these basics decide success.",
  history: [
    {"year":"1884","event":"Petri dish is introduced by Julius Petri, a tool that made clean culture handling possible."},
    {"year":"1950s","event":"HEPA filtered laminar airflow work stations are developed for clean rooms."},
    {"year":"1960s","event":"The CO2 incubator with bicarbonate buffered medium becomes standard in cell culture labs."},
  ],
  now: "Class II biosafety cabinets and water-jacketed CO2 incubators with HEPA filters are normal in every cell culture lab.",
  how: [
    "Switch on the hood and wait a few minutes; wipe the surface with 70 percent ethanol.",
    "Place only the needed sterile items inside and wipe each bottle with ethanol.",
    "Open vessels only inside the hood, hold pipettes at an angle and never pass the hand over an open container.",
    "Work with the medium warmed to 37 °C in the water bath, and use a fresh pipette for each bottle.",
    "Place the cultures in the CO2 incubator at 37 °C and 5 percent CO2 with a humidity tray.",
    "After work, remove waste, wipe the surface with ethanol and decontaminate the discarded cultures.",
  ],
  production: [
    {"title":"Sterile handling","text":"Hood and ethanol protect the culture from air-borne organisms."},
    {"title":"Controlled growth","text":"The incubator gives temperature, humidity and CO2 for pH control."},
    {"title":"Safety","text":"Class II cabinets protect the worker from infectious or genetically modified cells."},
  ],
  keyPoints: [
    "HEPA filter removes 99.97 percent of particles of 0.3 micrometre or larger.",
    "Horizontal laminar flow protects the culture; Class II biosafety cabinet protects culture, worker and environment.",
    "CO2 incubator: 37 °C, 5 percent CO2, high humidity; works with the bicarbonate buffer to keep pH about 7.4.",
    "Sterilise by autoclave (121 °C, 15 psi), dry heat, 0.22 micrometre filter, 70 percent ethanol and UV.",
    "Aseptic technique means no contact between the culture and any non-sterile surface.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Laminar flow hood", '#3B82F6', "Sterile work surface.", "HEPA filtered air flows in layers.", "Opening flasks and pipetting.", "Know HEPA 99.97 percent."),
      node('n1', 170, 20, 130, 60, "CO2 incubator", '#EF4444', "Warm humid growth chamber.", "37 °C, 5 percent CO2, water pan.", "Holds the culture flasks.", "Link to bicarbonate buffer."),
      node('n2', 20, 110, 130, 60, "Inverted microscope", '#F59E0B', "Views cells at the flask bottom.", "Phase contrast optics.", "Check confluence and contamination.", "Daily check."),
      node('n3', 170, 110, 130, 60, "Water bath", '#10B981', "Warms media.", "37 °C.", "Thawing frozen vials.", "Clean often; it is a source of fungi."),
      node('n4', 20, 200, 130, 60, "Autoclave", '#8B5CF6', "Steam sterilisation.", "121 °C, 15 psi, 15 to 20 min.", "Glassware and media.", "Not for serum."),
      node('n5', 170, 200, 130, 60, "Liquid N2 store", '#3B82F6', "Long-term storage.", "-196 °C in liquid or -135 °C in vapour.", "Cell banks.", "Wear face shield."),
    ],
    edges: [],
    steps: [
      { title: "Laminar flow hood", text: "Sterile work surface. HEPA filtered air flows in layers.", highlight: ['n0'] },
      { title: "CO2 incubator", text: "Warm humid growth chamber. 37 °C, 5 percent CO2, water pan.", highlight: ['n1'] },
      { title: "Inverted microscope", text: "Views cells at the flask bottom. Phase contrast optics.", highlight: ['n2'] },
      { title: "Water bath", text: "Warms media. 37 °C.", highlight: ['n3'] },
      { title: "Autoclave", text: "Steam sterilisation. 121 °C, 15 psi, 15 to 20 min.", highlight: ['n4'] },
      { title: "Liquid N2 store", text: "Long-term storage. -196 °C in liquid or -135 °C in vapour.", highlight: ['n5'] },
    ],
  },
};
