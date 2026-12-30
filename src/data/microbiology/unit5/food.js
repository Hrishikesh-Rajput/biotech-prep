import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-food",
  title: "Food Microbiology",
  summary: "Microbes that make and spoil food.",
  what: "Food microbiology studies microorganisms in food. Some are used to make foods such as curd, cheese, bread and idli batter. Others spoil food or cause illness. Preservation methods stop harmful growth by changing temperature, water, acidity or by adding preservatives.",
  why: "It protects health and reduces food waste.",
  history: [
    {"year":"1810","event":"Nicolas Appert publishes a method of preserving food in sealed containers."},
    {"year":"1864","event":"Pasteur develops gentle heating to prevent wine spoilage."},
    {"year":"1907","event":"Elie Metchnikoff links fermented milk bacteria to health."},
  ],
  now: "HACCP systems control hazards in food factories.",
  how: [
    "Lactic bacteria turn lactose into lactic acid.",
    "The acid thickens milk into curd.",
    "Yeast releases gas that raises dough.",
    "Spoilage organisms break down proteins, fats and sugars.",
    "Cold, drying, salting and heating slow growth.",
  ],
  production: [
    {"title":"Dairy","text":"Curd, cheese and yoghurt."},
    {"title":"Probiotics","text":"Live beneficial cultures."},
    {"title":"Safety testing","text":"Checking for Salmonella and Listeria."},
  ],
  keyPoints: [
    "Food infection is due to live microbes; intoxication is due to toxins.",
    "Clostridium botulinum makes a powerful toxin.",
    "High temperature short time pasteurisation is 72 °C for 15 seconds.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Fermented food", '#3B82F6', "Made by microbes.", "Acid or gas is produced.", "Curd.", "Desirable."),
      node('n1', 170, 20, 130, 60, "Spoilage", '#EF4444', "Quality is lost.", "Enzymes break food down.", "Mouldy bread.", "Undesirable."),
      node('n2', 20, 110, 130, 60, "Poisoning", '#F59E0B', "Illness.", "Infection or toxin.", "Salmonella.", "May look normal."),
      node('n3', 170, 110, 130, 60, "Preservation", '#10B981', "Growth is stopped.", "Heat, cold, salt, acid.", "Pickles.", "Hurdle idea."),
    ],
    edges: [],
    steps: [
      { title: "Fermented food", text: "Made by microbes. Acid or gas is produced.", highlight: ['n0'] },
      { title: "Spoilage", text: "Quality is lost. Enzymes break food down.", highlight: ['n1'] },
      { title: "Poisoning", text: "Illness. Infection or toxin.", highlight: ['n2'] },
      { title: "Preservation", text: "Growth is stopped. Heat, cold, salt, acid.", highlight: ['n3'] },
    ],
  },
};
