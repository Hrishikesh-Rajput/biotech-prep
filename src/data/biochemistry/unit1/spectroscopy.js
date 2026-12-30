import { node } from '../../cellbiology/unit4/node';

export default {
  id: "bc-spectroscopy",
  title: "Spectroscopy and the Beer-Lambert Law",
  summary: "How light absorption is used to measure the amount of a substance.",
  what: "Spectroscopy studies how matter interacts with light of different wavelengths. In absorption spectroscopy a molecule absorbs photons that lift its electrons to a higher level; the energy of a photon is E = hν = hc/λ, so shorter wavelengths carry more energy. In biochemistry, ultraviolet light (200-400 nm) is absorbed by nucleic acid bases (260 nm), aromatic amino acids Trp and Tyr (280 nm) and NADH (340 nm), while visible light (400-700 nm) is absorbed by coloured compounds such as haem and dyes. A group that absorbs light is a chromophore, and the wavelength of greatest absorption is λmax. A spectrophotometer has a light source, a monochromator, a cuvette (1 cm path, quartz for UV), a detector and a readout. Transmittance is T = I/I₀ and absorbance is A = log(I₀/I), so %T = 10^(2 - A). The Beer-Lambert law states A = εcl, where A is absorbance (no unit), ε is the molar absorptivity (M⁻¹ cm⁻¹), c is concentration (M) and l is path length (cm), so c = A/(εl). A blank (all reagents except the analyte) sets A = 0. The law holds at low concentration; readings are best between A = 0.1 and 1.0. When ε is unknown, a standard curve of absorbance against known concentrations is used.",
  why: "Almost every quantitative assay of protein, DNA, sugar or enzyme activity in a laboratory is read in a spectrophotometer.",
  history: [
    {"year":"1729","event":"Pierre Bouguer describes how light is weakened as it passes through a medium."},
    {"year":"1760","event":"Johann Lambert states that absorbance is proportional to path length."},
    {"year":"1852","event":"August Beer shows that absorbance is proportional to concentration."},
  ],
  now: "Plate readers, NanoDrop instruments and fluorescence and FTIR methods measure samples in seconds with microlitre volumes.",
  how: [
    "Light from the lamp (deuterium for UV, tungsten for visible) enters the monochromator, which selects one wavelength.",
    "The selected beam passes through the cuvette holding the sample; the blank cuvette is used first to set A = 0.",
    "The detector measures the transmitted intensity I and compares it with the incident intensity I₀.",
    "The readout gives A = log(I₀/I) or %T = 100 × I/I₀; convert with %T = 10^(2 - A).",
    "Use A = εcl: c = A/(εl). Worked example: NADH at 340 nm, ε = 6220 M⁻¹ cm⁻¹, A = 0.311, l = 1 cm, so c = 0.311/6220 = 5.0 × 10⁻⁵ M = 50 µM, and %T = 10^(2 - 0.311) = 48.9 %.",
    "If ε is not known, measure standards, plot A against c as a straight line and read the unknown from the graph.",
  ],
  production: [
    {"title":"Nucleic acids and proteins","text":"A₂₆₀ = 1 is about 50 µg/mL double-stranded DNA; A₂₆₀/A₂₈₀ about 1.8 means pure DNA, about 2.0 pure RNA; protein is read at 280 nm or by the Bradford dye method at 595 nm."},
    {"title":"Enzyme assays","text":"NADH absorbs at 340 nm but NAD⁺ does not, so dehydrogenase activity is followed by the change in A₃₄₀ with time."},
    {"title":"Bacterial growth and diagnostics","text":"OD₆₀₀ measures turbidity of a culture, and chromogenic substrates such as p-nitrophenyl phosphate give a coloured product read at 405 nm."},
  ],
  keyPoints: [
    "E = hν = hc/λ; UV is used for DNA (260 nm), protein (280 nm) and NADH (340 nm).",
    "Spectrophotometer: source, monochromator, cuvette, detector, readout; quartz cuvette for UV; blank sets A = 0.",
    "T = I/I₀; A = log(I₀/I); %T = 10^(2 - A); A = 1 means 10 % transmitted.",
    "Beer-Lambert: A = εcl, with ε in M⁻¹ cm⁻¹, c in M, l in cm; NADH ε₃₄₀ = 6220.",
    "Law fails at high concentration, with stray light, scattering or chemical changes; use a standard curve for colour assays.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Light source", '#3B82F6', "Gives light of many wavelengths.", "Deuterium lamp for UV, tungsten for visible.", "UV at 260 nm.", "Choose the correct lamp."),
      node('n1', 50, 74, 220, 40, "Monochromator", '#EF4444', "Selects one wavelength.", "Prism or grating with a slit.", "Pick the λmax.", "Gives narrow band of light."),
      node('n2', 50, 138, 220, 40, "Cuvette", '#F59E0B', "Holds the sample, path length 1 cm.", "Light passes through the solution.", "Quartz for UV.", "Glass absorbs UV below 340 nm."),
      node('n3', 50, 202, 220, 40, "Detector", '#10B981', "Measures transmitted light I.", "Photomultiplier or photodiode.", "Compares I with I₀.", "Signal becomes absorbance."),
      node('n4', 50, 266, 220, 40, "Readout", '#8B5CF6', "Shows A or %T.", "A = log(I₀/I).", "A = 1 means 10 %T.", "Blank sets A = 0."),
      node('n5', 50, 330, 220, 40, "Beer-Lambert law", '#3B82F6', "A = εcl.", "Plot A against c for a straight line.", "NADH 0.311 gives 50 µM.", "Linear only at low A."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Light source", text: "Gives light of many wavelengths. Deuterium lamp for UV, tungsten for visible.", highlight: ['n0'] },
      { title: "Monochromator", text: "Selects one wavelength. Prism or grating with a slit.", highlight: ['n1'] },
      { title: "Cuvette", text: "Holds the sample, path length 1 cm. Light passes through the solution.", highlight: ['n2'] },
      { title: "Detector", text: "Measures transmitted light I. Photomultiplier or photodiode.", highlight: ['n3'] },
      { title: "Readout", text: "Shows A or %T. A = log(I₀/I).", highlight: ['n4'] },
      { title: "Beer-Lambert law", text: "A = εcl. Plot A against c for a straight line.", highlight: ['n5'] },
    ],
  },
};
