import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ib-antibiotics",
  title: "Antibiotics: Penicillin, Streptomycin, Tetracycline and Cephalosporin",
  summary: "Secondary metabolites made after growth, compared by organism, pathway and process.",
  what: "Antibiotics are secondary metabolites: they are not needed for growth but are made when growth slows, in the idiophase after the trophophase, and their genes are controlled by nutrient limitation, phosphate and carbon catabolite repression. Penicillin G comes from Penicillium chrysogenum: the tripeptide ACV (L-alpha-aminoadipyl-L-cysteinyl-D-valine) is made by ACV synthetase, isopenicillin N synthase closes the beta-lactam and thiazolidine rings to isopenicillin N, and an acyltransferase swaps the side chain for phenylacetic acid, which is added as precursor (phenoxyacetic acid gives penicillin V). Penicillin acylase removes the side chain to give 6-aminopenicillanic acid (6-APA) for semisynthetic penicillins such as ampicillin. Cephalosporin C comes from Acremonium chrysogenum; isopenicillin N is epimerised to penicillin N, ring-expanded to deacetoxycephalosporin C and then converted to cephalosporin C, and 7-ACA is the core of semisynthetic cephalosporins. Streptomycin is an aminoglycoside from Streptomyces griseus, discovered by Schatz, Bugie and Waksman in 1943 and the first drug effective against tuberculosis; it binds the 30S ribosome. Tetracyclines are polyketides: chlortetracycline from Streptomyces aureofaciens and oxytetracycline from Streptomyces rimosus, and they also bind the 30S ribosome. Industry uses high-yield mutants from repeated mutation and selection, a defined feeding of the carbon source (slow glucose or lactose feed to avoid repression), pH control near 6.5 to 7 and about 25 degrees C for penicillin, and fed-batch stirred tanks of 100 m3 or more. Penicillin titres rose from about 1 mg/L in the 1940s to above 50 g/L today.",
  why: "Antibiotics are the most valuable secondary metabolites and show how strain improvement and process control raise a titre by 50,000 times.",
  history: [
    {"year":"1928","event":"Alexander Fleming notices that Penicillium notatum lyses Staphylococcus on a plate."},
    {"year":"1943","event":"Waksman's group isolates streptomycin from Streptomyces griseus; Peoria isolates a high-yield P. chrysogenum from a mouldy cantaloupe the same year."},
    {"year":"1945","event":"Giuseppe Brotzu finds Cephalosporium (Acremonium) near a sewage outfall in Sardinia, which leads to cephalosporin C."},
  ],
  now: "Resistance has forced new semisynthetic beta-lactams and new screening, and penicillin production has largely moved to Asia with strains of very high titre.",
  how: [
    "Keep a high-yield mutant culture as spores; build an inoculum in seed tanks to get a large amount of active mycelium.",
    "Run a fed-batch production tank: corn steep liquor and lactose or slow glucose feed, ammonia for pH, high aeration, and a precursor (phenylacetic acid) at the start of the idiophase.",
    "Growth phase (trophophase) uses sugar fast; production phase (idiophase) starts when glucose is limited and penicillin is made for 6 to 7 days.",
    "Remove cells by rotary vacuum filtration, extract penicillin at low pH (about 2) into butyl acetate or amyl acetate, then back-extract at pH 7.5 into buffer to reduce degradation.",
    "Crystallise as potassium or sodium salt; hydrolyse with penicillin acylase to 6-APA to make semisynthetic drugs.",
    "For streptomycin and tetracycline, use soy meal and sugar in submerged culture at 28 degrees C; recover by ion exchange (streptomycin) or by precipitation (tetracycline).",
  ],
  production: [
    {"title":"Beta-lactam therapy","text":"Penicillins and cephalosporins treat many bacterial infections by blocking cell wall cross-linking by transpeptidase."},
    {"title":"Tuberculosis","text":"Streptomycin treats tuberculosis, usually with other drugs to limit resistance."},
    {"title":"Broad spectrum drugs","text":"Tetracyclines treat many infections and also serve as animal feed additive in some countries."},
  ],
  keyPoints: [
    "Secondary metabolites are made in the idiophase and are repressed by rapid carbon, nitrogen and phosphate sources.",
    "Penicillin: ACV tripeptide, then isopenicillin N, then side-chain exchange; precursor phenylacetic acid; 6-APA by penicillin acylase.",
    "Cephalosporin C from Acremonium chrysogenum via penicillin N and expandase; semisynthetic core is 7-ACA.",
    "Streptomycin (S. griseus, aminoglycoside) and tetracycline (S. aureofaciens, S. rimosus polyketide) bind the 30S ribosomal subunit.",
    "Titres: penicillin about 1 mg/L in 1940s to over 50 g/L today through mutation, fed-batch and control.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Strain and inoculum", '#3B82F6', "High-yield mutant spores grown in seed tanks.", "Mutation and screening over decades.", "P. chrysogenum NRRL strains.", "State how titre was raised."),
      node('n1', 50, 74, 220, 40, "Production medium", '#EF4444', "Corn steep liquor, lactose, precursor, mineral salts.", "Slow feed avoids glucose repression.", "Phenylacetic acid for penicillin G.", "Name the precursor."),
      node('n2', 50, 138, 220, 40, "Trophophase to idiophase", '#F59E0B', "Growth first, then antibiotic synthesis after growth slows.", "Limitation of sugar or phosphate switches the genes on.", "Penicillin made at 6 to 7 days.", "Define idiophase."),
      node('n3', 50, 202, 220, 40, "Biosynthesis", '#10B981', "ACV, isopenicillin N, then penicillin G or cephalosporin C.", "ACVS, IPNS, acyltransferase, expandase.", "Beta-lactam ring formed by IPNS.", "Write the first three steps."),
      node('n4', 50, 266, 220, 40, "Recovery", '#8B5CF6', "Filter, acid solvent extraction, back-extraction to buffer.", "Cold and fast to avoid degradation at low pH.", "Butyl acetate at pH 2.", "Explain why back-extraction is used."),
      node('n5', 50, 330, 220, 40, "Semisynthesis", '#3B82F6', "Acylase gives 6-APA or 7-ACA, new side chains added.", "Chemical or enzymatic acylation.", "Ampicillin and amoxicillin from 6-APA.", "Say what 6-APA is."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Strain and inoculum", text: "High-yield mutant spores grown in seed tanks. Mutation and screening over decades.", highlight: ['n0'] },
      { title: "Production medium", text: "Corn steep liquor, lactose, precursor, mineral salts. Slow feed avoids glucose repression.", highlight: ['n1'] },
      { title: "Trophophase to idiophase", text: "Growth first, then antibiotic synthesis after growth slows. Limitation of sugar or phosphate switches the genes on.", highlight: ['n2'] },
      { title: "Biosynthesis", text: "ACV, isopenicillin N, then penicillin G or cephalosporin C. ACVS, IPNS, acyltransferase, expandase.", highlight: ['n3'] },
      { title: "Recovery", text: "Filter, acid solvent extraction, back-extraction to buffer. Cold and fast to avoid degradation at low pH.", highlight: ['n4'] },
      { title: "Semisynthesis", text: "Acylase gives 6-APA or 7-ACA, new side chains added. Chemical or enzymatic acylation.", highlight: ['n5'] },
    ],
  },
};
