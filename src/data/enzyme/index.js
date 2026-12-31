import classificationUnits from './unit1/classificationUnits';
import sources from './unit1/sources';
import extraction from './unit1/extraction';
import purification from './unit1/purification';
import assaysStability from './unit1/assaysStability';
import unit1Exam from './unit1/exam';
import unit1Notes from './unit1/examNotes';
import unit1Extras from './unit1/extras';
import unit1Glossary from './unit1/glossary';
import michaelisMenten from './unit2/michaelisMenten';
import linearPlots from './unit2/linearPlots';
import inhibitionUse from './unit2/inhibitionUse';
import phTemperature from './unit2/phTemperature';
import multiSubstrateAllosteric from './unit2/multiSubstrateAllosteric';
import unit2Exam from './unit2/exam';
import unit2Notes from './unit2/examNotes';
import unit2Extras from './unit2/extras';
import unit2Glossary from './unit2/glossary';
import immobilizationBinding from './unit3/immobilizationBinding';
import entrapmentCrosslinking from './unit3/entrapmentCrosslinking';
import immobilizedKinetics from './unit3/immobilizedKinetics';
import enzymeReactors from './unit3/enzymeReactors';
import enzymeEngineering from './unit3/enzymeEngineering';
import unit3Exam from './unit3/exam';
import unit3Notes from './unit3/examNotes';
import unit3Extras from './unit3/extras';
import unit3Glossary from './unit3/glossary';
import carbohydrases from './unit4/carbohydrases';
import proteasesLipases from './unit4/proteasesLipases';
import clinicalEnzymes from './unit4/clinicalEnzymes';
import biosensors from './unit4/biosensors';
import nonAqueousGreen from './unit4/nonAqueousGreen';
import unit4Exam from './unit4/exam';
import unit4Notes from './unit4/examNotes';
import unit4Extras from './unit4/extras';
import unit4Glossary from './unit4/glossary';

// Study tips and glossary terms for this subject are merged in src/data/extras.js and glossary.js.
export const subjectExtras = { ...unit1Extras, ...unit2Extras, ...unit3Extras, ...unit4Extras };
export const subjectGlossary = [...unit1Glossary, ...unit2Glossary, ...unit3Glossary, ...unit4Glossary];

export default {
  id: "enzyme",
  title: "Enzyme Technology",
  icon: "🔩",
  color: "#F97316",
  chapters: [
    {
      id: 'en-u1',
      title: "Enzymes: sources, isolation and purification",
      topics: [
        ...[
          classificationUnits,
          sources,
          extraction,
          purification,
          assaysStability,
        ].map((t) => ({ ...t, examNotes: unit1Notes[t.id] })),
        unit1Exam,
      ],
    },
    {
      id: 'en-u2',
      title: "Enzyme kinetics for technology",
      topics: [
        ...[
          michaelisMenten,
          linearPlots,
          inhibitionUse,
          phTemperature,
          multiSubstrateAllosteric,
        ].map((t) => ({ ...t, examNotes: unit2Notes[t.id] })),
        unit2Exam,
      ],
    },
    {
      id: 'en-u3',
      title: "Immobilization and enzyme reactors",
      topics: [
        ...[
          immobilizationBinding,
          entrapmentCrosslinking,
          immobilizedKinetics,
          enzymeReactors,
          enzymeEngineering,
        ].map((t) => ({ ...t, examNotes: unit3Notes[t.id] })),
        unit3Exam,
      ],
    },
    {
      id: 'en-u4',
      title: "Industrial and clinical applications",
      topics: [
        ...[
          carbohydrases,
          proteasesLipases,
          clinicalEnzymes,
          biosensors,
          nonAqueousGreen,
        ].map((t) => ({ ...t, examNotes: unit4Notes[t.id] })),
        unit4Exam,
      ],
    },
  ],
};
