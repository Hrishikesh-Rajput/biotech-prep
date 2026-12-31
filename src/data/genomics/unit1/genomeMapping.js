import { node } from '../../cellbiology/unit4/node';

export default {
  id: "gp-genome-mapping",
  title: "Genome Mapping: Genetic, Physical, RFLP, STS and FISH",
  summary: "How genes and markers are placed on chromosomes, by recombination (genetic maps) or by actual DNA distance (physical maps).",
  what: "A genome map shows the order and spacing of landmarks (genes or markers) along a chromosome. A genetic (linkage) map is built from crosses or pedigrees: the more often two loci are separated by recombination, the farther apart they are, and distance is given in centimorgans, where 1 cM equals 1 percent recombination (about 1 Mb of DNA on average in humans); the first genetic map was made by Sturtevant in 1913 for the Drosophila X chromosome, and linkage is accepted when the LOD score is 3 or more (odds of 1000 to 1). Genetic maps need polymorphic markers: RFLPs (restriction fragment length polymorphisms, where a mutation creates or removes a restriction site so fragment sizes differ in a Southern blot), microsatellites or SSRs (variable repeat number, PCR-typed) and SNPs. Genetic maps have low resolution (about 1 Mb) because recombination is not even along chromosomes. Physical maps measure distance in base pairs and include the cytogenetic map (banding patterns of stained chromosomes), restriction maps, clone contig maps (overlapping YAC, BAC or cosmid clones, ordered by fingerprinting) and STS maps. An STS (sequence tagged site) is a short unique DNA sequence of about 200 to 500 bp that can be detected by PCR, so a clone that gives a PCR product contains that STS and overlapping clones sharing STSs can be ordered; ESTs and microsatellites can serve as STSs (Olson and colleagues, 1989). Radiation hybrid mapping breaks chromosomes with X-rays and the closer two markers are the more often they stay together in a hybrid cell. FISH (fluorescence in situ hybridisation) hybridises a fluorescent probe to chromosomes on a slide so the probe appears as a spot at its cytogenetic band; resolution is about 1 Mb on metaphase chromosomes and much finer on interphase nuclei or stretched DNA fibres. Genetic and physical maps are combined by markers that appear on both, and dense maps were the scaffolding for the Human Genome Project.",
  why: "Maps let researchers locate disease genes (positional cloning) and order the clones that are sequenced to build a genome.",
  history: [
    {"year":"1913","event":"A. Sturtevant makes the first genetic linkage map from Drosophila recombination data."},
    {"year":"1980","event":"Botstein, White, Skolnick and Davis propose RFLPs as markers for a human genetic map."},
    {"year":"1989","event":"Olson, Hood, Cantor and Botstein propose STSs as common landmarks for physical maps."},
  ],
  now: "Dense SNP maps, optical maps and long-read assemblies have replaced older maps, but linkage and FISH are still used to check assemblies and locate disease loci.",
  how: [
    "Genetic map: cross or study pedigrees, score marker genotypes, count recombinants, and convert recombination frequency to cM.",
    "Worked example: if 12 of 200 offspring are recombinant, recombination frequency = 12 / 200 x 100 = 6 percent, so the loci are about 6 cM apart.",
    "RFLP typing: cut DNA with a restriction enzyme, run a gel, Southern blot and probe; band patterns show alleles.",
    "STS or clone-contig mapping: make a clone library, find STSs by PCR in each clone, and order clones by shared STSs.",
    "FISH: denature chromosomes on a slide, add a labelled probe, wash, and view spots under a fluorescence microscope.",
  ],
  production: [
    {"title":"Disease gene hunting","text":"Linking a disease to a marker with LOD of 3 or more narrows the gene to a region that can be cloned (positional cloning), as done for cystic fibrosis."},
    {"title":"Clinical cytogenetics","text":"FISH detects deletions, translocations and extra copies, such as BCR-ABL in chronic myeloid leukaemia or trisomy 21."},
    {"title":"Breeding","text":"Markers linked to useful traits allow marker-assisted selection in crops and livestock."},
  ],
  keyPoints: [
    "1 cM equals 1 percent recombination, about 1 Mb in humans; genetic maps have lower resolution than physical maps.",
    "LOD score of 3 or more shows linkage (odds 1000 to 1).",
    "RFLP depends on gain or loss of a restriction site; STS is a unique PCR-detectable sequence of about 200 to 500 bp.",
    "Physical maps in order of resolution: cytogenetic, restriction or contig, sequence.",
    "FISH uses fluorescent probes on chromosomes; resolution about 1 Mb on metaphase chromosomes.",
  ],
  diagram: {
    width: 320,
    height: 290,
    nodes: [
      node('n0', 20, 20, 130, 60, "Genetic map", '#3B82F6', "Order of markers from recombination frequency.", "Crosses or pedigrees; 1 cM equals 1 percent.", "Sturtevant 1913, Drosophila X.", "Units are cM; low resolution."),
      node('n1', 170, 20, 130, 60, "Cytogenetic map", '#EF4444', "Banding pattern of stained chromosomes.", "Giemsa bands; probes placed by FISH.", "Gene at 7q31.2 (CFTR).", "Read band names: arm, region, band."),
      node('n2', 20, 110, 130, 60, "RFLP", '#F59E0B', "Variation in restriction fragment size between individuals.", "Cut, gel, Southern blot, probe.", "Used as markers in early human maps.", "Say site gain or loss gives different fragments."),
      node('n3', 170, 110, 130, 60, "STS", '#10B981', "Unique short sequence of 200 to 500 bp detected by PCR.", "Primers amplify only clones that carry it.", "Order BAC clones by shared STSs.", "Common landmark between maps."),
      node('n4', 20, 200, 130, 60, "Clone contig map", '#8B5CF6', "Overlapping BAC or YAC clones in order.", "Fingerprint and STS content mapping.", "Used in the public Human Genome Project.", "Clone-by-clone needs this map first."),
      node('n5', 170, 200, 130, 60, "FISH", '#3B82F6', "Fluorescent probe hybridised to chromosomes.", "Denature, hybridise, wash, view.", "BCR-ABL fusion in leukaemia.", "Resolution about 1 Mb on metaphase chromosomes."),
    ],
    edges: [],
    steps: [
      { title: "Genetic map", text: "Order of markers from recombination frequency. Crosses or pedigrees; 1 cM equals 1 percent.", highlight: ['n0'] },
      { title: "Cytogenetic map", text: "Banding pattern of stained chromosomes. Giemsa bands; probes placed by FISH.", highlight: ['n1'] },
      { title: "RFLP", text: "Variation in restriction fragment size between individuals. Cut, gel, Southern blot, probe.", highlight: ['n2'] },
      { title: "STS", text: "Unique short sequence of 200 to 500 bp detected by PCR. Primers amplify only clones that carry it.", highlight: ['n3'] },
      { title: "Clone contig map", text: "Overlapping BAC or YAC clones in order. Fingerprint and STS content mapping.", highlight: ['n4'] },
      { title: "FISH", text: "Fluorescent probe hybridised to chromosomes. Denature, hybridise, wash, view.", highlight: ['n5'] },
    ],
  },
};
