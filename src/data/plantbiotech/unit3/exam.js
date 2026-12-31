// Unit 3 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'pt-u3-exam',
  title: 'Exam: Unit 3',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"The natural genetic engineer of plants is","options":["Bacillus thuringiensis","Escherichia coli","Rhizobium leguminosarum","Agrobacterium tumefaciens"],"answer":3,"why":"It transfers T-DNA to plants."},
      {"q":"The T-DNA of the Ti plasmid is flanked by","options":["35S promoters","loxP sites","25 bp border repeats","IS elements"],"answer":2,"why":"Left and right borders."},
      {"q":"The phenolic compound that induces vir genes is","options":["kanamycin","acetosyringone","auxin","opine"],"answer":1,"why":"Released by wounded plant cells."},
      {"q":"The vir gene product that nicks the border sequences is","options":["VirD2","VirE2","VirA","VirB"],"answer":0,"why":"VirD2 is the endonuclease."},
      {"q":"A binary vector system consists of","options":["one large recombined Ti plasmid","a virus and a plasmid","two plant chromosomes","a T-DNA plasmid and a separate vir helper plasmid"],"answer":3,"why":"The vir genes act in trans."},
      {"q":"The Ri plasmid is found in","options":["Agrobacterium tumefaciens","Rhizobium","Agrobacterium rhizogenes","Pseudomonas"],"answer":2,"why":"It causes hairy root disease."},
      {"q":"The leaf-disc method was developed by","options":["Sanford","Horsch","Jefferson","Svab"],"answer":1,"why":"At Monsanto in 1985."},
      {"q":"The gene gun uses microprojectiles of","options":["gold or tungsten","silver or copper","iron or nickel","plastic or glass"],"answer":0,"why":"Coated with DNA."},
      {"q":"Electroporation for plants is mostly used with","options":["intact leaves","mature seeds","roots in soil","protoplasts"],"answer":3,"why":"Cell wall removed."},
      {"q":"The gene nptII confers resistance to","options":["hygromycin","glufosinate","kanamycin","ampicillin"],"answer":2,"why":"It phosphorylates the antibiotic."},
      {"q":"The substrate used to detect GUS activity is","options":["ONPG","X-Gluc","luciferin","X-Gal"],"answer":1,"why":"It gives a blue product."},
      {"q":"Green fluorescent protein was originally obtained from","options":["Aequorea victoria","Photinus pyralis","Vibrio fischeri","Escherichia coli"],"answer":0,"why":"A jellyfish."},
      {"q":"Cre recombinase removes DNA lying between two","options":["FRT sites","border repeats","T-DNA nicks","loxP sites"],"answer":3,"why":"Used for marker-free plants."},
      {"q":"Plastid transformation usually depends on","options":["random integration","transposons","homologous recombination","retroviruses"],"answer":2,"why":"Flanking plastome sequences."},
      {"q":"In CRISPR-Cas9 of Streptococcus pyogenes the PAM sequence is","options":["TATA","NGG","AAUAAA","CAAT"],"answer":1,"why":"Just next to the target."},
    ],
    theory: [
      {"marks":2,"q":"Define T-DNA and name its border sequences.","points":["the transferred part of the Ti plasmid","lies between left and right borders","25 bp imperfect repeats","carries oncogenes in wild type","replaced by the gene of interest in vectors"],"more":{"what":"DNA segment moved into plants.","where":"Ti plasmid of Agrobacterium.","how":"Cut at borders and inserted in the plant genome.","real":"Making transgenic plants."}},
      {"marks":5,"q":"Describe the Agrobacterium T-DNA transfer mechanism.","points":["wound phenolics and acetosyringone","VirA and VirG activate vir genes","VirD1 and VirD2 nick borders","T-strand coated by VirE2","VirB type IV channel","nuclear integration","draw diagram"],"more":{"what":"Natural gene transfer to plants.","where":"At wounds of dicot plants.","how":"Signal, vir induction, T-strand, export, integration.","real":"Crown gall and gene engineering."}},
      {"marks":5,"q":"Compare binary and co-integrate vector systems.","points":["binary has two plasmids","co-integrate recombines into one","binary uses vir helper in trans","easier cloning in E. coli","example pBIN19 and pGV3850","Ri plasmid note"],"more":{"what":"Two kinds of Ti-based vectors.","where":"Agrobacterium.","how":"Homologous recombination or helper vir genes.","real":"Routine plant transformation."}},
      {"marks":5,"q":"Explain selectable and reporter genes with examples.","points":["nptII kanamycin","hpt hygromycin","bar glufosinate","GUS with X-Gluc","GFP fluorescence","luciferase","selection scheme"],"more":{"what":"Marker genes for plants.","where":"In transformation vectors.","how":"Selection on a toxic agent or detection of colour or light.","real":"Choosing transformed plants."}},
      {"marks":10,"q":"Describe direct gene transfer methods in plants.","points":["gene gun and rupture disk","electroporation of protoplasts","PEG with Ca2+","microinjection","silicon carbide whiskers","advantages and limits","diagram of gene gun","compare with Agrobacterium"],"more":{"what":"Vector-free gene delivery.","where":"Cereals and protoplast systems.","how":"Physical or chemical uptake of naked DNA.","real":"Transgenic maize and rice."}},
      {"marks":10,"q":"Explain chloroplast transformation and CRISPR genome editing in crops.","points":["plastome with flanking sequences","aadA selection","homoplasmy","high expression and containment","limits","guide RNA Cas9 PAM","NHEJ and HDR","SDN-1 in India","examples"],"more":{"what":"Targeting the plastome and editing nuclear genes.","where":"In plastids and crop nuclei.","how":"Homologous recombination or Cas9 cutting.","real":"Plastid vaccines and edited crops."}},
    ],
  },
};
