import cellTheory from './unit1/cellTheory';
import prokEuk from './unit1/prokEuk';
import plantAnimal from './unit1/plantAnimal';
import components from './unit1/components';
import sizeShape from './unit1/sizeShape';
import historyScope from './unit1/historyScope';

export default {
  id: 'cellbio',
  title: 'Cell Biology',
  icon: '🔬',
  color: '#0E9F6E',
  chapters: [
    { id: 'cb-u1', title: 'Introduction to Cell Biology', topics: [cellTheory, prokEuk, plantAnimal, components, sizeShape, historyScope] },
    { id: 'cb-u2', title: 'Cell Structure and Organelles', topics: [] },
    { id: 'cb-u3', title: 'Membrane Transport and Cell Communication', topics: [] },
    { id: 'cb-u4', title: 'Cell Cycle and Cell Division', topics: [] },
    { id: 'cb-u5', title: 'Cellular Processes and Applications', topics: [] },
  ],
};