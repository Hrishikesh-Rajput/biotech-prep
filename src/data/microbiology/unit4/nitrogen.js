import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-nitrogen",
  title: "Nitrogen Fixation",
  summary: "Turning nitrogen gas into ammonia.",
  what: "Biological nitrogen fixation is the conversion of nitrogen gas into ammonia by certain prokaryotes. The enzyme that does it is nitrogenase. It needs much ATP and is damaged by oxygen. Fixers may be free living or live with plants, as Rhizobium does in legume root nodules.",
  why: "It supplies usable nitrogen to the living world and reduces fertiliser need.",
  history: [
    {"year":"1888","event":"Beijerinck isolates root nodule bacteria."},
    {"year":"1893","event":"Winogradsky isolates a free-living anaerobic fixer."},
    {"year":"1960","event":"Nitrogen fixation is achieved in cell-free extracts."},
  ],
  now: "Biofertilisers are sold to farmers.",
  how: [
    "Legume roots release flavonoids.",
    "Rhizobium makes Nod factors.",
    "Bacteria enter through root hairs and form nodules.",
    "Leghaemoglobin keeps oxygen low.",
    "Nitrogenase reduces nitrogen to ammonia using about 16 ATP.",
  ],
  production: [
    {"title":"Biofertiliser","text":"Rhizobium and Azotobacter inoculants."},
    {"title":"Crop rotation","text":"Legumes restore soil."},
    {"title":"Research","text":"Transferring nif genes to cereals."},
  ],
  keyPoints: [
    "nif genes code for nitrogenase.",
    "Azotobacter is aerobic and free living.",
    "Anabaena fixes nitrogen in heterocysts.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Signal", '#3B82F6', "Plant and bacterium recognise.", "Flavonoids and Nod factors.", "Pea and Rhizobium.", "Host specific."),
      node('n1', 50, 74, 220, 40, "Infection", '#EF4444', "Bacteria enter root.", "Infection thread forms.", "Root hair curls.", "Cortex divides."),
      node('n2', 50, 138, 220, 40, "Nodule", '#F59E0B', "Home for bacteroids.", "Leghaemoglobin controls oxygen.", "Pink nodules.", "Symbiosis."),
      node('n3', 50, 202, 220, 40, "Fixation", '#10B981', "N2 to NH3.", "Nitrogenase with ATP.", "Ammonia to plant.", "Oxygen sensitive."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Signal", text: "Plant and bacterium recognise. Flavonoids and Nod factors.", highlight: ['n0'] },
      { title: "Infection", text: "Bacteria enter root. Infection thread forms.", highlight: ['n1'] },
      { title: "Nodule", text: "Home for bacteroids. Leghaemoglobin controls oxygen.", highlight: ['n2'] },
      { title: "Fixation", text: "N2 to NH3. Nitrogenase with ATP.", highlight: ['n3'] },
    ],
  },
};
