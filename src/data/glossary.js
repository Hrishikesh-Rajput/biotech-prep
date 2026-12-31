import { subjectGlossary as geneticsGlossary } from './genetics';
import { subjectGlossary as biochemistryGlossary } from './biochemistry';
import { subjectGlossary as immunologyGlossary } from './immunology';
import { subjectGlossary as genengGlossary } from './geneticengineering';
import { subjectGlossary as bioprocessGlossary } from './bioprocess';
import { subjectGlossary as enzymeGlossary } from './enzyme';
import { subjectGlossary as plantGlossary } from './plantbiotech';
import { subjectGlossary as animalGlossary } from './animalbiotech';
import { subjectGlossary as envGlossary } from './environmentalbiotech';
import { subjectGlossary as industrialGlossary } from './industrialbiotech';
import { subjectGlossary as bioinfoGlossary } from './bioinformatics';
import { subjectGlossary as genomicsGlossary } from './genomics';
import { subjectGlossary as microbiologyGlossary } from './microbiology';

const baseGlossary = [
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
  { term: 'Phospholipid', aliases: ['phospholipids'], def: 'A lipid with a water-loving phosphate head and two water-fearing fatty acid tails. The main building block of membranes.' },
  { term: 'Extracellular matrix', aliases: ['ECM'], def: 'The network of proteins and polysaccharides that animal cells secrete around themselves for support and signalling.' },
  { term: 'Cellulose', aliases: [], def: 'A polysaccharide of glucose units that forms the strong fibres of plant cell walls.' },
  { term: 'Peptidoglycan', aliases: [], def: 'A mesh of sugar chains cross-linked by short peptides that forms the bacterial cell wall.' },
  { term: 'Collagen', aliases: [], def: 'A fibre-forming protein with a triple helix, the most abundant protein in mammals.' },
  { term: 'Integrin', aliases: ['integrins'], def: 'A membrane receptor that links the extracellular matrix to the cytoskeleton.' },
  { term: 'Chromatin', aliases: [], def: 'DNA packaged with proteins, mainly histones, inside the nucleus.' },
  { term: 'Nucleolus', aliases: [], def: 'A dense region of the nucleus, without a membrane, where rRNA is made and ribosomal subunits are assembled.' },
  { term: 'Nuclear envelope', aliases: [], def: 'The double membrane around the nucleus, pierced by nuclear pores.' },
  { term: 'ATP synthase', aliases: [], def: 'An enzyme that makes ATP using the flow of protons across a membrane.' },
  { term: 'Signal sequence', aliases: [], def: 'A short stretch of amino acids that directs a new protein to its destination, such as the ER.' },
  { term: 'Cisternae', aliases: [], def: 'Flattened membrane sacs, as found in the Golgi apparatus and the ER.' },
  { term: 'Peroxisome', aliases: ['peroxisomes'], def: 'A single-membrane organelle that carries out oxidation reactions and breaks down hydrogen peroxide with catalase.' },
  { term: 'Autophagy', aliases: [], def: 'The process by which a cell digests and recycles its own parts using lysosomes.' },
  { term: 'Catalase', aliases: [], def: 'An enzyme that breaks hydrogen peroxide into water and oxygen.' },
  { term: 'Microtubule', aliases: ['microtubules'], def: 'A hollow tube of tubulin, about 25 nm across, forming part of the cytoskeleton.' },
  { term: 'Microfilament', aliases: ['microfilaments'], def: 'A thin actin fibre, about 7 nm across, involved in movement and cell shape.' },
  { term: 'Intermediate filament', aliases: ['intermediate filaments'], def: 'A rope-like protein fibre, about 10 nm across, that gives mechanical strength.' },
  { term: 'Diffusion', aliases: [], def: 'The net movement of particles from a region of higher concentration to one of lower concentration.' },
  { term: 'Facilitated diffusion', aliases: [], def: 'Diffusion through a membrane with the help of a channel or carrier protein, without ATP.' },
  { term: 'Active transport', aliases: [], def: 'Movement of a substance against its gradient using energy and a carrier protein.' },
  { term: 'Aquaporin', aliases: ['aquaporins'], def: 'A membrane channel that lets water pass rapidly.' },
  { term: 'Endocytosis', aliases: [], def: 'Uptake of material by folding of the plasma membrane into a vesicle.' },
  { term: 'Exocytosis', aliases: [], def: 'Release of material when a vesicle fuses with the plasma membrane.' },
  { term: 'Phagocytosis', aliases: [], def: 'The taking in of large particles or whole cells; cell eating.' },
  { term: 'Pinocytosis', aliases: [], def: 'The taking in of small droplets of fluid; cell drinking.' },
  { term: 'Clathrin', aliases: [], def: 'A protein that forms a lattice coat on many vesicles.' },
  { term: 'Ligand', aliases: ['ligands'], def: 'A molecule that binds specifically to another, such as a signal binding its receptor.' },
  { term: 'Receptor', aliases: ['receptors'], def: 'A protein that binds a signal molecule and starts a response.' },
  { term: 'Second messenger', aliases: ['second messengers'], def: 'A small molecule or ion inside the cell that relays a signal from a receptor.' },
  { term: 'Kinase', aliases: ['kinases'], def: 'An enzyme that transfers a phosphate group to another molecule.' },
  { term: 'G protein', aliases: ['G proteins'], def: 'A signalling protein that is active when bound to GTP and inactive when bound to GDP.' },
  { term: 'Tight junction', aliases: ['tight junctions'], def: 'A seal between neighbouring cells that stops leakage between them.' },
  { term: 'Desmosome', aliases: ['desmosomes'], def: 'A spot-like junction that holds cells together and links to intermediate filaments.' },
  { term: 'Gap junction', aliases: ['gap junctions'], def: 'A set of channels that lets ions and small molecules pass directly between cells.' },
  { term: 'Cadherin', aliases: ['cadherins'], def: 'A calcium-dependent protein that binds neighbouring cells together.' },
  { term: 'Cell cycle', aliases: [], def: 'The ordered series of events in which a cell grows, copies its DNA and divides.' },
  { term: 'Interphase', aliases: [], def: 'The part of the cell cycle between divisions: G1, S and G2.' },
  { term: 'Cyclin', aliases: ['cyclins'], def: 'A protein whose level rises and falls during the cell cycle and which activates a CDK.' },
  { term: 'Centromere', aliases: ['centromeres'], def: 'The region of a chromosome where sister chromatids are held together.' },
  { term: 'Chromatid', aliases: ['chromatids', 'sister chromatids'], def: 'One of the two identical copies of a replicated chromosome.' },
  { term: 'Homologous chromosomes', aliases: ['homologues'], def: 'A matching pair of chromosomes, one from each parent, carrying the same genes.' },
  { term: 'Crossing over', aliases: [], def: 'Exchange of segments between non-sister chromatids of homologous chromosomes.' },
  { term: 'Cytokinesis', aliases: [], def: 'Division of the cytoplasm to form two cells.' },
  { term: 'Apoptosis', aliases: [], def: 'Programmed, controlled cell death.' },
  { term: 'Necrosis', aliases: [], def: 'Cell death from injury, with swelling, rupture and inflammation.' },
  { term: 'Caspase', aliases: ['caspases'], def: 'A protein-cutting enzyme that carries out apoptosis.' },
  { term: 'Proto-oncogene', aliases: ['proto-oncogenes'], def: 'A normal gene that promotes cell growth and can become cancer-causing if altered.' },
  { term: 'Oncogene', aliases: ['oncogenes'], def: 'An altered gene that drives uncontrolled cell growth.' },
  { term: 'Metastasis', aliases: [], def: 'Spread of cancer cells from the original tumour to other parts of the body.' },
  { term: 'Helicase', aliases: [], def: 'An enzyme that unwinds and separates the two strands of DNA.' },
  { term: 'DNA polymerase', aliases: [], def: 'An enzyme that builds DNA by adding nucleotides to the 3\' end of a chain.' },
  { term: 'Okazaki fragments', aliases: ['Okazaki fragment'], def: 'Short pieces of DNA made on the lagging strand during replication.' },
  { term: 'Telomere', aliases: ['telomeres'], def: 'A repeated DNA sequence that protects the end of a chromosome.' },
  { term: 'Transcription', aliases: [], def: 'Making an RNA copy of a gene.' },
  { term: 'Translation', aliases: [], def: 'Making a protein by reading messenger RNA on a ribosome.' },
  { term: 'Codon', aliases: ['codons'], def: 'A group of three bases that specifies an amino acid or a stop signal.' },
  { term: 'Anticodon', aliases: [], def: 'The three bases on a tRNA that pair with a codon.' },
  { term: 'Glycolysis', aliases: [], def: 'The splitting of glucose into pyruvate in the cytosol.' },
  { term: 'Krebs cycle', aliases: ['citric acid cycle'], def: 'The cycle in the mitochondrial matrix that oxidises acetyl groups.' },
  { term: 'Calvin cycle', aliases: [], def: 'The reactions in the chloroplast stroma that fix carbon dioxide into sugar.' },
  { term: 'Stem cell', aliases: ['stem cells'], def: 'An unspecialised cell that can self-renew and differentiate.' },
  { term: 'Differentiation', aliases: [], def: 'The process by which a cell becomes specialised.' },
  { term: 'Pluripotent', aliases: [], def: 'Able to form all the cell types of the body.' },
  { term: 'Cell culture', aliases: [], def: 'Growing cells under controlled, sterile conditions outside the organism.' },
  { term: 'Cell line', aliases: ['cell lines'], def: 'A population of cells that has been subcultured from a primary culture.' },
  { term: "Genome", aliases: ["genomes"], def: "The complete set of genetic information of an organism." },
  { term: "Nucleotide", aliases: ["nucleotides"], def: "A building unit of DNA or RNA made of a base, a sugar and phosphate." },
  { term: "Double helix", aliases: [], def: "The twisted two-stranded shape of DNA." },
  { term: "Melting temperature", aliases: ["Tm"], def: "The temperature at which half of double-stranded DNA has separated." },
  { term: "Nucleosome", aliases: ["nucleosomes"], def: "DNA wrapped around a set of eight histone proteins." },
  { term: "Histone", aliases: ["histones"], def: "A protein around which eukaryotic DNA is wound." },
  { term: "Intron", aliases: ["introns"], def: "A part of a gene transcript that is removed by splicing." },
  { term: "Exon", aliases: ["exons"], def: "A part of a gene transcript that stays in the mature RNA." },
  { term: "Topoisomerase", aliases: [], def: "An enzyme that relieves twisting strain in DNA." },
  { term: "Primase", aliases: [], def: "An enzyme that makes a short RNA primer for DNA synthesis." },
  { term: "DNA ligase", aliases: ["ligase"], def: "An enzyme that seals breaks in the DNA backbone." },
  { term: "Telomerase", aliases: [], def: "An enzyme that adds repeats to chromosome ends using its own RNA template." },
  { term: "Mutation", aliases: ["mutations"], def: "A lasting change in the DNA sequence." },
  { term: "Transposon", aliases: ["transposons"], def: "A DNA element that can move to a new place in a genome." },
  { term: "RNA polymerase", aliases: [], def: "The enzyme that makes RNA from a DNA template." },
  { term: "Promoter", aliases: ["promoters"], def: "A DNA sequence where transcription starts." },
  { term: "Splicing", aliases: [], def: "Removing introns and joining exons." },
  { term: "Spliceosome", aliases: [], def: "The RNA and protein complex that carries out splicing." },
  { term: "Wobble", aliases: [], def: "Flexible base pairing at the third position of a codon." },
  { term: "Chaperone", aliases: ["chaperones"], def: "A protein that helps other proteins fold correctly." },
  { term: "Proteasome", aliases: ["proteasomes"], def: "A protein complex that breaks down tagged proteins." },
  { term: "Ubiquitin", aliases: [], def: "A small protein attached to other proteins, often to mark them for breakdown." },
  { term: "Operon", aliases: ["operons"], def: "A group of bacterial genes controlled together." },
  { term: "Repressor", aliases: ["repressors"], def: "A protein that reduces transcription of a gene." },
  { term: "Epigenetics", aliases: [], def: "Heritable changes in gene activity without a change in DNA sequence." },
  { term: "RNA interference", aliases: ["RNAi"], def: "Silencing of genes by small RNA molecules." },
  { term: "Vector", aliases: ["vectors"], def: "A DNA molecule used to carry a gene into a host cell." },
  { term: "Pathogen", aliases: ["pathogens"], def: "A microorganism or agent that causes disease." },
  { term: "Aseptic technique", aliases: [], def: "Working in a way that keeps unwanted microbes out." },
  { term: "Agar", aliases: [], def: "A gelling substance from red algae used to solidify culture media." },
  { term: "Sterilization", aliases: ["sterilisation"], def: "Removing or killing all living microorganisms, including spores." },
  { term: "Disinfection", aliases: [], def: "Reducing harmful microbes on non-living surfaces." },
  { term: "Colony", aliases: ["colonies"], def: "A visible group of microbes grown from one cell or clump." },
  { term: "Gram stain", aliases: ["Gram staining"], def: "A stain that divides bacteria into purple Gram-positive and pink Gram-negative groups." },
  { term: "Endospore", aliases: ["endospores"], def: "A tough resting form made by some bacteria to survive harsh conditions." },
  { term: "Capsid", aliases: [], def: "The protein coat of a virus." },
  { term: "Bacteriophage", aliases: ["bacteriophages"], def: "A virus that infects bacteria." },
  { term: "Prophage", aliases: [], def: "Phage DNA carried quietly within a bacterial chromosome." },
  { term: "Prion", aliases: ["prions"], def: "An infectious misfolded protein with no nucleic acid." },
  { term: "Hyphae", aliases: ["hypha"], def: "Thread-like filaments of a fungus." },
  { term: "Fermentation", aliases: [], def: "Energy release in which an organic molecule accepts electrons; in industry, large-scale microbial culture." },
  { term: "Nitrogenase", aliases: [], def: "The enzyme that converts nitrogen gas to ammonia." },
  { term: "Conjugation", aliases: [], def: "Transfer of DNA between bacteria through direct contact." },
  { term: "Transduction", aliases: [], def: "Transfer of bacterial genes by a bacteriophage." },
  { term: "Transformation", aliases: [], def: "Uptake of free DNA by a cell." },
  { term: "Antibiotic", aliases: ["antibiotics"], def: "A substance, originally from microbes, that kills or stops the growth of bacteria." },
  { term: "Vaccine", aliases: ["vaccines"], def: "A preparation that trains the immune system against a pathogen." },
  { term: "Coliform", aliases: ["coliforms"], def: "Gut-type bacteria used as indicators of water contamination." },
  { term: 'Primer', aliases: ['primers'], def: 'A short single-stranded DNA piece that binds to the template and gives DNA polymerase a starting point. Two primers define the region copied in PCR.' },
  { term: 'Taq polymerase', aliases: [], def: 'A heat-stable DNA polymerase from the bacterium Thermus aquaticus, used in PCR because it survives the 95 °C denaturation step.' },
  { term: 'Denaturation', aliases: [], def: 'Separation of the two DNA strands (in PCR by heating to about 95 °C). In proteins, it means loss of the folded shape.' },
  { term: 'Annealing', aliases: [], def: 'Binding of primers to their complementary sequences on single-stranded DNA, in PCR at about 50-65 °C.' },
  { term: 'Gel electrophoresis', aliases: [], def: 'A method that separates DNA, RNA or proteins by size using an electric field to move them through a gel.' },
  { term: 'Restriction enzyme', aliases: ['restriction enzymes'], def: 'An enzyme that cuts DNA at a specific recognition sequence. Used to cut and join DNA in genetic engineering.' },
];

// Terms added by the subject folders. A term is skipped if the name or an alias is already defined.
const known = new Set(baseGlossary.flatMap((g) => [g.term, ...g.aliases].map((x) => x.toLowerCase())));
const extraTerms = [...geneticsGlossary, ...biochemistryGlossary, ...immunologyGlossary, ...genengGlossary, ...bioprocessGlossary, ...enzymeGlossary, ...plantGlossary, ...animalGlossary, ...envGlossary, ...industrialGlossary, ...bioinfoGlossary, ...genomicsGlossary, ...microbiologyGlossary].filter((g) => {
  const names = [g.term, ...g.aliases].map((x) => x.toLowerCase());
  if (names.some((n) => known.has(n))) return false;
  names.forEach((n) => known.add(n));
  return true;
});
export const glossary = [...baseGlossary, ...extraTerms];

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