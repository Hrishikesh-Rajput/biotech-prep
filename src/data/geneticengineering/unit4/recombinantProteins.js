import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-recombinant-proteins",
  title: "Recombinant Therapeutic Proteins: Insulin, hGH, Factor VIII, Vaccine, tPA, EPO and Host Choice",
  summary: "How human proteins are made in microbes or cell lines for medicine.",
  what: "Recombinant proteins are made by putting a human gene into a host so that the host makes the protein in large amounts. Human insulin was the first, made by Genentech and Eli Lilly and approved in 1982 as Humulin; the A and B chains were first made separately in E. coli, then joined by disulphide bonds, and today proinsulin is made and cut. Human growth hormone from E. coli replaced pituitary extract, which carried a risk of Creutzfeldt-Jakob disease. Factor VIII (haemophilia A) and Factor IX (haemophilia B) are made in mammalian cells, which are safer than plasma-derived factors that can carry viruses. The hepatitis B vaccine is the surface antigen (HBsAg) made in yeast. Tissue plasminogen activator (tPA, alteplase) dissolves clots and erythropoietin (EPO) raises red cell count; both are glycoproteins made in Chinese hamster ovary (CHO) cells. The host is chosen by the protein. E. coli grows fast and cheaply and gives high yield but cannot glycosylate, may make the protein as insoluble inclusion bodies, and carries endotoxin. Yeast (Saccharomyces, Pichia) is eukaryotic, secretes protein and adds sugars, though of a high-mannose type. Mammalian cells such as CHO give correct folding and human-like glycosylation but are slow, costly and need careful sterility. The path from gene to product is: clone the cDNA, put it in an expression vector with a strong promoter, transform the host, screen for high producers, scale up in a fermenter or bioreactor, then purify by chromatography and check purity, activity and safety before formulation. Inclusion bodies are dissolved in urea or guanidine hydrochloride and refolded.",
  why: "Recombinant proteins give safe, unlimited and pure drugs and vaccines that once came from animal or human tissue.",
  history: [
    {"year":"1978","event":"Genentech scientists make human insulin chains in E. coli."},
    {"year":"1982","event":"Humulin, the first recombinant drug, is approved."},
    {"year":"1986","event":"Recombinant hepatitis B vaccine made in yeast is licensed."},
  ],
  now: "Monoclonal antibodies, enzymes, clotting factors and hormones made in CHO cells are major drugs, and improved forms with longer half-life are common.",
  how: [
    "Isolate the gene as cDNA from mRNA, because bacteria cannot splice introns.",
    "Insert it into an expression vector with a strong promoter, ribosome binding site and often a tag or signal sequence.",
    "Transform or transfect the host (E. coli, yeast or CHO cells) and select clones with high yield.",
    "Grow the cells in a fermenter or bioreactor under controlled temperature, pH and oxygen, and induce expression.",
    "Harvest, break the cells if needed, recover inclusion bodies, solubilise and refold the protein.",
    "Purify by chromatography (affinity, ion exchange, size exclusion), test for purity and activity, then formulate.",
  ],
  production: [
    {"title":"Insulin and growth hormone","text":"Humulin treats diabetes and recombinant hGH treats growth hormone deficiency, both made in E. coli."},
    {"title":"Blood products","text":"Factor VIII and IX treat haemophilia, tPA treats heart attack and stroke, and EPO treats anaemia in kidney failure, all made in mammalian cells."},
    {"title":"Vaccine","text":"HBsAg made in yeast self-assembles into particles and protects against hepatitis B without using blood-derived antigen."},
  ],
  keyPoints: [
    "E. coli: fast, cheap, high yield, no glycosylation, inclusion bodies, endotoxin; used for insulin and hGH.",
    "Yeast: eukaryote, secretes protein, hyperglycosylation; used for HBsAg vaccine.",
    "Mammalian (CHO): correct glycosylation and folding, costly; used for Factor VIII, tPA and EPO.",
    "Inclusion bodies are insoluble protein aggregates; dissolve in urea or guanidine HCl and refold.",
    "Use cDNA, not genomic DNA, for expression in bacteria.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 50, 10, 220, 40, "cDNA gene", '#3B82F6', "Coding sequence without introns.", "Reverse transcribe mRNA.", "Human insulin cDNA.", "Bacteria cannot splice introns."),
      node('n1', 50, 74, 220, 40, "Expression vector", '#EF4444', "Plasmid with strong promoter.", "Insert gene next to promoter such as lac or T7.", "pET vector.", "Promoter and RBS needed."),
      node('n2', 50, 138, 220, 40, "Host cell", '#F59E0B', "Makes the protein.", "E. coli, yeast or CHO by need.", "EPO in CHO cells.", "Match host to glycosylation need."),
      node('n3', 50, 202, 220, 40, "Fermenter", '#10B981', "Large scale growth.", "Control pH, oxygen and temperature, add inducer.", "Bioreactor tank.", "Scale-up step."),
      node('n4', 50, 266, 220, 40, "Downstream process", '#8B5CF6', "Recovery and purification.", "Lysis, refolding, chromatography, QC.", "Insulin purification.", "Often most costly step."),
      node('n5', 50, 330, 220, 40, "Final product", '#3B82F6', "Safe and active drug.", "Test purity, endotoxin and activity.", "Humulin vial.", "Regulatory approval required."),
    ],
    edges: [{ from: 'n0', to: 'n1' }, { from: 'n1', to: 'n2' }, { from: 'n2', to: 'n3' }, { from: 'n3', to: 'n4' }, { from: 'n4', to: 'n5' }],
    steps: [
      { title: "cDNA gene", text: "Coding sequence without introns. Reverse transcribe mRNA.", highlight: ['n0'] },
      { title: "Expression vector", text: "Plasmid with strong promoter. Insert gene next to promoter such as lac or T7.", highlight: ['n1'] },
      { title: "Host cell", text: "Makes the protein. E. coli, yeast or CHO by need.", highlight: ['n2'] },
      { title: "Fermenter", text: "Large scale growth. Control pH, oxygen and temperature, add inducer.", highlight: ['n3'] },
      { title: "Downstream process", text: "Recovery and purification. Lysis, refolding, chromatography, QC.", highlight: ['n4'] },
      { title: "Final product", text: "Safe and active drug. Test purity, endotoxin and activity.", highlight: ['n5'] },
    ],
  },
};
