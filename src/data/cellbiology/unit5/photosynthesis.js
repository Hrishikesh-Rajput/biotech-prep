import { node } from '../unit4/node';

export default {
  id: 'cb-photosynthesis',
  title: 'Photosynthesis Overview',
  summary: 'Making sugar with light.',

  what: 'Photosynthesis is the process by which plants, algae and some bacteria use light energy to make sugar from carbon dioxide.',

  why: 'It supplies food and oxygen. Crop yield, biofuels and algal products all depend on it.',

  history: [
    { year: '1771', event: 'Joseph Priestley finds that a plant can restore air used up by a candle.' },
    { year: '1779', event: 'Jan Ingenhousz shows that light is needed.' },
    { year: '1937', event: 'Robert Hill shows that isolated chloroplasts release oxygen in light.' },
    { year: '1941', event: 'Ruben and Kamen use an isotope to show that the oxygen comes from water.' },
    { year: '1961', event: 'Melvin Calvin receives the Nobel Prize for the path of carbon.' },
  ],

  now: 'Research aims to raise crop efficiency and to use algae for food, pigments and fuel.',

  how: [
    'Light reactions occur in the thylakoid membranes.',
    'Water is split, releasing oxygen.',
    'Electron flow from photosystem II to photosystem I makes ATP and NADPH.',
    'The Calvin cycle in the stroma fixes CO2 using rubisco.',
    'It uses ATP and NADPH to make a three-carbon sugar.',
    'C4 and CAM plants concentrate CO2 to reduce photorespiration.',
  ],

  production: [
    { title: 'Crop improvement', text: 'Canopy design and enzyme research aim to increase yield.' },
    { title: 'Algal biotechnology', text: 'Microalgae such as Spirulina (a cyanobacterium) are grown for food supplements.' },
    { title: 'Controlled farming', text: 'Greenhouses add CO2 and tune light colour and duration.' },
  ],

  keyPoints: ['6CO2 + 12H2O gives C6H12O6 + 6O2 + 6H2O.', 'Oxygen comes from water.', 'Light reactions: thylakoid. Calvin cycle: stroma.', 'Calvin cycle is called light-independent but depends on light-reaction products.'],

  diagram: {
    width: 320,
    height: 190,
    nodes: [
      node('in', 8, 8, 148, 44, 'Light + water', '#1D4ED8', 'Raw materials of the light reactions.', 'Pigments absorb mainly red and blue light.', 'Green light is mostly reflected.', 'Water is the electron donor.'),
      node('co2', 164, 8, 148, 44, 'Carbon dioxide', '#475569', 'The carbon source.', 'It enters leaves through stomata.', 'Stomata close in drought.', 'Fixed by rubisco.'),
      node('lr', 8, 72, 148, 44, 'Light reactions\n(thylakoid)', '#047857', 'Light energy becomes chemical energy.', 'Photosystems pass electrons and pump protons.', 'Oxygen bubbles from a water plant.', 'Products: ATP, NADPH, O2.'),
      node('cal', 164, 72, 148, 44, 'Calvin cycle\n(stroma)', '#B45309', 'CO2 is built into sugar.', 'Fixation, reduction and regeneration.', 'Starch forms from the sugar.', '18 ATP and 12 NADPH per glucose.'),
      node('o2', 8, 140, 148, 40, 'Oxygen', '#0E7490', 'Released as a by-product.', 'From splitting water at photosystem II.', 'The oxygen we breathe.', 'O2 comes from water, not CO2.'),
      node('sug', 164, 140, 148, 40, 'Sugar', '#B91C1C', 'The stored energy.', 'Three-carbon sugars are combined.', 'Sucrose moves in phloem.', 'G3P is the direct product.'),
    ],
    edges: [{ from: 'in', to: 'lr' }, { from: 'co2', to: 'cal' }, { from: 'lr', to: 'o2' }, { from: 'cal', to: 'sug' }, { from: 'lr', to: 'cal' }],
    steps: [
      { title: 'Capture', text: 'Light and water.', highlight: ['in', 'lr', 'o2'] },
      { title: 'Build', text: 'Carbon dioxide to sugar.', highlight: ['co2', 'cal', 'sug'] },
    ],
  },
};
