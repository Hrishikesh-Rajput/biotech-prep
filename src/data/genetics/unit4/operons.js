import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ge-operons",
  title: "The lac and trp Operons and Attenuation",
  summary: "How bacteria switch groups of genes on and off.",
  what: "An operon is a group of structural genes transcribed together from one promoter as one mRNA under a shared operator, as proposed by Jacob and Monod in 1961. The lac operon is inducible and normally OFF: lacI makes the repressor, which binds the operator, and the structural genes lacZ (beta-galactosidase), lacY (permease) and lacA (transacetylase) are made only when allolactose binds the repressor and releases it. It has two controls: negative control by the repressor responding to lactose, and positive control by cAMP-CAP responding to glucose. This gives four states: no lactose and glucose present is OFF; lactose with glucose gives very low expression (catabolite repression); lactose without glucose gives full expression; and no lactose with no glucose is OFF because the repressor stays on. The trp operon is repressible and normally ON: the end-product tryptophan acts as a co-repressor that activates the TrpR repressor, and attenuation by the leader peptide with its two Trp codons uses hairpins 1-2, 2-3 (antiterminator) and 3-4 (terminator) to stop transcription when tryptophan-tRNA is plentiful. Mutants show that lacI acts in trans while the operator lacOc acts only in cis.",
  why: "Operons are the classic model of gene regulation and the basis of IPTG-induced protein expression and blue-white screening.",
  history: [
    {"year":"1961","event":"Jacob and Monod propose the operon model for lactose metabolism."},
    {"year":"1965","event":"Jacob, Monod and Lwoff receive the Nobel Prize."},
    {"year":"1970s","event":"Charles Yanofsky discovers attenuation in the trp operon."},
  ],
  now: "The lac promoter with IPTG and the tac promoter drive recombinant protein production in E. coli, and operons inspire synthetic gene circuits.",
  how: [
    "lac state 1, no lactose and glucose present: repressor sits on operator O, so RNA polymerase is blocked and there is no transcription.",
    "lac state 2, lactose and glucose present: allolactose frees the repressor but cAMP is low and CAP cannot bind, so transcription is very low (catabolite repression, diauxic growth).",
    "lac state 3, lactose present and glucose absent: repressor is off and cAMP-CAP bends DNA and recruits RNA polymerase, giving full expression of lacZ, lacY and lacA.",
    "lac state 4, no lactose and no glucose: cAMP-CAP is bound but the repressor blocks the operator, so there is no transcription.",
    "trp repression: high tryptophan binds the aporepressor, the complex binds O and blocks transcription (about 70-fold control); low tryptophan leaves O free.",
    "trp attenuation: high Trp means the ribosome covers region 2 so 3-4 terminator forms and transcription stops; low Trp stalls the ribosome at region 1 so 2-3 antiterminator forms and trpE to trpA are transcribed (about 8 to 10-fold control).",
  ],
  production: [
    {"title":"Protein production","text":"IPTG, a non-metabolizable inducer, switches on cloned genes under the lac, tac or trc promoter."},
    {"title":"Blue-white screening","text":"lacZ with X-gal makes blue colonies; recombinants with a disrupted lacZ stay white."},
    {"title":"Gene circuits","text":"Reporter lacZ fusions and the operon logic are used to build synthetic toggle switches."},
  ],
  keyPoints: [
    "lac is inducible and catabolic: repressor on O unless allolactose is present; high expression needs lactose present AND glucose absent.",
    "Glucose lowers cAMP through the PTS (EIIA), so CAP cannot bind; inducer exclusion also blocks permease; this causes diauxic growth.",
    "lacI minus is constitutive; lacOc is constitutive only in cis; lacIs (super-repressor) is never induced; merodiploids show I acts in trans.",
    "trp is repressible and anabolic: Trp is co-repressor of TrpR; leader trpL of 162 nt codes a 14 aa peptide with two Trp codons.",
    "Attenuation works only in bacteria because transcription and translation are coupled; the his, leu and thr operons also use it.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Regulator lacI", '#3B82F6', "Gene for repressor.", "Makes tetramer that binds O.", "lacI minus is constitutive.", "Acts in trans."),
      node('n1', 170, 20, 130, 60, "Promoter and O", '#EF4444', "RNA polymerase site and operator.", "Repressor on O blocks polymerase.", "lacOc mutant.", "Acts in cis."),
      node('n2', 20, 110, 130, 60, "Structural genes", '#F59E0B', "lacZ, lacY, lacA.", "One polycistronic mRNA.", "Beta-gal, permease, transacetylase.", "Z splits lactose."),
      node('n3', 170, 110, 130, 60, "Inducer", '#10B981', "Allolactose or IPTG.", "Binds repressor; it leaves O.", "IPTG is gratuitous.", "X-gal gives blue."),
      node('n4', 20, 200, 130, 60, "CAP and cAMP", '#8B5CF6', "Positive control.", "cAMP-CAP binds upstream of promoter.", "High when glucose is absent.", "Catabolite repression."),
      node('n5', 170, 200, 130, 60, "trp attenuation", '#3B82F6', "Leader regions 1 to 4.", "Ribosome position picks 3-4 or 2-3.", "High Trp: terminator.", "Low Trp: antiterminator."),
    ],
    edges: [],
    steps: [
      { title: "Regulator lacI", text: "Gene for repressor. Makes tetramer that binds O.", highlight: ['n0'] },
      { title: "Promoter and O", text: "RNA polymerase site and operator. Repressor on O blocks polymerase.", highlight: ['n1'] },
      { title: "Structural genes", text: "lacZ, lacY, lacA. One polycistronic mRNA.", highlight: ['n2'] },
      { title: "Inducer", text: "Allolactose or IPTG. Binds repressor; it leaves O.", highlight: ['n3'] },
      { title: "CAP and cAMP", text: "Positive control. cAMP-CAP binds upstream of promoter.", highlight: ['n4'] },
      { title: "trp attenuation", text: "Leader regions 1 to 4. Ribosome position picks 3-4 or 2-3.", highlight: ['n5'] },
    ],
  },
};
