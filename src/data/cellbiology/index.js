import cellTheory from './unit1/cellTheory';
import prokEuk from './unit1/prokEuk';
import plantAnimal from './unit1/plantAnimal';
import components from './unit1/components';
import sizeShape from './unit1/sizeShape';
import historyScope from './unit1/historyScope';
import plasmaMembrane from './unit2/plasmaMembrane';
import wallEcm from './unit2/wallEcm';
import nucleus from './unit2/nucleus';
import mitoChloro from './unit2/mitoChloro';
import er from './unit2/er';
import golgi from './unit2/golgi';
import lysoPerox from './unit2/lysoPerox';
import ribosomes from './unit2/ribosomes';
import cytoskeleton from './unit2/cytoskeleton';
import unit2Exam from './unit2/exam';
import unit2Notes from './unit2/examNotes';
import fluidMosaic from './unit3/fluidMosaic';
import passive from './unit3/passive';
import active from './unit3/active';
import osmosis from './unit3/osmosis';
import bulk from './unit3/bulk';
import signalling from './unit3/signalling';
import receptors from './unit3/receptors';
import junctions from './unit3/junctions';
import unit3Exam from './unit3/exam';
import unit3Notes from './unit3/examNotes';
import cellCycle from './unit4/cellCycle';
import phases from './unit4/phases';
import checkpoints from './unit4/checkpoints';
import mitosis from './unit4/mitosis';
import meiosis from './unit4/meiosis';
import compare from './unit4/compare';
import apoptosis from './unit4/apoptosis';
import cancer from './unit4/cancer';
import unit4Exam from './unit4/exam';
import unit4Notes from './unit4/examNotes';
import { mitosisStages, meiosisStages } from './unit4/stages';
import unit1Exam from './unit1/exam';
import unit1Notes from './unit1/examNotes';
import { whichCell } from './unit1/activities';
import { osmosisLab } from './unit3/activities';
import replication from './unit5/replication';
import expression from './unit5/expression';
import sorting from './unit5/sorting';
import transport from './unit5/transport';
import respiration from './unit5/respiration';
import photosynthesis from './unit5/photosynthesis';
import stemCells from './unit5/stemCells';
import applications from './unit5/applications';
import culture from './unit5/culture';
import unit5Exam from './unit5/exam';
import unit5Notes from './unit5/examNotes';
import { dnaToProtein } from './unit5/activities';
import { plantAnimalExplorer, componentsExplorer, sizeScaleExplorer } from './unit1/explorers';

export default {
  id: 'cellbio',
  title: 'Cell Biology',
  icon: '🔬',
  color: '#0E9F6E',
  chapters: [
    {
      id: 'cb-u1',
      title: 'Introduction to Cell Biology',
      topics: [
        ...[
          cellTheory,
          { ...prokEuk, explorer: whichCell },
          { ...plantAnimal, explorer: plantAnimalExplorer },
          { ...components, explorer: componentsExplorer },
          { ...sizeShape, explorer: sizeScaleExplorer },
          historyScope,
        ].map((t) => ({ ...t, examNotes: unit1Notes[t.id] })),
        unit1Exam,
      ],
    },
    {
      id: 'cb-u2',
      title: 'Cell Structure and Organelles',
      topics: [
        ...[plasmaMembrane, wallEcm, nucleus, mitoChloro, er, golgi, lysoPerox, ribosomes, cytoskeleton].map((t) => ({ ...t, examNotes: unit2Notes[t.id] })),
        unit2Exam,
      ],
    },
    {
      id: 'cb-u3',
      title: 'Membrane Transport and Cell Communication',
      topics: [
        ...[fluidMosaic, passive, active, { ...osmosis, explorer: osmosisLab }, bulk, signalling, receptors, junctions].map((t) => ({ ...t, examNotes: unit3Notes[t.id] })),
        unit3Exam,
      ],
    },
    {
      id: 'cb-u4',
      title: 'Cell Cycle and Cell Division',
      topics: [
        ...[
          cellCycle, phases, checkpoints,
          { ...mitosis, explorer: mitosisStages },
          { ...meiosis, explorer: meiosisStages },
          compare, apoptosis, cancer,
        ].map((t) => ({ ...t, examNotes: unit4Notes[t.id] })),
        unit4Exam,
      ],
    },
    {
      id: 'cb-u5',
      title: 'Cellular Processes and Applications',
      topics: [
        ...[
          replication,
          { ...expression, explorer: dnaToProtein },
          sorting, transport, respiration, photosynthesis, stemCells, applications, culture,
        ].map((t) => ({ ...t, examNotes: unit5Notes[t.id] })),
        unit5Exam,
      ],
    },
  ],
};