import { node } from '../../cellbiology/unit4/node';

export default {
  id: "ab-cloning-nuclear-transfer",
  title: "Cloning by Nuclear Transfer: Dolly the Sheep and the Limits of Cloning",
  summary: "How a body-cell nucleus is reprogrammed in an egg to make a genetic copy.",
  what: "A clone is an individual that is genetically identical to its parent. Embryo splitting makes identical twins from an early embryo, but somatic cell nuclear transfer (SCNT) makes a copy of an existing adult. In SCNT a mature egg (oocyte) is collected and its own nucleus, which holds the metaphase II spindle and chromosomes, is removed with a micropipette (enucleation). A donor somatic cell is placed beside the egg and fused to it by a short electric pulse, or its nucleus is injected. A second pulse or a chemical activates the egg, which then divides in culture to a blastocyst; the embryo is transferred to a surrogate mother. Briggs and King cloned frogs in 1952 and Gurdon made Xenopus tadpoles from gut cell nuclei in 1962. Dolly was born on 5 July 1996 at the Roslin Institute (Wilmut, Campbell and colleagues): the nucleus came from a mammary gland cell of a six-year-old Finn Dorset ewe, the egg from a Scottish Blackface ewe; of 277 reconstructed embryos only one live lamb resulted. The donor cells were starved (serum starvation) to bring them to G0 so their nucleus matched the egg cycle. The report in Nature in 1997 showed that a differentiated adult nucleus can be reprogrammed. Dolly developed lung disease and arthritis and was euthanised in 2003 at about six years. Limits of cloning: very low efficiency (a few percent of embryos), abnormal placenta and large offspring syndrome, incomplete epigenetic reprogramming, early death or ageing questions, and mitochondria that come from the egg, so the clone is not perfectly identical. Reproductive cloning makes a whole animal while therapeutic cloning makes ES cells; the latter is mainly ethical debate for humans, and human reproductive cloning is banned in many countries.",
  why: "Cloning copies elite animals, makes identical transgenic herds and proved that adult cell nuclei can be reprogrammed.",
  history: [
    {"year":"1962","event":"John Gurdon produces tadpoles from nuclei of Xenopus gut cells."},
    {"year":"1996","event":"Dolly the sheep, the first mammal cloned from an adult cell, is born at the Roslin Institute."},
    {"year":"2009","event":"Samrupa, a cloned buffalo calf, is born at NDRI Karnal in India."},
  ],
  now: "Cloning is used to copy champion cattle, horses and pets, and to multiply gene-edited animals; efficiency is still low.",
  how: [
    "Collect mature oocytes and remove their nucleus (enucleation) with a micropipette.",
    "Take a donor somatic cell, such as a mammary or fibroblast cell, kept in G0 by serum starvation.",
    "Place the donor cell next to the egg and fuse them with an electric pulse.",
    "Activate the egg with a second pulse or a chemical so that it begins to divide.",
    "Culture the embryo to the blastocyst stage and transfer it to a synchronised surrogate mother.",
    "Birth of a clone; Dolly needed 277 reconstructed embryos for one live lamb.",
  ],
  production: [
    {"title":"Elite livestock","text":"Cloned cattle and buffalo copy bulls or cows with very high milk or breeding value."},
    {"title":"Transgenic and gene-edited herds","text":"Gene changes made in cultured cells are copied into animals by SCNT, as with Polly the sheep that made human factor IX."},
    {"title":"Endangered species and research","text":"Cloning is tried for rare species, and SCNT-made ES cells are studied for therapeutic cloning."},
  ],
  keyPoints: [
    "SCNT: enucleated oocyte plus donor somatic nucleus, electric fusion, activation, blastocyst, surrogate.",
    "Dolly: Finn Dorset mammary cell, Scottish Blackface egg, born 1996 at Roslin; 1 live lamb from 277 embryos.",
    "Serum starvation brings donor cells to G0 so the nucleus can be reprogrammed.",
    "Limits: low success, large offspring syndrome, epigenetic faults, mitochondrial DNA from the egg.",
    "Reproductive cloning gives an animal; therapeutic cloning gives ES cells.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Oocyte", '#3B82F6', "Mature egg at metaphase II.", "Collected from ovaries or donors.", "Sheep or cattle oocyte.", "Provides cytoplasm and mitochondria."),
      node('n1', 50, 74, 220, 40, "Enucleation", '#EF4444', "Egg nucleus is removed.", "Micropipette sucks out spindle and chromosomes.", "Egg left with cytoplasm only.", "Stage of removing the genome."),
      node('n2', 50, 138, 220, 40, "Donor cell", '#F59E0B', "Somatic cell supplies the nucleus.", "Cell grown in culture, starved into G0.", "Mammary cell for Dolly.", "G0 is a favourite detail."),
      node('n3', 50, 202, 220, 40, "Fusion and activation", '#10B981', "Cell joins the egg and the egg is started.", "Electric pulse fuses; pulse or chemical activates.", "Reconstructed embryo.", "Electrofusion is the Dolly method."),
      node('n4', 50, 266, 220, 40, "Embryo culture", '#8B5CF6', "Embryo grows to blastocyst.", "Cultured for several days, then selected.", "Healthy blastocyst.", "Shows reprogramming worked."),
      node('n5', 50, 330, 220, 40, "Surrogate birth", '#3B82F6', "Embryo develops in a mother.", "Transfer to a synchronised recipient.", "Dolly born to a Blackface ewe.", "Clone resembles donor, not surrogate."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Oocyte", text: "Mature egg at metaphase II. Collected from ovaries or donors.", highlight: ['n0'] },
      { title: "Enucleation", text: "Egg nucleus is removed. Micropipette sucks out spindle and chromosomes.", highlight: ['n1'] },
      { title: "Donor cell", text: "Somatic cell supplies the nucleus. Cell grown in culture, starved into G0.", highlight: ['n2'] },
      { title: "Fusion and activation", text: "Cell joins the egg and the egg is started. Electric pulse fuses; pulse or chemical activates.", highlight: ['n3'] },
      { title: "Embryo culture", text: "Embryo grows to blastocyst. Cultured for several days, then selected.", highlight: ['n4'] },
      { title: "Surrogate birth", text: "Embryo develops in a mother. Transfer to a synchronised recipient.", highlight: ['n5'] },
    ],
  },
};
