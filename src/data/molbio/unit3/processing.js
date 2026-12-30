import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-rna-processing",
  title: "Capping, Polyadenylation and Splicing",
  summary: "Finishing the message.",
  what: "RNA processing is the set of changes that turn a primary transcript into a mature, working RNA. A eukaryotic pre-mRNA receives a modified guanine cap at the 5' end and a tail of adenines at the 3' end. Introns are cut out and exons are joined in splicing. These steps happen largely while the RNA is still being transcribed.",
  why: "Many inherited diseases come from splicing mistakes, and mRNA medicines need a proper cap and tail.",
  history: [
    {"year":"1975","event":"The 5' cap structure is reported."},
    {"year":"1977","event":"Split genes are discovered."},
    {"year":"1979","event":"Small nuclear RNPs are linked to splicing."},
  ],
  now: "Antisense drugs can redirect splicing, as in spinal muscular atrophy treatment.",
  how: [
    "The 7-methylguanosine cap is joined by a 5' to 5' triphosphate link.",
    "The transcript is cleaved after the AAUAAA signal.",
    "Poly-A polymerase adds adenines without a template.",
    "The spliceosome recognises GU at the start and AG at the end of most introns.",
    "The intron leaves as a looped lariat.",
  ],
  production: [
    {"title":"mRNA vaccines","text":"Cap and tail improve stability and translation."},
    {"title":"cDNA libraries","text":"Oligo-dT primers catch poly-A tails."},
    {"title":"Splice therapy","text":"Nusinersen changes splicing of SMN2."},
  ],
  keyPoints: [
    "Cap protects and helps ribosome binding.",
    "snRNPs U1, U2, U4, U5 and U6 form the spliceosome.",
    "Most histone mRNAs lack a poly-A tail.",
  ],
  diagram: {
    width: 320,
    height: 188,
    nodes: [
      node('n0', 50, 10, 220, 40, "Capping", '#3B82F6', "A cap is added to the 5' end.", "Enzymes attach and methylate guanosine.", "Happens early in transcription.", "m7G cap."),
      node('n1', 50, 74, 220, 40, "Splicing", '#EF4444', "Introns are removed.", "Two transesterification reactions.", "GU ... AG.", "Lariat at branch point A."),
      node('n2', 50, 138, 220, 40, "Tailing", '#F59E0B', "A poly-A tail is added.", "Cleavage then adenine addition.", "About 200 A in mammals.", "Signal AAUAAA."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }],
    steps: [
      { title: "Capping", text: "A cap is added to the 5' end. Enzymes attach and methylate guanosine.", highlight: ['n0'] },
      { title: "Splicing", text: "Introns are removed. Two transesterification reactions.", highlight: ['n1'] },
      { title: "Tailing", text: "A poly-A tail is added. Cleavage then adenine addition.", highlight: ['n2'] },
    ],
  },
};
