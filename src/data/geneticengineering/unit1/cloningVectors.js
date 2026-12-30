import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gx-cloning-vectors",
  title: "Cloning Vectors",
  summary: "Carriers that replicate a foreign DNA fragment inside a host.",
  what: "A cloning vector is a DNA molecule that can replicate in a host and carry a foreign DNA insert. A good vector has an origin of replication (ori), a selectable marker, and a multiple cloning site (MCS) with unique restriction sites. Plasmids are small circular DNAs. pBR322 (4361 bp) has ampicillin and tetracycline resistance genes; inserting DNA into BamHI or SalI in the tet gene inactivates tetracycline resistance (insertional inactivation). pUC19 (2686 bp) has ampR, a high copy number (about 500 per cell) and an MCS inside lacZ-alpha, so recombinants give white colonies and non-recombinants give blue colonies on X-gal and IPTG. Phage lambda (48.5 kb) carries inserts of about 9 to 23 kb in replacement vectors and the DNA is packaged in vitro. Cosmids combine a plasmid with lambda cos sites and take 35 to 45 kb. BACs (based on the F plasmid) carry 100 to 300 kb, and YACs (with centromere, telomeres and ARS) carry hundreds of kb up to about 1 Mb or more. Shuttle vectors have two origins and replicate in two hosts, such as E. coli and yeast. M13 phage vectors give single-stranded DNA for sequencing.",
  why: "The size of the insert and the host decide which vector will work.",
  history: [
    {"year":"1973","event":"Cohen and Boyer clone DNA in E. coli using plasmid pSC101."},
    {"year":"1977","event":"Bolivar and Rodriguez construct pBR322."},
    {"year":"1987","event":"David Burke, Maynard Olson and colleagues develop YACs."},
  ],
  now: "BACs were used for the Human Genome Project and plasmids remain the daily tools.",
  how: [
    "Choose the vector by insert size and host: plasmid for small, lambda or cosmid for medium, BAC or YAC for large.",
    "Cut vector and insert with compatible enzymes and ligate.",
    "Introduce the product into the host and select with the vector marker.",
    "Screen for recombinants by insertional inactivation or blue-white selection.",
    "Worked example: a 6 kb insert cut with EcoRI is ligated into the EcoRI site of pUC19 (2686 bp). The recombinant is 2686 + 6000 = 8686 bp.",
  ],
  production: [
    {"title":"Gene cloning","text":"Plasmids carry single genes for study or expression."},
    {"title":"Genomic libraries","text":"Lambda, cosmid, BAC and YAC vectors hold large fragments of a genome."},
    {"title":"Sequencing","text":"M13 and phagemids give single-stranded template."},
  ],
  keyPoints: [
    "pBR322 is 4361 bp with ampR and tetR; pUC19 is 2686 bp with ampR and lacZ-alpha.",
    "Blue colony = no insert; white colony = insert in lacZ-alpha (X-gal plus IPTG).",
    "Capacity: plasmid up to about 10 kb; lambda about 9 to 23 kb; cosmid 35 to 45 kb; BAC 100 to 300 kb; YAC up to about 1 Mb or more.",
    "YAC elements: centromere (CEN), two telomeres (TEL), ARS and a selectable marker such as TRP1 or URA3.",
    "Shuttle vectors have origins for two different hosts.",
  ],
  diagram: {
    width: 320,
    height: 380,
    nodes: [
      node('n0', 20, 20, 130, 60, "Plasmid pBR322", '#3B82F6', "4361 bp, ampR, tetR.", "Insert at BamHI or SalI kills tetR.", "Early cloning.", "Insertional inactivation."),
      node('n1', 170, 20, 130, 60, "Plasmid pUC19", '#EF4444', "2686 bp, high copy.", "MCS in lacZ-alpha.", "Blue-white screening.", "Needs X-gal and IPTG."),
      node('n2', 20, 110, 130, 60, "Phage lambda", '#F59E0B', "48.5 kb phage.", "In vitro packaging.", "Inserts 9 to 23 kb.", "Replacement vector."),
      node('n3', 170, 110, 130, 60, "Cosmid", '#10B981', "Plasmid with cos.", "Packaged then circularises.", "35 to 45 kb.", "Genomic libraries."),
      node('n4', 20, 200, 130, 60, "BAC", '#8B5CF6', "F plasmid based.", "Stable in E. coli.", "100 to 300 kb.", "Human genome project."),
      node('n5', 170, 200, 130, 60, "YAC", '#3B82F6', "Yeast artificial chromosome.", "CEN, TEL, ARS.", "Up to 1 Mb or more.", "Can be unstable."),
      node('n6', 20, 290, 130, 60, "Shuttle vector", '#EF4444', "Two origins.", "Replicates in two hosts.", "E. coli and yeast.", "Easy to make in E. coli."),
    ],
    edges: [],
    steps: [
      { title: "Plasmid pBR322", text: "4361 bp, ampR, tetR. Insert at BamHI or SalI kills tetR.", highlight: ['n0'] },
      { title: "Plasmid pUC19", text: "2686 bp, high copy. MCS in lacZ-alpha.", highlight: ['n1'] },
      { title: "Phage lambda", text: "48.5 kb phage. In vitro packaging.", highlight: ['n2'] },
      { title: "Cosmid", text: "Plasmid with cos. Packaged then circularises.", highlight: ['n3'] },
      { title: "BAC", text: "F plasmid based. Stable in E. coli.", highlight: ['n4'] },
      { title: "YAC", text: "Yeast artificial chromosome. CEN, TEL, ARS.", highlight: ['n5'] },
      { title: "Shuttle vector", text: "Two origins. Replicates in two hosts.", highlight: ['n6'] },
    ],
  },
};
