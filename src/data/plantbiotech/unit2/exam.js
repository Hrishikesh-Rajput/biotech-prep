// Unit 2 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'pt-u2-exam',
  title: 'Exam: Unit 2',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Stage II of micropropagation is","options":["rooting","hardening","multiplication of shoots","mother plant selection"],"answer":2,"why":"Cytokinin makes axillary shoots multiply."},
      {"q":"Hardening of plantlets in soil is stage","options":["0","IV","II","I"],"answer":1,"why":"Stage IV is acclimatisation."},
      {"q":"If the multiplication rate is 3 per subculture, after 4 subcultures one explant gives","options":["81 shoots","12 shoots","64 shoots","27 shoots"],"answer":0,"why":"N = x^n = 3^4 = 81."},
      {"q":"Virus-free plants are obtained mainly by culturing","options":["whole leaves","mature roots","seed coat","apical meristem 0.1 to 0.5 mm"],"answer":3,"why":"The dome has no vascular tissue and little virus."},
      {"q":"Haploid plants were first obtained from anther culture of","options":["Oryza sativa","Zea mays","Datura innoxia","Pisum sativum"],"answer":2,"why":"Guha and Maheshwari, 1964."},
      {"q":"Chromosome doubling of haploids is done with","options":["ethidium bromide","colchicine","cycloheximide","ampicillin"],"answer":1,"why":"Colchicine blocks spindle formation."},
      {"q":"A doubled haploid plant is","options":["completely homozygous","completely heterozygous","triploid","sterile always"],"answer":0,"why":"Both sets of chromosomes are identical."},
      {"q":"The usual best stage of microspores for anther culture is","options":["mature trinucleate only","tetrad of megaspores","zygote","uninucleate to early binucleate"],"answer":3,"why":"Switch to sporophytic path occurs here."},
      {"q":"The enzyme that breaks the middle lamella during protoplast isolation is","options":["lysozyme","amylase","pectinase (macerozyme)","protease"],"answer":2,"why":"Pectin holds cells together."},
      {"q":"The first somatic hybrid plant was made from","options":["potato and tomato","Nicotiana glauca and N. langsdorffii","Brassica and Raphanus","Datura and tobacco"],"answer":1,"why":"Carlson et al., 1972."},
      {"q":"A cybrid has","options":["nucleus of one parent with cytoplasm of the other","two fused nuclei and both cytoplasms","only haploid nuclei","no cytoplasm"],"answer":0,"why":"It is a cytoplasmic hybrid."},
      {"q":"The first commercial plant cell culture product was","options":["taxol","vincristine","digoxin","shikonin"],"answer":3,"why":"Lithospermum cells, Japan, 1983."},
      {"q":"Hairy roots are induced by","options":["Agrobacterium tumefaciens","Bacillus thuringiensis","Agrobacterium rhizogenes","Rhizobium"],"answer":2,"why":"Ri plasmid with rol genes."},
      {"q":"Long-term cryopreservation of plant material is done at","options":["minus 20 degrees C","minus 196 degrees C","4 degrees C","minus 80 degrees C only"],"answer":1,"why":"Liquid nitrogen."},
      {"q":"The term somaclonal variation was coined by","options":["Larkin and Scowcroft","Murashige and Skoog","Morel and Martin","Cocking"],"answer":0,"why":"Published 1981."},
    ],
    theory: [
      {"marks":2,"q":"What are doubled haploids?","points":["haploid plants from pollen","chromosomes doubled by colchicine","2n","completely homozygous","one generation"],"more":{"what":"Plants made by doubling a haploid.","where":"Used in breeding cereals.","how":"Colchicine treatment of anther-derived haploids.","real":"Fast homozygous varieties of barley and rice."}},
      {"marks":5,"q":"Describe the stages of micropropagation.","points":["stage 0 mother plant","I establishment","II multiplication with cytokinin","III rooting with auxin","IV acclimatisation","formula N = x^n"],"more":{"what":"Clonal propagation in culture.","where":"In tissue culture laboratories.","how":"Five stages 0 to IV with hormones at each.","real":"Banana and orchid production."}},
      {"marks":5,"q":"Explain anther culture for haploid production.","points":["bud selection","cold pretreatment","anthers on medium","embryoids","haploid plantlet","colchicine doubling"],"more":{"what":"Haploid from microspores by androgenesis.","where":"Cereals, tobacco, Datura.","how":"Cold, N6 or MS medium, embryoids, doubling.","real":"Rapid breeding of homozygous lines."}},
      {"marks":5,"q":"Write a note on protoplast fusion and somatic hybrids.","points":["enzymatic isolation","mannitol","PEG or electrofusion","heterokaryon","selection","regeneration","cybrid"],"more":{"what":"Fusion of wall-less cells.","where":"In culture, between species.","how":"Isolation, fusion, culture, selection.","real":"Pomato; CMS transfer by cybrids."}},
      {"marks":10,"q":"Describe cell suspension culture and the production of secondary metabolites, with shikonin, taxol and hairy roots.","points":["friable callus","shaker","growth curve","bioreactor","elicitors","precursor feeding","shikonin","taxol","Ri plasmid hairy roots"],"more":{"what":"Plant cells in liquid medium producing metabolites.","where":"In flasks and bioreactors.","how":"Select line, scale up, elicit, extract.","real":"Shikonin dye, paclitaxel for cancer, scopolamine."}},
      {"marks":10,"q":"Discuss methods of germplasm conservation and somaclonal variation.","points":["in situ ex situ","seed bank","slow growth","cryopreservation DMSO minus 196","vitrification","NBPGR","somaclonal variation causes and uses"],"more":{"what":"Storage of plant genetic resources.","where":"In gene banks and in vitro banks.","how":"Cold storage, liquid nitrogen, quick thawing.","real":"Potato and banana cryobanks; somaclones for breeding."}},
    ],
  },
};
