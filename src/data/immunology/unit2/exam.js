// Unit 2 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'im-u2-exam',
  title: 'Exam: Unit 2',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"An antigen that cannot induce a response by itself but can bind antibody is a","options":["immunogen","adjuvant","hapten","superantigen"],"answer":2,"why":"It needs a carrier to be immunogenic."},
      {"q":"A B-cell epitope is usually","options":["a buried 8-10 aa peptide only","a surface patch of 5-15 amino acids","always linear","recognized only with MHC"],"answer":1,"why":"T-cell epitopes need MHC."},
      {"q":"Which is an adjuvant used in human vaccines?","options":["Alum","Freund's complete adjuvant","Papain","Aminopterin"],"answer":0,"why":"FCA is for animals only."},
      {"q":"The hapten-carrier effect depends on","options":["NK cells","Complement C3b","Mast cells","carrier-specific T helper cells"],"answer":3,"why":"Th cells give help for the B cell."},
      {"q":"Papain digestion of IgG gives","options":["one F(ab')2 and pFc'","four chains","two Fab and one Fc","two Fc and one Fab"],"answer":2,"why":"Pepsin gives F(ab')2."},
      {"q":"The first antibody in a primary response is","options":["IgG","IgM","IgA","IgE"],"answer":1,"why":"IgM is a pentamer with ten sites."},
      {"q":"The only antibody class that crosses the human placenta is","options":["IgG","IgM","IgA","IgE"],"answer":0,"why":"It uses the receptor FcRn."},
      {"q":"Secretory IgA is transported across epithelium by","options":["FcRn","FcεRI","C1q","poly-Ig receptor"],"answer":3,"why":"The secretory component comes from pIgR."},
      {"q":"Avidity is","options":["strength of one paratope-epitope bond","ability to cross-react","the combined strength of all binding sites","number of CDRs"],"answer":2,"why":"Affinity is single-site strength."},
      {"q":"The RSS 12/23 rule ensures","options":["class switching","correct V-D-J order","somatic mutation","allelic inclusion"],"answer":1,"why":"V and J both carry 23-bp spacers."},
      {"q":"Which enzyme adds random N nucleotides at joints?","options":["TdT","RAG1","AID","Papain"],"answer":0,"why":"TdT adds bases during junction formation."},
      {"q":"Class switch recombination requires","options":["RAG1 and RAG2","Artemis only","TdT only","AID and switch regions"],"answer":3,"why":"AID creates breaks in S regions."},
      {"q":"IL-4 mainly induces switching to","options":["IgA","IgM","IgE","IgD"],"answer":2,"why":"TGF-beta favours IgA."},
      {"q":"HAT medium kills unfused myeloma cells because they","options":["have too much HGPRT","lack HGPRT","make antibody","are mouse cells"],"answer":1,"why":"Aminopterin blocks de novo synthesis."},
      {"q":"A humanized monoclonal antibody name ends in","options":["-zumab","-omab","-ximab","-umab"],"answer":0,"why":"-ximab is chimeric and -umab is fully human."},
    ],
    theory: [
      {"marks":2,"q":"What is an epitope?","points":["small part of antigen","recognized by antibody or TCR","paratope fit"],"more":{"what":"The antigenic determinant.","where":"On the antigen surface.","how":"Binds the paratope.","real":"Epitope mapping for vaccines."}},
      {"marks":5,"q":"Write short notes on adjuvants.","points":["definition","depot effect","PRR activation","alum","Freund's","MF59","CpG","AS01"],"more":{"what":"Substances that boost responses.","where":"Mixed with vaccine antigens.","how":"Depot and innate activation.","real":"Alum in hepatitis B vaccine."}},
      {"marks":5,"q":"Describe the structure of IgG with a labelled diagram.","points":["two heavy and two light chains","V and C domains","CDRs","hinge","Fab","Fc","disulfide bonds"],"more":{"what":"Y-shaped glycoprotein of 150 kDa.","where":"Blood and tissue fluid.","how":"Variable tips bind antigen, Fc has effector roles.","real":"Therapeutic antibodies."}},
      {"marks":5,"q":"Compare the five immunoglobulin classes.","points":["IgG","IgM","IgA","IgE","IgD","form","size","function"],"more":{"what":"Isotypes differ in heavy chain.","where":"Blood, mucosa, B cell surface.","how":"Constant region decides effector role.","real":"IgM shows recent infection."}},
      {"marks":10,"q":"Describe V(D)J recombination and other sources of antibody diversity.","points":["germline segments","RSS","12/23 rule","RAG1/2","TdT","junctional diversity","allelic exclusion","class switching","somatic hypermutation"],"more":{"what":"Gene assembly in B cells.","where":"Heavy chain locus on chr 14, in bone marrow.","how":"Segments join, ends are trimmed and added to.","real":"SCID and hyper-IgM."}},
      {"marks":10,"q":"Describe hybridoma technology and the applications of monoclonal antibodies.","points":["immunization","PEG fusion","HAT selection","ELISA screening","cloning","expansion","humanization","diagnosis","therapy"],"more":{"what":"Production of identical antibodies from one clone.","where":"Laboratories and industry.","how":"Fuse B cell with myeloma and select.","real":"Rituximab, trastuzumab, pregnancy tests."}},
    ],
  },
};
