import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-cell-lines",
  title: "Primary Culture, Cell Lines (Finite and Continuous), HeLa, Vero, CHO, Characterisation",
  summary: "From fresh tissue to a stable cell line and how it is identified.",
  what: "A primary culture is the first culture made directly from animal tissue. It is started either by explant (tissue pieces attached to a surface from which cells migrate out) or by enzymatic disaggregation (trypsin or collagenase frees the cells). Cells from the first culture are mixed and have limited life. When a primary culture is subcultured for the first time it becomes a cell line; the number of times it has been subcultured is its passage number. A finite (normal) cell line divides a limited number of times and then senesces; for human fibroblasts this is about 50 doublings, called the Hayflick limit, and such cells show contact inhibition, anchorage dependence and a normal chromosome number (diploid). A continuous (immortal) cell line can divide indefinitely; it arises from tumour cells or by transformation, is often aneuploid, shows loss of contact inhibition, may grow in suspension and can form tumours in nude mice. Famous lines are HeLa (human cervical cancer cells from Henrietta Lacks, 1951), Vero (African green monkey kidney cells, 1962, used for virus and vaccine production) and CHO (Chinese hamster ovary, Puck 1957, the main host for recombinant proteins and antibodies). Characterisation proves that the line is what it is claimed to be: species and identity by DNA fingerprinting or STR profiling, isoenzyme analysis, karyotype (chromosome count), morphology, growth rate, cell markers and testing for mycoplasma and viruses.",
  why: "Knowing the type and identity of a cell line avoids false results and decides how it can be used.",
  history: [
    {"year":"1951","event":"George Gey establishes HeLa cells from Henrietta Lacks, the first human continuous line."},
    {"year":"1957","event":"Theodore Puck establishes the CHO line from the ovary of a Chinese hamster."},
    {"year":"1962","event":"Vero cells are isolated from the kidney of an African green monkey in Chiba, Japan."},
  ],
  now: "Cell line authentication by STR profiling is demanded by journals because many lines were found to be mixed up or contaminated.",
  how: [
    "Remove the tissue aseptically and wash it with a balanced salt solution.",
    "Chop it into pieces and attach them as explants, or digest with trypsin or collagenase.",
    "Plate the cells in medium with serum and incubate; the cells attach and grow as the primary culture.",
    "When the culture is confluent, subculture it; it is now a cell line with passage number 1.",
    "Finite cells slow down and stop after a limited number of doublings; transformed cells keep on growing as a continuous line.",
    "Characterise the line by karyotype, DNA profile, isoenzymes and mycoplasma tests, and freeze early passages.",
  ],
  production: [
    {"title":"HeLa cells","text":"Used in cancer research, virus growth and the first polio vaccine tests."},
    {"title":"Vero cells","text":"Used to grow polio, rabies and other viruses for vaccines; they do not make interferon."},
    {"title":"CHO cells","text":"Main host for recombinant antibodies, hormones and clotting factors."},
  ],
  keyPoints: [
    "Primary culture: made directly from tissue by explant or enzymatic disaggregation; finite life.",
    "Finite line: diploid, contact inhibited, anchorage dependent, about 50 doublings (Hayflick limit).",
    "Continuous line: immortal, often aneuploid, no contact inhibition, may form tumours.",
    "HeLa: human cervix cancer, 1951; Vero: African green monkey kidney, 1962; CHO: Chinese hamster ovary, 1957.",
    "Characterisation: karyotype, isoenzymes, DNA fingerprinting or STR, markers, mycoplasma test.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Primary culture", '#3B82F6', "Cells straight from tissue.", "Explant or trypsin or collagenase digestion.", "Mouse kidney cells.", "Limited life; mixed cells."),
      node('n1', 50, 74, 220, 40, "Passage", '#EF4444', "First and later subculture.", "Transfer to fresh vessels.", "P1, P2, P3 and so on.", "Passage number is recorded."),
      node('n2', 50, 138, 220, 40, "Finite cell line", '#F59E0B', "Limited doublings.", "About 50 for human fibroblasts, then senescence.", "WI-38 fibroblasts.", "Hayflick limit."),
      node('n3', 50, 202, 220, 40, "Transformation", '#10B981', "Change to an immortal cell.", "Virus, chemical or mutation gives indefinite growth.", "NIH 3T3, tumour cells.", "Often aneuploid."),
      node('n4', 50, 266, 220, 40, "Continuous cell line", '#8B5CF6', "Grows indefinitely.", "Loses contact inhibition.", "HeLa, Vero, CHO.", "Common in industry."),
      node('n5', 50, 330, 220, 40, "Characterisation", '#3B82F6', "Proves identity and purity.", "Karyotype, STR, isoenzymes, mycoplasma test.", "HeLa contaminated other lines.", "Do at each bank."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Primary culture", text: "Cells straight from tissue. Explant or trypsin or collagenase digestion.", highlight: ['n0'] },
      { title: "Passage", text: "First and later subculture. Transfer to fresh vessels.", highlight: ['n1'] },
      { title: "Finite cell line", text: "Limited doublings. About 50 for human fibroblasts, then senescence.", highlight: ['n2'] },
      { title: "Transformation", text: "Change to an immortal cell. Virus, chemical or mutation gives indefinite growth.", highlight: ['n3'] },
      { title: "Continuous cell line", text: "Grows indefinitely. Loses contact inhibition.", highlight: ['n4'] },
      { title: "Characterisation", text: "Proves identity and purity. Karyotype, STR, isoenzymes, mycoplasma test.", highlight: ['n5'] },
    ],
  },
};
