import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-prions",
  title: "Viroids and Prions",
  summary: "Agents simpler than viruses.",
  what: "Viroids are small circles of RNA without a protein coat that infect plants. Prions are misfolded proteins that can cause normal copies to misfold too. Prions contain no nucleic acid. Both are far simpler than viruses yet can cause disease.",
  why: "They changed ideas about what can be infectious and resist usual sterilisation.",
  history: [
    {"year":"1971","event":"Theodor Diener identifies the potato spindle tuber viroid."},
    {"year":"1982","event":"Stanley Prusiner proposes the term prion."},
    {"year":"1997","event":"Prusiner receives the Nobel Prize."},
  ],
  now: "Surgical and food safety rules address prion risk.",
  how: [
    "Viroid RNA is copied by host enzymes.",
    "Viroids do not code for proteins.",
    "Normal PrP becomes the misfolded form on contact.",
    "Misfolded protein clumps and damages nerve tissue.",
    "Prions resist normal autoclaving.",
  ],
  production: [
    {"title":"Crop certification","text":"Plants are tested for viroids."},
    {"title":"Food safety","text":"BSE controls protect the meat supply."},
    {"title":"Research","text":"Protein misfolding links to other brain diseases."},
  ],
  keyPoints: [
    "Prion diseases include CJD, kuru and BSE.",
    "Prions have no DNA or RNA.",
    "Viroids infect plants.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Viroid", '#3B82F6', "Naked RNA.", "Uses host polymerase.", "Potato spindle tuber.", "Plants only."),
      node('n1', 170, 20, 130, 60, "Prion", '#EF4444', "Infectious protein.", "Spreads misfolding.", "CJD.", "No nucleic acid."),
      node('n2', 20, 110, 130, 60, "Normal PrP", '#F59E0B', "Healthy protein.", "Mostly helical.", "Nerve cells.", "Protease sensitive."),
      node('n3', 170, 110, 130, 60, "Misfolded PrP", '#10B981', "Disease form.", "Rich in sheets.", "Brain deposits.", "Protease resistant."),
    ],
    edges: [],
    steps: [
      { title: "Viroid", text: "Naked RNA. Uses host polymerase.", highlight: ['n0'] },
      { title: "Prion", text: "Infectious protein. Spreads misfolding.", highlight: ['n1'] },
      { title: "Normal PrP", text: "Healthy protein. Mostly helical.", highlight: ['n2'] },
      { title: "Misfolded PrP", text: "Disease form. Rich in sheets.", highlight: ['n3'] },
    ],
  },
};
