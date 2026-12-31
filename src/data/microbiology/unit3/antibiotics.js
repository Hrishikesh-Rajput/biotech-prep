import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-antibiotics",
  title: "Penicillin and Streptomycin",
  summary: "Two secondary metabolites made by a mould and an actinomycete, with different recovery methods.",
  what: "Antibiotics are secondary metabolites made in the idiophase when growth slows, so their media and feeding are designed to avoid repression by glucose, ammonia and phosphate. Penicillin is a beta-lactam made by high-yield Penicillium chrysogenum on lactose or slowly fed glucose, corn steep liquor and the precursor phenylacetic acid. The pathway joins L-alpha-aminoadipate, L-cysteine and L-valine into the ACV tripeptide by ACV synthetase, isopenicillin N synthase (needs oxygen) forms isopenicillin N, and acyltransferase swaps the side chain for phenylacetyl-CoA to give penicillin G. Streptomycin is an aminoglycoside from Streptomyces griseus on soybean meal, glucose and NaCl; it is built from streptidine, streptose and N-methyl-L-glucosamine, all from glucose, and low phosphate is needed. Penicillin runs fed-batch at 25-27 C, pH 6.5-7.2, strongly aerobic for 5-7 days; streptomycin runs at 28-30 C, pH 7.6-8.0 for 7-10 days in three phases. Penicillin is extracted into butyl acetate at pH 2-2.5, while streptomycin, being polar and basic, is captured by cation-exchange resin.",
  why: "Antibiotics treat bacterial infections, and their fermentation is the model for secondary metabolite production.",
  history: [
    {"year":"1928","event":"Alexander Fleming observes that a Penicillium mould kills Staphylococcus."},
    {"year":"1940","event":"Florey and Chain show penicillin works in animals; large-scale production follows in the 1940s."},
    {"year":"1943","event":"Waksman and colleagues discover streptomycin from Streptomyces griseus."},
  ],
  now: "Semi-synthetic penicillins from 6-APA and combination TB therapy remain in wide use.",
  how: [
    "Penicillin fermentation: P. chrysogenum fed slowly with glucose or lactose, phenylacetic acid in small doses, ammonia and phosphate limited, DO above 30 percent, 25-27 C, 5-7 days.",
    "Penicillin pathway: aminoadipate + cysteine + valine gives ACV, then isopenicillin N (IPNS, O2), then penicillin G by exchanging the side chain with phenylacetyl-CoA.",
    "Penicillin recovery: filter mycelium, cool to 5 C, acidify to pH 2-2.5, extract into butyl acetate, back-extract into pH 7.5 buffer, treat with carbon and crystallize potassium penicillin G.",
    "Streptomycin fermentation: S. griseus on soybean meal, glucose and NaCl at 28-30 C, pH 7.6-8.0; phase 1 growth, phase 2 antibiotic, phase 3 lysis, harvested before the titre falls.",
    "Streptomycin pathway: glucose-6-P gives myo-inositol then streptidine (amidino groups from arginine), dTDP-glucose gives streptose, glucose-6-P gives N-methylglucosamine; the three units are joined.",
    "Streptomycin recovery: acidify to pH 2-3 and filter, adsorb on cation-exchange resin, elute with dilute acid, decolorize, concentrate and precipitate streptomycin sulphate.",
  ],
  production: [
    {"title":"Penicillin uses","text":"Infections by Gram-positive bacteria and syphilis; 6-APA from penicillin acylase gives ampicillin and amoxicillin; blocks transpeptidase; allergy and beta-lactamase resistance are problems."},
    {"title":"Streptomycin uses","text":"Tuberculosis in combination with isoniazid and rifampicin, plague, tularaemia and brucellosis; binds the 30S ribosome; may damage the 8th cranial nerve and kidney."},
    {"title":"Titre","text":"Penicillin is above 50 g/L in modern strains against about 1-2 mg/L originally; streptomycin gives several g/L."},
  ],
  keyPoints: [
    "Antibiotics are secondary metabolites of the idiophase; glucose, ammonia and phosphate repress them.",
    "Penicillin: ACV, isopenicillin N, penicillin G; phenylacetic acid precursor; extracted at pH 2-2.5 into butyl acetate.",
    "Streptomycin: streptidine + streptose + N-methyl-L-glucosamine; low phosphate; ion-exchange recovery.",
    "Penicillin acts on cell wall transpeptidase; streptomycin on the 30S ribosome.",
    "6-APA is the base for semi-synthetic penicillins.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Penicillin: strain", '#3B82F6', "P. chrysogenum, mutant of NRRL 1951 or Q-176.", "Lactose or fed glucose, CSL.", "Phenylacetic acid precursor.", "Slow sugar avoids repression."),
      node('n1', 50, 74, 220, 40, "Penicillin: pathway", '#EF4444', "Aminoadipate + Cys + Val gives ACV.", "IPNS makes isopenicillin N.", "Side chain swap gives penicillin G.", "Name ACV synthetase."),
      node('n2', 50, 138, 220, 40, "Penicillin: recovery", '#F59E0B', "Filter mycelium, cool, pH 2-2.5.", "Extract into butyl acetate.", "Back-extract pH 7.5, crystallize K salt.", "Why low pH."),
      node('n3', 50, 202, 220, 40, "Strepto: strain", '#10B981', "S. griseus, Waksman 1943.", "Soybean meal, glucose, NaCl.", "Low phosphate, pH 7.6-8.0, 7-10 days.", "Three phases."),
      node('n4', 50, 266, 220, 40, "Strepto: pathway", '#8B5CF6', "Streptidine from inositol.", "Streptose from dTDP-glucose.", "N-methyl-L-glucosamine, join three units.", "A-factor triggers synthesis."),
      node('n5', 50, 330, 220, 40, "Strepto: recovery", '#3B82F6', "Acidify, filter.", "Cation-exchange resin, elute with acid.", "Precipitate streptomycin sulphate.", "Ion exchange, not solvent."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Penicillin: strain", text: "P. chrysogenum, mutant of NRRL 1951 or Q-176. Lactose or fed glucose, CSL.", highlight: ['n0'] },
      { title: "Penicillin: pathway", text: "Aminoadipate + Cys + Val gives ACV. IPNS makes isopenicillin N.", highlight: ['n1'] },
      { title: "Penicillin: recovery", text: "Filter mycelium, cool, pH 2-2.5. Extract into butyl acetate.", highlight: ['n2'] },
      { title: "Strepto: strain", text: "S. griseus, Waksman 1943. Soybean meal, glucose, NaCl.", highlight: ['n3'] },
      { title: "Strepto: pathway", text: "Streptidine from inositol. Streptose from dTDP-glucose.", highlight: ['n4'] },
      { title: "Strepto: recovery", text: "Acidify, filter. Cation-exchange resin, elute with acid.", highlight: ['n5'] },
    ],
  },
};
