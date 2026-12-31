import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-case-studies-economics",
  title: "Case Studies, Indian Biotech Industry, Economics and Sustainability",
  summary: "Real examples and the money and environment sums behind them.",
  what: "Case studies show how science becomes a business. Penicillin was found by Fleming in 1928 and made at scale in the 1940s by deep tank fermentation, a model for all later antibiotic plants. Recombinant human insulin (Humulin, 1982, Genentech and Eli Lilly) was the first approved recombinant drug. Semi-synthetic artemisinin used engineered yeast to make artemisinic acid (Amyris and Sanofi, about 2013). Novozymes and NatureWorks show enzyme and bioplastic industries built on fermentation. The Indian industry includes Serum Institute of India (Pune, founded 1966, a very large vaccine maker by doses), Biocon (Bengaluru, founded 1978 by Kiran Mazumdar-Shaw, from enzymes to statins and biosimilar insulin), Bharat Biotech (Hyderabad, Covaxin and Rotavac), Shantha Biotechnics (first Indian recombinant hepatitis B vaccine) and Dr Reddy's. Government support comes from the Department of Biotechnology (set up 1986) and BIRAC (2012) for start-ups. Process economics ask whether a product pays. Capital cost is a one-time cost; operating cost is the running cost; revenue minus cost is profit. Payback period = capital / annual profit (years), and return on investment, ROI = annual profit / capital x 100. Break-even quantity = fixed cost / (price per unit minus variable cost per unit). Sustainability asks about the environment: life cycle assessment (LCA) counts energy, water and emissions from raw material to disposal; the E-factor of Sheldon is kg waste per kg product (bulk chemicals 1 to 5, fine chemicals 5 to 50, pharmaceuticals 25 to over 100), and biological routes often give a lower E-factor. The 12 principles of green chemistry (Anastas and Warner, 1998) support waste prevention, renewable feedstocks and safer solvents.",
  why: "Knowing the cases and the numbers helps judge if a bioprocess is worth building and if it is green.",
  history: [
    {"year":"1943","event":"Penicillin is produced by deep tank fermentation in the US, starting large-scale antibiotic manufacture."},
    {"year":"1978","event":"Biocon is founded in India by Kiran Mazumdar-Shaw."},
    {"year":"1986","event":"India sets up the Department of Biotechnology."},
  ],
  now: "India is a leading supplier of vaccines and generics, and the focus is on biosimilars, bio-based chemicals and a circular bioeconomy.",
  how: [
    "Estimate capital cost (plant, equipment, installation) and annual operating cost.",
    "Estimate annual revenue = units sold x price, then annual profit = revenue minus operating cost.",
    "Worked payback example: capital 60 crore, annual profit 12 crore, so payback = 60 / 12 = 5 years and ROI = 12 / 60 x 100 = 20 percent.",
    "Worked break-even example: fixed cost 20 lakh a year, price 500 per kg, variable cost 300 per kg, so break-even = 2000000 / (500 - 300) = 10000 kg.",
    "Check sustainability: compute E-factor = waste (kg) / product (kg), e.g. 150 kg waste for 10 kg drug = 15, and compare with a competing route; list the LCA stages.",
  ],
  production: [
    {"title":"Vaccine manufacturing","text":"Indian companies supply many of the world's childhood vaccines at low cost."},
    {"title":"Biosimilars","text":"Biocon and others make insulin and antibody biosimilars for regulated markets."},
    {"title":"Green process choice","text":"An enzyme step replacing a solvent step lowers the E-factor and cost."},
  ],
  keyPoints: [
    "Payback = capital / annual profit; ROI = annual profit / capital x 100.",
    "Break-even = fixed cost / (price - variable cost) per unit.",
    "E-factor = kg waste / kg product; LCA covers cradle to grave.",
    "Cases: penicillin, Humulin, artemisinic acid, Serum Institute, Biocon, Bharat Biotech.",
    "Support: DBT (1986) and BIRAC (2012).",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Global cases", '#3B82F6', "Landmark successes.", "Scale-up of fermentation.", "Penicillin, Humulin.", "Name two."),
      node('n1', 170, 20, 130, 60, "Indian industry", '#EF4444', "Major firms.", "Vaccines, biosimilars.", "Serum, Biocon.", "Place and year."),
      node('n2', 20, 110, 130, 60, "Capital and profit", '#F59E0B', "Money in and out.", "Revenue minus cost.", "60 crore plant.", "Define both."),
      node('n3', 170, 110, 130, 60, "Payback and ROI", '#10B981', "Return on money.", "Capital / profit.", "5 years; 20 percent.", "Show sums."),
      node('n4', 20, 200, 130, 60, "Break-even", '#8B5CF6', "Output to cover cost.", "Fixed / (price - variable).", "10000 kg.", "Give formula."),
      node('n5', 170, 200, 130, 60, "Sustainability", '#3B82F6', "Green measure.", "LCA, E-factor.", "E-factor 15.", "Explain terms."),
    ],
    edges: [],
    steps: [
      { title: "Global cases", text: "Landmark successes. Scale-up of fermentation.", highlight: ['n0'] },
      { title: "Indian industry", text: "Major firms. Vaccines, biosimilars.", highlight: ['n1'] },
      { title: "Capital and profit", text: "Money in and out. Revenue minus cost.", highlight: ['n2'] },
      { title: "Payback and ROI", text: "Return on money. Capital / profit.", highlight: ['n3'] },
      { title: "Break-even", text: "Output to cover cost. Fixed / (price - variable).", highlight: ['n4'] },
      { title: "Sustainability", text: "Green measure. LCA, E-factor.", highlight: ['n5'] },
    ],
  },
};
