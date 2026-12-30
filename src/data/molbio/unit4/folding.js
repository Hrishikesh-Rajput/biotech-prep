import { node } from '../../cellbiology/unit4/node';

export default {
  id: "mb-folding",
  title: "Protein Folding and Degradation",
  summary: "Reaching the right shape and recycling the rest.",
  what: "Protein folding is the process by which a polypeptide chain takes up its working three-dimensional shape. The amino acid sequence holds the information for this shape, but many proteins need helpers called chaperones. Damaged or unwanted proteins are broken down, mainly by proteasomes or lysosomes. Together these keep the protein population healthy.",
  why: "Misfolding is linked to disease and is a major problem in making recombinant proteins.",
  history: [
    {"year":"1961","event":"Anfinsen's experiments show that sequence can direct folding."},
    {"year":"1980s","event":"Chaperones are recognised."},
    {"year":"2004","event":"Ciechanover, Hershko and Rose receive the Nobel Prize for ubiquitin-mediated degradation."},
  ],
  now: "AI structure prediction and chaperone engineering are widely used.",
  how: [
    "Hydrophobic parts tend to bury themselves inside.",
    "Hsp70 and chaperonins assist folding.",
    "Faulty proteins are tagged with chains of ubiquitin.",
    "The proteasome unfolds and cuts tagged proteins.",
    "Lysosomes digest many membrane and long-lived proteins.",
  ],
  production: [
    {"title":"Refolding inclusion bodies","text":"Aggregated bacterial product is unfolded and refolded."},
    {"title":"Cancer drug","text":"Bortezomib blocks the proteasome."},
    {"title":"Enzyme stability","text":"Proteins are engineered to resist unfolding."},
  ],
  keyPoints: [
    "Prions are misfolded proteins that can spread their shape.",
    "Chaperones assist but do not supply the final shape information.",
    "Ubiquitin is a small tag protein.",
  ],
  diagram: {
    width: 320,
    height: 252,
    nodes: [
      node('n0', 50, 10, 220, 40, "New chain", '#3B82F6', "Unfolded polypeptide.", "Emerges from the ribosome.", "Any new protein.", "Primary structure."),
      node('n1', 50, 74, 220, 40, "Chaperones", '#EF4444', "Folding helpers.", "Shield sticky regions.", "Hsp70, GroEL.", "Use ATP."),
      node('n2', 50, 138, 220, 40, "Native protein", '#F59E0B', "Correct shape.", "Hydrogen bonds and other forces hold it.", "An active enzyme.", "Anfinsen principle."),
      node('n3', 50, 202, 220, 40, "Proteasome", '#10B981', "Disposal machine.", "Degrades ubiquitin-tagged proteins.", "Old cyclins.", "ATP dependent."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }],
    steps: [
      { title: "New chain", text: "Unfolded polypeptide. Emerges from the ribosome.", highlight: ['n0'] },
      { title: "Chaperones", text: "Folding helpers. Shield sticky regions.", highlight: ['n1'] },
      { title: "Native protein", text: "Correct shape. Hydrogen bonds and other forces hold it.", highlight: ['n2'] },
      { title: "Proteasome", text: "Disposal machine. Degrades ubiquitin-tagged proteins.", highlight: ['n3'] },
    ],
  },
};
