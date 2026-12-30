import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-flora",
  title: "Normal Microbiota and Infection",
  summary: "Friendly residents and invaders.",
  what: "The normal microbiota are the microorganisms that live on and in a healthy body. They help digestion, make some vitamins and compete with pathogens. An infection occurs when a microbe enters and multiplies in a host. Disease results when this damages the body, and the ability to cause it is called pathogenicity.",
  why: "Disturbing the normal flora can allow harmful microbes to grow.",
  history: [
    {"year":"1885","event":"Escherich studies gut bacteria of infants."},
    {"year":"1958","event":"Faecal enema treatment for severe colitis is reported."},
    {"year":"2007","event":"The Human Microbiome Project begins."},
  ],
  now: "Microbiome research guides probiotics and transplants.",
  how: [
    "Pathogens enter through a portal such as the nose or mouth.",
    "They attach to host cells.",
    "They invade or release toxins.",
    "The host's defences respond.",
    "They leave to reach a new host.",
  ],
  production: [
    {"title":"Probiotics","text":"Restoring helpful bacteria."},
    {"title":"Faecal transplant","text":"Used for recurrent Clostridioides difficile."},
    {"title":"Infection control","text":"Handwashing breaks transmission."},
  ],
  keyPoints: [
    "Exotoxins are secreted proteins; endotoxin is part of the Gram-negative outer membrane.",
    "Opportunists cause disease when defences are low.",
    "LD50 measures virulence or toxicity.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Entry", '#3B82F6', "Microbe gets in.", "Portal of entry.", "Inhalation.", "First step."),
      node('n1', 50, 74, 220, 40, "Attach", '#EF4444', "Sticks to cells.", "Adhesins bind receptors.", "Pili.", "Colonisation."),
      node('n2', 50, 138, 220, 40, "Damage", '#F59E0B', "Harm is done.", "Invasion or toxins.", "Cholera toxin.", "Signs appear."),
      node('n3', 50, 202, 220, 40, "Defence", '#10B981', "Host responds.", "Innate and adaptive immunity.", "Antibodies.", "Outcome decided."),
      node('n4', 50, 266, 220, 40, "Exit", '#8B5CF6', "Spreads onward.", "Portal of exit.", "Cough.", "Chain of infection."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Entry", text: "Microbe gets in. Portal of entry.", highlight: ['n0'] },
      { title: "Attach", text: "Sticks to cells. Adhesins bind receptors.", highlight: ['n1'] },
      { title: "Damage", text: "Harm is done. Invasion or toxins.", highlight: ['n2'] },
      { title: "Defence", text: "Host responds. Innate and adaptive immunity.", highlight: ['n3'] },
      { title: "Exit", text: "Spreads onward. Portal of exit.", highlight: ['n4'] },
    ],
  },
};
