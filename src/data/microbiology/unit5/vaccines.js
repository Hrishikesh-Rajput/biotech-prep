import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-vaccines",
  title: "Vaccines and Immunisation",
  summary: "Training the immune system.",
  what: "A vaccine is a preparation that trains the immune system to recognise a pathogen without causing the disease. It may contain a weakened or killed organism, a purified part, an inactivated toxin or genetic instructions. Memory cells then allow a faster response later. When many people are immune, spread is reduced.",
  why: "Vaccination has removed smallpox and greatly reduced many diseases.",
  history: [
    {"year":"1796","event":"Jenner tests cowpox inoculation."},
    {"year":"1885","event":"Pasteur uses a rabies vaccine on a boy."},
    {"year":"1980","event":"The World Health Assembly declares smallpox eradicated."},
    {"year":"2020","event":"mRNA vaccines for COVID-19 are authorised."},
  ],
  now: "National immunisation schedules protect children and adults.",
  how: [
    "The antigen is given.",
    "Antigen-presenting cells show it to T cells.",
    "B cells make antibodies.",
    "Memory cells remain.",
    "Boosters strengthen memory.",
  ],
  production: [
    {"title":"Recombinant vaccine","text":"Hepatitis B antigen made in yeast."},
    {"title":"Toxoids","text":"Tetanus and diphtheria."},
    {"title":"Cold chain","text":"Keeping vaccines effective in transport."},
  ],
  keyPoints: [
    "Live attenuated vaccines usually give strong immunity.",
    "Toxoid is an inactivated toxin.",
    "Herd immunity protects those who cannot be vaccinated.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Live weakened", '#3B82F6', "Attenuated microbe.", "Multiplies mildly.", "BCG, MMR.", "Not for some patients."),
      node('n1', 170, 20, 130, 60, "Inactivated", '#EF4444', "Killed microbe.", "Cannot multiply.", "Rabies.", "Needs boosters."),
      node('n2', 20, 110, 130, 60, "Subunit", '#F59E0B', "Purified part.", "Recombinant or extracted.", "Hepatitis B.", "Very safe."),
      node('n3', 170, 110, 130, 60, "mRNA", '#10B981', "Instructions.", "Cells make the antigen.", "COVID-19.", "Does not change DNA."),
    ],
    edges: [],
    steps: [
      { title: "Live weakened", text: "Attenuated microbe. Multiplies mildly.", highlight: ['n0'] },
      { title: "Inactivated", text: "Killed microbe. Cannot multiply.", highlight: ['n1'] },
      { title: "Subunit", text: "Purified part. Recombinant or extracted.", highlight: ['n2'] },
      { title: "mRNA", text: "Instructions. Cells make the antigen.", highlight: ['n3'] },
    ],
  },
};
