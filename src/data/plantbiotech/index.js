import history from './unit1/history';
import laboratoryAseptic from './unit1/laboratoryAseptic';
import mediaMs from './unit1/mediaMs';
import growthRegulators from './unit1/growthRegulators';
import callusOrganogenesis from './unit1/callusOrganogenesis';
import unit1Exam from './unit1/exam';
import unit1Notes from './unit1/examNotes';
import unit1Extras from './unit1/extras';
import unit1Glossary from './unit1/glossary';
import micropropagation from './unit2/micropropagation';
import haploidCulture from './unit2/haploidCulture';
import protoplasts from './unit2/protoplasts';
import suspensionMetabolites from './unit2/suspensionMetabolites';
import germplasm from './unit2/germplasm';
import unit2Exam from './unit2/exam';
import unit2Notes from './unit2/examNotes';
import unit2Extras from './unit2/extras';
import unit2Glossary from './unit2/glossary';
import agrobacterium from './unit3/agrobacterium';
import binaryVectors from './unit3/binaryVectors';
import directTransfer from './unit3/directTransfer';
import markerGenes from './unit3/markerGenes';
import chloroplastEditing from './unit3/chloroplastEditing';
import unit3Exam from './unit3/exam';
import unit3Notes from './unit3/examNotes';
import unit3Extras from './unit3/extras';
import unit3Glossary from './unit3/glossary';
import insectResistance from './unit4/insectResistance';
import stressTolerance from './unit4/stressTolerance';
import qualityImprovement from './unit4/qualityImprovement';
import molecularFarming from './unit4/molecularFarming';
import biosafetyRegulation from './unit4/biosafetyRegulation';
import unit4Exam from './unit4/exam';
import unit4Notes from './unit4/examNotes';
import unit4Extras from './unit4/extras';
import unit4Glossary from './unit4/glossary';

// Study tips and glossary terms for this subject are merged in src/data/extras.js and glossary.js.
export const subjectExtras = { ...unit1Extras, ...unit2Extras, ...unit3Extras, ...unit4Extras };
export const subjectGlossary = [...unit1Glossary, ...unit2Glossary, ...unit3Glossary, ...unit4Glossary];

export default {
  id: "plantbt",
  title: "Plant Biotechnology",
  icon: "🌱",
  color: "#22C55E",
  chapters: [
    {
      id: 'pt-u1',
      title: "Tissue culture basics",
      topics: [
        ...[
          history,
          laboratoryAseptic,
          mediaMs,
          growthRegulators,
          callusOrganogenesis,
        ].map((t) => ({ ...t, examNotes: unit1Notes[t.id] })),
        unit1Exam,
      ],
    },
    {
      id: 'pt-u2',
      title: "Culture techniques",
      topics: [
        ...[
          micropropagation,
          haploidCulture,
          protoplasts,
          suspensionMetabolites,
          germplasm,
        ].map((t) => ({ ...t, examNotes: unit2Notes[t.id] })),
        unit2Exam,
      ],
    },
    {
      id: 'pt-u3',
      title: "Gene transfer to plants",
      topics: [
        ...[
          agrobacterium,
          binaryVectors,
          directTransfer,
          markerGenes,
          chloroplastEditing,
        ].map((t) => ({ ...t, examNotes: unit3Notes[t.id] })),
        unit3Exam,
      ],
    },
    {
      id: 'pt-u4',
      title: "Applications and safety",
      topics: [
        ...[
          insectResistance,
          stressTolerance,
          qualityImprovement,
          molecularFarming,
          biosafetyRegulation,
        ].map((t) => ({ ...t, examNotes: unit4Notes[t.id] })),
        unit4Exam,
      ],
    },
  ],
};
