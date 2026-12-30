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
        cellTheory,
        prokEuk,
        { ...plantAnimal, explorer: plantAnimalExplorer },
        { ...components, explorer: componentsExplorer },
        { ...sizeShape, explorer: sizeScaleExplorer },
        historyScope,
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
    { id: 'cb-u3', title: 'Membrane Transport and Cell Communication', topics: [] },
    { id: 'cb-u4', title: 'Cell Cycle and Cell Division', topics: [] },
    { id: 'cb-u5', title: 'Cellular Processes and Applications', topics: [] },
  ],
};