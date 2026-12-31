import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-vaccines-antibodies",
  title: "Vaccines and Monoclonal Antibodies at Scale",
  summary: "How each vaccine type and therapeutic antibody is manufactured, and how the processes differ.",
  what: "Vaccines and monoclonal antibodies (mAbs) are the biggest biological products by value and public health impact. Each vaccine type has its own factory. Live attenuated vaccines (BCG, measles, oral polio) grow weakened organisms in cells or tissues. Inactivated vaccines (injectable polio, rabies, influenza) grow the whole virus in eggs or cell lines such as Vero and then kill it with chemicals. Subunit and recombinant vaccines use only a protein: hepatitis B surface antigen from yeast, and HPV virus-like particles from yeast or insect cells. Conjugate vaccines link a polysaccharide to a carrier protein. mRNA vaccines are made without cells: the mRNA is made in vitro from a DNA template by RNA polymerase and packed in lipid nanoparticles (LNPs). Therapeutic mAbs are made in CHO cells in large stirred tanks and purified on Protein A, and the whole plant must follow strict GMP rules.",
  why: "Vaccine and mAb plants decide how fast a country can protect its people and treat cancer and autoimmune disease.",
  history: [
    {"year":"1986","event":"Recombinant hepatitis B vaccine from yeast is licensed; the first mAb drug, muromonab-CD3, is also approved."},
    {"year":"1997","event":"Rituximab becomes the first mAb approved for cancer."},
    {"year":"2020","event":"Pfizer-BioNTech and Moderna mRNA vaccines receive emergency authorisation against COVID-19."},
  ],
  now: "India is a leading vaccine producer, with the Serum Institute of India making more doses than any other company; mRNA, viral vector and single-use bioreactor plants are growing.",
  how: [
    "Pick the platform: live, inactivated, subunit, conjugate, viral vector or mRNA.",
    "Make the antigen: grow virus in eggs or cells, express protein in yeast or insect cells, or transcribe mRNA in vitro.",
    "Purify and inactivate or formulate: add adjuvant such as alum, or encapsulate mRNA in lipid nanoparticles.",
    "For mAbs, grow CHO cells in fed-batch (or perfusion) for about two weeks, then capture on Protein A.",
    "Hold at low pH to inactivate viruses, polish by ion exchange, run virus filtration and ultrafiltration, then fill and release after QC.",
  ],
  production: [
    {"title":"Vaccine platforms","text":"Live attenuated vaccines give strong, long immunity but are unsafe for the immunodeficient. Inactivated and subunit vaccines are safer but need adjuvant and boosters. mRNA vaccines can be redesigned in weeks but need a cold chain."},
    {"title":"mAb manufacturing","text":"Typical CHO titres reach several grams per litre in tanks of 2,000 litres or more, and single-use bags are common at smaller scale. Humanised antibodies end in zumab, chimeric in ximab and fully human in umab."},
    {"title":"Examples","text":"Hepatitis B vaccine from Pichia or Saccharomyces; trastuzumab for HER2 breast cancer; adalimumab for rheumatoid arthritis; Covishield used a viral vector and Covaxin an inactivated virus."},
  ],
  keyPoints: [
    "Recombinant hepatitis B vaccine contains HBsAg made in yeast and is not infectious.",
    "Influenza vaccine is traditionally grown in embryonated hen eggs; cell-based and recombinant versions also exist.",
    "mRNA is made in vitro by RNA polymerase (T7) from a DNA template and delivered in lipid nanoparticles.",
    "mAbs are made in CHO cells and captured on Protein A; low pH hold and nanofiltration remove viruses.",
    "Names: ximab is chimeric, zumab is humanised, umab is fully human.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Live attenuated", '#3B82F6', "Weakened living pathogen.", "Grow in cells or tissue.", "BCG, MMR, oral polio.", "Strong immunity; cold chain."),
      node('n1', 170, 20, 130, 60, "Inactivated", '#EF4444', "Killed whole pathogen.", "Grow, then treat with chemicals.", "Injectable polio, rabies.", "Safe; needs boosters."),
      node('n2', 20, 110, 130, 60, "Subunit recombinant", '#F59E0B', "Only one antigen protein.", "Express in yeast or insect cells.", "Hepatitis B, HPV.", "No infection risk."),
      node('n3', 170, 110, 130, 60, "mRNA vaccine", '#10B981', "Message for the antigen.", "In vitro transcription and LNP.", "Pfizer and Moderna COVID.", "Fast to design."),
      node('n4', 20, 200, 130, 60, "mAb in CHO", '#8B5CF6', "Therapeutic antibody.", "Fed-batch, Protein A, polishing.", "Trastuzumab, adalimumab.", "Large steel or single-use tanks."),
      node('n5', 170, 200, 130, 60, "Adjuvant", '#3B82F6', "Boosts the immune response.", "Mixed with the antigen.", "Aluminium salts.", "Used with subunit vaccines."),
    ],
    edges: [],
    steps: [
      { title: "Live attenuated", text: "Weakened living pathogen. Grow in cells or tissue.", highlight: ['n0'] },
      { title: "Inactivated", text: "Killed whole pathogen. Grow, then treat with chemicals.", highlight: ['n1'] },
      { title: "Subunit recombinant", text: "Only one antigen protein. Express in yeast or insect cells.", highlight: ['n2'] },
      { title: "mRNA vaccine", text: "Message for the antigen. In vitro transcription and LNP.", highlight: ['n3'] },
      { title: "mAb in CHO", text: "Therapeutic antibody. Fed-batch, Protein A, polishing.", highlight: ['n4'] },
      { title: "Adjuvant", text: "Boosts the immune response. Mixed with the antigen.", highlight: ['n5'] },
    ],
  },
};
