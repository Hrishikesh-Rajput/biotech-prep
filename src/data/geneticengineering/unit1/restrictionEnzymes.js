import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-restriction-enzymes",
  title: "Restriction Enzymes",
  summary: "Molecular scissors that cut DNA at specific sequences.",
  what: "Restriction enzymes (restriction endonucleases) are bacterial enzymes that cut double-stranded DNA at or near a short specific sequence called the recognition site. Bacteria use them as a defence against invading phage DNA, while their own DNA is protected by methylation at the same sites (restriction-modification system). There are three main types. Type I enzymes need ATP, Mg2+ and S-adenosylmethionine and cut DNA at a random distance from the site. Type III enzymes need ATP and cut about 25 to 27 bp away from the site. Type II enzymes need only Mg2+ and cut inside or very close to the site, so they are the ones used in cloning. Most Type II sites are palindromes: the sequence reads the same 5' to 3' on both strands, as in GAATTC. Some enzymes make staggered cuts that leave sticky (cohesive) ends, 5' overhangs (EcoRI) or 3' overhangs (PstI). Others cut straight across and leave blunt ends (SmaI, EcoRV). Names come from the source organism: EcoRI = Escherichia (E) coli (co) strain RY13 (R), first enzyme (I). Isoschizomers recognise the same site (SmaI and XmaI), and under poor conditions an enzyme may show star activity and cut at similar but wrong sites.",
  why: "They let us cut DNA at exact places and rejoin pieces, which is the basis of gene cloning.",
  history: [
    {"year":"1962","event":"Werner Arber proposes that bacteria have enzymes that restrict phage DNA."},
    {"year":"1970","event":"Hamilton Smith isolates HindII, the first Type II enzyme shown to cut at a specific sequence."},
    {"year":"1978","event":"Arber, Smith and Daniel Nathans share the Nobel Prize for restriction enzymes."},
  ],
  now: "Hundreds of enzymes are sold, and engineered high-fidelity versions reduce star activity.",
  how: [
    "Choose an enzyme whose site flanks the gene and is absent inside it.",
    "Mix DNA, enzyme and the buffer supplied with it (contains Mg2+); incubate, usually at 37 °C for 1 hour.",
    "Stop the reaction by heat (65 °C for many enzymes) or by adding EDTA.",
    "Run the product on an agarose gel and read the fragment sizes against a ladder.",
    "Frequency rule: a site of n bases occurs about once in 4^n bp, so a 4-cutter every 256 bp and a 6-cutter every 4096 bp.",
    "Worked example: a 6.0 kb circular plasmid has one EcoRI site at position 1.0 kb and one BamHI site at 3.5 kb. A circular DNA with n cuts gives n fragments, so EcoRI plus BamHI gives 2 fragments of 2.5 kb and 3.5 kb. The same cuts on a linear 6.0 kb DNA give n + 1 = 3 fragments.",
  ],
  production: [
    {"title":"Gene cloning","text":"Cut vector and insert with the same enzyme so their sticky ends pair."},
    {"title":"RFLP and mapping","text":"Different fragment patterns reveal genetic differences between people."},
    {"title":"Diagnosis","text":"Loss of a site by a mutation, as in sickle cell anaemia with MstII, shows up on a gel."},
  ],
  keyPoints: [
    "Type II enzymes need only Mg2+ and cut within or near a palindromic site of 4 to 8 bp.",
    "EcoRI cuts G^AATTC and leaves 5' AATT overhangs; PstI (CTGCA^G) leaves 3' overhangs; SmaI (CCC^GGG) leaves blunt ends.",
    "Isoschizomers recognise the same site; neoschizomers recognise the same site but cut at a different place.",
    "Star activity appears with excess enzyme, more than 5 percent glycerol, low salt, high pH or Mn2+ in place of Mg2+.",
    "A site of n bases is expected once in 4^n bp.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Type I", '#3B82F6', "Needs ATP, Mg2+ and SAM.", "Cuts at a random distance from its site.", "EcoKI.", "Not used in cloning."),
      node('n1', 170, 20, 130, 60, "Type II", '#EF4444', "Needs only Mg2+.", "Cuts inside or next to a palindrome.", "EcoRI, HindIII, BamHI.", "Used in cloning."),
      node('n2', 20, 110, 130, 60, "Type III", '#F59E0B', "Needs ATP and Mg2+.", "Cuts 25 to 27 bp from the site.", "EcoP15I.", "Rarely used."),
      node('n3', 170, 110, 130, 60, "Sticky end", '#10B981', "Staggered cut.", "Overhang pairs by hydrogen bonds.", "EcoRI G^AATTC.", "Easy to ligate."),
      node('n4', 20, 200, 130, 60, "Blunt end", '#8B5CF6', "Straight cut.", "No overhang.", "SmaI CCC^GGG, EcoRV.", "Needs more ligase."),
      node('n5', 170, 200, 130, 60, "Isoschizomer", '#3B82F6', "Same site.", "May differ in methylation sensitivity.", "HpaII and MspI (CCGG).", "Different cut or effect."),
    ],
    edges: [],
    steps: [
      { title: "Type I", text: "Needs ATP, Mg2+ and SAM. Cuts at a random distance from its site.", highlight: ['n0'] },
      { title: "Type II", text: "Needs only Mg2+. Cuts inside or next to a palindrome.", highlight: ['n1'] },
      { title: "Type III", text: "Needs ATP and Mg2+. Cuts 25 to 27 bp from the site.", highlight: ['n2'] },
      { title: "Sticky end", text: "Staggered cut. Overhang pairs by hydrogen bonds.", highlight: ['n3'] },
      { title: "Blunt end", text: "Straight cut. No overhang.", highlight: ['n4'] },
      { title: "Isoschizomer", text: "Same site. May differ in methylation sensitivity.", highlight: ['n5'] },
    ],
  },
};
