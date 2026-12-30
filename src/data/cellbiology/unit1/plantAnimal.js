export default {
  id: 'cb-plant-animal',
  title: 'Plant Cell vs Animal Cell',
  summary: 'What plant and animal cells share, and what makes each unique.',

  what: 'Plant and animal cells are the two familiar types of eukaryotic cell. A plant cell has a wall and chloroplasts; an animal cell has neither.',

  why: 'Plant and animal cells are both eukaryotic but are built for different lifestyles. These differences decide how we grow them in culture, how we genetically modify them and how we regenerate whole organisms from them.',

  history: [
    { year: '1665', event: 'Hooke sees the rigid walls of plant cells in cork.' },
    { year: '1838–39', event: 'Schleiden and Schwann compare plant and animal tissues and find both are made of cells.' },
    { year: '1882', event: 'Walther Flemming describes the stages of mitosis in animal cells.' },
    { year: '1902', event: 'Gottlieb Haberlandt proposes that single plant cells should be able to grow into whole plants (totipotency).' },
    { year: '1958', event: 'F. C. Steward regenerates whole carrot plants from single cultured root cells.' },
    { year: '1996–97', event: 'Dolly the sheep is born, the first mammal cloned from an adult somatic cell.' },
  ],

  now: 'Plant cells are the basis of tissue culture nurseries and genetically modified crops. Animal cells are the basis of vaccine production, cell-based therapies and drug testing.',

  how: [
    'Shared features: plasma membrane, nucleus, mitochondria, ER, Golgi, ribosomes and cytoskeleton.',
    'Plant cells have a rigid cellulose cell wall outside the membrane; animal cells have no cell wall.',
    'Plant cells have chloroplasts for photosynthesis; animal cells do not.',
    'Plant cells have a large central vacuole that maintains turgor; animal cells have only small vacuoles.',
    'Animal cells have centrioles within centrosomes; higher plant cells generally lack centrioles.',
    'Plant cells are usually fixed and regular in shape; animal cells are often rounded or irregular.',
    'Cytokinesis: plant cells form a cell plate; animal cells form a cleavage furrow.',
    'Storage: plants store starch; animals store glycogen.',
    'Communication: plants use plasmodesmata; animals use gap junctions, tight junctions and desmosomes.',
  ],

  production: [
    { title: 'Micropropagation', text: 'Plant tissue culture produces thousands of identical, disease-free plantlets of banana, orchids and potato from small tissue pieces.' },
    { title: 'Genetically modified crops', text: 'Agrobacterium is used to insert genes into plant cells, for example in Bt cotton, and whole plants are regenerated from them.' },
    { title: 'Animal cell products', text: 'Cultured animal cells produce vaccines, monoclonal antibodies and hormones in bioreactors.' },
    { title: 'Cloning', text: 'Somatic cell nuclear transfer in animals, as in Dolly, is used in research and livestock breeding.' },
  ],

  keyPoints: [
    'Plant only: cell wall, chloroplasts, large central vacuole, plasmodesmata.',
    'Animal only: centrioles, small vacuoles, flexible shape, glycogen storage.',
    'Both share nucleus, mitochondria, ER, Golgi and ribosomes.',
    'Plant cells are totipotent and can regenerate whole plants.',
  ],

  diagram: {
    width: 320,
    height: 205,
    nodes: [
      { id: 'hp', type: 'rect', x: 8, y: 8, w: 96, h: 30, label: 'Plant only', color: '#16A34A', info: 'What it is: Features found in plant cells but not in animal cells.\nHow: Compare the list with an animal cell and keep what is extra.\nExample: A leaf palisade cell.\nExam line: Wall, chloroplasts, large vacuole, plasmodesmata.' },
      { id: 'hs', type: 'rect', x: 112, y: 8, w: 96, h: 30, label: 'Both', color: '#64748B', info: 'What it is: Shared eukaryotic features.\nHow: Both inherited these from a common eukaryotic ancestor.\nExample: Mitochondria in leaf cells and muscle cells.\nExam line: Plants have mitochondria too.' },
      { id: 'ha', type: 'rect', x: 216, y: 8, w: 96, h: 30, label: 'Animal only', color: '#DC2626', info: 'What it is: Features found in animal cells but not in plant cells.\nHow: These features suit movement and flexible tissues.\nExample: A cheek cell or nerve cell.\nExam line: Centrioles, small vacuoles, no wall.' },
      { id: 'p1', type: 'rect', x: 8, y: 50, w: 96, h: 40, label: 'Cell wall\n(cellulose)', color: '#4ADE80', info: 'What it is: Gives shape and strength and protects against bursting.\nHow: Cellulose is made at the plasma membrane and laid down outside it.\nExample: Cotton fibre is mostly cellulose wall.\nExam line: Cellulose is a polymer of glucose.' },
      { id: 'p2', type: 'rect', x: 8, y: 98, w: 96, h: 40, label: 'Chloroplasts', color: '#4ADE80', info: 'What it is: Site of photosynthesis.\nHow: Chlorophyll in the thylakoids absorbs light.\nExample: Green leaf mesophyll.\nExam line: Site of photosynthesis.' },
      { id: 'p3', type: 'rect', x: 8, y: 146, w: 96, h: 40, label: 'Large central\nvacuole', color: '#4ADE80', info: 'What it is: Stores water and ions and keeps the cell firm (turgor).\nHow: Water enters and presses the cytoplasm against the wall.\nExample: A wilted plant recovers after watering.\nExam line: The vacuole membrane is the tonoplast.' },
      { id: 's1', type: 'rect', x: 112, y: 50, w: 96, h: 40, label: 'Nucleus', color: '#94A3B8', info: 'What it is: Holds the genetic material.\nHow: It controls which genes are read.\nExample: Present in both onion and cheek cells.\nExam line: Holds most of the cell\'s DNA.' },
      { id: 's2', type: 'rect', x: 112, y: 98, w: 96, h: 40, label: 'Mitochondria', color: '#94A3B8', info: 'What it is: Make ATP by aerobic respiration. Plants have them too.\nHow: Food molecules are oxidised and ATP is made.\nExample: Abundant in muscle and growing root cells.\nExam line: Powerhouse of the cell.' },
      { id: 's3', type: 'rect', x: 112, y: 146, w: 96, h: 40, label: 'ER, Golgi,\nribosomes', color: '#94A3B8', info: 'What it is: Protein and lipid synthesis and processing.\nHow: Proteins move from ER to Golgi in vesicles.\nExample: Secretion of digestive enzymes.\nExam line: The secretory pathway.' },
      { id: 'a1', type: 'rect', x: 216, y: 50, w: 96, h: 40, label: 'Centrioles', color: '#F87171', info: 'What it is: Help organise the spindle during division in animal cells.\nHow: Two cylinders of microtubules sit in the centrosome.\nExample: Seen near the nucleus in animal cells.\nExam line: Nine triplets of microtubules.' },
      { id: 'a2', type: 'rect', x: 216, y: 98, w: 96, h: 40, label: 'Small vacuoles', color: '#F87171', info: 'What it is: Small, temporary vacuoles instead of one large one.\nHow: Vesicles form and fuse as needed.\nExample: Food vacuoles.\nExam line: Temporary and small.' },
      { id: 'a3', type: 'rect', x: 216, y: 146, w: 96, h: 40, label: 'Flexible,\nround shape', color: '#F87171', info: 'What it is: No cell wall, so shape is more irregular. Glycogen is the storage carbohydrate.\nHow: The cytoskeleton shapes the cell in place of a wall.\nExample: Red blood cells squeeze through capillaries.\nExam line: Stores glycogen, not starch.' },
    ],
    edges: [],
    steps: [
      { title: 'Shared core', text: 'Both are eukaryotic and share the nucleus, mitochondria and the secretory machinery.', highlight: ['hs', 's1', 's2', 's3'] },
      { title: 'Plant specialisations', text: 'Cell wall, chloroplasts and a large vacuole support a fixed, photosynthetic life.', highlight: ['hp', 'p1', 'p2', 'p3'] },
      { title: 'Animal specialisations', text: 'Centrioles, small vacuoles and flexible shape support movement and varied tissues.', highlight: ['ha', 'a1', 'a2', 'a3'] },
    ],
  },
};