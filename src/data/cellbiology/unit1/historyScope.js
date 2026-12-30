export default {
  id: 'cb-history-scope',
  title: 'History and Scope of Cell Biology',
  summary: 'An interactive timeline of the discoveries behind cell biology, and what the subject covers today.',

  what: 'Cell biology is the branch of biology that studies the structure, function and life cycle of cells.',

  why: 'Cell biology did not appear overnight. It grew as better microscopes let people see more, and each discovery changed the questions scientists asked. Knowing this history helps you remember the key names and dates, and understanding the scope shows where the subject leads: medicine, drug production, agriculture and biotechnology.',

  timeline: {
    profiles: {
      hooke: {
        name: 'Robert Hooke', years: '1635–1703', role: 'English scientist',
        facts: [
          'Curator of experiments at the Royal Society in London.',
          'Published Micrographia (1665), a book of microscope drawings.',
          'Introduced the word "cell" in biology.',
          'Also known for Hooke\'s law of elasticity.',
        ],
      },
      leeuwenhoek: {
        name: 'Antonie van Leeuwenhoek', years: '1632–1723', role: 'Dutch tradesman and microscopist',
        facts: [
          'Lived in Delft and ground his own single-lens microscopes.',
          'His best lenses magnified roughly 200 to 270 times.',
          'First to describe bacteria, protozoa and sperm cells.',
          'Reported his findings in letters to the Royal Society, which made him a Fellow in 1680.',
        ],
      },
      schleiden: {
        name: 'Matthias Jakob Schleiden', years: '1804–1881', role: 'German botanist',
        facts: [
          'Trained as a lawyer before turning to botany.',
          'Concluded in 1838 that all plant tissues are made of cells.',
          'Emphasised that the cell is the basic unit of plant structure.',
        ],
      },
      schwann: {
        name: 'Theodor Schwann', years: '1810–1882', role: 'German physiologist',
        facts: [
          'Extended the cell idea to animals in 1839.',
          'Schwann cells of the nervous system are named after him.',
          'Discovered the digestive enzyme pepsin and introduced the term "metabolism".',
        ],
      },
      virchow: {
        name: 'Rudolf Virchow', years: '1821–1902', role: 'German physician and pathologist',
        facts: [
          'Founder of cellular pathology: disease arises in cells.',
          'Popularised the statement that every cell comes from a pre-existing cell.',
          'Considered one of the fathers of modern pathology.',
        ],
      },
      ruska: {
        name: 'Ernst Ruska', years: '1906–1988', role: 'German physicist',
        facts: [
          'Built the first electron microscope with Max Knoll in 1931.',
          'Shared the 1986 Nobel Prize in Physics for this work.',
        ],
      },
      palade: {
        name: 'George Palade', years: '1912–2008', role: 'Cell biologist',
        facts: [
          'Used electron microscopy and cell fractionation to study the cell\'s secretory pathway.',
          'Described ribosomes in the 1950s.',
          'Shared the 1974 Nobel Prize in Physiology or Medicine.',
        ],
      },
    },

    events: [
      {
        id: 'e1665', year: '1665', century: '17', sci: 'hooke', disc: 'cell', art: 'cork',
        title: 'Hooke names the "cell"',
        text: 'Hooke examined a thin slice of cork under his microscope and saw rows of small box-like compartments. They reminded him of the small rooms of monks, so he called them cells.',
        impact: 'What he saw were the walls of dead plant cells, but the name stuck and became the central word of biology.',
      },
      {
        id: 'e1674', year: '1674', century: '17', sci: 'leeuwenhoek', disc: 'micro', art: 'animalcules',
        title: 'Leeuwenhoek sees living microorganisms',
        text: 'Looking at lake water through his own single-lens microscope, Leeuwenhoek saw tiny moving creatures that he called animalcules. We now know many of them were protozoa and algae.',
        impact: 'It was the first observation of living single-celled organisms, and it showed that life exists at a scale invisible to the naked eye.',
      },
      {
        id: 'e1683', year: '1683', century: '17', sci: 'leeuwenhoek', disc: 'micro', art: 'bacteria',
        title: 'First drawings of bacteria',
        text: 'Leeuwenhoek scraped material from teeth and drew rods, spheres and spirals in his letter to the Royal Society. These are recognisable as bacterial shapes.',
        impact: 'It is the first record of bacteria and the starting point of microbiology.',
      },
      {
        id: 'e1723', year: '1723', century: '18', sci: 'leeuwenhoek', disc: 'micro', art: 'bacteria',
        title: 'Leeuwenhoek\'s work ends',
        text: 'Leeuwenhoek continued sending observations to the Royal Society until his death in 1723, leaving behind a long series of letters and careful descriptions.',
        impact: 'Progress then slowed through the 18th century, partly because microscopes of the time had optical limits. The next big step waited for improved microscopes in the 1830s.',
      },
      {
        id: 'e1838', year: '1838', century: '19', sci: 'schleiden', disc: 'theory', art: 'plant',
        title: 'Schleiden: plants are made of cells',
        text: 'Schleiden studied many plant tissues and concluded that all plants are built from cells, and that the cell is the basic unit of plant life.',
        impact: 'It was the first half of cell theory.',
      },
      {
        id: 'e1839', year: '1839', century: '19', sci: 'schwann', disc: 'theory', art: 'animal',
        title: 'Schwann: animals are made of cells too',
        text: 'Schwann found that animal tissues are also built from cells, with the same basic organisation as plant cells. He published this in 1839.',
        impact: 'Together with Schleiden\'s work, it united plants and animals under one principle, the cell theory.',
      },
      {
        id: 'e1855', year: '1855', century: '19', sci: 'virchow', disc: 'theory', art: 'division',
        title: 'Virchow: cells come from cells',
        text: 'Virchow argued that every cell arises from a pre-existing cell by division, and that disease begins in changes inside cells.',
        impact: 'It completed cell theory, rejected spontaneous generation of cells and gave medicine the idea of cellular pathology.',
      },
      {
        id: 'e1931', year: '1931', century: '20', sci: 'ruska', disc: 'cell', art: 'em',
        title: 'The electron microscope is built',
        text: 'Ruska and Knoll built the first electron microscope. Electrons have a much shorter wavelength than visible light, so the microscope can show far smaller structures.',
        impact: 'Scientists could now study organelles and the internal fine structure of cells.',
      },
      {
        id: 'e1955', year: '1955', century: '20', sci: 'palade', disc: 'cell', art: 'rer',
        title: 'Ribosomes and the rough ER are studied in detail',
        text: 'Using the electron microscope, Palade and colleagues observed small dense particles attached to the endoplasmic reticulum. These were later named ribosomes.',
        impact: 'It opened the study of how cells make and move proteins, a base for modern molecular cell biology.',
      },
    ],
  },

  now: 'Cell biology is now one of the central sciences of the life sciences. It supports medicine (cancer, infection, diabetes), vaccine and drug production, stem cell therapy, plant and animal breeding, and biotechnology industries.',

  how: [
    'Scope: cell structure and organelles (cytology).',
    'Scope: cell physiology, such as transport, energy production and metabolism.',
    'Scope: cell communication and signalling.',
    'Scope: cell growth, division and the cell cycle, including cancer.',
    'Scope: cell differentiation, stem cells and development.',
    'Scope: cell death (apoptosis) and ageing.',
    'Tools: light, fluorescence and electron microscopy; centrifugation and cell fractionation; cell culture; flow cytometry; staining and labelling methods.',
    'Links with other fields: biochemistry, molecular biology, genetics, immunology and bioinformatics.',
  ],

  production: [
    { title: 'Biopharmaceuticals', text: 'Cell culture in bioreactors produces antibodies, vaccines and hormones.' },
    { title: 'Medicine and diagnostics', text: 'Cytology, blood counts and tumour biopsy all depend on cell-level observation.' },
    { title: 'Regenerative medicine', text: 'Stem cell research aims to repair or replace damaged tissue.' },
    { title: 'Agriculture', text: 'Plant tissue culture produces disease-free planting material and improved crop varieties.' },
  ],

  keyPoints: [
    'Hooke (1665) named the cell; Leeuwenhoek (1674) saw living microorganisms.',
    'Schleiden (plants, 1838) and Schwann (animals, 1839) proposed cell theory.',
    'Virchow (1855): every cell arises from a pre-existing cell.',
    'The electron microscope (1931) revealed cell ultrastructure.',
    'Cell biology links structure, function, division and communication of cells.',
  ],
};