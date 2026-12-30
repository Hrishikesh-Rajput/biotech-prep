export default {
  id: 'cb-prok-euk',
  title: 'Prokaryotic and Eukaryotic Cells',
  summary: 'The two basic cell plans and how they differ.',

  what: 'A prokaryotic cell is a cell without a true nucleus. A eukaryotic cell is a cell with a nucleus and other membrane-bound organelles.',

  why: 'All cells fall into two basic plans. Knowing how they differ explains why antibiotics kill bacteria without harming us, why bacteria are used as tiny factories, and why some proteins need a eukaryotic host to be made correctly.',

  history: [
    { year: '1925–37', event: 'Édouard Chatton proposes the terms "prokaryote" and "eukaryote" for cells without and with a true nucleus.' },
    { year: '1962', event: 'Roger Stanier and C. B. van Niel establish the prokaryote/eukaryote divide as the central division of living things.' },
    { year: '1967', event: 'Lynn Margulis revives and strengthens the endosymbiotic theory: mitochondria and chloroplasts descend from engulfed bacteria.' },
    { year: '1977', event: 'Carl Woese and George Fox identify Archaea as a separate group from bacteria using rRNA sequences.' },
  ],

  now: 'Choosing the right cell type as a host is a daily decision in biotechnology labs, pharma companies and fermentation plants. Antibiotic design also depends on prokaryote-specific targets.',

  how: [
    'Prokaryotes (bacteria and archaea) have no membrane-bound nucleus. Their DNA lies in a region called the nucleoid.',
    'Eukaryotes (protists, fungi, plants, animals) keep their DNA inside a double-membrane nucleus.',
    'Prokaryotes are usually 1–10 µm; eukaryotes are usually 10–100 µm.',
    'Prokaryotes have a single, usually circular chromosome, often with extra plasmids. Eukaryotes have several linear chromosomes.',
    'Prokaryotes have 70S ribosomes; the cytoplasmic ribosomes of eukaryotes are 80S.',
    'Prokaryotes divide by binary fission; eukaryotes by mitosis and meiosis.',
    'Eukaryotes contain organelles such as mitochondria, ER and Golgi; prokaryotes lack membrane-bound organelles.',
  ],

  production: [
    { title: 'Bacteria as factories', text: 'E. coli is used to produce recombinant human insulin and many other proteins because it grows fast on cheap media.' },
    { title: 'Yeast as a eukaryotic host', text: 'Yeast makes recombinant vaccine proteins such as the hepatitis B surface antigen, and is used in brewing and baking.' },
    { title: 'Mammalian cells', text: 'CHO cells make complex therapeutic antibodies that need human-like folding and sugar modification.' },
    { title: 'Antibiotics', text: 'Drugs such as tetracycline and streptomycin target the bacterial 70S ribosome, with much less effect on human 80S ribosomes.' },
  ],

  keyPoints: [
    'Prokaryote: no true nucleus, 70S ribosomes, circular DNA, no organelles.',
    'Eukaryote: true nucleus, 80S ribosomes, linear chromosomes, organelles.',
    'Mitochondria and chloroplasts have 70S ribosomes, supporting endosymbiosis.',
    'Archaea are prokaryotes but form a separate domain.',
  ],

  diagram: {
    width: 320,
    height: 260,
    nodes: [
      { id: 'ph', type: 'rect', x: 10, y: 8, w: 140, h: 34, label: 'Prokaryotic cell', color: '#3B82F6', info: 'What it is: Bacteria and archaea. Simple internal organisation.\nHow: The cytoplasm is one main compartment enclosed by the plasma membrane and usually a wall.\nExample: Escherichia coli.\nExam line: Pro means before, karyon means nucleus.' },
      { id: 'eh', type: 'rect', x: 170, y: 8, w: 140, h: 34, label: 'Eukaryotic cell', color: '#10B981', info: 'What it is: Protists, fungi, plants and animals. Compartmentalised.\nHow: Internal membranes divide the cell into compartments.\nExample: Yeast, human liver cell, onion cell.\nExam line: Eu means true.' },
      { id: 'p1', type: 'rect', x: 10, y: 54, w: 140, h: 38, label: 'No true nucleus\n(nucleoid)', color: '#60A5FA', info: 'What it is: DNA lies free in the cytoplasm in a region called the nucleoid.\nHow: The chromosome is folded with proteins into a dense region.\nExample: The nucleoid of E. coli seen by DNA staining.\nExam line: No nuclear membrane.' },
      { id: 'e1', type: 'rect', x: 170, y: 54, w: 140, h: 38, label: 'True nucleus\n(double membrane)', color: '#34D399', info: 'What it is: DNA is enclosed by a nuclear envelope with nuclear pores.\nHow: Pores in the envelope let RNA and proteins pass.\nExample: The large round nucleus in cheek cells.\nExam line: Double membrane with pores.' },
      { id: 'p2', type: 'rect', x: 10, y: 100, w: 140, h: 38, label: 'Circular DNA\n+ plasmids', color: '#60A5FA', info: 'What it is: Usually one circular chromosome, often with small extra plasmids.\nHow: Plasmids copy independently and can pass between bacteria.\nExample: Antibiotic resistance plasmids.\nExam line: Plasmids are used as cloning vectors.' },
      { id: 'e2', type: 'rect', x: 170, y: 100, w: 140, h: 38, label: 'Linear chromosomes\nwith histones', color: '#34D399', info: 'What it is: DNA is wrapped around histone proteins to form chromatin.\nHow: DNA winds around histones to form nucleosomes.\nExample: 46 chromosomes in a human body cell.\nExam line: Linear DNA with telomeres.' },
      { id: 'p3', type: 'rect', x: 10, y: 146, w: 140, h: 38, label: '70S ribosomes\nNo organelles', color: '#60A5FA', info: 'What it is: No membrane-bound organelles. Ribosomes are smaller (70S).\nHow: Reactions such as respiration occur in the cytoplasm and on the membrane.\nExample: Bacterial ribosomes are targets of streptomycin.\nExam line: 70S = 50S + 30S.' },
      { id: 'e3', type: 'rect', x: 170, y: 146, w: 140, h: 38, label: '80S ribosomes\nMany organelles', color: '#34D399', info: 'What it is: Mitochondria, ER, Golgi and others divide the work of the cell.\nHow: Each organelle keeps its own enzymes and conditions.\nExample: Lysosomes stay acidic while the cytosol is near neutral.\nExam line: 80S = 60S + 40S.' },
      { id: 'p4', type: 'rect', x: 10, y: 192, w: 140, h: 38, label: 'Size 1–10 µm\nBinary fission', color: '#60A5FA', info: 'What it is: Small cells that divide by simple binary fission.\nHow: DNA is copied and the cell pinches into two.\nExample: E. coli can divide in about 20 minutes in rich medium.\nExam line: Binary fission is not mitosis.' },
      { id: 'e4', type: 'rect', x: 170, y: 192, w: 140, h: 38, label: 'Size 10–100 µm\nMitosis / meiosis', color: '#34D399', info: 'What it is: Larger cells that divide by mitosis, or by meiosis to make gametes.\nHow: A spindle separates the chromosomes.\nExample: Root tip growth by mitosis; pollen by meiosis.\nExam line: Give one example of each division.' },
    ],
    edges: [],
    steps: [
      { title: 'DNA storage', text: 'Prokaryotes keep DNA in a nucleoid; eukaryotes enclose it in a nucleus.', highlight: ['p1', 'e1'] },
      { title: 'Genome form', text: 'Circular chromosome and plasmids versus several linear chromosomes.', highlight: ['p2', 'e2'] },
      { title: 'Ribosomes and organelles', text: '70S and no organelles versus 80S and many organelles.', highlight: ['p3', 'e3'] },
      { title: 'Size and division', text: 'Small and fast-dividing versus larger and more complex.', highlight: ['p4', 'e4'] },
    ],
  },
};