export default [
  { term: "Upstream processing", aliases: ["upstream"], def: "All steps before and including the fermentation: medium preparation, sterilisation, inoculum and the bioreactor." },
  { term: "Downstream processing", aliases: ["downstream"], def: "Recovery and purification of the product after the fermentation, such as separation, extraction and chromatography." },
  { term: "Yield coefficient", aliases: ["yield","Yx/s"], def: "Ratio of the amount formed to the amount consumed, for example grams of cells per gram of substrate." },
  { term: "Degree of reduction", aliases: ["gamma","available electrons"], def: "Number of available electrons per carbon atom of a compound: C is 4, H is 1, O is -2 and N is -3." },
  { term: "Respiratory quotient", aliases: ["RQ"], def: "Moles of carbon dioxide produced divided by moles of oxygen consumed." },
  { term: "Del factor", aliases: ["nabla","sterilisation criterion"], def: "Design measure of sterilisation, equal to ln(N0/N) which equals kd times the holding time." },
  { term: "Death rate constant", aliases: ["kd","specific death rate"], def: "First order rate constant for thermal death, per minute; it depends on temperature by the Arrhenius law." },
  { term: "Decimal reduction time", aliases: ["D value"], def: "Time at a fixed temperature to kill 90 percent of cells; D = 2.303 / kd." },
  { term: "Maintenance", aliases: ["Pirt maintenance"], def: "Substrate used to keep cells alive without making new cells." },
  { term: "Steady state", aliases: ["stationary operation"], def: "Condition where nothing changes with time so the accumulation term is zero." },
];
