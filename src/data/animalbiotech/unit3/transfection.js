import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-transfection",
  title: "Transfection Methods: Calcium Phosphate, Lipofection, Electroporation and Viral Vectors",
  summary: "How foreign DNA is pushed into cultured animal cells.",
  what: "Transfection means introducing foreign nucleic acid (DNA or RNA) into cultured animal cells by non-viral means; when a virus carries the gene in, the word transduction is used. In transient transfection the DNA stays outside the chromosome, is expressed for a few days and is diluted as cells divide. In stable transfection the DNA integrates into the host genome, and cells are kept under a selection drug such as G418 (neomycin resistance, neo gene) or hygromycin so that only transfected clones survive. In the calcium phosphate method (Graham and van der Eb, 1973) DNA is mixed with calcium chloride and a phosphate buffer to form a fine DNA-calcium phosphate precipitate, which settles on the cells and is taken in by endocytosis; it is cheap but depends strongly on pH and particle size. Lipofection uses cationic lipids (for example DOTMA, Lipofectamine) that bind the negative DNA to form lipoplexes; these fuse with or are endocytosed by the cell membrane, and the method was introduced by Felgner in 1987. Electroporation gives cells a short high-voltage pulse that opens temporary pores in the membrane so DNA can enter; it works for hard-to-transfect cells but kills many cells and needs optimised voltage and pulse length. Viral vectors are the most efficient: retroviruses and lentiviruses integrate into the genome (retroviruses need dividing cells, lentiviruses also infect non-dividing cells), adenoviruses give strong but non-integrating expression, and adeno-associated virus (AAV) is small and safer. Reporter genes such as GFP, luciferase and lacZ are used to measure transfection efficiency.",
  why: "Gene transfer into cells is the first step for making recombinant proteins, studying gene function and building transgenic animals.",
  history: [
    {"year":"1973","event":"Graham and van der Eb develop the calcium phosphate method of DNA transfection."},
    {"year":"1982","event":"Neumann and colleagues show that electric pulses can introduce genes into mouse cells."},
    {"year":"1987","event":"Felgner and colleagues describe lipofection with a cationic lipid."},
  ],
  now: "Lipid nanoparticles, electroporation and lentiviral or AAV vectors are used routinely in research, gene therapy and mRNA medicines.",
  how: [
    "Grow cells to the right density, often 60 to 80 percent confluent, in healthy condition.",
    "Prepare the DNA complex: calcium phosphate precipitate, DNA-lipid lipoplex, or purified virus particles.",
    "Add the complex to the cells, or give an electric pulse in a cuvette (electroporation).",
    "Change the medium after several hours to reduce toxicity and let cells recover.",
    "Check expression after 24 to 72 hours using a reporter such as GFP (transient transfection).",
    "For stable lines add the selection drug (G418 or hygromycin), pick surviving colonies and expand them.",
  ],
  production: [
    {"title":"Recombinant protein cell lines","text":"CHO or HEK293 cells stably transfected with a gene make antibodies, hormones and clotting factors on a large scale."},
    {"title":"Gene function studies","text":"Reporter plasmids, siRNA and expression vectors are put into cells to see what a gene or promoter does."},
    {"title":"Gene therapy and vaccines","text":"Lentiviral vectors modify T cells for CAR-T therapy, AAV carries genes to the eye and liver, and lipid nanoparticles carry mRNA vaccines."},
  ],
  keyPoints: [
    "Transient transfection: DNA not integrated, expressed for days; stable transfection: integrated, kept by selection (G418, hygromycin).",
    "Calcium phosphate: DNA-CaPO4 precipitate taken in by endocytosis, cheap but pH-sensitive; lipofection: cationic lipid forms lipoplex.",
    "Electroporation: brief high-voltage pulse makes temporary pores; good for difficult cells but causes cell death.",
    "Viral vectors: retrovirus (dividing cells, integrates), lentivirus (also non-dividing), adenovirus (no integration), AAV (small, safe).",
    "Transfection is non-viral; transduction is gene transfer by a virus.",
  ],
  diagram: {
    width: 320,
    height: 200,
    nodes: [
      node('n0', 20, 20, 130, 60, "Calcium phosphate", '#3B82F6', "DNA-calcium phosphate precipitate sticks to cells.", "Mix DNA with CaCl2 and phosphate buffer, add drop by drop.", "Used with HEK293 cells.", "Needs correct pH; taken by endocytosis."),
      node('n1', 170, 20, 130, 60, "Lipofection", '#EF4444', "Cationic lipid wraps DNA into a lipoplex.", "Positive lipid binds negative DNA and fuses with the membrane.", "Lipofectamine, DOTMA.", "Felgner 1987; good for many cell lines."),
      node('n2', 20, 110, 130, 60, "Electroporation", '#F59E0B', "Electric pulse opens membrane pores.", "Cells and DNA in a cuvette get one short high-voltage pulse.", "Stem cells, lymphocytes.", "Efficient but kills many cells."),
      node('n3', 170, 110, 130, 60, "Viral vector", '#10B981', "Virus delivers the gene.", "Gene put in a disarmed virus that infects the cells.", "Lentivirus, AAV, adenovirus.", "Compare integration and cell type."),
    ],
    edges: [],
    steps: [
      { title: "Calcium phosphate", text: "DNA-calcium phosphate precipitate sticks to cells. Mix DNA with CaCl2 and phosphate buffer, add drop by drop.", highlight: ['n0'] },
      { title: "Lipofection", text: "Cationic lipid wraps DNA into a lipoplex. Positive lipid binds negative DNA and fuses with the membrane.", highlight: ['n1'] },
      { title: "Electroporation", text: "Electric pulse opens membrane pores. Cells and DNA in a cuvette get one short high-voltage pulse.", highlight: ['n2'] },
      { title: "Viral vector", text: "Virus delivers the gene. Gene put in a disarmed virus that infects the cells.", highlight: ['n3'] },
    ],
  },
};
