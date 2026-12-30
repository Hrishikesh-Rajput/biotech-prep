import restrictionEnzymes from './unit1/restrictionEnzymes';
import modifyingEnzymes from './unit1/modifyingEnzymes';
import cloningVectors from './unit1/cloningVectors';
import expressionVectors from './unit1/expressionVectors';
import hostsGeneTransfer from './unit1/hostsGeneTransfer';
import unit1Exam from './unit1/exam';
import unit1Notes from './unit1/examNotes';
import unit1Extras from './unit1/extras';
import unit1Glossary from './unit1/glossary';
import cloningStrategy from './unit2/cloningStrategy';
import libraries from './unit2/libraries';
import pcr from './unit2/pcr';
import screening from './unit2/screening';
import mutagenesisCrispr from './unit2/mutagenesisCrispr';
import unit2Exam from './unit2/exam';
import unit2Notes from './unit2/examNotes';
import unit2Extras from './unit2/extras';
import unit2Glossary from './unit2/glossary';
import electrophoresis from './unit3/electrophoresis';
import blotting from './unit3/blotting';
import sequencing from './unit3/sequencing';
import fingerprintingMicroarray from './unit3/fingerprintingMicroarray';
import unit3Exam from './unit3/exam';
import unit3Notes from './unit3/examNotes';
import unit3Extras from './unit3/extras';
import unit3Glossary from './unit3/glossary';
import transgenicPlants from './unit4/transgenicPlants';
import transgenicAnimals from './unit4/transgenicAnimals';
import recombinantProteins from './unit4/recombinantProteins';
import geneTherapyEthics from './unit4/geneTherapyEthics';
import unit4Exam from './unit4/exam';
import unit4Notes from './unit4/examNotes';
import unit4Extras from './unit4/extras';
import unit4Glossary from './unit4/glossary';

// Study tips and glossary terms for this subject are merged in src/data/extras.js and glossary.js.
export const subjectExtras = { ...unit1Extras, ...unit2Extras, ...unit3Extras, ...unit4Extras };
export const subjectGlossary = [...unit1Glossary, ...unit2Glossary, ...unit3Glossary, ...unit4Glossary];

export default {
  id: "geneng",
  title: "Genetic Engineering",
  icon: "✂️",
  color: "#14B8A6",
  chapters: [
    {
      id: 'gx-u1',
      title: "Tools of Genetic Engineering",
      topics: [
        ...[
          restrictionEnzymes,
          modifyingEnzymes,
          cloningVectors,
          expressionVectors,
          hostsGeneTransfer,
        ].map((t) => ({ ...t, examNotes: unit1Notes[t.id] })),
        unit1Exam,
      ],
    },
    {
      id: 'gx-u2',
      title: "Making and Cloning Recombinant DNA",
      topics: [
        ...[
          cloningStrategy,
          libraries,
          pcr,
          screening,
          mutagenesisCrispr,
        ].map((t) => ({ ...t, examNotes: unit2Notes[t.id] })),
        unit2Exam,
      ],
    },
    {
      id: 'gx-u3',
      title: "Analysis Techniques",
      topics: [
        ...[
          electrophoresis,
          blotting,
          sequencing,
          fingerprintingMicroarray,
        ].map((t) => ({ ...t, examNotes: unit3Notes[t.id] })),
        unit3Exam,
      ],
    },
    {
      id: 'gx-u4',
      title: "Applications",
      topics: [
        ...[
          transgenicPlants,
          transgenicAnimals,
          recombinantProteins,
          geneTherapyEthics,
        ].map((t) => ({ ...t, examNotes: unit4Notes[t.id] })),
        unit4Exam,
      ],
    },
  ],
};
