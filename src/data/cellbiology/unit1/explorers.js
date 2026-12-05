export const plantAnimalExplorer = {
  type: 'cellAnatomy',
  title: 'Switchable cell anatomy',
  organelles: [
    {
      id: 'wall', name: 'Cell wall', color: '#16A34A', in: ['plant'],
      structure: 'A rigid layer outside the plasma membrane, made mainly of cellulose microfibrils embedded in hemicellulose and pectin. Some cells add a thicker secondary wall containing lignin. Neighbouring walls are glued by the middle lamella.',
      function: 'Gives the cell its shape and mechanical strength, protects it, and stops it from bursting when water enters by osmosis. Water and small molecules pass through it freely.',
      plant: 'Present. A cellulose wall surrounds every plant cell.',
      animal: 'Absent. Animal cells have only a flexible plasma membrane, supported outside by the extracellular matrix.',
    },
    {
      id: 'chloro', name: 'Chloroplast', color: '#22C55E', in: ['plant'],
      structure: 'A double-membrane organelle, usually 4–10 µm long. Inside is a fluid called the stroma containing stacks of flat membrane sacs (thylakoids, stacked as grana) that hold chlorophyll. It has its own circular DNA and 70S ribosomes.',
      function: 'Site of photosynthesis. The light reactions occur in the thylakoid membranes and the Calvin cycle in the stroma, turning CO2 and water into sugar and releasing oxygen.',
      plant: 'Present in green parts of plants such as leaves.',
      animal: 'Absent. Animal cells cannot carry out photosynthesis.',
    },
    {
      id: 'vacuole', name: 'Vacuole', color: '#0284C7', in: ['plant', 'animal'],
      structure: {
        plant: 'Usually one very large central vacuole, often taking up most of the cell volume, surrounded by a membrane called the tonoplast.',
        animal: 'Several small vacuoles or vesicles, usually temporary. They do not dominate the cell.',
      },
      function: {
        plant: 'Stores water, ions, sugars, pigments and waste. Its water pressure (turgor) keeps the cell firm and supports soft plant tissue.',
        animal: 'Stores and transports materials, and may hold food being digested or waste being removed. It does not give structural support.',
      },
      plant: 'One large central vacuole that maintains turgor.',
      animal: 'Many small vacuoles, mostly for storage and transport.',
    },
    {
      id: 'centriole', name: 'Centriole', color: '#F59E0B', in: ['animal'],
      structure: 'A small cylinder built from nine triplets of microtubules. Two centrioles lie at right angles to each other in the centrosome, near the nucleus.',
      function: 'Helps organise the spindle fibres during cell division, and forms the base of cilia and flagella where these are present.',
      plant: 'Absent in higher (flowering) plants. Their cells still form a spindle without centrioles.',
      animal: 'Present as a pair inside the centrosome.',
    },
  ],
};

export const componentsExplorer = {
  type: 'crossSection',
  title: 'Interactive cell cross-section',
  components: [
    {
      id: 'nucleus', name: 'Nucleus', color: '#1D4ED8', functions: ['storage', 'protein'],
      structure: 'Surrounded by a double membrane (nuclear envelope) with nuclear pores. Inside are chromatin (DNA with proteins) and the nucleolus, where ribosomal RNA is made.',
      function: 'Stores the genetic material, controls gene expression, and is the site of DNA replication and transcription.',
      location: 'Usually near the centre of the cell. The outer nuclear membrane is continuous with the rough ER.',
      roles: {
        storage: 'Keeps the cell\'s DNA safe and organised as chromatin.',
        protein: 'Makes mRNA from genes. The mRNA leaves through nuclear pores to direct protein synthesis.',
      },
    },
    {
      id: 'mito', name: 'Mitochondria', color: '#BE185D', functions: ['energy'],
      structure: 'Bean-shaped with a smooth outer membrane and a folded inner membrane (cristae). The space inside is the matrix. They contain their own circular DNA and 70S ribosomes.',
      function: 'Produce most of the cell\'s ATP by aerobic respiration (Krebs cycle and oxidative phosphorylation).',
      location: 'Scattered through the cytoplasm, more numerous where energy demand is high, such as muscle cells.',
      roles: { energy: 'Convert the energy in food molecules into ATP, the energy currency of the cell.' },
    },
    {
      id: 'er', name: 'Endoplasmic reticulum', color: '#059669', functions: ['protein', 'transport', 'storage'],
      structure: 'A network of membrane sacs and tubes. Rough ER is studded with ribosomes; smooth ER has none.',
      function: 'Rough ER makes and folds proteins for secretion and membranes. Smooth ER makes lipids, detoxifies chemicals and stores calcium.',
      location: 'Spreads through the cytoplasm and is connected to the nuclear envelope.',
      roles: {
        protein: 'Ribosomes on the rough ER make proteins that enter the ER lumen to be folded.',
        transport: 'Packs finished proteins and lipids into vesicles sent to the Golgi apparatus.',
        storage: 'Smooth ER stores calcium ions, which are released as a signal (in muscle, for contraction).',
      },
    },
    {
      id: 'golgi', name: 'Golgi apparatus', color: '#B45309', functions: ['protein', 'transport'],
      structure: 'A stack of flattened membrane sacs (cisternae) with a receiving (cis) face and a shipping (trans) face, surrounded by small vesicles.',
      function: 'Modifies, sorts and packages proteins and lipids, and sends them to lysosomes, the plasma membrane or outside the cell.',
      location: 'Usually close to the nucleus and the ER, on the side towards the cell membrane in secretory cells.',
      roles: {
        protein: 'Finishes proteins from the ER, for example by adding sugar chains (glycosylation).',
        transport: 'Sorts products into vesicles with the right destination label.',
      },
    },
    {
      id: 'ribo', name: 'Ribosome', color: '#1E293B', functions: ['protein'],
      structure: 'A small particle made of rRNA and proteins in two subunits (80S in the eukaryotic cytoplasm). It has no membrane.',
      function: 'Reads mRNA and joins amino acids into a polypeptide chain (translation).',
      location: 'Free in the cytoplasm, or attached to the rough ER. Mitochondria and chloroplasts have their own smaller ribosomes.',
      roles: { protein: 'Translates mRNA into protein, the central job of every ribosome.' },
    },
  ],
};

const BT = 'Bacteria are single-celled. They can form colonies and biofilms, but these are not true tissues.';
const BO = 'Bacteria have no organs.';

export const sizeScaleExplorer = {
  type: 'sizeScale',
  title: 'Interactive cell size scale',
  entries: [
    { id: 'myco', name: 'Mycoplasma', organism: 'bacteria', shape: 'irregular', art: 'blob', nm: 300, morphology: 'variable, no cell wall',
      info: 'One of the smallest free-living cells. With no cell wall, its shape is not fixed (pleomorphic).', tissue: BT, organ: BO },
    { id: 'staph', name: 'Staphylococcus (coccus)', organism: 'bacteria', shape: 'spherical', art: 'sphere', nm: 1000, morphology: 'round cells in grape-like clusters',
      info: 'Spherical bacteria are called cocci. Staphylococci often group in clusters.', tissue: BT, organ: BO },
    { id: 'ecoli', name: 'E. coli (bacillus)', organism: 'bacteria', shape: 'rod', art: 'rod', nm: 2000, morphology: 'rod, about 2 µm long',
      info: 'A rod-shaped bacterium (bacillus), about 2 µm long and under 1 µm wide. It is the standard host in genetic engineering.', tissue: BT, organ: BO },
    { id: 'trepo', name: 'Treponema (spirochete)', organism: 'bacteria', shape: 'spiral', art: 'spiral', nm: 10000, morphology: 'thin corkscrew',
      info: 'Spiral bacteria are corkscrew-shaped. Spirochetes such as Treponema pallidum are very thin and roughly 6–20 µm long.', tissue: BT, organ: BO },
    { id: 'lymph', name: 'Lymphocyte', organism: 'animal', shape: 'spherical', art: 'sphere', nm: 8000, morphology: 'round with a large nucleus',
      info: 'A white blood cell with a large round nucleus and little cytoplasm, about 7–10 µm across.',
      tissue: 'Found in blood and in lymphoid tissue.', organ: 'Concentrated in organs such as lymph nodes, spleen and thymus.' },
    { id: 'rbc', name: 'Red blood cell', organism: 'animal', shape: 'irregular', art: 'rbc', nm: 7500, morphology: 'biconcave disc, no nucleus in mammals',
      info: 'A biconcave disc about 7–8 µm across. It is grouped as irregular here because it is not spherical, rod or spiral. The shape gives a large surface for gas exchange and lets it bend through capillaries.',
      tissue: 'Blood, a fluid connective tissue.', organ: 'Made in the bone marrow and carried by blood vessels to every organ.' },
    { id: 'squam', name: 'Squamous epithelial cell', organism: 'animal', shape: 'irregular', art: 'flat', nm: 60000, morphology: 'flat and thin',
      info: 'Flat, thin cells that line surfaces. Cheek cells are a common practical specimen.',
      tissue: 'Squamous epithelium, a sheet of tightly joined flat cells.', organ: 'Forms the outer layer of the skin and lines the mouth.' },
    { id: 'neuron', name: 'Neuron (cell body)', organism: 'animal', shape: 'irregular', art: 'neuron', nm: 20000, morphology: 'branched, with a long axon',
      info: 'The cell body is roughly 10–50 µm, but the axon can reach about a metre, so one cell can be very long.',
      tissue: 'Nervous tissue, together with supporting glial cells.', organ: 'Brain, spinal cord and nerves.' },
    { id: 'muscle', name: 'Smooth muscle cell', organism: 'animal', shape: 'rod', art: 'rod', nm: 200000, morphology: 'elongated spindle',
      info: 'A spindle-shaped cell, typically tens to hundreds of micrometres long (about 200 µm shown here).',
      tissue: 'Smooth muscle tissue, arranged in sheets.', organ: 'Walls of the intestine, blood vessels and uterus.' },
    { id: 'egg', name: 'Human egg cell', organism: 'animal', shape: 'spherical', art: 'sphere', nm: 120000, morphology: 'large sphere',
      info: 'The largest human cell, about 120 µm across, just visible to the naked eye.',
      tissue: 'Develops inside follicles in ovarian tissue.', organ: 'Ovary.' },
    { id: 'pollen', name: 'Pollen grain', organism: 'plant', shape: 'spherical', art: 'sphere', nm: 30000, morphology: 'round with a tough outer wall',
      info: 'Usually 15–100 µm depending on the species. A pollen grain is a few cells inside a tough wall.',
      tissue: 'Develops in the pollen sac tissue of the anther.', organ: 'Anther, part of the flower.' },
    { id: 'guard', name: 'Guard cell', organism: 'plant', shape: 'irregular', art: 'guard', nm: 30000, morphology: 'bean-shaped pair around a pore',
      info: 'Bean-shaped cells that occur in pairs around a stoma. They change shape to open and close the pore. Typically about 20–50 µm long.',
      tissue: 'Part of the leaf epidermis.', organ: 'Leaf.' },
    { id: 'palisade', name: 'Palisade cell', organism: 'plant', shape: 'rod', art: 'rod', nm: 70000, morphology: 'tall column',
      info: 'Tall, column-shaped cells packed with chloroplasts below the upper leaf surface, around 50–100 µm long.',
      tissue: 'Palisade mesophyll, the main photosynthetic tissue of the leaf.', organ: 'Leaf.' },
  ],
};