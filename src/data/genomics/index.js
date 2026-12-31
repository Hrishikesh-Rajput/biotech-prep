import genomeOrganization from './unit1/genomeOrganization';
import genomeMapping from './unit1/genomeMapping';
import sequencingStrategies from './unit1/sequencingStrategies';
import assemblyAnnotation from './unit1/assemblyAnnotation';
import genomeProjects from './unit1/genomeProjects';
import unit1Exam from './unit1/exam';
import unit1Notes from './unit1/examNotes';
import unit1Extras from './unit1/extras';
import unit1Glossary from './unit1/glossary';
import transcriptomics from './unit2/transcriptomics';
import rnaSeq from './unit2/rnaSeq';
import geneFunction from './unit2/geneFunction';
import comparativeGenomics from './unit2/comparativeGenomics';
import variationGwas from './unit2/variationGwas';
import unit2Exam from './unit2/exam';
import unit2Notes from './unit2/examNotes';
import unit2Extras from './unit2/extras';
import unit2Glossary from './unit2/glossary';
import proteinSeparation from './unit3/proteinSeparation';
import massSpectrometry from './unit3/massSpectrometry';
import proteinIdentification from './unit3/proteinIdentification';
import proteinInteractions from './unit3/proteinInteractions';
import ptmStructural from './unit3/ptmStructural';
import unit3Exam from './unit3/exam';
import unit3Notes from './unit3/examNotes';
import unit3Extras from './unit3/extras';
import unit3Glossary from './unit3/glossary';
import multiOmics from './unit4/multiOmics';
import networkAnalysis from './unit4/networkAnalysis';
import pharmacogenomics from './unit4/pharmacogenomics';
import metagenomicsAgri from './unit4/metagenomicsAgri';
import ethicsData from './unit4/ethicsData';
import unit4Exam from './unit4/exam';
import unit4Notes from './unit4/examNotes';
import unit4Extras from './unit4/extras';
import unit4Glossary from './unit4/glossary';

// Study tips and glossary terms for this subject are merged in src/data/extras.js and glossary.js.
export const subjectExtras = { ...unit1Extras, ...unit2Extras, ...unit3Extras, ...unit4Extras };
export const subjectGlossary = [...unit1Glossary, ...unit2Glossary, ...unit3Glossary, ...unit4Glossary];

export default {
  id: "genomics",
  title: "Genomics and Proteomics",
  icon: "🧬",
  color: "#DB2777",
  chapters: [
    {
      id: 'gp-u1',
      title: "Genome structure and sequencing",
      topics: [
        ...[
          genomeOrganization,
          genomeMapping,
          sequencingStrategies,
          assemblyAnnotation,
          genomeProjects,
        ].map((t) => ({ ...t, examNotes: unit1Notes[t.id] })),
        unit1Exam,
      ],
    },
    {
      id: 'gp-u2',
      title: "Functional and comparative genomics",
      topics: [
        ...[
          transcriptomics,
          rnaSeq,
          geneFunction,
          comparativeGenomics,
          variationGwas,
        ].map((t) => ({ ...t, examNotes: unit2Notes[t.id] })),
        unit2Exam,
      ],
    },
    {
      id: 'gp-u3',
      title: "Proteomics",
      topics: [
        ...[
          proteinSeparation,
          massSpectrometry,
          proteinIdentification,
          proteinInteractions,
          ptmStructural,
        ].map((t) => ({ ...t, examNotes: unit3Notes[t.id] })),
        unit3Exam,
      ],
    },
    {
      id: 'gp-u4',
      title: "Integration and applications",
      topics: [
        ...[
          multiOmics,
          networkAnalysis,
          pharmacogenomics,
          metagenomicsAgri,
          ethicsData,
        ].map((t) => ({ ...t, examNotes: unit4Notes[t.id] })),
        unit4Exam,
      ],
    },
  ],
};
