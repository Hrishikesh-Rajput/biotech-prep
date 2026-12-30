import mendel from './unit1/mendel';
import testcross from './unit1/testcross';
import dominanceVariants from './unit1/dominanceVariants';
import epistasis from './unit1/epistasis';
import probChiSquare from './unit1/probChiSquare';
import unit1Exam from './unit1/exam';
import unit1Notes from './unit1/examNotes';
import unit1Extras from './unit1/extras';
import unit1Glossary from './unit1/glossary';
import chromosomeStructure from './unit2/chromosomeStructure';
import linkageMapping from './unit2/linkageMapping';
import sexGenetics from './unit2/sexGenetics';
import extranuclear from './unit2/extranuclear';
import unit2Exam from './unit2/exam';
import unit2Notes from './unit2/examNotes';
import unit2Extras from './unit2/extras';
import unit2Glossary from './unit2/glossary';
import mutationTypes from './unit3/mutationTypes';
import mutagens from './unit3/mutagens';
import dnaRepair from './unit3/dnaRepair';
import transposons from './unit3/transposons';
import unit3Exam from './unit3/exam';
import unit3Notes from './unit3/examNotes';
import unit3Extras from './unit3/extras';
import unit3Glossary from './unit3/glossary';
import geneTransfer from './unit4/geneTransfer';
import operons from './unit4/operons';
import hardyWeinberg from './unit4/hardyWeinberg';
import evolutionaryForces from './unit4/evolutionaryForces';
import unit4Exam from './unit4/exam';
import unit4Notes from './unit4/examNotes';
import unit4Extras from './unit4/extras';
import unit4Glossary from './unit4/glossary';

// Study tips and glossary terms for this subject are merged in src/data/extras.js and glossary.js.
export const subjectExtras = { ...unit1Extras, ...unit2Extras, ...unit3Extras, ...unit4Extras };
export const subjectGlossary = [...unit1Glossary, ...unit2Glossary, ...unit3Glossary, ...unit4Glossary];

export default {
  id: "genetics",
  title: "Genetics",
  icon: "🧫",
  color: "#8B5CF6",
  chapters: [
    {
      id: 'ge-u1',
      title: "Mendelian Genetics",
      topics: [
        ...[
          mendel,
          testcross,
          dominanceVariants,
          epistasis,
          probChiSquare,
        ].map((t) => ({ ...t, examNotes: unit1Notes[t.id] })),
        unit1Exam,
      ],
    },
    {
      id: 'ge-u2',
      title: "Chromosomes and Linkage",
      topics: [
        ...[
          chromosomeStructure,
          linkageMapping,
          sexGenetics,
          extranuclear,
        ].map((t) => ({ ...t, examNotes: unit2Notes[t.id] })),
        unit2Exam,
      ],
    },
    {
      id: 'ge-u3',
      title: "Mutation and Repair",
      topics: [
        ...[
          mutationTypes,
          mutagens,
          dnaRepair,
          transposons,
        ].map((t) => ({ ...t, examNotes: unit3Notes[t.id] })),
        unit3Exam,
      ],
    },
    {
      id: 'ge-u4',
      title: "Microbial and Population Genetics",
      topics: [
        ...[
          geneTransfer,
          operons,
          hardyWeinberg,
          evolutionaryForces,
        ].map((t) => ({ ...t, examNotes: unit4Notes[t.id] })),
        unit4Exam,
      ],
    },
  ],
};
