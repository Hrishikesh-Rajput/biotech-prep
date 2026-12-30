import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-enzyme-reactors",
  title: "Enzyme Kinetics and Enzyme Reactors",
  summary: "Using enzymes as catalysts in reactors.",
  what: "Enzyme reactors use isolated enzymes to convert a substrate to a product. The rate follows Michaelis-Menten kinetics: v = Vmax S/(Km + S), where Vmax = kcat E0. Free enzymes are costly and hard to reuse, so they are often immobilized on or in a solid support by adsorption, covalent binding, entrapment in gels or cross-linking. Immobilized enzymes are easy to separate, reusable and often more stable. But substrate must diffuse into the particle, so the observed rate is lower than the intrinsic rate. This external and internal diffusion limitation is described by the Thiele modulus φ and the effectiveness factor η = actual rate / rate with no diffusion limit. For a first-order slab, φ = L sqrt(k/De) and η = tanh φ / φ; η is near 1 for small φ and about 1/φ for large φ. Two common reactors are the stirred tank (CSTR) and the plug flow or packed bed reactor (PFR). A CSTR works at the outlet substrate concentration; a PFR sees a gradient from inlet to outlet.",
  why: "Enzyme reactors give clean, selective conversions, but their cost depends on reuse and on avoiding diffusion limits.",
  history: [
    {"year":"1913","event":"Michaelis and Menten publish their equation for invertase kinetics."},
    {"year":"1916","event":"Nelson and Griffin adsorb invertase on charcoal and show it stays active."},
    {"year":"1969","event":"Chibata and colleagues use immobilized aminoacylase on an industrial scale in Japan."},
  ],
  now: "Immobilized glucose isomerase makes high-fructose syrup in packed beds worldwide.",
  how: [
    "Michaelis-Menten rate: v = Vmax S/(Km + S); Vmax = kcat E0.",
    "Immobilize the enzyme on beads. Smaller particles give a larger η but cause more pressure drop in a packed bed.",
    "Check diffusion: compute φ. If φ is large, η is about 1/φ, and the process is diffusion limited.",
    "For a CSTR the design equation is τ = V/F = (S0 - S)/v(S) = (S0 - S)(Km + S)/(Vmax S).",
    "For a PFR it is τ = (Km/Vmax) ln(S0/S) + (S0 - S)/Vmax.",
    "Worked example: S0 = 10 mM, 90 percent conversion so S = 1 mM, Km = 1 mM, Vmax = 2 mM/min. CSTR: τ = 9 x 2/(2 x 1) = 9 min. PFR: τ = (1/2) ln 10 + 9/2 = 1.15 + 4.5 = 5.65 min. The PFR is smaller for the same conversion.",
  ],
  production: [
    {"title":"High-fructose syrup","text":"Glucose isomerase in packed bed columns."},
    {"title":"Semisynthetic penicillins","text":"Immobilized penicillin acylase makes 6-APA."},
    {"title":"Amino acids","text":"Aminoacylase resolves racemic mixtures."},
  ],
  keyPoints: [
    "Michaelis-Menten: v = Vmax S/(Km + S). At S = Km, v = Vmax/2.",
    "η = observed rate / rate without diffusion limit; η = tanh φ/φ for a first-order slab.",
    "Immobilization methods: adsorption, covalent, entrapment, encapsulation, cross-linking.",
    "For Michaelis-Menten kinetics with positive order, PFR needs a smaller volume (or shorter τ) than CSTR for the same conversion.",
    "Substrate inhibition favours CSTR operation at low S.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Michaelis-Menten", '#3B82F6', "v = Vmax S/(Km+S).", "Single substrate, steady state.", "Invertase.", "Km is S at half Vmax."),
      node('n1', 170, 20, 130, 60, "Immobilization", '#EF4444', "Enzyme fixed to a carrier.", "Adsorb, bind, entrap, cross-link.", "Alginate beads.", "Reuse and easy separation."),
      node('n2', 20, 110, 130, 60, "Diffusion limit", '#F59E0B', "Substrate must enter beads.", "Large φ gives low η.", "Big particles, fast reaction.", "Use small particles."),
      node('n3', 170, 110, 130, 60, "Effectiveness factor", '#10B981', "η = actual/ideal rate.", "η = tanh φ/φ.", "φ is 3 gives η near 0.33.", "Defines how well the enzyme is used."),
      node('n4', 20, 200, 130, 60, "CSTR", '#8B5CF6', "Mixed tank.", "Outlet S everywhere.", "τ = 9 min in the example.", "Good for substrate inhibition."),
      node('n5', 170, 200, 130, 60, "PFR", '#3B82F6', "Packed bed.", "S falls along the length.", "τ = 5.65 min in the example.", "Smaller volume."),
    ],
    edges: [],
    steps: [
      { title: "Michaelis-Menten", text: "v = Vmax S/(Km+S). Single substrate, steady state.", highlight: ['n0'] },
      { title: "Immobilization", text: "Enzyme fixed to a carrier. Adsorb, bind, entrap, cross-link.", highlight: ['n1'] },
      { title: "Diffusion limit", text: "Substrate must enter beads. Large φ gives low η.", highlight: ['n2'] },
      { title: "Effectiveness factor", text: "η = actual/ideal rate. η = tanh φ/φ.", highlight: ['n3'] },
      { title: "CSTR", text: "Mixed tank. Outlet S everywhere.", highlight: ['n4'] },
      { title: "PFR", text: "Packed bed. S falls along the length.", highlight: ['n5'] },
    ],
  },
};
