import ecosystemsCycles from './unit1/ecosystemsCycles';
import pollutionTypes from './unit1/pollutionTypes';
import pollutionIndicators from './unit1/pollutionIndicators';
import biomonitoring from './unit1/biomonitoring';
import xenobioticsBiodegradation from './unit1/xenobioticsBiodegradation';
import unit1Exam from './unit1/exam';
import unit1Notes from './unit1/examNotes';
import unit1Extras from './unit1/extras';
import unit1Glossary from './unit1/glossary';
import wastewaterPrimary from './unit2/wastewaterPrimary';
import aerobicTreatment from './unit2/aerobicTreatment';
import anaerobicTreatment from './unit2/anaerobicTreatment';
import tertiaryTreatment from './unit2/tertiaryTreatment';
import solidWaste from './unit2/solidWaste';
import unit2Exam from './unit2/exam';
import unit2Notes from './unit2/examNotes';
import unit2Extras from './unit2/extras';
import unit2Glossary from './unit2/glossary';
import principlesFactors from './unit3/principlesFactors';
import inSitu from './unit3/inSitu';
import exSitu from './unit3/exSitu';
import phytoremediation from './unit3/phytoremediation';
import degradationPathways from './unit3/degradationPathways';
import unit3Exam from './unit3/exam';
import unit3Notes from './unit3/examNotes';
import unit3Extras from './unit3/extras';
import unit3Glossary from './unit3/glossary';
import biogasBioethanol from './unit4/biogasBioethanol';
import biodieselHydrogenFuelCells from './unit4/biodieselHydrogenFuelCells';
import bioleachingBiosorption from './unit4/bioleachingBiosorption';
import biofertilizersAgriculture from './unit4/biofertilizersAgriculture';
import eiaLawsClimate from './unit4/eiaLawsClimate';
import unit4Exam from './unit4/exam';
import unit4Notes from './unit4/examNotes';
import unit4Extras from './unit4/extras';
import unit4Glossary from './unit4/glossary';

// Study tips and glossary terms for this subject are merged in src/data/extras.js and glossary.js.
export const subjectExtras = { ...unit1Extras, ...unit2Extras, ...unit3Extras, ...unit4Extras };
export const subjectGlossary = [...unit1Glossary, ...unit2Glossary, ...unit3Glossary, ...unit4Glossary];

export default {
  id: "envbt",
  title: "Environmental Biotechnology",
  icon: "🌍",
  color: "#0EA5E9",
  chapters: [
    {
      id: 'eb-u1',
      title: "Environment, pollution and monitoring",
      topics: [
        ...[
          ecosystemsCycles,
          pollutionTypes,
          pollutionIndicators,
          biomonitoring,
          xenobioticsBiodegradation,
        ].map((t) => ({ ...t, examNotes: unit1Notes[t.id] })),
        unit1Exam,
      ],
    },
    {
      id: 'eb-u2',
      title: "Waste water and solid waste treatment",
      topics: [
        ...[
          wastewaterPrimary,
          aerobicTreatment,
          anaerobicTreatment,
          tertiaryTreatment,
          solidWaste,
        ].map((t) => ({ ...t, examNotes: unit2Notes[t.id] })),
        unit2Exam,
      ],
    },
    {
      id: 'eb-u3',
      title: "Bioremediation",
      topics: [
        ...[
          principlesFactors,
          inSitu,
          exSitu,
          phytoremediation,
          degradationPathways,
        ].map((t) => ({ ...t, examNotes: unit3Notes[t.id] })),
        unit3Exam,
      ],
    },
    {
      id: 'eb-u4',
      title: "Resources, energy and sustainability",
      topics: [
        ...[
          biogasBioethanol,
          biodieselHydrogenFuelCells,
          bioleachingBiosorption,
          biofertilizersAgriculture,
          eiaLawsClimate,
        ].map((t) => ({ ...t, examNotes: unit4Notes[t.id] })),
        unit4Exam,
      ],
    },
  ],
};
