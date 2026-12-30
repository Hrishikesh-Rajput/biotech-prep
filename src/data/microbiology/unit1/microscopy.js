import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mc-microscopy",
  title: "Microscopy",
  summary: "Seeing very small things.",
  what: "Microscopy is the use of instruments that magnify objects and reveal fine detail. Magnification is how much bigger the image is, while resolution is the smallest distance at which two points are seen as separate. Light microscopes use visible light and electron microscopes use electron beams. Different types give contrast in different ways.",
  why: "Almost all study of microbes begins with looking at them.",
  history: [
    {"year":"1665","event":"Robert Hooke publishes Micrographia."},
    {"year":"1931","event":"Ernst Ruska and Max Knoll build the first electron microscope."},
    {"year":"1930s","event":"Frits Zernike develops phase contrast; he receives the Nobel Prize in 1953."},
  ],
  now: "Fluorescence, confocal and cryo-electron microscopy are widely used.",
  how: [
    "Total magnification is objective times eyepiece.",
    "Oil immersion reduces light loss and improves resolution.",
    "Phase contrast shows living unstained cells.",
    "Fluorescence uses dyes that emit light.",
    "TEM shows internal detail; SEM shows surfaces.",
  ],
  production: [
    {"title":"Diagnosis","text":"Tuberculosis smears are read under microscopes."},
    {"title":"Quality control","text":"Fermentation cultures are checked for contamination."},
    {"title":"Research","text":"Viruses are imaged by electron microscopy."},
  ],
  keyPoints: [
    "Light microscope resolution is about 0.2 micrometres.",
    "Electron wavelength is far shorter than light.",
    "Electron microscope samples are not viewed alive.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "Light source", '#3B82F6', "Light or electrons.", "Illuminates the sample.", "Lamp or electron gun.", "Sets resolution."),
      node('n1', 50, 74, 220, 40, "Condenser", '#EF4444', "Focuses the beam.", "Concentrates it on the specimen.", "Under the stage.", "Improves brightness."),
      node('n2', 50, 138, 220, 40, "Objective", '#F59E0B', "First magnification.", "Forms the real image.", "100x oil lens.", "Numerical aperture matters."),
      node('n3', 50, 202, 220, 40, "Eyepiece", '#10B981', "Final magnification.", "Enlarges the image.", "10x.", "Total 1000x."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "Light source", text: "Light or electrons. Illuminates the sample.", highlight: ['n0'] },
      { title: "Condenser", text: "Focuses the beam. Concentrates it on the specimen.", highlight: ['n1'] },
      { title: "Objective", text: "First magnification. Forms the real image.", highlight: ['n2'] },
      { title: "Eyepiece", text: "Final magnification. Enlarges the image.", highlight: ['n3'] },
    ],
  },
};
