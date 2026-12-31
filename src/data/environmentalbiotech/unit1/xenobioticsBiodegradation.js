import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-xenobiotics-biodegradation",
  title: "Xenobiotics, Biodegradation, Persistent Pollutants and Biomagnification",
  summary: "Man-made foreign chemicals, why microbes struggle to break some, and how toxins build up along food chains.",
  what: "A xenobiotic (Greek xenos, foreign) is a chemical compound that is foreign to living systems, usually man-made, for example pesticides (DDT, lindane), polychlorinated biphenyls (PCBs), dioxins, polycyclic aromatic hydrocarbons (PAHs), chlorinated solvents, synthetic dyes, plastics and some detergents. Biodegradation is the breakdown of compounds by microbes (bacteria and fungi such as Pseudomonas, Rhodococcus, Alcaligenes and white-rot fungi) using enzymes like oxygenases and dehalogenases. Complete breakdown to CO2, water and minerals is mineralisation; partial change is biotransformation; cometabolism is the breakdown of a compound by an enzyme made for another substrate without giving energy to the cell. Degradation genes are often on plasmids (TOL for toluene, NAH for naphthalene, CAM for camphor, OCT for octane). Recalcitrant compounds resist breakdown because of halogen atoms (Cl, F), branched chains, multiple benzene rings, nitro or sulfonate groups, large size, low water solubility and absence of enzymes that fit them; branched alkylbenzene sulfonate detergents persisted and caused foam in rivers until linear types replaced them. Persistent organic pollutants (POPs) stay for years, travel long distances and are fat soluble; the Stockholm Convention (2001, in force 2004) first listed twelve, including DDT, PCBs, dioxins, aldrin and chlordane. Bioaccumulation is the build-up of a chemical in an organism faster than it is lost, and bioconcentration factor BCF = concentration in organism / concentration in water. Biomagnification is the increase in concentration at each higher trophic level because the chemical is fat soluble and not excreted: DDT in water is tiny, rises in plankton, more in small fish and is highest in fish-eating birds, causing eggshell thinning in eagles and pelicans; methylmercury magnifies in fish and caused Minamata disease. Rachel Carson's Silent Spring (1962) brought this to public attention.",
  why: "Persistent xenobiotics poison food chains and are the target of bioremediation and of international bans.",
  history: [
    {"year":"1962","event":"Rachel Carson publishes Silent Spring on DDT and bird decline."},
    {"year":"1972","event":"DDT is banned for most uses in the United States."},
    {"year":"2001","event":"The Stockholm Convention on persistent organic pollutants is adopted (in force 2004)."},
  ],
  now: "Research on white-rot fungi, engineered bacteria and enzymes seeks to degrade PCBs, plastics and pesticides that nature breaks down slowly.",
  how: [
    "The xenobiotic enters soil or water and bacteria with suitable enzymes attach to it after an acclimation period.",
    "Oxygenases add oxygen to rings; dehalogenases remove chlorine; the ring is opened and products enter normal metabolism.",
    "Complete mineralisation gives CO2, water, salts and new cells; incomplete action gives toxic intermediates.",
    "A fat-soluble, non-degradable compound is taken up by plankton and passed up each trophic level without loss.",
    "Worked BCF example (illustrative values): water 0.00005 mg/L and plankton 0.04 mg/kg gives BCF = 0.04 / 0.00005 = 800; a bird at 25 mg/kg has a magnification of 25 / 0.04 = 625 times over plankton.",
  ],
  production: [
    {"title":"Pesticide control","text":"The DDT story supports use of biodegradable pesticides and integrated pest management."},
    {"title":"Bioremediation design","text":"Knowing which structures resist attack (more chlorine, more rings) predicts the time cleanup needs."},
    {"title":"Policy","text":"Stockholm Convention and Indian rules ban or restrict POPs."},
  ],
  keyPoints: [
    "Xenobiotic = foreign, usually man-made compound; recalcitrant = resists degradation.",
    "Recalcitrance factors: halogens, branching, rings, nitro groups, large size, low solubility.",
    "Mineralisation = complete breakdown to CO2 and water; cometabolism = breakdown without growth benefit.",
    "Bioaccumulation in one organism; biomagnification up the food chain; BCF = C organism / C water.",
    "Examples: DDT (eggshell thinning), PCBs, dioxins, methylmercury (Minamata); POPs listed by the Stockholm Convention.",
  ],
  diagram: {
    width: 320,
    height: 316,
    nodes: [
      node('n0', 50, 10, 220, 40, "Xenobiotic source", '#3B82F6', "Pesticide, PCB, dioxin or dye released by humans.", "Enters soil, water and air.", "DDT sprayed on fields.", "Give three examples."),
      node('n1', 50, 74, 220, 40, "Persistence", '#EF4444', "Compound resists microbial attack.", "Halogens, rings and branching block enzymes.", "PCBs last for decades.", "List causes of recalcitrance."),
      node('n2', 50, 138, 220, 40, "Biodegradation", '#F59E0B', "Microbes break the compound down.", "Oxygenase and dehalogenase enzymes, then ring opening.", "Pseudomonas on toluene.", "Mention plasmid genes."),
      node('n3', 50, 202, 220, 40, "Plankton and small fish", '#10B981', "First step of food chain uptake.", "Fat-soluble toxin is absorbed and stored.", "DDT at 0.04 mg/kg.", "Say bioaccumulation."),
      node('n4', 50, 266, 220, 40, "Large fish and birds", '#8B5CF6', "Top of chain holds the highest level.", "Each step concentrates the toxin.", "DDT at 25 mg/kg in birds.", "Say biomagnification."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }],
    steps: [
      { title: "Xenobiotic source", text: "Pesticide, PCB, dioxin or dye released by humans. Enters soil, water and air.", highlight: ['n0'] },
      { title: "Persistence", text: "Compound resists microbial attack. Halogens, rings and branching block enzymes.", highlight: ['n1'] },
      { title: "Biodegradation", text: "Microbes break the compound down. Oxygenase and dehalogenase enzymes, then ring opening.", highlight: ['n2'] },
      { title: "Plankton and small fish", text: "First step of food chain uptake. Fat-soluble toxin is absorbed and stored.", highlight: ['n3'] },
      { title: "Large fish and birds", text: "Top of chain holds the highest level. Each step concentrates the toxin.", highlight: ['n4'] },
    ],
  },
};
