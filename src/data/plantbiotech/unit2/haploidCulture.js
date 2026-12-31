import { node } from '../../cellbiology/unit4/node';

export default {
  id: "pt-haploid-culture",
  title: "Haploid Production: Anther and Pollen Culture, Doubled Haploids",
  summary: "Making haploid plants from pollen and doubling their chromosomes to get fully homozygous lines.",
  what: "A haploid plant has the gametic chromosome number (n), half that of the normal sporophyte (2n). Haploids can be made in vitro by anther culture, in which whole anthers are placed on medium, or by isolated microspore (pollen) culture, in which pollen grains are released from the anther and cultured alone. Under stress and the right medium, the immature pollen (microspore) switches from its normal gamete path to the sporophytic path and divides to form embryoids or callus, which then give haploid plants. This is called androgenesis. Gynogenesis is the same idea using unfertilised ovules or ovaries. The best stage is usually the uninucleate to early binucleate microspore, and a cold pretreatment (about 4 degrees C for some days) of buds often improves the response. Haploids are small, weak and sterile, because chromosomes cannot pair in meiosis. Doubling the chromosomes with colchicine (about 0.05 to 0.2 percent) gives a doubled haploid (DH), which is fertile and completely homozygous. Spontaneous doubling also occurs in culture. Problems include low frequency, genotype dependence and albino plants in cereals.",
  why: "A doubled haploid gives a completely homozygous line in one generation, whereas conventional breeding needs 6 to 8 generations of selfing.",
  history: [
    {"year":"1964","event":"Guha and Maheshwari produce haploid embryoids from Datura innoxia anthers."},
    {"year":"1967","event":"Bourgin and Nitsch obtain haploid tobacco (Nicotiana) plants from anthers."},
    {"year":"1970","event":"Kasha and Kao use the Hordeum bulbosum chromosome elimination method to make barley haploids."},
  ],
  now: "Doubled haploids are used routinely in breeding of barley, wheat, rice, rapeseed (canola) and maize.",
  how: [
    "Collect buds at the right stage (uninucleate to early binucleate microspores); check by squashing and staining one anther.",
    "Give cold pretreatment (about 4 degrees C for a few days), then surface sterilise the buds.",
    "Remove the anthers aseptically and place them on medium (for example N6, MS or potato-2) with high sucrose and some auxin and cytokinin; for isolated microspore culture, release pollen and culture it in liquid.",
    "Microspores divide and form embryoids or callus after some weeks; the embryoids are moved to regeneration medium.",
    "Count chromosomes in root tips to confirm haploid plants (n).",
    "Double the chromosomes with colchicine to get fertile doubled haploid (2n) plants that are homozygous.",
  ],
  production: [
    {"title":"Rapid homozygous lines","text":"Doubled haploids shorten variety development from many years to 2 to 3 years."},
    {"title":"Mutation and selection","text":"Recessive mutations show at once in haploid cells, so selection is easy."},
    {"title":"Genetic mapping","text":"DH populations are used for QTL and gene mapping because lines are fixed."},
  ],
  keyPoints: [
    "Haploid = n; doubled haploid = 2n and completely homozygous.",
    "Androgenesis is from pollen or anther; gynogenesis is from ovule or ovary.",
    "Best stage is uninucleate to early binucleate microspore; cold pretreatment helps.",
    "Colchicine blocks the spindle and doubles chromosome number.",
    "First anther culture haploids were Datura (Guha and Maheshwari 1964); Nicotiana by Bourgin and Nitsch 1967.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Select buds", '#3B82F6', "Pick buds with microspores at the right stage.", "Stain and squash one anther to check.", "Tobacco, rice or barley buds.", "Best stage is uninucleate to early binucleate."),
      node('n1', 50, 74, 220, 40, "Pretreatment", '#EF4444', "Stress that switches the pollen to the sporophytic path.", "Cold at about 4 degrees C for some days, or heat shock.", "Cold treated barley spikes.", "Pretreatment increases yield."),
      node('n2', 50, 138, 220, 40, "Anther culture", '#F59E0B', "Put sterile anthers on medium.", "Place on N6 or MS with high sucrose and growth regulators.", "Rice anther on N6.", "Draw an anther on agar."),
      node('n3', 50, 202, 220, 40, "Embryoids and callus", '#10B981', "Microspores divide to form embryoids.", "After 3 to 8 weeks the anther wall splits and structures emerge.", "Datura embryoids.", "Name androgenesis."),
      node('n4', 50, 266, 220, 40, "Haploid plantlet", '#8B5CF6', "Regenerate small haploid plants.", "Move to regeneration medium, root and check chromosomes.", "n = 12 in rice.", "Haploids are sterile."),
      node('n5', 50, 330, 220, 40, "Chromosome doubling", '#3B82F6', "Make the plant fertile and homozygous.", "Treat with colchicine (about 0.05 to 0.2 percent) or let it double by itself.", "Doubled haploid rice line.", "Why doubled haploid is homozygous."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Select buds", text: "Pick buds with microspores at the right stage. Stain and squash one anther to check.", highlight: ['n0'] },
      { title: "Pretreatment", text: "Stress that switches the pollen to the sporophytic path. Cold at about 4 degrees C for some days, or heat shock.", highlight: ['n1'] },
      { title: "Anther culture", text: "Put sterile anthers on medium. Place on N6 or MS with high sucrose and growth regulators.", highlight: ['n2'] },
      { title: "Embryoids and callus", text: "Microspores divide to form embryoids. After 3 to 8 weeks the anther wall splits and structures emerge.", highlight: ['n3'] },
      { title: "Haploid plantlet", text: "Regenerate small haploid plants. Move to regeneration medium, root and check chromosomes.", highlight: ['n4'] },
      { title: "Chromosome doubling", text: "Make the plant fertile and homozygous. Treat with colchicine (about 0.05 to 0.2 percent) or let it double by itself.", highlight: ['n5'] },
    ],
  },
};
