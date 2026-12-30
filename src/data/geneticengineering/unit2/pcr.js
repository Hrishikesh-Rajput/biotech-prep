import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-pcr",
  title: "Polymerase Chain Reaction and Its Variants",
  summary: "Copying a chosen DNA region millions of times in a tube.",
  what: "PCR is an in vitro method that amplifies a chosen DNA segment exponentially using a heat-stable DNA polymerase, two primers and nucleotides. The reaction has three steps repeated for 25 to 35 cycles: denaturation at about 94 to 95 °C to melt the double strand, annealing at about 50 to 65 °C so primers bind, and extension at 72 °C where the polymerase adds nucleotides. Taq polymerase from Thermus aquaticus works best at about 72 °C, adds roughly 1 kb per minute and has no proofreading, so Pfu or other proofreading enzymes are used when accuracy matters. In ideal conditions the number of copies is 2^n after n cycles, so 30 cycles gives about 1 x 10^9 copies from one template. Primers are about 18 to 25 nucleotides long with 40 to 60 percent GC, and a simple estimate is Tm = 2(A+T) + 4(G+C); the annealing temperature is set a few degrees below the lower Tm. Reverse transcription PCR (RT-PCR) first makes cDNA from RNA. Quantitative PCR (qPCR or real-time PCR) measures fluorescence in each cycle and gives the Ct, the cycle where signal crosses a threshold; a lower Ct means more starting template. Nested PCR uses a second set of primers inside the first product for extra specificity, multiplex PCR uses several primer pairs in one tube, and inverse PCR amplifies unknown DNA beside a known sequence by cutting and self-ligating the DNA into a circle and using outward-facing primers.",
  why: "PCR gives usable amounts of DNA from a tiny sample within a few hours.",
  history: [
    {"year":"1983","event":"Kary Mullis conceives the PCR idea."},
    {"year":"1985","event":"Saiki and co-workers publish the first PCR method, using Klenow fragment."},
    {"year":"1988","event":"Taq polymerase replaces Klenow, so the enzyme is not destroyed at each cycle; Mullis shares the 1993 Nobel Prize in Chemistry."},
  ],
  now: "Real-time PCR and digital PCR are used for diagnosis, including testing for viruses.",
  how: [
    "Mix template DNA, two primers, dNTPs, Taq polymerase, buffer and Mg2+ in a thermocycler.",
    "Denature at 94 to 95 °C, which melts the double strand into single strands.",
    "Anneal at about 50 to 65 °C so that each primer binds its complementary site; set it about 5 °C below Tm.",
    "Extend at 72 °C; Taq builds new strands from the 3' end of each primer.",
    "Repeat 25 to 35 times. Copies = 2^n; example: 30 cycles give 2^30 = about 1.07 x 10^9 copies of the target from one starting copy.",
    "Check the product by agarose gel; in qPCR read Ct, and compare samples using fold change = 2^-(delta delta Ct). Example: delta delta Ct of -3 means 2^3 = 8 fold increase.",
  ],
  production: [
    {"title":"Diagnosis","text":"PCR detects pathogens such as HIV, TB and viruses, and genetic mutations."},
    {"title":"Forensics","text":"Tiny DNA samples are amplified for profiling."},
    {"title":"Cloning","text":"PCR products with primer-added restriction sites are cloned directly."},
  ],
  keyPoints: [
    "Cycle steps: denature about 94 °C, anneal 50 to 65 °C, extend 72 °C.",
    "Taq has 5' to 3' polymerase and no 3' to 5' proofreading activity.",
    "Copies = 2^n; the first cycles give product longer than target, so exponential target begins from cycle 3.",
    "Low Ct means a lot of starting template in qPCR.",
    "RT-PCR starts from RNA; nested uses two rounds; multiplex uses many primer pairs; inverse PCR finds flanking DNA.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Denaturation", '#3B82F6', "Heat separates strands.", "About 94 to 95 °C for 30 seconds.", "Template becomes single stranded.", "Needs heat-stable enzyme."),
      node('n1', 50, 74, 220, 40, "Annealing", '#EF4444', "Primers bind.", "50 to 65 °C, below Tm.", "Forward and reverse primers.", "Too low gives non-specific bands."),
      node('n2', 50, 138, 220, 40, "Extension", '#F59E0B', "Polymerase copies.", "72 °C, about 1 kb per minute.", "Taq adds dNTPs.", "New strand starts at primer 3' end."),
      node('n3', 50, 202, 220, 40, "Cycle again", '#10B981', "Copies double.", "25 to 35 cycles.", "2^30 = about 1 x 10^9.", "Use the formula 2^n."),
      node('n4', 50, 266, 220, 40, "RT-PCR and qPCR", '#8B5CF6', "RNA detection and measuring.", "Reverse transcribe, then watch fluorescence.", "Ct and a standard curve.", "Lower Ct, more template."),
      node('n5', 50, 330, 220, 40, "Nested, multiplex, inverse", '#3B82F6', "Special forms.", "Extra primer sets or circularising.", "Inverse PCR reads flanking DNA.", "Name the use of each."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Denaturation", text: "Heat separates strands. About 94 to 95 °C for 30 seconds.", highlight: ['n0'] },
      { title: "Annealing", text: "Primers bind. 50 to 65 °C, below Tm.", highlight: ['n1'] },
      { title: "Extension", text: "Polymerase copies. 72 °C, about 1 kb per minute.", highlight: ['n2'] },
      { title: "Cycle again", text: "Copies double. 25 to 35 cycles.", highlight: ['n3'] },
      { title: "RT-PCR and qPCR", text: "RNA detection and measuring. Reverse transcribe, then watch fluorescence.", highlight: ['n4'] },
      { title: "Nested, multiplex, inverse", text: "Special forms. Extra primer sets or circularising.", highlight: ['n5'] },
    ],
  },
};
