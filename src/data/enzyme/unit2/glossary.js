export default [
  { term: "Km", aliases: ["Michaelis constant"], def: "The substrate concentration at which the reaction rate is half of Vmax; it measures affinity." },
  { term: "Vmax", aliases: ["maximum velocity"], def: "The highest rate of an enzyme reaction when all active sites are filled with substrate." },
  { term: "kcat", aliases: ["turnover number"], def: "Number of substrate molecules one active site converts per second when saturated; kcat = Vmax/[E]t." },
  { term: "Specificity constant", aliases: ["kcat/Km"], def: "The ratio kcat/Km, a measure of how efficiently an enzyme uses a substrate." },
  { term: "Lineweaver-Burk plot", aliases: ["double-reciprocal plot"], def: "A plot of 1/v against 1/[S] that gives a straight line with intercepts 1/Vmax and -1/Km." },
  { term: "Ki", aliases: ["inhibition constant"], def: "Dissociation constant of the enzyme-inhibitor complex; a small Ki means a strong inhibitor." },
  { term: "Half-life", aliases: ["t1/2"], def: "Time taken for an enzyme to lose half its activity; t1/2 = 0.693/kd." },
  { term: "Hill coefficient", aliases: ["Hill n"], def: "A number describing cooperativity; above 1 means positive cooperativity and a sigmoid curve." },
  { term: "Ping-pong mechanism", aliases: ["double displacement"], def: "Two-substrate mechanism where the first product leaves before the second substrate binds." },
];
