export default [
  { term: "Specific growth rate", aliases: ["μ"], def: "Rate of growth per unit biomass, μ = (1/X)(dX/dt), in per hour." },
  { term: "Doubling time", aliases: ["generation time"], def: "Time for biomass to double in exponential growth, td = ln 2/μ." },
  { term: "Monod equation", aliases: [], def: "Empirical relation μ = μmax S/(Ks + S) between growth rate and limiting substrate." },
  { term: "Luedeking-Piret equation", aliases: [], def: "Model qp = α μ + β for product formation as growth-associated plus non-growth-associated parts." },
  { term: "Effectiveness factor", aliases: [], def: "Ratio of the observed rate in a particle to the rate with no diffusion limitation." },
  { term: "Dilution rate", aliases: ["D"], def: "Flow rate divided by culture volume in a continuous reactor, D = F/V." },
  { term: "Washout", aliases: [], def: "Loss of cells from a chemostat when the dilution rate exceeds the critical value." },
];
