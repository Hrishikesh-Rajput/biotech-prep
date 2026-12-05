export const glossary = [
  { term: 'Cell theory', aliases: [], def: 'All living things are made of cells, the cell is the basic unit of life, and all cells arise from pre-existing cells.' },
  { term: 'Prokaryote', aliases: ['prokaryotes', 'prokaryotic'], def: 'An organism whose cells have no membrane-bound nucleus or organelles. Bacteria and archaea are prokaryotes.' },
  { term: 'Eukaryote', aliases: ['eukaryotes', 'eukaryotic'], def: 'An organism whose cells have a true nucleus and membrane-bound organelles. Protists, fungi, plants and animals are eukaryotes.' },
  { term: 'Organelle', aliases: ['organelles'], def: 'A specialised structure inside a cell that performs a particular job, such as the nucleus or mitochondria.' },
  { term: 'Nucleus', aliases: [], def: 'The double-membrane organelle of eukaryotic cells that holds the DNA and controls gene expression.' },
  { term: 'Nucleoid', aliases: [], def: 'The region of a prokaryotic cell where the DNA is located. It is not enclosed by a membrane.' },
  { term: 'Plasmid', aliases: ['plasmids'], def: 'A small, circular piece of DNA, separate from the main chromosome, found mainly in bacteria. Widely used as a carrier (vector) in genetic engineering.' },
  { term: 'Plasma membrane', aliases: ['cell membrane'], def: 'The thin, selectively permeable boundary of the cell, made of a phospholipid bilayer with proteins.' },
  { term: 'Cell wall', aliases: [], def: 'A rigid layer outside the plasma membrane of plant, fungal and bacterial cells. In plants it is made mainly of cellulose.' },
  { term: 'Ribosome', aliases: ['ribosomes'], def: 'A particle made of rRNA and protein that reads mRNA and joins amino acids to make a protein (translation).' },
  { term: 'Mitochondria', aliases: ['mitochondrion'], def: 'Double-membrane organelles that produce most of the cell\'s ATP by aerobic respiration.' },
  { term: 'Chloroplast', aliases: ['chloroplasts'], def: 'A double-membrane organelle of plants and algae that carries out photosynthesis.' },
  { term: 'Endoplasmic reticulum', aliases: ['rough ER', 'smooth ER'], def: 'A network of membrane sacs and tubes. Rough ER (with ribosomes) makes proteins; smooth ER makes lipids and detoxifies.' },
  { term: 'Golgi apparatus', aliases: ['Golgi'], def: 'A stack of flattened membrane sacs that modifies, sorts and packages proteins and lipids.' },
  { term: 'Lysosome', aliases: ['lysosomes'], def: 'A membrane-bound organelle containing digestive enzymes that break down waste and worn-out cell parts.' },
  { term: 'Vacuole', aliases: ['vacuoles'], def: 'A membrane-bound sac for storage. Plant cells usually have one large central vacuole.' },
  { term: 'Centriole', aliases: ['centrioles'], def: 'A cylinder of microtubules found in animal cells that helps organise the spindle during cell division.' },
  { term: 'Cytoskeleton', aliases: [], def: 'The network of protein filaments (microtubules, microfilaments, intermediate filaments) that gives the cell shape and enables movement.' },
  { term: 'Thylakoid', aliases: ['thylakoids'], def: 'Flat membrane sacs inside chloroplasts that hold chlorophyll and carry out the light reactions of photosynthesis.' },
  { term: 'Cristae', aliases: [], def: 'The folds of the inner mitochondrial membrane that increase surface area for ATP production.' },
  { term: 'Endosymbiotic theory', aliases: ['endosymbiosis'], def: 'The idea that mitochondria and chloroplasts originated from bacteria that were engulfed by an ancestral cell and became permanent residents.' },
  { term: 'Totipotency', aliases: ['totipotent'], def: 'The ability of a single cell to develop into a whole organism. Many plant cells are totipotent.' },
  { term: 'Turgor', aliases: ['turgor pressure'], def: 'The pressure of water inside a plant cell pushing against its wall, which keeps the cell firm.' },
  { term: 'Osmosis', aliases: [], def: 'The movement of water across a selectively permeable membrane from a region of lower solute concentration to higher solute concentration.' },
  { term: 'Binary fission', aliases: [], def: 'The simple form of cell division in prokaryotes, where one cell splits into two identical cells.' },
  { term: 'Mitosis', aliases: [], def: 'Cell division that produces two genetically identical daughter cells, used for growth and repair.' },
  { term: 'Meiosis', aliases: [], def: 'Cell division that halves the chromosome number to make gametes (sex cells).' },
  { term: 'Glycosylation', aliases: [], def: 'The addition of sugar chains to a protein or lipid, mainly in the ER and Golgi apparatus.' },
  { term: 'Primer', aliases: ['primers'], def: 'A short single-stranded DNA piece that binds to the template and gives DNA polymerase a starting point. Two primers define the region copied in PCR.' },
  { term: 'Taq polymerase', aliases: [], def: 'A heat-stable DNA polymerase from the bacterium Thermus aquaticus, used in PCR because it survives the 95 °C denaturation step.' },
  { term: 'Denaturation', aliases: [], def: 'Separation of the two DNA strands (in PCR by heating to about 95 °C). In proteins, it means loss of the folded shape.' },
  { term: 'Annealing', aliases: [], def: 'Binding of primers to their complementary sequences on single-stranded DNA, in PCR at about 50-65 °C.' },
  { term: 'Gel electrophoresis', aliases: [], def: 'A method that separates DNA, RNA or proteins by size using an electric field to move them through a gel.' },
  { term: 'Restriction enzyme', aliases: ['restriction enzymes'], def: 'An enzyme that cuts DNA at a specific recognition sequence. Used to cut and join DNA in genetic engineering.' },
];

const LOOKUP = {};
const keys = [];
glossary.forEach((g) => {
  [g.term, ...g.aliases].forEach((k) => {
    LOOKUP[k.toLowerCase()] = g;
    keys.push(k);
  });
});
keys.sort((a, b) => b.length - a.length);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const PATTERN = '\\b(' + keys.map(esc).join('|') + ')\\b';

// Splits text into plain and glossary pieces. Each term is marked only the first time it appears.
export function splitText(text) {
  const out = [];
  const seen = new Set();
  const re = new RegExp(PATTERN, 'gi');
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    const entry = LOOKUP[m[0].toLowerCase()];
    if (!entry || seen.has(entry.term)) continue;
    seen.add(entry.term);
    if (m.index > last) out.push({ text: text.slice(last, m.index) });
    out.push({ text: m[0], entry });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}