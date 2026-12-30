import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-transgenic-animals",
  title: "Transgenic Animals: Microinjection, ES Cells, Knockout Mice, Pharming and Cloning",
  summary: "How genes are added or removed in animals and what the animals are used for.",
  what: "A transgenic animal has foreign DNA stably integrated in its genome, including its germ cells, so it passes the gene to offspring. The classic method is pronuclear microinjection: DNA is injected into the male pronucleus of a fertilised egg, the embryo is transferred to a pseudopregnant foster mother, and pups are screened by PCR or Southern blot. Integration is random, the copy number varies and only a small percentage of animals carry the gene. In 1982 Palmiter and Brinster made giant mice by injecting the rat growth hormone gene fused to a metallothionein promoter. The second method uses embryonic stem (ES) cells taken from the inner cell mass of a blastocyst. The DNA is targeted to a chosen gene by homologous recombination, and cells are selected with a positive marker (neo, resistance to G418) and a negative marker (HSV-tk, killed by ganciclovir), so only correctly targeted cells survive. These cells are injected into a host blastocyst, giving chimeric mice; breeding chimeras gives germline transmission and, after crossing, homozygous knockout mice in which one gene is switched off. The Cre-lox system allows a conditional knockout in a chosen tissue. Transgenic farm animals can make human proteins in milk (molecular pharming), for example sheep with alpha-1-antitrypsin and goats with antithrombin. Cloning by somatic cell nuclear transfer (SCNT) made Dolly the sheep: the nucleus of an adult mammary cell was put into an egg whose own nucleus was removed, the egg was stimulated to divide and the embryo was placed in a surrogate mother.",
  why: "Transgenic animals model human disease, test gene function and make drugs, and cloning shows that an adult nucleus can be reprogrammed.",
  history: [
    {"year":"1982","event":"Palmiter and Brinster produce giant mice carrying a rat growth hormone gene."},
    {"year":"1996","event":"Dolly the sheep, the first mammal cloned from an adult cell, is born at the Roslin Institute (announced 1997)."},
    {"year":"2007","event":"Capecchi, Evans and Smithies win the Nobel Prize for gene targeting in mice."},
  ],
  now: "Mouse models, pig organs for xenotransplantation and animals that make drugs in milk are in use, and CRISPR now makes editing animals faster.",
  how: [
    "Microinjection: collect fertilised eggs and inject the gene construct into the male pronucleus.",
    "Transfer the embryos into a pseudopregnant foster mother and screen the pups for the transgene.",
    "ES cell method: transfect ES cells with a targeting vector so homologous recombination replaces the target gene, then select with neo and tk.",
    "Inject the selected ES cells into a blastocyst, implant it, and get chimeric pups.",
    "Breed chimeras for germline transmission and then cross heterozygotes to get homozygous knockout mice.",
    "SCNT cloning: remove the egg nucleus, fuse a donor body cell, stimulate division, and implant the embryo in a surrogate.",
  ],
  production: [
    {"title":"Disease models","text":"Knockout and transgenic mice model cystic fibrosis, cancer (oncomouse) and diabetes for drug testing."},
    {"title":"Pharming","text":"Transgenic sheep make alpha-1-antitrypsin in milk, and transgenic goats make human antithrombin (ATryn), a product approved in Europe in 2006."},
    {"title":"Cloning","text":"SCNT is used to clone elite livestock and to study reprogramming; transgenic clones can be made from one engineered cell line."},
  ],
  keyPoints: [
    "Microinjection: male pronucleus, random integration, low efficiency, founder animals screened by PCR or Southern blot.",
    "ES cells: inner cell mass of blastocyst, homologous recombination, neo (G418) positive and tk (ganciclovir) negative selection.",
    "Knockout mouse: gene inactivated; chimera then germline transmission then homozygous line; Cre-lox for conditional knockout.",
    "Molecular pharming: human protein in milk of sheep, goats or cows under a milk promoter such as beta-lactoglobulin.",
    "Dolly: SCNT from an adult mammary cell, born 1996, demonstrates nuclear reprogramming.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "Construct", '#3B82F6', "Gene plus promoter.", "Clone gene with milk or tissue promoter.", "GH gene with metallothionein promoter.", "Promoter decides where it is expressed."),
      node('n1', 50, 74, 220, 40, "Microinjection", '#EF4444', "Direct DNA delivery.", "Inject into the male pronucleus of the egg.", "Giant mouse experiment.", "Random integration."),
      node('n2', 50, 138, 220, 40, "ES cell targeting", '#F59E0B', "Precise gene change.", "Homologous recombination then neo and tk selection.", "Knockout of one gene.", "Learn both markers."),
      node('n3', 50, 202, 220, 40, "Chimera and breeding", '#10B981', "Make germline animal.", "Inject ES cells into blastocyst, breed.", "Black and white chimeric mouse.", "Chimera is not yet homozygous."),
      node('n4', 50, 266, 220, 40, "Foster mother", '#8B5CF6', "Embryo develops.", "Embryos go to a pseudopregnant female.", "Founder pups born.", "Needed for all methods."),
      node('n5', 50, 330, 220, 40, "Nuclear transfer", '#3B82F6', "Cloning in brief.", "Donor nucleus into enucleated egg and stimulate.", "Dolly the sheep.", "Differs from transgenesis."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "Construct", text: "Gene plus promoter. Clone gene with milk or tissue promoter.", highlight: ['n0'] },
      { title: "Microinjection", text: "Direct DNA delivery. Inject into the male pronucleus of the egg.", highlight: ['n1'] },
      { title: "ES cell targeting", text: "Precise gene change. Homologous recombination then neo and tk selection.", highlight: ['n2'] },
      { title: "Chimera and breeding", text: "Make germline animal. Inject ES cells into blastocyst, breed.", highlight: ['n3'] },
      { title: "Foster mother", text: "Embryo develops. Embryos go to a pseudopregnant female.", highlight: ['n4'] },
      { title: "Nuclear transfer", text: "Cloning in brief. Donor nucleus into enucleated egg and stimulate.", highlight: ['n5'] },
    ],
  },
};
