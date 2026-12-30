import pcr from '../topics/pcr';
import history from './unit1/history';
import geneticMaterial from './unit1/geneticMaterial';
import dnaStructure from './unit1/dnaStructure';
import rna from './unit1/rna';
import denaturation from './unit1/denaturation';
import genome from './unit1/genome';
import unit1Exam from './unit1/exam';
import unit1Notes from './unit1/examNotes';
import models from './unit2/models';
import enzymes from './unit2/enzymes';
import prokReplication from './unit2/prokReplication';
import eukReplication from './unit2/eukReplication';
import mutations from './unit2/mutations';
import repair from './unit2/repair';
import recombination from './unit2/recombination';
import unit2Exam from './unit2/exam';
import unit2Notes from './unit2/examNotes';
import promoters from './unit3/promoters';
import prokTranscription from './unit3/prokTranscription';
import eukTranscription from './unit3/eukTranscription';
import processing from './unit3/processing';
import altSplicing from './unit3/altSplicing';
import inhibitors from './unit3/inhibitors';
import unit3Exam from './unit3/exam';
import unit3Notes from './unit3/examNotes';
import geneticCode from './unit4/geneticCode';
import trna from './unit4/trna';
import ribosomeTranslation from './unit4/ribosomeTranslation';
import translationSteps from './unit4/translationSteps';
import ptm from './unit4/ptm';
import folding from './unit4/folding';
import translationInhibitors from './unit4/translationInhibitors';
import unit4Exam from './unit4/exam';
import unit4Notes from './unit4/examNotes';
import lac from './unit5/lac';
import trp from './unit5/trp';
import eukRegulation from './unit5/eukRegulation';
import rnai from './unit5/rnai';
import gelBlot from './unit5/gelBlot';
import sequencing from './unit5/sequencing';
import recombinant from './unit5/recombinant';
import unit5Exam from './unit5/exam';
import unit5Notes from './unit5/examNotes';
import { strandBuilder, forkStages, spliceLab, mutationLab, lacSwitch } from './activities';

export default {
  id: 'molbio',
  title: 'Molecular Biology',
  icon: '🧬',
  color: '#3B82F6',
  chapters: [
    {
      id: 'mb-u1',
      title: 'DNA and Genome Organization',
      topics: [
        ...[
          history,
          geneticMaterial,
          { ...dnaStructure, explorer: strandBuilder },
          rna,
          denaturation,
          genome,
        ].map((t) => ({ ...t, examNotes: unit1Notes[t.id] })),
        unit1Exam,
      ],
    },
    {
      id: 'mb-u2',
      title: 'Replication, Damage and Repair',
      topics: [
        ...[
          models,
          enzymes,
          { ...prokReplication, explorer: forkStages },
          eukReplication,
          mutations,
          repair,
          recombination,
        ].map((t) => ({ ...t, examNotes: unit2Notes[t.id] })),
        unit2Exam,
      ],
    },
    {
      id: 'mb-u3',
      title: 'Transcription and RNA Processing',
      topics: [
        ...[
          promoters,
          prokTranscription,
          eukTranscription,
          { ...processing, explorer: spliceLab },
          altSplicing,
          inhibitors,
        ].map((t) => ({ ...t, examNotes: unit3Notes[t.id] })),
        unit3Exam,
      ],
    },
    {
      id: 'mb-u4',
      title: 'Genetic Code and Translation',
      topics: [
        ...[
          { ...geneticCode, explorer: mutationLab },
          trna,
          ribosomeTranslation,
          translationSteps,
          ptm,
          folding,
          translationInhibitors,
        ].map((t) => ({ ...t, examNotes: unit4Notes[t.id] })),
        unit4Exam,
      ],
    },
    {
      id: 'mb-u5',
      title: 'Gene Regulation and Techniques',
      topics: [
        ...[
          { ...lac, explorer: lacSwitch },
          trp,
          eukRegulation,
          rnai,
          pcr,
          gelBlot,
          sequencing,
          recombinant,
        ].map((t) => ({ ...t, examNotes: unit5Notes[t.id] })),
        unit5Exam,
      ],
    },
  ],
};
