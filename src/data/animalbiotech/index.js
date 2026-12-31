import history from './unit1/history';
import labEquipment from './unit1/labEquipment';
import cultureMedia from './unit1/cultureMedia';
import cellLines from './unit1/cellLines';
import contaminationBanking from './unit1/contaminationBanking';
import unit1Exam from './unit1/exam';
import unit1Notes from './unit1/examNotes';
import unit1Extras from './unit1/extras';
import unit1Glossary from './unit1/glossary';
import subculture from './unit2/subculture';
import countingViability from './unit2/countingViability';
import growthCurve from './unit2/growthCurve';
import largeScale from './unit2/largeScale';
import stemCells from './unit2/stemCells';
import unit2Exam from './unit2/exam';
import unit2Notes from './unit2/examNotes';
import unit2Extras from './unit2/extras';
import unit2Glossary from './unit2/glossary';
import transfection from './unit3/transfection';
import transgenicAnimals from './unit3/transgenicAnimals';
import cloningNuclearTransfer from './unit3/cloningNuclearTransfer';
import assistedReproduction from './unit3/assistedReproduction';
import livestockEditing from './unit3/livestockEditing';
import unit3Exam from './unit3/exam';
import unit3Notes from './unit3/examNotes';
import unit3Extras from './unit3/extras';
import unit3Glossary from './unit3/glossary';
import vaccinesViral from './unit4/vaccinesViral';
import monoclonalTherapeutics from './unit4/monoclonalTherapeutics';
import tissueEngineering from './unit4/tissueEngineering';
import toxicityScreening from './unit4/toxicityScreening';
import ethicsRegulation from './unit4/ethicsRegulation';
import unit4Exam from './unit4/exam';
import unit4Notes from './unit4/examNotes';
import unit4Extras from './unit4/extras';
import unit4Glossary from './unit4/glossary';

// Study tips and glossary terms for this subject are merged in src/data/extras.js and glossary.js.
export const subjectExtras = { ...unit1Extras, ...unit2Extras, ...unit3Extras, ...unit4Extras };
export const subjectGlossary = [...unit1Glossary, ...unit2Glossary, ...unit3Glossary, ...unit4Glossary];

export default {
  id: "animalbt",
  title: "Animal Biotechnology",
  icon: "🐄",
  color: "#A16207",
  chapters: [
    {
      id: 'ab-u1',
      title: "Animal cell culture basics",
      topics: [
        ...[
          history,
          labEquipment,
          cultureMedia,
          cellLines,
          contaminationBanking,
        ].map((t) => ({ ...t, examNotes: unit1Notes[t.id] })),
        unit1Exam,
      ],
    },
    {
      id: 'ab-u2',
      title: "Culture methods and measurement",
      topics: [
        ...[
          subculture,
          countingViability,
          growthCurve,
          largeScale,
          stemCells,
        ].map((t) => ({ ...t, examNotes: unit2Notes[t.id] })),
        unit2Exam,
      ],
    },
    {
      id: 'ab-u3',
      title: "Gene transfer and reproductive biotechnology",
      topics: [
        ...[
          transfection,
          transgenicAnimals,
          cloningNuclearTransfer,
          assistedReproduction,
          livestockEditing,
        ].map((t) => ({ ...t, examNotes: unit3Notes[t.id] })),
        unit3Exam,
      ],
    },
    {
      id: 'ab-u4',
      title: "Applications and ethics",
      topics: [
        ...[
          vaccinesViral,
          monoclonalTherapeutics,
          tissueEngineering,
          toxicityScreening,
          ethicsRegulation,
        ].map((t) => ({ ...t, examNotes: unit4Notes[t.id] })),
        unit4Exam,
      ],
    },
  ],
};
