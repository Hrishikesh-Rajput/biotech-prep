export default {
  id: 'cb-cell-theory',
title: 'Cell Theory',
summary: 'The three ideas of cell theory and how they were established.',

  what: 'Cell theory is the idea that all living things are made of cells, that the cell is their basic unit, and that new cells come only from existing cells.',

  why: 'Every living thing, from a bacterium to a blue whale, is built from cells. Cell theory gives biology its foundation: diseases, drugs, vaccines, cancer and genetic engineering are all understood and tested at the level of the cell. For a biotechnologist, the cell is the factory, the test subject and often the product.',

  history: [
    { year: '1665', event: 'Robert Hooke examines thin slices of cork under a microscope and names the small box-like compartments "cells" (Micrographia).' },
    { year: '1674', event: 'Antonie van Leeuwenhoek observes living single-celled organisms, which he calls "animalcules", using his own single-lens microscopes.' },
    { year: '1831', event: 'Robert Brown describes the nucleus in plant cells.' },
    { year: '1838–39', event: 'Matthias Schleiden (plants) and Theodor Schwann (animals) propose that all plants and animals are made of cells.' },
    { year: '1855', event: 'Rudolf Virchow popularises the statement that every cell arises from a pre-existing cell.' },
    { year: '1931', event: 'Ernst Ruska and Max Knoll build the first electron microscope, opening the way to seeing organelles.' },
  ],

  now: 'Cell biology underpins medicine (cancer, infection, diabetes), drug discovery, vaccine production, regenerative medicine and stem cell therapy, agriculture, and the whole biotechnology industry.',

  how: [
    'All living organisms are made of one or more cells.',
    'The cell is the basic structural and functional unit of life.',
    'All cells arise from pre-existing cells, by cell division.',
    'Modern additions: cells carry hereditary information (DNA) that is passed on during division.',
    'Modern additions: metabolism and energy flow take place inside cells, and cells of different organisms share a similar basic chemistry.',
    'Notable exceptions and special cases: viruses are non-cellular, and skeletal muscle fibres are multinucleate.',
  ],

  production: [
    { title: 'Cell culture manufacturing', text: 'Mammalian cells such as CHO cells are grown in large bioreactors to produce therapeutic antibodies and vaccines.' },
    { title: 'Cytology and diagnostics', text: 'Examining cells under the microscope is the basis of blood counts, Pap smears and tumour biopsy analysis.' },
    { title: 'Stem cell therapy', text: 'Bone marrow (haematopoietic stem cell) transplantation is a cell-based treatment for blood cancers.' },
  ],

  keyPoints: [
    'Hooke named cells (1665); Leeuwenhoek saw living cells (1674).',
    'Schleiden and Schwann proposed cell theory (1838–39).',
    'Virchow: all cells come from pre-existing cells (1855).',
    'Viruses are the usual exception to cell theory.',
  ],

  diagram: {
    width: 320,
    height: 290,
    nodes: [
      { id: 'hooke', type: 'rect', x: 50, y: 8, w: 220, h: 40, label: '1665 Hooke\nSees and names "cells"', color: '#3B82F6', info: 'What it is: Hooke looked at cork and saw empty compartments, which were actually the walls of dead plant cells.\nHow: He cut thin slices of cork and viewed them with a compound microscope.\nExample: The boxes he drew in Micrographia.\nExam line: 1665, cork, the word "cell".' },
      { id: 'leeuw', type: 'rect', x: 50, y: 66, w: 220, h: 40, label: '1674 Leeuwenhoek\nObserves living cells', color: '#06B6D4', info: 'What it is: Leeuwenhoek was the first to see bacteria and protozoa, which he called animalcules.\nHow: He ground very fine single lenses that magnified a few hundred times.\nExample: Organisms in pond water and scrapings from teeth.\nExam line: First to see living cells.' },
      { id: 'schwann', type: 'rect', x: 50, y: 124, w: 220, h: 40, label: '1838–39 Schleiden & Schwann\nPlants and animals = cells', color: '#10B981', info: 'What it is: They concluded that the cell is the common unit of plant and animal structure.\nHow: They compared many plant and animal tissues under the microscope.\nExample: Onion skin and animal cartilage both show nuclei.\nExam line: Schleiden: plants, 1838. Schwann: animals, 1839.' },
      { id: 'virchow', type: 'rect', x: 50, y: 182, w: 220, h: 40, label: '1855 Virchow\nCells come from cells', color: '#F59E0B', info: 'What it is: This ended the idea of spontaneous generation of cells.\nHow: He drew on observations of cell division, including work by Robert Remak.\nExample: A cut heals because existing cells divide.\nExam line: Omnis cellula e cellula.' },
      { id: 'theory', type: 'rect', x: 50, y: 240, w: 220, h: 40, label: 'Modern Cell Theory', color: '#8B5CF6', info: 'What it is: The cell is the structural and functional unit of life, and all cells arise from existing cells.\nHow: The statements were combined and later extended to include DNA and metabolism.\nExample: Bacteria, yeast and humans all follow it.\nExam line: State all three classic points; viruses are the usual exception.' },
    ],
    edges: [
      { from: 'hooke', to: 'leeuw' },
      { from: 'leeuw', to: 'schwann' },
      { from: 'schwann', to: 'virchow' },
      { from: 'virchow', to: 'theory' },
    ],
    steps: [
      { title: 'Cells are named', text: 'Hooke sees the compartments in cork and calls them cells.', highlight: ['hooke'] },
      { title: 'Living cells', text: 'Leeuwenhoek discovers microscopic living organisms.', highlight: ['leeuw'] },
      { title: 'Unifying idea', text: 'Plants and animals are both made of cells.', highlight: ['schwann'] },
      { title: 'Origin of cells', text: 'New cells arise only from existing cells.', highlight: ['virchow'] },
      { title: 'Modern cell theory', text: 'These ideas together form the foundation of biology.', highlight: ['theory'] },
    ],
  },
};