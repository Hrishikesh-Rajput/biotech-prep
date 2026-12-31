// Unit 4 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'pt-u4-exam',
  title: 'Exam: Unit 4',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Cry proteins of Bacillus thuringiensis are activated in the insect midgut because the gut is","options":["alkaline","strongly acidic","neutral and sterile","rich in bile salts only"],"answer":0,"why":"Alkaline pH dissolves the crystal protoxin and proteases activate it."},
      {"q":"Cry1Ac in Bt cotton mainly protects against","options":["aphids","root beetles","whitefly","bollworm (Lepidoptera)"],"answer":3,"why":"Cry1 proteins act on moth and butterfly larvae."},
      {"q":"Bt toxin kills a larva by","options":["blocking photosynthesis","inhibiting DNA gyrase","forming pores in midgut cells","damaging its cuticle"],"answer":2,"why":"Pore formation causes lysis of epithelial cells."},
      {"q":"Bt cotton was approved for commercial cultivation in India in","options":["1986","2002","1995","2010"],"answer":1,"why":"GEAC approved it in 2002."},
      {"q":"The refuge strategy in Bt crops is meant to","options":["delay resistance in pests","increase toxin level","kill non-target insects","replace pesticide"],"answer":0,"why":"Susceptible insects in the refuge mate with resistant ones."},
      {"q":"Glyphosate tolerance is given by a resistant form of","options":["glutamine synthetase","acetolactate synthase","nitrate reductase","EPSP synthase"],"answer":3,"why":"CP4 EPSPS is not blocked by glyphosate."},
      {"q":"The bar gene gives tolerance to","options":["glyphosate","atrazine","glufosinate","paraquat"],"answer":2,"why":"It encodes phosphinothricin acetyltransferase that detoxifies glufosinate."},
      {"q":"Coat protein mediated protection is used to make plants resistant to","options":["fungi","viruses","insects","nematodes"],"answer":1,"why":"The plant expresses the viral coat protein and blocks infection."},
      {"q":"The NHX1 gene improves salt tolerance by","options":["moving Na+ into the vacuole","making Bt toxin","closing stomata","increasing starch"],"answer":0,"why":"It is a vacuolar Na+/H+ antiporter."},
      {"q":"Flavr Savr tomato had reduced levels of","options":["beta-carotene","ferritin","chitinase","polygalacturonase"],"answer":3,"why":"An antisense PG gene reduced pectin breakdown."},
      {"q":"The enzyme encoded by crtI in Golden Rice is","options":["phytoene synthase","lycopene cyclase","carotene desaturase","EPSP synthase"],"answer":2,"why":"CrtI converts phytoene to lycopene."},
      {"q":"In Golden Rice the first committed enzyme of the carotenoid pathway added is","options":["crtI","phytoene synthase","lycopene cyclase","nptII"],"answer":1,"why":"Psy converts GGPP to phytoene."},
      {"q":"A plantibody is","options":["an antibody made in a transgenic plant","a plant hormone","a plant disease resistance gene","an antibiotic from plants"],"answer":0,"why":"First produced in tobacco in 1989."},
      {"q":"Taliglucerase alfa for Gaucher disease is produced in","options":["E. coli","tobacco leaves","rice seeds","carrot cell suspension"],"answer":3,"why":"Elelyso from Protalix was approved by FDA in 2012."},
      {"q":"The body in India that approves large-scale release of GM crops is","options":["RCGM","ICAR","GEAC","IBSC"],"answer":2,"why":"Genetic Engineering Appraisal Committee under MoEFCC."},
    ],
    theory: [
      {"marks":2,"q":"Name any two strategies for insect resistance in transgenic plants.","points":["Bt cry genes","protease inhibitors such as CpTI","lectins","RNAi against pest genes"],"more":{"what":"Plant defence against insects.","where":"Cotton and maize.","how":"Toxin gene expressed in the plant.","real":"Bt cotton."}},
      {"marks":5,"q":"Describe the mode of action of Bt toxin.","points":["crystal protoxin eaten","alkaline midgut dissolves it","proteases activate","binds cadherin or aminopeptidase receptors","pores form","cell lysis and death","mammals safe"],"more":{"what":"Insecticidal Cry protein.","where":"Larval midgut.","how":"Receptor binding then pore formation.","real":"Bt cotton against bollworm."}},
      {"marks":5,"q":"Explain how Golden Rice was developed and why.","points":["vitamin A deficiency","psy from daffodil or maize","crtI from Erwinia","GGPP to phytoene to lycopene to beta-carotene","Agrobacterium transformation","GR2 higher carotenoid"],"more":{"what":"Provitamin A rice.","where":"Rice endosperm.","how":"Gene addition completes the pathway.","real":"Fights hidden hunger."}},
      {"marks":5,"q":"Discuss strategies used to develop herbicide, virus and stress tolerant plants.","points":["CP4 EPSPS for glyphosate","bar for glufosinate","coat protein and RNAi for virus","osmolytes proline betaine trehalose","DREB1A","NHX1 for salt"],"more":{"what":"Gene strategies for tolerance.","where":"Soybean, papaya, tomato.","how":"Resistant enzyme or silencing or osmolyte or transporter.","real":"Roundup Ready, papaya."}},
      {"marks":10,"q":"Explain molecular farming. Describe production systems, examples and advantages and limits of plant-made pharmaceuticals.","points":["plantibody tobacco 1989","stable nuclear and chloroplast","transient agroinfiltration and viral vectors","seeds, tubers, cell suspension","ZMapp","Elelyso","KDEL","low cost scalable","glycosylation, containment, GMP"],"more":{"what":"Plants as factories for proteins.","where":"Tobacco, carrot cells, seeds.","how":"Gene, transform, grow, extract, purify.","real":"Antibodies and vaccines."}},
      {"marks":10,"q":"Describe the regulatory system for GM crops in India and discuss IPR and public concerns.","points":["EPA 1986 and 1989 Rules","IBSC, RCGM, GEAC, SBCC, DLC","FSSAI","Cartagena Protocol","safety tests","PPV and FR Act 2001 with 15 years","farmers rights","patents","concerns allergy, superweeds, monopoly, labelling"],"more":{"what":"Law and safety for GM crops.","where":"India and world.","how":"Stepwise review and monitoring.","real":"Bt cotton 2002, Bt brinjal moratorium 2010."}},
    ],
  },
};
