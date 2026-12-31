import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-laboratory-aseptic",
  title: "Laboratory Design, Sterilization and Aseptic Technique",
  summary: "Clean rooms, sterilising media and tools, and preparing explants.",
  what: "A tissue culture laboratory is arranged as separate areas along the work flow: washing and storage, media preparation, sterilisation (autoclave and oven), the transfer area with a laminar air flow cabinet, the culture or growth room and an observation or hardening area. Aseptic technique means keeping every material free of bacteria and fungi, because the rich medium also feeds contaminants. Media and glassware are sterilised in an autoclave at 121 °C and 15 psi for 15 to 20 minutes. Heat-labile chemicals such as gibberellic acid, zeatin and some vitamins are filter sterilised through a 0.22 micrometre membrane. Dry heat at 160 to 180 °C sterilises glass and metal tools, and tools are dipped in alcohol and flamed during work. A laminar air flow cabinet blows air through a HEPA filter that removes particles of 0.3 micrometre or more, and a UV lamp is used before work. The explant is surface sterilised with 70 percent ethanol for about 30 to 60 seconds, then sodium hypochlorite (about 1 to 2 percent) for 10 to 20 minutes or mercuric chloride (0.1 percent) for 2 to 10 minutes, with a drop of Tween 20 as wetting agent, and rinsed three times with sterile distilled water. Culture rooms are kept at about 25 plus or minus 2 °C with a 16 hour light and 8 hour dark cycle.",
  why: "Contamination is the commonest cause of lost cultures, so sterility decides success.",
  history: [
    {"year":"1879","event":"Chamberland builds the pressure steam sterilizer."},
    {"year":"1939","event":"White and others show aseptic root and callus cultures can be kept for years."},
    {"year":"1960s","event":"Laminar air flow cabinets become standard in culture labs."},
  ],
  now: "Plant culture labs use HEPA hoods, closed vessels and plant preservative mixtures to cut contamination.",
  how: [
    "Wash glassware, prepare the medium, set pH and autoclave it.",
    "Collect healthy explants, wash under tap water with detergent.",
    "In the hood dip in 70 percent ethanol, then in hypochlorite or mercuric chloride.",
    "Rinse three times in sterile distilled water and trim damaged ends.",
    "Place the explant on the medium using flamed forceps and seal the vessel.",
    "Incubate in the growth room at 25 °C with 16 hour light.",
  ],
  production: [
    {"title":"Contamination control","text":"Bacteria and fungi are kept out by hood work and flaming."},
    {"title":"Heat labile additives","text":"Filter sterilisation protects hormones and vitamins."},
    {"title":"Explant choice","text":"Young, healthy tissue gives clean, responsive cultures."},
  ],
  keyPoints: [
    "Autoclave: 121 °C, 15 psi, 15 to 20 minutes.",
    "Filter size for sterilisation is 0.22 micrometre; HEPA removes 0.3 micrometre particles.",
    "Mercuric chloride is 0.1 percent and is toxic; hypochlorite is 1 to 2 percent.",
    "Culture room: 25 plus or minus 2 °C, 16 hour photoperiod.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Washing area", '#3B82F6', "Cleans glassware.", "Detergent and rinse.", "Sinks.", "Start of workflow."),
      node('n1', 170, 20, 130, 60, "Media room", '#EF4444', "Makes medium.", "Weigh, dissolve, pH.", "Balance and pH meter.", "Stocks stored cold."),
      node('n2', 20, 110, 130, 60, "Autoclave", '#F59E0B', "Sterilises.", "121 °C, 15 psi.", "Media and tools.", "15 to 20 minutes."),
      node('n3', 170, 110, 130, 60, "Transfer room", '#10B981', "Aseptic work.", "Laminar hood, HEPA.", "Inoculation.", "UV before use."),
      node('n4', 20, 200, 130, 60, "Culture room", '#8B5CF6', "Growth.", "25 °C, 16 hour light.", "Shelves.", "Check daily."),
      node('n5', 170, 200, 130, 60, "Surface sterilant", '#3B82F6', "Kills microbes on explant.", "Ethanol, NaOCl, HgCl2.", "Rinse three times.", "Over-exposure kills tissue."),
    ],
    edges: [],
    steps: [
      { title: "Washing area", text: "Cleans glassware. Detergent and rinse.", highlight: ['n0'] },
      { title: "Media room", text: "Makes medium. Weigh, dissolve, pH.", highlight: ['n1'] },
      { title: "Autoclave", text: "Sterilises. 121 °C, 15 psi.", highlight: ['n2'] },
      { title: "Transfer room", text: "Aseptic work. Laminar hood, HEPA.", highlight: ['n3'] },
      { title: "Culture room", text: "Growth. 25 °C, 16 hour light.", highlight: ['n4'] },
      { title: "Surface sterilant", text: "Kills microbes on explant. Ethanol, NaOCl, HgCl2.", highlight: ['n5'] },
    ],
  },
};
