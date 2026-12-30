// Unit 2 exam practice. answer is the index of the correct option (0 = A).
export default {
  id: 'bp-u2-exam',
  title: 'Exam: Unit 2',
  summary: '15 MCQs and 6 theory questions.',
  exam: {
    mcqs: [
      {"q":"The doubling time of cells growing exponentially with μ is","options":["μ/0.693","1/μ","0.693/μ","μ ln 2 x 2"],"answer":2,"why":"td = ln 2 divided by μ."},
      {"q":"In the Monod equation, Ks is the substrate concentration at which","options":["μ = μmax","μ = μmax/2","μ = 0","growth stops"],"answer":1,"why":"It is the half-saturation constant."},
      {"q":"The yield coefficient Yx/s is defined as","options":["g cells formed per g substrate used","g substrate per g product","g product per g cells","g cells per litre"],"answer":0,"why":"Yx/s = ΔX/ΔS."},
      {"q":"In a Monod model, when S is much larger than Ks the growth rate is about","options":["zero","Ks","μmax/2","μmax"],"answer":3,"why":"The curve saturates at μmax."},
      {"q":"Which model includes a decrease in μ at high substrate concentration?","options":["Monod","Contois","Haldane (substrate inhibition)","Pirt"],"answer":2,"why":"S^2/Ki appears in the denominator."},
      {"q":"In the Luedeking-Piret equation qp = α μ + β, β represents","options":["growth-associated yield","non-growth-associated production","maintenance coefficient","death rate"],"answer":1,"why":"β is production independent of growth."},
      {"q":"A product formed mainly after growth has stopped is","options":["non-growth associated","growth associated","always mixed","never inhibitory"],"answer":0,"why":"Typical for secondary metabolites like penicillin."},
      {"q":"Ethanol production by yeast is usually treated as","options":["non-growth associated","independent of cells","zero order","growth associated"],"answer":3,"why":"qp = Yp/x μ."},
      {"q":"The effectiveness factor of an immobilized enzyme particle is","options":["Vmax divided by Km","S divided by Km","actual rate divided by rate without diffusion limit","rate of reaction in a CSTR"],"answer":2,"why":"η = 1 means no limitation."},
      {"q":"A large Thiele modulus means","options":["no diffusion limitation","strong internal diffusion limitation","a high enzyme affinity","a faster mixed tank"],"answer":1,"why":"η becomes low, about 1/φ."},
      {"q":"For Michaelis-Menten kinetics at the same conversion, the smaller reactor volume is given by","options":["a PFR","a CSTR","both equal","a batch with no mixing"],"answer":0,"why":"PFR works at higher average S."},
      {"q":"The dilution rate of a chemostat is","options":["V/F","FV","F + V","F/V"],"answer":3,"why":"D is flow per volume, in per hour."},
      {"q":"At steady state in a chemostat","options":["μ = 0","D = 2μ","μ = D","X = 0"],"answer":2,"why":"dX/dt = 0 requires μ = D."},
      {"q":"Washout occurs when the dilution rate","options":["is below Dcrit","exceeds Dcrit","equals zero","equals Ks"],"answer":1,"why":"Cells leave faster than they can grow."},
      {"q":"In a fed-batch culture","options":["medium is added without removing broth","the volume is fixed","cells are removed continuously","nothing is added"],"answer":0,"why":"Volume rises, and S is kept low."},
    ],
    theory: [
      {"marks":2,"q":"State the Monod equation and give the meaning of its terms.","points":["μ = μmax S/(Ks + S)","μmax maximum specific growth rate","Ks half-saturation constant","S limiting substrate","units per hour and g/L"],"more":{"what":"Empirical model of growth.","where":"Cultures with one limiting substrate.","how":"Hyperbolic curve like Michaelis-Menten.","real":"Design of batch and continuous reactors."}},
      {"marks":5,"q":"Explain the growth phases and find μ and doubling time from batch data.","points":["lag","exponential","stationary","death","ln X against t is a line","μ is the slope","td = ln 2/μ","example X from 0.5 to 4 g/L in 6 h gives 0.347 per h and 2 h"],"more":{"what":"Phases of batch growth.","where":"Closed vessel.","how":"Plot ln X versus time.","real":"Fermentation time planning."}},
      {"marks":5,"q":"Describe the Luedeking-Piret model and the types of product formation.","points":["qp = α μ + β","growth associated β = 0","non-growth associated α = 0","mixed","plot qp against μ","examples ethanol and penicillin"],"more":{"what":"Kinetic classification of products.","where":"Batch data.","how":"Linear fit of qp versus μ.","real":"Choice of operating mode."}},
      {"marks":5,"q":"Compare a CSTR and a PFR for an immobilized enzyme reaction with a worked example.","points":["CSTR τ = (S0 - S)(Km + S)/(Vmax S)","PFR τ = Km ln(S0/S)/Vmax + (S0 - S)/Vmax","example 9 min against 5.65 min","PFR smaller","CSTR good for substrate inhibition"],"more":{"what":"Two enzyme reactor types.","where":"Immobilized enzyme beads.","how":"Using design equations.","real":"High-fructose syrup in packed beds."}},
      {"marks":10,"q":"Discuss immobilized enzymes, diffusion limitation and the effectiveness factor.","points":["methods adsorption covalent entrapment cross-linking","advantages reuse and stability","external and internal diffusion","Thiele modulus φ","η = tanh φ/φ","η near 1/φ for large φ","reduce particle size","industrial examples"],"more":{"what":"Immobilization of enzymes on carriers.","where":"Packed bed and stirred reactors.","how":"Substrate diffuses into the particle.","real":"Glucose isomerase and penicillin acylase."}},
      {"marks":10,"q":"Derive the steady-state equations of a chemostat and explain washout and productivity, with a worked example.","points":["dX/dt = (μ - D)X","μ = D","S = Ks D/(μmax - D)","X = Y(S0 - S)","Dcrit = μmax S0/(Ks + S0)","productivity DX with Dopt","example S = 0.2 g/L, X = 4.9 g/L, DX = 1.2 g/(L h)","compare batch fed-batch turbidostat recycle"],"more":{"what":"Continuous culture theory.","where":"Constant feed and outflow.","how":"Mass balance on cells and substrate.","real":"Research and effluent treatment."}},
    ],
  },
};
