import { node } from '../../cellbiology/unit4/node';

export default {
  id: "eb-eia-laws-climate",
  title: "EIA, Environmental Laws, Cleaner Production, Climate and Carbon",
  summary: "Planning, rules and global action for the environment.",
  what: "Environmental impact assessment (EIA) is a study done before a project starts to predict its effects on air, water, land, people and wildlife and to plan ways to reduce them. In India EIA is governed by the EIA Notification 2006 issued under the Environment (Protection) Act 1986, which sorts projects into Category A (central appraisal by the Ministry of Environment, Forest and Climate Change) and Category B (state level). The main steps are screening, scoping, baseline data collection, impact prediction, mitigation and environmental management plan, public hearing, review by an expert appraisal committee, decision and monitoring. Key Indian laws are the Wildlife Protection Act 1972, Water Act 1974, Forest Conservation Act 1980, Air Act 1981, Environment Protection Act 1986 (passed after the Bhopal gas tragedy of 1984), Biological Diversity Act 2002 and National Green Tribunal Act 2010, with the 1989 rules on hazardous microorganisms and GMOs. Cleaner production means preventing waste at source by better design, input change and reuse, supported by life cycle assessment. Greenhouse gases (CO2, methane, nitrous oxide) cause global warming; the carbon footprint is the total emission of a person or activity, and a carbon credit is one tonne of CO2 equivalent avoided. Global agreements include the Kyoto Protocol 1997 and the Paris Agreement 2015.",
  why: "Law and planning stop damage before it happens and align biotechnology with climate goals.",
  history: [
    {"year":"1984","event":"Bhopal gas tragedy shows the need for strong environmental law in India."},
    {"year":"1986","event":"Environment (Protection) Act is passed."},
    {"year":"2006","event":"EIA Notification 2006 replaces the 1994 notification with a Category A and B system."},
  ],
  now: "Biotechnology helps through biofuels, waste treatment, biochar, algal carbon capture and credits under climate agreements.",
  how: [
    "Screening decides whether a project needs EIA, and scoping fixes the issues and terms of reference.",
    "Collect baseline data on air, water, soil, noise, biodiversity and people, then predict impacts with models and matrices.",
    "Prepare the EIA report with mitigation measures and an environmental management plan (EMP).",
    "Hold public hearing, then the expert appraisal committee reviews and recommends; the authority gives or refuses clearance.",
    "Monitor after clearance. Carbon accounting: tonnes CO2e = amount of gas x global warming potential. Example: 10 t methane x about 28 gives about 280 t CO2e.",
  ],
  production: [
    {"title":"Industry clearance","text":"Dams, mines, factories and biotech plants need environmental clearance."},
    {"title":"Cleaner production","text":"Fermentation units recycle water and convert waste to biogas and manure."},
    {"title":"Carbon credit","text":"Biogas and afforestation projects earn credits under the Clean Development Mechanism."},
  ],
  keyPoints: [
    "EIA Notification 2006: projects are Category A (Centre) and B (State); public hearing is a key step.",
    "Environment Protection Act 1986 is an umbrella act; Water Act is 1974 and Air Act is 1981.",
    "Methane warms about 28 times more than CO2 over 100 years; one carbon credit equals one tonne CO2e.",
    "Kyoto Protocol (1997) set targets and the Clean Development Mechanism; Paris Agreement (2015) aims to hold warming well below 2 °C.",
    "Cleaner production prevents waste at source, unlike end of pipe treatment.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Screening and scoping", '#3B82F6', "Decide need and focus.", "Check category and set terms.", "Category A or B.", "First two steps."),
      node('n1', 50, 74, 220, 40, "Baseline and prediction", '#EF4444', "Know the site, forecast change.", "Survey data, models and matrices.", "Air and water quality.", "Explain with an example."),
      node('n2', 50, 138, 220, 40, "Mitigation and EMP", '#F59E0B', "Plan to reduce harm.", "Treatment, buffer, monitoring plan.", "Effluent plant.", "Include EMP."),
      node('n3', 50, 202, 220, 40, "Hearing and appraisal", '#10B981', "Public and expert review.", "Hearing, committee, decision.", "Clearance letter.", "Public hearing is compulsory."),
      node('n4', 50, 266, 220, 40, "Monitoring", '#8B5CF6', "Check after approval.", "Compliance reports.", "Annual returns.", "Last step."),
      node('n5', 50, 330, 220, 40, "Climate action", '#3B82F6', "Cut and offset gases.", "Credits, cleaner production.", "Biogas credit.", "Name Kyoto and Paris."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Screening and scoping", text: "Decide need and focus. Check category and set terms.", highlight: ['n0'] },
      { title: "Baseline and prediction", text: "Know the site, forecast change. Survey data, models and matrices.", highlight: ['n1'] },
      { title: "Mitigation and EMP", text: "Plan to reduce harm. Treatment, buffer, monitoring plan.", highlight: ['n2'] },
      { title: "Hearing and appraisal", text: "Public and expert review. Hearing, committee, decision.", highlight: ['n3'] },
      { title: "Monitoring", text: "Check after approval. Compliance reports.", highlight: ['n4'] },
      { title: "Climate action", text: "Cut and offset gases. Credits, cleaner production.", highlight: ['n5'] },
    ],
  },
};
