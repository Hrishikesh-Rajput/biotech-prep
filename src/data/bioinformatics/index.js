import introduction from './unit1/introduction';
import sequenceDatabases from './unit1/sequenceDatabases';
import proteinStructureDatabases from './unit1/proteinStructureDatabases';
import fileFormats from './unit1/fileFormats';
import dataRetrieval from './unit1/dataRetrieval';
import unit1Exam from './unit1/exam';
import unit1Notes from './unit1/examNotes';
import unit1Extras from './unit1/extras';
import unit1Glossary from './unit1/glossary';
import pairwiseAlignment from './unit2/pairwiseAlignment';
import globalLocalAlignment from './unit2/globalLocalAlignment';
import scoringMatrices from './unit2/scoringMatrices';
import blastFasta from './unit2/blastFasta';
import msaPhylogenetics from './unit2/msaPhylogenetics';
import unit2Exam from './unit2/exam';
import unit2Notes from './unit2/examNotes';
import unit2Extras from './unit2/extras';
import unit2Glossary from './unit2/glossary';
import genePrediction from './unit3/genePrediction';
import motifsDomains from './unit3/motifsDomains';
import structurePrediction from './unit3/structurePrediction';
import structureVisualisation from './unit3/structureVisualisation';
import primerDesign from './unit3/primerDesign';
import unit3Exam from './unit3/exam';
import unit3Notes from './unit3/examNotes';
import unit3Extras from './unit3/extras';
import unit3Glossary from './unit3/glossary';
import genomeAnnotation from './unit4/genomeAnnotation';
import dockingDrugDesign from './unit4/dockingDrugDesign';
import transcriptomeAnalysis from './unit4/transcriptomeAnalysis';
import systemsBiology from './unit4/systemsBiology';
import programmingStatistics from './unit4/programmingStatistics';
import unit4Exam from './unit4/exam';
import unit4Notes from './unit4/examNotes';
import unit4Extras from './unit4/extras';
import unit4Glossary from './unit4/glossary';

// Study tips and glossary terms for this subject are merged in src/data/extras.js and glossary.js.
export const subjectExtras = { ...unit1Extras, ...unit2Extras, ...unit3Extras, ...unit4Extras };
export const subjectGlossary = [...unit1Glossary, ...unit2Glossary, ...unit3Glossary, ...unit4Glossary];

export default {
  id: "bioinfo",
  title: "Bioinformatics",
  icon: "💻",
  color: "#7C3AED",
  chapters: [
    {
      id: 'bi-u1',
      title: "Biological databases and retrieval",
      topics: [
        ...[
          introduction,
          sequenceDatabases,
          proteinStructureDatabases,
          fileFormats,
          dataRetrieval,
        ].map((t) => ({ ...t, examNotes: unit1Notes[t.id] })),
        unit1Exam,
      ],
    },
    {
      id: 'bi-u2',
      title: "Sequence analysis",
      topics: [
        ...[
          pairwiseAlignment,
          globalLocalAlignment,
          scoringMatrices,
          blastFasta,
          msaPhylogenetics,
        ].map((t) => ({ ...t, examNotes: unit2Notes[t.id] })),
        unit2Exam,
      ],
    },
    {
      id: 'bi-u3',
      title: "Genes, proteins and structure",
      topics: [
        ...[
          genePrediction,
          motifsDomains,
          structurePrediction,
          structureVisualisation,
          primerDesign,
        ].map((t) => ({ ...t, examNotes: unit3Notes[t.id] })),
        unit3Exam,
      ],
    },
    {
      id: 'bi-u4',
      title: "Applications",
      topics: [
        ...[
          genomeAnnotation,
          dockingDrugDesign,
          transcriptomeAnalysis,
          systemsBiology,
          programmingStatistics,
        ].map((t) => ({ ...t, examNotes: unit4Notes[t.id] })),
        unit4Exam,
      ],
    },
  ],
};
