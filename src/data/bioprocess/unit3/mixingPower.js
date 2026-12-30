import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bp-mixing-power",
  title: "Mixing, Power and Impellers",
  summary: "Impeller types, Reynolds number, power number, gassed power and mixing time.",
  what: "Mixing keeps the cells, nutrients, heat and oxygen uniform in the vessel. Common impellers are the Rushton disc turbine (radial flow, high shear, good for breaking bubbles), the pitched blade turbine and the marine propeller (axial flow), and hydrofoil or helical designs for viscous or shear sensitive fluids. The Reynolds number for stirring is Re = rho N D squared divided by mu, where rho is the density, N the stirrer speed in rev per s, D the impeller diameter and mu the viscosity. Flow is laminar for Re below about 10 and fully turbulent above about 10,000. The power number is Np = P divided by rho N cubed D to the fifth, so P = Np rho N cubed D to the fifth. For a Rushton turbine in baffled tanks Np is about 5 to 6 and is constant in the turbulent range. Aeration lowers the power because gas pockets form behind the blades, so the gassed power Pg is less than P (the Michel and Miller correlation uses P squared N D cubed over Q to the 0.56). For a Newtonian fluid the viscosity is constant; for non-Newtonian broths (for example a mould or polymer broth with shear thinning) the apparent viscosity depends on the shear rate, which is estimated as a constant times N. Mixing time is the time to reach about 95 percent uniformity after a tracer pulse, and in turbulent flow N times mixing time is nearly constant.",
  why: "Mixing power decides oxygen transfer, uniformity and operating cost, so it is the first number in a design.",
  history: [
    {"year":"1950","event":"Rushton, Costich and Everett publish power curves for baffled stirred tanks."},
    {"year":"1962","event":"Michel and Miller give the correlation for power of gassed liquids."},
    {"year":"1950s","event":"Metzner and Otto relate average shear rate to stirrer speed for non-Newtonian fluids."},
  ],
  now: "Computational fluid dynamics is used to map mixing and shear inside large tanks.",
  how: [
    "Calculate Re = rho N D squared over mu to find laminar, transition or turbulent flow.",
    "Read Np from the power curve (about 5 to 6 for the Rushton turbine when Re is above 10,000).",
    "Compute the ungassed power P = Np rho N cubed D to the fifth.",
    "Correct for gas with the gassed power ratio Pg over P, which is below 1.",
    "Divide by the liquid volume to get P over V and compare with typical values.",
    "Worked example: water, rho = 1000 kg per m3, mu = 0.001 Pa s, D = 0.1 m, N = 5 per s. Re = 1000 x 5 x 0.01 over 0.001 = 50,000, so turbulent. With Np = 5, P = 5 x 1000 x 125 x 0.00001 = 6.25 W. For V = 10 L, P over V = 625 W per m3.",
  ],
  production: [
    {"title":"Impeller choice","text":"Rushton turbines for bacteria and yeast, axial or hydrofoil for shear sensitive cells and viscous broths."},
    {"title":"Power estimate","text":"The power number method sizes the motor and estimates energy cost."},
    {"title":"Broth rheology","text":"Filamentous fungi give non-Newtonian broths that need more power and cause poor mixing."},
  ],
  keyPoints: [
    "Re = rho N D squared over mu; turbulent above about 10,000, laminar below about 10.",
    "Np = P over rho N cubed D to the fifth; constant at high Re.",
    "Gassed power is lower than ungassed power.",
    "Newtonian fluids have constant viscosity; shear thinning broths have apparent viscosity that falls as shear rises.",
    "Radial impellers give high shear; axial impellers give high flow with lower shear.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Impeller types", '#3B82F6', "Rushton, pitched blade, hydrofoil.", "Radial or axial flow patterns.", "Rushton for gas dispersion.", "Compare flow direction and shear."),
      node('n1', 50, 74, 220, 40, "Reynolds number", '#EF4444', "Re = rho N D squared over mu.", "Shows the flow regime.", "Re 50,000 means turbulent.", "Give limits 10 and 10,000."),
      node('n2', 50, 138, 220, 40, "Power number", '#F59E0B', "Np = P over rho N cubed D to the fifth.", "Read from the Np against Re curve.", "Rushton Np about 5 to 6.", "Constant in turbulent range."),
      node('n3', 50, 202, 220, 40, "Gassed power", '#10B981', "Pg is below P.", "Gas cavities behind blades cut the drag.", "Pg over P is often about 0.4 to 0.6.", "Mention the Michel Miller idea."),
      node('n4', 50, 266, 220, 40, "Mixing time", '#8B5CF6', "Time to reach uniformity.", "Pulse a tracer and follow it.", "Turbulent N times tm is about constant.", "Longer mixing time at larger scale."),
      node('n5', 50, 330, 220, 40, "Newtonian or not", '#3B82F6', "Constant or shear dependent viscosity.", "Apparent viscosity from shear rate.", "Water is Newtonian; mould broth is not.", "Say how rheology affects kLa."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Impeller types", text: "Rushton, pitched blade, hydrofoil. Radial or axial flow patterns.", highlight: ['n0'] },
      { title: "Reynolds number", text: "Re = rho N D squared over mu. Shows the flow regime.", highlight: ['n1'] },
      { title: "Power number", text: "Np = P over rho N cubed D to the fifth. Read from the Np against Re curve.", highlight: ['n2'] },
      { title: "Gassed power", text: "Pg is below P. Gas cavities behind blades cut the drag.", highlight: ['n3'] },
      { title: "Mixing time", text: "Time to reach uniformity. Pulse a tracer and follow it.", highlight: ['n4'] },
      { title: "Newtonian or not", text: "Constant or shear dependent viscosity. Apparent viscosity from shear rate.", highlight: ['n5'] },
    ],
  },
};
