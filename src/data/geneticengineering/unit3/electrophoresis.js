import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-electrophoresis",
  title: "Gel Electrophoresis",
  summary: "Separating DNA, RNA and proteins in an electric field.",
  what: "Gel electrophoresis separates charged molecules by size in an electric field. DNA and RNA are negatively charged because of their phosphate groups, so they move through the gel towards the positive electrode (anode). Small molecules slip through the gel pores faster than large ones. Agarose gels (about 0.7 to 2 percent) are used for DNA and RNA from a few hundred base pairs to many kilobases; a low percentage resolves large fragments and a high percentage resolves small ones. Polyacrylamide gels (PAGE) have smaller pores and can separate fragments that differ by one base, so they are used for small DNA and for proteins. In SDS-PAGE the detergent SDS coats proteins with negative charge in proportion to their mass and unfolds them, so they separate by mass alone. Migration distance is roughly proportional to the log of size. Factors affecting migration are size, gel concentration, voltage, buffer, DNA shape (supercoiled moves faster than linear, nicked circle slowest) and the marker lane used for comparison. DNA is stained with ethidium bromide, which slips between the bases and glows orange under UV, and proteins with Coomassie Blue or silver. Very large DNA needs pulsed-field gel electrophoresis (PFGE), where the field direction changes regularly.",
  why: "It is the basic way to check, separate, size and purify DNA, RNA and proteins in every genetic engineering lab.",
  history: [
    {"year":"1937","event":"Arne Tiselius develops moving-boundary electrophoresis for proteins."},
    {"year":"1970","event":"Ulrich Laemmli publishes the SDS-PAGE system."},
    {"year":"1984","event":"Schwartz and Cantor introduce pulsed-field gel electrophoresis for very large DNA."},
  ],
  now: "Safer dyes such as SYBR Safe and capillary electrophoresis machines are replacing ethidium bromide gels in many labs.",
  how: [
    "Melt agarose in TAE or TBE buffer, pour it with a comb and let it set to make wells.",
    "Place the gel in the tank under buffer and load the samples mixed with loading dye (glycerol and a tracking dye) next to a size marker lane.",
    "Run at a constant voltage (for example 5 to 10 volts per cm) so DNA moves from the negative to the positive end until the tracking dye is near the bottom.",
    "Stain with ethidium bromide (in the gel or afterwards) and view the bands on a UV transilluminator.",
    "Size estimation: plot log10 of marker size against distance moved, draw a straight line, then read the unknown size from its distance. Example: marker 10 kb moved 10 mm and 1 kb moved 40 mm. Slope = (0 - 1) / (40 - 10) = -0.0333 per mm. An unknown band at 25 mm has log10 size = 1 - 0.0333 x 15 = 0.5, so size = 10 to the power 0.5 = about 3.2 kb.",
    "For proteins: heat in SDS buffer with a reducing agent (beta-mercaptoethanol or DTT), run on a polyacrylamide gel and stain with Coomassie Blue.",
  ],
  production: [
    {"title":"Checking cloning","text":"A restriction digest on a gel shows whether the insert is present and its size."},
    {"title":"PCR analysis","text":"The product band confirms the correct amplicon size."},
    {"title":"Protein analysis","text":"SDS-PAGE shows protein purity and subunit mass and checks expression of a cloned gene."},
  ],
  keyPoints: [
    "DNA moves to the anode (positive pole) because of its negative phosphates.",
    "Distance moved is inversely related to log10 of size; plot gives a straight line.",
    "Agarose for large DNA; polyacrylamide for small DNA and proteins; SDS-PAGE separates by mass.",
    "Ethidium bromide intercalates and fluoresces under UV; it is a mutagen so handle with gloves.",
    "PFGE uses an alternating field to separate DNA from tens of kb up to megabases.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Gel matrix", '#3B82F6', "Agarose or polyacrylamide forms a sieve of pores.", "Low percentage gives large pores; high percentage gives small pores.", "0.8 percent agarose for large fragments; 2 percent for small ones.", "Match the percentage to the fragment size."),
      node('n1', 50, 74, 220, 40, "Load samples and marker", '#EF4444', "Wells hold DNA mixed with dense loading dye.", "Glycerol sinks the sample; dye shows progress; a ladder gives sizes.", "1 kb ladder or lambda HindIII digest.", "Always run a marker lane."),
      node('n2', 50, 138, 220, 40, "Apply voltage", '#F59E0B', "Negative DNA moves towards the anode.", "Smaller fragments move faster and further.", "Run until the dye is near the end.", "Too high a voltage heats the gel and smears bands."),
      node('n3', 50, 202, 220, 40, "Stain and view", '#10B981', "Ethidium bromide fits between the bases.", "It glows orange under UV light.", "Bands appear as orange lines.", "Mutagen; SYBR dyes are safer."),
      node('n4', 50, 266, 220, 40, "Estimate size", '#8B5CF6', "Compare unknown distance with marker distances.", "Plot log size against distance and read the line.", "Unknown at 25 mm reads about 3.2 kb.", "Use semi-log graph paper; log scale is needed."),
      node('n5', 50, 330, 220, 40, "Special gels", '#3B82F6', "SDS-PAGE for proteins; PFGE for huge DNA.", "SDS gives equal charge per mass; PFGE switches field direction.", "Protein subunit mass; yeast chromosomes.", "Know what each is used for."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Gel matrix", text: "Agarose or polyacrylamide forms a sieve of pores. Low percentage gives large pores; high percentage gives small pores.", highlight: ['n0'] },
      { title: "Load samples and marker", text: "Wells hold DNA mixed with dense loading dye. Glycerol sinks the sample; dye shows progress; a ladder gives sizes.", highlight: ['n1'] },
      { title: "Apply voltage", text: "Negative DNA moves towards the anode. Smaller fragments move faster and further.", highlight: ['n2'] },
      { title: "Stain and view", text: "Ethidium bromide fits between the bases. It glows orange under UV light.", highlight: ['n3'] },
      { title: "Estimate size", text: "Compare unknown distance with marker distances. Plot log size against distance and read the line.", highlight: ['n4'] },
      { title: "Special gels", text: "SDS-PAGE for proteins; PFGE for huge DNA. SDS gives equal charge per mass; PFGE switches field direction.", highlight: ['n5'] },
    ],
  },
};
