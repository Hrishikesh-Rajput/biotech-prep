import { node } from '../../cellbiology/unit4/node';

export default {
  id: "en-immobilized-kinetics",
  title: "Kinetics of Immobilized Enzymes and Diffusion Limits",
  summary: "How diffusion and support charge change the rate, Km and pH optimum.",
  what: "An immobilized enzyme works inside or on a particle, so substrate must travel to the enzyme and product must leave. This transport is by diffusion, and it can be slow compared with the chemical reaction. External (film) diffusion limitation is the stagnant liquid layer around the particle; it is reduced by faster stirring or flow. Internal (pore) diffusion limitation occurs inside a porous bead: substrate is used up as it moves inwards, so the concentration falls from the surface to the centre and the inner enzyme works at a lower rate. When diffusion is slow, the observed rate is lower than the true rate, and a plot of concentration against position shows a drop across the film and a curve inside the bead. The effectiveness factor is eta = actual (observed) rate with diffusion limits divided by the rate that would occur if the whole enzyme saw the surface concentration (no diffusion limit); eta is 1 when there is no limit and falls below 1 as limits grow. It depends on the Thiele modulus, which rises with bead radius and enzyme loading and falls with the diffusivity, so small beads and light loading give eta near 1. Diffusion limits raise the apparent Km (Km app) because a higher bulk concentration is needed to reach half Vmax, while Vmax is unchanged at saturating substrate. The support charge also matters: a negatively charged support attracts H+ and positive ions, so the local pH is lower than the bulk pH and the apparent pH optimum shifts to a higher (more alkaline) pH; a positive support shifts it the other way. Charged supports also change Km for charged substrates, and the same effect may change the temperature stability and the optimum.",
  why: "Many immobilized enzymes seem less active than the free enzyme only because of diffusion, so a designer must know how to measure and reduce the limit.",
  history: [
    {"year":"1960s","event":"Katchalski-Katzir and co-workers study enzymes on charged supports and explain the shifts in pH optimum."},
    {"year":"1970s","event":"Diffusion and reaction models for immobilized enzyme pellets are developed and tested."},
    {"year":"1980s","event":"Effectiveness factor and Thiele modulus are used routinely to design packed bed biocatalysts."},
  ],
  now: "Particle size, porosity and loading are chosen using effectiveness factor calculations when packed beds are designed.",
  how: [
    "Step 1: substrate moves from the bulk across the stagnant film to the particle surface.",
    "Step 2: substrate diffuses into the pores while being consumed, so its concentration falls toward the centre.",
    "Step 3: compare rates: eta = observed rate / rate with no diffusion limit (both at the same bulk concentration).",
    "Step 4: if eta is low, shrink the particle, lower the enzyme loading or raise stirring or flow to cut film resistance.",
    "Worked example: free enzyme in solution at the surface concentration would give 1.0 micromole per minute per mg, and the bead gives 0.6, so eta = 0.6/1.0 = 0.6; that means 40 per cent of the potential is lost to diffusion.",
    "pH shift example: with a negatively charged support, the local pH is lower than the bulk by about one unit, so an enzyme with free optimum at pH 7 shows its best activity near bulk pH 8.",
  ],
  production: [
    {"title":"Packed bed design","text":"Bead size and enzyme loading for glucose isomerase columns are fixed from eta to avoid wasted enzyme."},
    {"title":"Stirring check","text":"If activity rises when stirring is faster, external film diffusion is limiting."},
    {"title":"Choosing a carrier","text":"Charged supports are used on purpose to move the working pH of enzymes to a convenient value."},
  ],
  keyPoints: [
    "Two resistances: external film and internal pore diffusion.",
    "Effectiveness factor eta = actual rate / rate without diffusion limit; eta is between 0 and 1.",
    "Diffusion limitation raises apparent Km but not Vmax.",
    "Negative support: local pH lower, optimum shifts to alkaline; positive support: optimum shifts to acid.",
    "Reduce limits with small particles, low loading and good mixing.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Bulk liquid", '#3B82F6', "Substrate at concentration Sb.", "Mixed by flow or stirring.", "Well mixed tank.", "Concentration is uniform."),
      node('n1', 170, 20, 130, 60, "Stagnant film", '#EF4444', "Thin layer around the bead.", "Substrate crosses by diffusion.", "Falls from Sb to Ss.", "External limit; stir faster."),
      node('n2', 20, 110, 130, 60, "Inside the pore", '#F59E0B', "Enzyme sits in the bead.", "Substrate diffuses and is consumed.", "Falls toward the centre.", "Internal limit; smaller beads."),
      node('n3', 170, 110, 130, 60, "Eta factor", '#10B981', "Observed rate over ideal rate.", "eta = actual / no-limit rate.", "0.6 means 40 per cent lost.", "Know the definition."),
      node('n4', 20, 200, 130, 60, "Km and pH shifts", '#8B5CF6', "Apparent changes.", "Km app rises; charge shifts pH.", "Negative carrier, alkaline shift.", "Vmax stays the same."),
    ],
    edges: [],
    steps: [
      { title: "Bulk liquid", text: "Substrate at concentration Sb. Mixed by flow or stirring.", highlight: ['n0'] },
      { title: "Stagnant film", text: "Thin layer around the bead. Substrate crosses by diffusion.", highlight: ['n1'] },
      { title: "Inside the pore", text: "Enzyme sits in the bead. Substrate diffuses and is consumed.", highlight: ['n2'] },
      { title: "Eta factor", text: "Observed rate over ideal rate. eta = actual / no-limit rate.", highlight: ['n3'] },
      { title: "Km and pH shifts", text: "Apparent changes. Km app rises; charge shifts pH.", highlight: ['n4'] },
    ],
  },
};
