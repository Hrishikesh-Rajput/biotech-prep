// size is the cell's relative volume in the picture. The values are for illustration.
export const osmosisLab = {
  type: 'osmosisLab',
  title: 'Osmosis lab',
  red: [
    { label: '0%', size: 1.45, result: 'Pure water: water rushes in and the cell bursts (haemolysis).', burst: true },
    { label: '0.45%', size: 1.2, result: 'Hypotonic: water enters and the cell swells.' },
    { label: '0.9%', size: 1, result: 'Isotonic: no net movement. The cell keeps its shape.' },
    { label: '1.8%', size: 0.75, result: 'Hypertonic: water leaves and the cell shrinks.' },
    { label: '3%', size: 0.6, result: 'Strongly hypertonic: the cell crenates.' },
  ],
  plant: [
    { label: 'Water', size: 1, result: 'Water enters until the wall pushes back. The cell is turgid.' },
    { label: 'Dilute', size: 0.97, result: 'Still hypotonic: the cell stays firm.' },
    { label: 'Equal', size: 0.9, result: 'Isotonic: no net movement. The cell is flaccid.' },
    { label: 'Strong', size: 0.72, result: 'Hypertonic: the membrane starts to pull from the wall (plasmolysis).' },
    { label: 'Very strong', size: 0.5, result: 'The cell is fully plasmolysed.' },
  ],
};
