// Unit 3 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'en-u3-exam',
  title: 'Exam: Unit 3',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"Binding of an enzyme to a support by van der Waals forces and hydrogen bonds is","options":["covalent binding","cross-linking","microencapsulation","adsorption"],"answer":3,"why":"It is weak and reversible so the enzyme can leak."},
      {"q":"Which carrier is used for ionic binding of an enzyme","options":["polyacrylamide gel","nylon membrane","DEAE-cellulose","calcium alginate"],"answer":2,"why":"It is an anion exchanger holding the enzyme by salt links."},
      {"q":"The strongest binding with the least enzyme leakage is","options":["adsorption","covalent binding","ionic binding","gel entrapment"],"answer":1,"why":"Covalent bonds form between the enzyme and the activated support."},
      {"q":"A spacer arm in covalent immobilization is used to","options":["keep the enzyme away from the support surface","speed up the reaction","break the enzyme","add charge"],"answer":0,"why":"It reduces steric hindrance at the active site."},
      {"q":"The first industrial use of an immobilized enzyme in 1969 was","options":["glucose isomerase for HFCS","lactase for milk","penicillin acylase for 6-APA","aminoacylase for L-amino acids"],"answer":3,"why":"Chibata used aminoacylase on DEAE-Sephadex."},
      {"q":"Calcium alginate beads are made by dropping sodium alginate containing the enzyme into","options":["sodium chloride solution","glutaraldehyde","calcium chloride solution","ethanol"],"answer":2,"why":"Calcium cross-links alginate chains into a gel."},
      {"q":"Directed evolution repeats which cycle","options":["only structure analysis","mutate, screen or select, repeat","only chemical synthesis","only protein purification"],"answer":1,"why":"It mimics natural selection in the laboratory."},
      {"q":"Glutaraldehyde is used in immobilization as a","options":["bifunctional cross-linking reagent","buffer","support matrix","inhibitor"],"answer":0,"why":"It has two aldehyde groups that react with amino groups."},
      {"q":"The reactor most widely used for immobilized enzymes in industry is the","options":["batch tank","airlift","photobioreactor","packed bed"],"answer":3,"why":"It gives plug flow and a high conversion per volume."},
      {"q":"The self-splicing RNA of Tetrahymena, an example of a ribozyme, was described by","options":["Arnold","Lerner","Cech","Smith"],"answer":2,"why":"Cech and Altman shared the 1989 Nobel Prize."},
      {"q":"The effectiveness factor of an immobilized enzyme is","options":["Vmax / Km","actual rate / rate without diffusion limit","kcat x Km","rate / volume"],"answer":1,"why":"It lies between 0 and 1 when diffusion limits the rate."},
      {"q":"Diffusion limitation of an immobilized enzyme causes the apparent Km to","options":["increase","decrease","stay zero","become negative"],"answer":0,"why":"A higher bulk substrate is needed to reach half the rate."},
      {"q":"An enzyme bound to a negatively charged support shows its pH optimum","options":["shifted to a more acid value","unchanged always","lost completely","shifted to a more alkaline value"],"answer":3,"why":"The support attracts H+ so local pH is lower than the bulk."},
      {"q":"A CSTR with V = 500 L and Q = 100 L per hour has a residence time of","options":["0.2 hours","50 hours","5 hours","600 hours"],"answer":2,"why":"tau = V/Q = 500/100."},
      {"q":"Catalytic antibodies are raised against a","options":["product","transition state analogue","cofactor","substrate polymer"],"answer":1,"why":"The binding site then stabilises the real transition state."},
    ],
    theory: [
      {"marks":2,"q":"Define the effectiveness factor of an immobilized enzyme.","points":["eta = actual rate / rate without diffusion limit","between 0 and 1","1 means no limit","lower with large beads and high loading"],"more":{"what":"Observed rate over ideal rate","where":"Immobilized enzyme pellets","how":"Compare the real rate with the rate at surface concentration","real":"Packed bed design"}},
      {"marks":5,"q":"List the advantages and disadvantages of enzyme immobilization.","points":["reuse of the enzyme","continuous operation","easy product separation","better stability","better control","but support cost","activity loss","diffusion limits"],"more":{"what":"Fixing enzymes on a support","where":"Industrial biocatalysis","how":"Compare with the free enzyme","real":"Glucose isomerase columns"}},
      {"marks":5,"q":"Compare adsorption, ionic binding and covalent binding with examples.","points":["adsorption: weak forces, cheap, leaks","ionic: salt links to DEAE-cellulose, gentle","covalent: strong bond, no leakage, may lose activity","spacer arm","protect active site"],"more":{"what":"Three carrier binding methods","where":"Immobilized enzyme production","how":"Different bond strengths","real":"Aminoacylase on DEAE-Sephadex"}},
      {"marks":5,"q":"Explain how diffusion limits and support charge change the kinetics of an immobilized enzyme.","points":["film and pore diffusion","substrate falls inside the bead","Km app rises","Vmax unchanged","eta below 1","negative carrier lowers local pH so optimum moves alkaline"],"more":{"what":"Immobilized kinetics","where":"Porous beads","how":"Concentration profile and charge effects","real":"Design of beads"}},
      {"marks":10,"q":"Describe entrapment, microencapsulation and cross-linking, and the properties of a good support.","points":["gel entrapment in alginate or polyacrylamide","fibre entrapment","microcapsules 1 to 100 micrometre with semipermeable membrane","glutaraldehyde cross-linking, CLEC, CLEA","support insoluble inert porous strong cheap non-toxic","natural, synthetic, inorganic types"],"more":{"what":"Methods without a carrier bond","where":"Industrial and medical enzymes","how":"Cage, bag and chain","real":"Whole cell beads and CLEAs"}},
      {"marks":10,"q":"Describe the batch, CSTR, packed bed, fluidized bed and membrane reactors; define the CSTR residence time with an example.","points":["batch closed tank","CSTR well mixed, tau = V/Q","500 L at 100 L per h gives 5 h","packed bed plug flow high conversion, pressure drop","fluidized bed loose particles","membrane retains enzyme","first order X = k tau/(1 + k tau)"],"more":{"what":"Enzyme reactors","where":"Industrial enzyme processes","how":"Choose by enzyme form and feed","real":"HFCS and 6-APA production"}},
    ],
  },
};
