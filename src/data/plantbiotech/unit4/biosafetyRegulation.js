import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-biosafety-regulation",
  title: "Biosafety, GM Regulation in India (GEAC), IPR, Plant Breeders' Rights and Public Concerns",
  summary: "How GM crops are assessed, approved, protected by law and debated in India and worldwide.",
  what: "Biosafety means the policies and tests that keep GM organisms safe for health and environment. Worldwide, the Cartagena Protocol on Biosafety (adopted 2000, in force 2003) under the Convention on Biological Diversity regulates cross-border movement of living modified organisms. In India GM work is regulated under the Environment (Protection) Act 1986 and the 1989 Rules for hazardous microorganisms and genetically engineered organisms. The Institutional Biosafety Committee (IBSC) first reviews work in the institute, the Review Committee on Genetic Manipulation (RCGM, under DBT) oversees research and biosafety research level (BRL) field trials, and the Genetic Engineering Appraisal Committee (GEAC, under the Ministry of Environment, Forest and Climate Change) approves large-scale use and environmental release; state and district committees monitor, and FSSAI regulates GM food under the Food Safety and Standards Act 2006. Safety assessment checks toxicity, allergenicity, substantial equivalence with the normal crop, gene flow and effect on non-target organisms. Intellectual property protects inventions: a gene or method can be patented under the Patents Act and TRIPS, while new plant varieties are protected in India by the Protection of Plant Varieties and Farmers' Rights Act 2001 (PPV and FR Act), following the UPOV idea of plant breeders' rights; the right lasts 15 years for most crops and 18 years for trees and vines, and farmers may save, use, sow, exchange and sell farm-saved seed but not sell branded seed. Public concerns include allergy, antibiotic-resistance markers, herbicide-resistant weeds, loss of biodiversity, seed monopoly by companies, labelling and the ethics of eating GM food.",
  why: "Strong rules and open debate protect people and the environment and let farmers and breeders trust new crop technologies.",
  history: [
    {"year":"1986","event":"India sets biosafety guidelines and then the 1989 Rules under the Environment (Protection) Act."},
    {"year":"2000","event":"Cartagena Protocol on Biosafety adopted; it enters into force in 2003."},
    {"year":"2001","event":"India passes the Protection of Plant Varieties and Farmers' Rights Act (2001) for plant variety protection."},
  ],
  now: "India has approved only Bt cotton for cultivation, while field trials of other GM crops need GEAC approval and state consent.",
  how: [
    "The researcher submits the proposal to the IBSC of the institute.",
    "RCGM reviews and permits contained research and small BRL field trials with data on safety and efficacy.",
    "Food and feed safety, allergenicity and environmental data are collected and reviewed by experts.",
    "GEAC examines the data and may approve large-scale trials or commercial release, with state consent needed for field trials.",
    "After release, post-release monitoring checks gene flow, resistance and effects on non-target organisms.",
    "The variety is registered under the PPV and FR Act and IPR rights are decided for the breeder and for farmers.",
  ],
  production: [
    {"title":"Safety tests","text":"Toxicity, allergenicity, compositional analysis and substantial equivalence tests are used before approval of GM food."},
    {"title":"Containment and monitoring","text":"Isolation distance, border rows, refuges and post-release monitoring limit gene flow and resistance."},
    {"title":"IPR cases","text":"Patent cases on neem, turmeric and basmati led to stricter rules on biopiracy and to the Biological Diversity Act 2002."},
  ],
  keyPoints: [
    "India: Environment (Protection) Act 1986 and 1989 Rules; IBSC, RCGM (DBT), GEAC (MoEFCC) with SBCC and DLC; FSSAI for GM food.",
    "Cartagena Protocol on Biosafety (2000, in force 2003) governs transboundary movement of living modified organisms.",
    "Safety assessment: toxicity, allergenicity, substantial equivalence, gene flow, non-target effects.",
    "PPV and FR Act 2001: plant breeders' rights (15 years for crops, 18 for trees and vines) and farmers' rights.",
    "Public concerns: allergy, marker genes, superweeds, biodiversity, seed monopoly, labelling and terminator seeds.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "IBSC", '#3B82F6', "Institutional biosafety review.", "Reviews work inside the institute.", "University lab.", "Name it the first step."),
      node('n1', 50, 74, 220, 40, "RCGM", '#EF4444', "Research oversight under DBT.", "Approves contained work and BRL field trials.", "Small field trial of a GM line.", "Say DBT."),
      node('n2', 50, 138, 220, 40, "GEAC", '#F59E0B', "Appraisal for release.", "Approves large-scale use and commercial release.", "Bt cotton approved in 2002.", "Say MoEFCC."),
      node('n3', 50, 202, 220, 40, "State and district committees", '#10B981', "Monitor on the ground.", "SBCC and DLC check compliance.", "District inspection of trials.", "Name SBCC and DLC."),
      node('n4', 50, 266, 220, 40, "IPR and rights", '#8B5CF6', "Protect varieties and farmers.", "Patents, plant breeders' rights, farmers' rights.", "PPV and FR Act 2001.", "Mention duration 15 years."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "IBSC", text: "Institutional biosafety review. Reviews work inside the institute.", highlight: ['n0'] },
      { title: "RCGM", text: "Research oversight under DBT. Approves contained work and BRL field trials.", highlight: ['n1'] },
      { title: "GEAC", text: "Appraisal for release. Approves large-scale use and commercial release.", highlight: ['n2'] },
      { title: "State and district committees", text: "Monitor on the ground. SBCC and DLC check compliance.", highlight: ['n3'] },
      { title: "IPR and rights", text: "Protect varieties and farmers. Patents, plant breeders' rights, farmers' rights.", highlight: ['n4'] },
    ],
  },
};
