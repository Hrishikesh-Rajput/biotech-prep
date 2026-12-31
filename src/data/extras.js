import { subjectExtras as geneticsExtras } from './genetics';
import { subjectExtras as biochemistryExtras } from './biochemistry';
import { subjectExtras as immunologyExtras } from './immunology';
import { subjectExtras as genengExtras } from './geneticengineering';
import { subjectExtras as bioprocessExtras } from './bioprocess';
import { subjectExtras as enzymeExtras } from './enzyme';
import { subjectExtras as plantExtras } from './plantbiotech';
import { subjectExtras as animalExtras } from './animalbiotech';
import { subjectExtras as envExtras } from './environmentalbiotech';
import { subjectExtras as industrialExtras } from './industrialbiotech';
import { subjectExtras as bioinfoExtras } from './bioinformatics';
import { subjectExtras as genomicsExtras } from './genomics';

const baseExtras = {
  'cb-cell-theory': {
    tips: [
      'Know the three classic statements of cell theory and who proposed each.',
      'Viruses are the standard exception to cell theory, because they are non-cellular.',
      'Hooke named cells in 1665 but saw dead cork cell walls. Leeuwenhoek saw living cells in 1674.',
    ],
    mnemonics: [
      { text: 'Hooke Looked, Leeuwenhoek Lived, Schleiden-Schwann Said "all are cells", Virchow Verified "cells come from cells".', meaning: 'Order of the key discoverers.' },
    ],
  },
  'cb-prok-euk': {
    tips: [
      'Mitochondria and chloroplasts have 70S ribosomes and circular DNA, which supports the endosymbiotic theory. This is a frequent question.',
      'Archaea are prokaryotes but are not bacteria. They form a separate domain.',
      'Eukaryotic cytoplasmic ribosomes are 80S; prokaryotic ribosomes are 70S.',
    ],
    mnemonics: [
      { text: 'PRO-karyote = "before a nucleus". EU-karyote = "true nucleus".', meaning: 'Both names come from Greek (karyon = nucleus).' },
    ],
  },
  'cb-plant-animal': {
    tips: [
      'Learn the plant-only list: cell wall, chloroplasts, large central vacuole, plasmodesmata.',
      'Centrioles are absent in higher (flowering) plants, not in all plants.',
      'Cytokinesis differs: plant cells form a cell plate; animal cells form a cleavage furrow.',
    ],
    mnemonics: [
      { text: 'Plants have 3 extras: W-C-V (Wall, Chloroplast, Vacuole).', meaning: 'Main plant-only structures.' },
      { text: 'Starch for Plants, Glycogen for Gut animals.', meaning: 'Storage carbohydrates.' },
    ],
  },
  'cb-components': {
    tips: [
      'Trace the secretory route in order: nucleus (mRNA) to rough ER to Golgi to vesicle to plasma membrane.',
      'Rough ER is rough because of ribosomes attached to it. Smooth ER makes lipids and detoxifies.',
    ],
    mnemonics: [
      { text: 'Nucleus = control Room, Ribosome = protein Rebuilder, Mitochondria = Power plant, Golgi = Post office.', meaning: 'One-line job for each organelle.' },
    ],
  },
  'cb-size-shape': {
    tips: [
      'For a sphere, surface area to volume ratio = 3/r, so it falls as the cell gets bigger.',
      'Remember sizes in order: virus (nm) < bacterium (1-5 um) < typical eukaryotic cell (10-100 um).',
    ],
    mnemonics: [
      { text: 'Bigger cell, Smaller surface-to-volume ratio.', meaning: 'Why cells stay small.' },
    ],
  },
  'cb-history-scope': {
    tips: [
      'Learn the years: 1665 Hooke, 1674 Leeuwenhoek, 1838 Schleiden, 1839 Schwann, 1855 Virchow, 1931 electron microscope.',
      'Textbooks differ slightly on some dates. Use the ones in your university textbook.',
    ],
    mnemonics: [
      { text: 'Hooke Looked, Leeuwenhoek Lived, Schleiden-Schwann Said, Virchow Verified.', meaning: 'Order of the key discoverers.' },
    ],
  },
  'cb-membrane': {
    tips: [
      'Name the model, the authors and the year: fluid mosaic, Singer and Nicolson, 1972.',
      'Membrane thickness differs between textbooks (about 7 to 10 nm). Use your university textbook value.',
      'Cholesterol is a fluidity buffer. Plant membranes have related sterols and little cholesterol.',
    ],
    mnemonics: [
      { text: 'Heads love water, Tails hate it.', meaning: 'Why phospholipids form a bilayer.' },
    ],
  },
  'cb-wall-ecm': {
    tips: [
      'Match wall to organism: plant = cellulose, bacteria = peptidoglycan, fungi = chitin. Archaea lack true peptidoglycan.',
      'Gram-positive bacteria have a thick peptidoglycan layer; Gram-negative have a thin one plus an outer membrane.',
    ],
    mnemonics: [
      { text: 'Please Be Friendly: Plant cellulose, Bacteria peptidoglycan, Fungi chitin.', meaning: 'Wall material by organism.' },
    ],
  },
  'cb-nucleus': {
    tips: [
      'The nucleolus has no membrane. This is a common true or false question.',
      'Euchromatin is lightly stained and active; heterochromatin is darkly stained and mostly inactive.',
    ],
    mnemonics: [
      { text: 'EU is "open for use", HETERO is "held back".', meaning: 'Euchromatin and heterochromatin.' },
    ],
  },
  'cb-mito-chloro': {
    tips: [
      'Compare them in a table: membranes, DNA, ribosomes, site of reactions, proton gradient direction.',
      'In mitochondria protons are pumped into the intermembrane space; in chloroplasts into the thylakoid lumen.',
      'ATP yield per glucose is given as about 30 to 32 in newer books and 36 to 38 in older ones.',
    ],
    mnemonics: [
      { text: 'Grana Get light, Stroma Stores sugar.', meaning: 'Light reactions in grana, sugar made in the stroma.' },
    ],
  },
  'cb-er': {
    tips: [
      'Cells that secrete much protein have plentiful rough ER; liver and steroid-making cells have plentiful smooth ER.',
      'N-linked glycosylation starts in the ER; O-linked glycosylation happens mainly in the Golgi.',
    ],
    mnemonics: [
      { text: 'Rough makes pRoteins, Smooth makes Steroids.', meaning: 'Main jobs of the two types of ER.' },
    ],
  },
  'cb-golgi': {
    tips: [
      'Remember the direction: ER, cis, medial, trans, destination.',
      'I-cell disease: lysosomal enzymes are not tagged with mannose 6-phosphate and are secreted instead.',
    ],
    mnemonics: [
      { text: 'cis = close to ER, trans = towards the exit.', meaning: 'The two faces of the Golgi.' },
    ],
  },
  'cb-lyso-perox': {
    tips: [
      'Lysosomes are sometimes called "suicide bags", but most programmed cell death (apoptosis) is carried out by caspases.',
      'Peroxisomes are not made by budding from the Golgi.',
    ],
    mnemonics: [
      { text: 'LYSosome LYSes; PEROXisome handles PEROXide.', meaning: 'The name tells the job.' },
    ],
  },
  'cb-ribosomes': {
    tips: [
      'Know which subunit each antibiotic targets.',
      '16S rRNA belongs to bacteria and archaea; 18S rRNA belongs to eukaryotes.',
    ],
    mnemonics: [
      { text: 'Odd for bacteria: 30, 50, 70. Even for eukaryotes: 40, 60, 80.', meaning: 'Read as tens: 3, 5, 7 are odd and 4, 6, 8 are even.' },
    ],
  },
  'cb-cytoskeleton': {
    tips: [
      'Arrange by diameter: actin, intermediate filament, microtubule.',
      'Cilia and flagella have 9 + 2; centrioles and basal bodies have 9 triplets and no central pair.',
    ],
    mnemonics: [
      { text: 'AIM from thin to thick: Actin, Intermediate, Microtubule.', meaning: 'Order of filament diameters.' },
    ],
  },
  'cb-fluid-mosaic': {
    tips: [
      'Quote the year and both authors: Singer and Nicolson, 1972.',
      'Cholesterol has opposite effects at high and low temperature. Say both.',
    ],
    mnemonics: [
      { text: 'Fluid for movement, Mosaic for the pattern.', meaning: 'What each word means.' },
    ],
  },
  'cb-passive': {
    tips: [
      'Both kinds of diffusion are passive; only one needs a protein.',
      'A saturation curve points to a carrier.',
    ],
    mnemonics: [
      { text: 'Passive is Pay nothing.', meaning: 'No ATP is spent.' },
    ],
  },
  'cb-active': {
    tips: [
      'Always state the ratio 3:2 and the ATP.',
      'Secondary active transport uses ATP only indirectly.',
    ],
    mnemonics: [
      { text: '3 Na out, 2 K in: "salty banana" - sodium (salt) out, potassium (banana) in.', meaning: 'Direction of the pump.' },
    ],
  },
  'cb-osmosis': {
    tips: [
      'Water moves towards the higher solute concentration.',
      'In water potential terms, water moves from higher to lower water potential.',
    ],
    mnemonics: [
      { text: 'HypO makes the cell like an O.', meaning: 'Hypotonic solution makes cells swell.' },
    ],
  },
  'cb-endo-exo': {
    tips: [
      'Endo = into, Exo = out of.',
      'Do not call bulk transport passive.',
    ],
    mnemonics: [
      { text: 'ENdo ENters, EXo EXits.', meaning: 'Direction of each process.' },
    ],
  },
  'cb-signalling': {
    tips: [
      'A common question asks you to tell paracrine from endocrine by distance.',
      'Some molecules act in more than one mode.',
    ],
    mnemonics: [
      { text: 'Auto = self, Para = beside, Endo = through blood.', meaning: 'Signalling types.' },
    ],
  },
  'cb-receptors': {
    tips: [
      'GPCRs have seven transmembrane helices.',
      'Water-soluble ligands usually use surface receptors.',
    ],
    mnemonics: [
      { text: 'Really Good Actors Can Perform: Receptor, G protein, Adenylyl cyclase, cAMP, PKA.', meaning: 'Order of the cAMP pathway.' },
    ],
  },
  'cb-junctions': {
    tips: [
      'Match each junction with its protein and filament.',
      'Plasmodesmata are the plant counterpart often compared with gap junctions.',
    ],
    mnemonics: [
      { text: 'Tight seals, Desmosomes hold, Gaps talk.', meaning: 'Job of each junction.' },
    ],
  },
  'cb-cycle': {
    tips: [
      'Do not list M phase as part of interphase.',
      'Quote durations as approximate.',
    ],
    mnemonics: [
      { text: 'Go Sally Go! Make (children).', meaning: 'G1, S, G2, M in order.' },
    ],
  },
  'cb-phases': {
    tips: [
      'State DNA content and chromosome number separately.',
      'A human cell has 46 chromosomes in both G1 and G2.',
    ],
    mnemonics: [
      { text: 'S for Synthesis; G for Gap.', meaning: 'What the letters mean.' },
    ],
  },
  'cb-checkpoints': {
    tips: [
      'Write the cyclin and its CDK together.',
      'Books differ on which CDK pairs with cyclin A in G2; both CDK2 and CDK1 are involved.',
    ],
    mnemonics: [
      { text: 'D, E, A, B: cyclins in order of appearance.', meaning: 'D then E then A then B.' },
    ],
  },
  'cb-mitosis': {
    tips: [
      'Draw with 2n = 4 to keep diagrams quick and clear.',
      'Mention prometaphase if your textbook includes it.',
    ],
    mnemonics: [
      { text: 'PMAT.', meaning: 'Prophase, Metaphase, Anaphase, Telophase.' },
    ],
  },
  'cb-meiosis': {
    tips: [
      'Homologues separate in anaphase I, chromatids in anaphase II.',
      'Chiasmata are seen clearly in diplotene.',
    ],
    mnemonics: [
      { text: 'Lazy Zebras Play During Day.', meaning: 'Leptotene, Zygotene, Pachytene, Diplotene, Diakinesis.' },
    ],
  },
  'cb-mit-mei': {
    tips: [
      'Give at least five differences for five marks.',
    ],
    mnemonics: [
      { text: 'MiTosis = Two cells; MEiosis makes Eggs (and sperm).', meaning: 'Which makes what.' },
    ],
  },
  'cb-apoptosis': {
    tips: [
      'Use the words shrinkage, blebbing and apoptotic bodies.',
      'Initiators: caspase-8 and 9. Executioners: 3 and 7.',
    ],
    mnemonics: [
      { text: '8 for Extrinsic, 9 for Intrinsic.', meaning: 'Initiator caspases.' },
    ],
  },
  'cb-cancer': {
    tips: [
      'Say gain of function for oncogenes and loss of function for suppressors.',
      'Not every tumour is cancer: benign tumours do not spread.',
    ],
    mnemonics: [
      { text: 'Oncogene = accelerator stuck; suppressor = brake broken.', meaning: 'The two kinds of change.' },
    ],
  },
  'cb-replication': {
    tips: [
      'Always label 5\' and 3\' ends.',
      'Say RNA primer, not DNA primer, for replication in cells.',
    ],
    mnemonics: [
      { text: 'Helicase, Primase, Polymerase, Ligase: "Hi, Please Pass the Ladle".', meaning: 'Order of the enzymes.' },
    ],
  },
  'cb-expression': {
    tips: [
      'Transcription and translation use different "start" signals: promoter and start codon.',
      'Bacteria do not splice most genes.',
    ],
    mnemonics: [
      { text: 'TransCRIPtion makes a sCRIPt; transLATion changes LAnguage.', meaning: 'Which is which.' },
    ],
  },
  'cb-sorting': {
    tips: [
      'State whether import is co- or post-translational.',
    ],
    mnemonics: [
      { text: 'Signal is the postal address.', meaning: 'Role of targeting sequences.' },
    ],
  },
  'cb-trafficking': {
    tips: [
      'Do not mix up COPI and COPII directions.',
    ],
    mnemonics: [
      { text: 'COP two goes To, COP one comes back.', meaning: 'ER and Golgi traffic.' },
    ],
  },
  'cb-respiration': {
    tips: [
      'Write which ATP total your university follows.',
      'Count per glucose, not per pyruvate.',
    ],
    mnemonics: [
      { text: 'Citrate Is Krebs\' Starting Substrate For Making Oxaloacetate.', meaning: 'Citrate, Isocitrate, Ketoglutarate, Succinyl CoA, Succinate, Fumarate, Malate, Oxaloacetate.' },
    ],
  },
  'cb-photosynthesis': {
    tips: [
      'Oxygen comes from water.',
      'Calvin cycle is often miscalled the dark reaction.',
    ],
    mnemonics: [
      { text: 'Light in the Thylakoid, Sugar in the Stroma.', meaning: 'Where each stage occurs.' },
    ],
  },
  'cb-stem': {
    tips: [
      'Give an example for every potency level.',
    ],
    mnemonics: [
      { text: 'Toti = total, Pluri = plenty, Multi = many.', meaning: 'Potency levels.' },
    ],
  },
  'cb-applications': {
    tips: [
      'Give a named product and host for each application.',
    ],
    mnemonics: [
      { text: 'Up grows, Down purifies.', meaning: 'Upstream and downstream.' },
    ],
  },
  'cb-culture': {
    tips: [
      'Mention aseptic technique in every culture answer.',
    ],
    mnemonics: [
      { text: '37, 5 and 7.4.', meaning: 'Temperature, % CO2 and pH.' },
    ],
  },
  'mb-history': {
    tips: [
      "Define molecular biology in one line, then give its scope.",
    ],
    mnemonics: [
      {"text":"DNA makes RNA makes Protein.","meaning":"The three molecules in order."},
    ],
  },
  'mb-genetic-material': {
    tips: [
      "State the organism and the conclusion for each experiment.",
    ],
    mnemonics: [
      {"text":"Griffith Guessed, Avery Affirmed, Hershey confirmed.","meaning":"Order of the experiments."},
    ],
  },
  'mb-dna-structure': {
    tips: [
      "Draw the strands antiparallel and label 5' and 3' ends.",
    ],
    mnemonics: [
      {"text":"Apple Tree, Car in Garage.","meaning":"A pairs T, C pairs G."},
    ],
  },
  'mb-rna': {
    tips: [
      "Give structure and function for each type.",
    ],
    mnemonics: [
      {"text":"M carries, T transfers, R builds.","meaning":"The three main RNAs."},
    ],
  },
  'mb-denaturation': {
    tips: [
      "Draw the sigmoid melting curve and mark Tm.",
    ],
    mnemonics: [
      {"text":"GC: Gets Hotter.","meaning":"More G-C raises Tm."},
    ],
  },
  'mb-genome': {
    tips: [
      "Compare prokaryote and eukaryote genomes in a table.",
    ],
    mnemonics: [
      {"text":"Pro is compact, Eu has extras.","meaning":"Introns and repeats."},
    ],
  },
  'mb-replication-models': {
    tips: [
      "Draw the band positions for each generation.",
    ],
    mnemonics: [
      {"text":"Semi means half old, half new.","meaning":"The accepted model."},
    ],
  },
  'mb-replication-enzymes': {
    tips: [
      "Write each enzyme with its E. coli gene name if your course asks.",
    ],
    mnemonics: [
      {"text":"Hi Sam, Please Pass the Ladle.","meaning":"Helicase, SSB, Primase, Polymerase, Ligase."},
    ],
  },
  'mb-prok-replication': {
    tips: [
      "Draw the theta structure with two forks.",
    ],
    mnemonics: [
      {"text":"I Eat Toast.","meaning":"Initiation, Elongation, Termination."},
    ],
  },
  'mb-euk-replication': {
    tips: [
      "Explain why circular chromosomes have no end problem.",
    ],
    mnemonics: [
      {"text":"Telomeres are shoelace tips.","meaning":"They protect chromosome ends."},
    ],
  },
  'mb-mutations': {
    tips: [
      "Give one example for each mutation type.",
    ],
    mnemonics: [
      {"text":"Silent says nothing, Missense swaps, Nonsense stops.","meaning":"Effects of substitutions."},
    ],
  },
  'mb-repair': {
    tips: [
      "Match each disease to its faulty pathway.",
    ],
    mnemonics: [
      {"text":"Direct, Excise, Mismatch, Break.","meaning":"Four repair routes."},
    ],
  },
  'mb-recombination': {
    tips: [
      "Distinguish homologous, site-specific and transposition.",
    ],
    mnemonics: [
      {"text":"McClintock: maize that moves.","meaning":"Who found jumping genes."},
    ],
  },
  'mb-rna-polymerase': {
    tips: [
      "Draw the promoter with positions marked.",
    ],
    mnemonics: [
      {"text":"TATA at Ten.","meaning":"The -10 box."},
    ],
  },
  'mb-prok-transcription': {
    tips: [
      "Draw both terminator types.",
    ],
    mnemonics: [
      {"text":"Hairpin and U: we are through.","meaning":"Intrinsic termination."},
    ],
  },
  'mb-euk-transcription': {
    tips: [
      "Make a table of polymerase, product and location.",
    ],
    mnemonics: [
      {"text":"1, 2, 3: R, M, T.","meaning":"Pol I rRNA, II mRNA, III tRNA."},
    ],
  },
  'mb-rna-processing': {
    tips: [
      "Draw pre-mRNA and mature mRNA side by side.",
    ],
    mnemonics: [
      {"text":"Cap, Cut, Tail: Introns out, Exons exit.","meaning":"What happens and where they go."},
    ],
  },
  'mb-alt-splicing': {
    tips: [
      "Use apoB as the editing example.",
    ],
    mnemonics: [
      {"text":"Same book, different editions.","meaning":"Isoforms from one gene."},
    ],
  },
  'mb-transcription-inhibitors': {
    tips: [
      "Give target and use for each inhibitor.",
    ],
    mnemonics: [
      {"text":"RIFampicin: RNA Initiation Fails.","meaning":"It stops RNA synthesis early."},
    ],
  },
  'mb-genetic-code': {
    tips: [
      "List the properties of the code with one line each.",
    ],
    mnemonics: [
      {"text":"U Are Away, U Are Gone, U Go Away.","meaning":"UAA, UAG, UGA stop."},
    ],
  },
  'mb-trna': {
    tips: [
      "Draw the cloverleaf and label every arm.",
    ],
    mnemonics: [
      {"text":"Activate, then Attach.","meaning":"The two steps of charging."},
    ],
  },
  'mb-ribosome-translation': {
    tips: [
      "Draw the three sites in order with the mRNA direction.",
    ],
    mnemonics: [
      {"text":"APE: Arrive, Peptide, Exit.","meaning":"What each site does."},
    ],
  },
  'mb-translation-steps': {
    tips: [
      "Write the factors for bacteria if your syllabus asks.",
    ],
    mnemonics: [
      {"text":"Start, Stretch, Stop.","meaning":"Three stages."},
    ],
  },
  'mb-ptm': {
    tips: [
      "Give a protein example for every modification.",
    ],
    mnemonics: [
      {"text":"PGCD: Please Give Cells Direction.","meaning":"Phosphate, Glycan, Cleavage, Disulphide."},
    ],
  },
  'mb-folding': {
    tips: [
      "Link misfolding to a named disease.",
    ],
    mnemonics: [
      {"text":"Ubiquitin is the kiss of death.","meaning":"Tag for destruction."},
    ],
  },
  'mb-translation-inhibitors': {
    tips: [
      "Make a table of drug, subunit and step.",
    ],
    mnemonics: [
      {"text":"Buy AT 30, CEll at 50.","meaning":"Aminoglycosides and Tetracycline on 30S; Chloramphenicol and Erythromycin on 50S."},
    ],
  },
  'mb-lac-operon': {
    tips: [
      "Show all four glucose and lactose conditions.",
    ],
    mnemonics: [
      {"text":"Lactose in, repressor off; Glucose out, CAP on.","meaning":"Conditions for high expression."},
    ],
  },
  'mb-trp-operon': {
    tips: [
      "Compare lac and trp in a table.",
    ],
    mnemonics: [
      {"text":"Lac is induced, Trp is repressed.","meaning":"The key contrast."},
    ],
  },
  'mb-euk-regulation': {
    tips: [
      "Organise the answer by level of control.",
    ],
    mnemonics: [
      {"text":"Acetyl Activates, Methyl often Mutes.","meaning":"Common effects of marks."},
    ],
  },
  'mb-rnai': {
    tips: [
      "Contrast siRNA and miRNA.",
    ],
    mnemonics: [
      {"text":"Dicer dices, RISC risks the message.","meaning":"Order of action."},
    ],
  },
  'mb-gel-blotting': {
    tips: [
      "Draw the flow and name the probe for each blot.",
    ],
    mnemonics: [
      {"text":"SNoW DRoP.","meaning":"Southern-DNA, Northern-RNA, Western-Protein."},
    ],
  },
  'mb-sequencing': {
    tips: [
      "Explain why ddNTP stops the chain.",
    ],
    mnemonics: [
      {"text":"Dideoxy: Dead end.","meaning":"No further addition."},
    ],
  },
  'mb-recombinant': {
    tips: [
      "Draw the cloning steps with a plasmid map.",
    ],
    mnemonics: [
      {"text":"Cut, Paste, Deliver, Select.","meaning":"Steps of cloning."},
    ],
  },
  'mc-history': {
    tips: [
      "Write names with years and contributions.",
    ],
    mnemonics: [
      {"text":"Look, Prove, Treat.","meaning":"Leeuwenhoek saw, Pasteur and Koch proved, Fleming helped treat."},
    ],
  },
  'mc-koch': {
    tips: [
      "Always add two limitations.",
    ],
    mnemonics: [
      {"text":"Find, Grow, Give, Get.","meaning":"The four postulates."},
    ],
  },
  'mc-classification': {
    tips: [
      "Compare the three domains in a table.",
    ],
    mnemonics: [
      {"text":"BAE.","meaning":"Bacteria, Archaea, Eukarya."},
    ],
  },
  'mc-microscopy': {
    tips: [
      "Define resolution and magnification separately.",
    ],
    mnemonics: [
      {"text":"Magnify makes big, Resolve makes clear.","meaning":"The key difference."},
    ],
  },
  'mc-staining': {
    tips: [
      "Write the four reagents in order with colours.",
    ],
    mnemonics: [
      {"text":"Come In And Stain.","meaning":"Crystal violet, Iodine, Alcohol, Safranin."},
    ],
  },
  'mc-bacterial-structure': {
    tips: [
      "Draw and label a generalised bacterium.",
    ],
    mnemonics: [
      {"text":"Can We Move? No Flag.","meaning":"Capsule, Wall, Membrane, Nucleoid, Flagellum."},
    ],
  },
  'mc-nutrition': {
    tips: [
      "Make the two-by-two table.",
    ],
    mnemonics: [
      {"text":"Photo is light, Hetero is others.","meaning":"Read the names in parts."},
    ],
  },
  'mc-media': {
    tips: [
      "Give one example for each media type.",
    ],
    mnemonics: [
      {"text":"Selective stops, Differential shows.","meaning":"The two ideas."},
    ],
  },
  'mc-sterilization': {
    tips: [
      "Give temperature, pressure and time for autoclaving.",
    ],
    mnemonics: [
      {"text":"121, 15, 15.","meaning":"Degrees, psi, minutes."},
    ],
  },
  'mc-pure-culture': {
    tips: [
      "Draw the quadrant streak pattern.",
    ],
    mnemonics: [
      {"text":"Streak, Spread, Pour.","meaning":"Three plating methods."},
    ],
  },
  'mc-growth-curve': {
    tips: [
      "Draw and label all four phases.",
    ],
    mnemonics: [
      {"text":"Lazy Lions Sleep Daily.","meaning":"Lag, Log, Stationary, Death."},
    ],
  },
  'mc-measure-growth': {
    tips: [
      "Practise one CFU calculation.",
    ],
    mnemonics: [
      {"text":"Count, Colony, Cloud, Weight.","meaning":"Four ways."},
    ],
  },
  'mc-growth-factors': {
    tips: [
      "Define the three cardinal temperatures.",
    ],
    mnemonics: [
      {"text":"Cold Psychos, Middle Mesos, Hot Thermos.","meaning":"Temperature groups."},
    ],
  },
  'mc-virus-structure': {
    tips: [
      "Draw a phage and an enveloped virus.",
    ],
    mnemonics: [
      {"text":"Genome Covered Everywhere Snugly.","meaning":"Genome, Capsid, Envelope, Spikes."},
    ],
  },
  'mc-phage': {
    tips: [
      "Draw both cycles side by side.",
    ],
    mnemonics: [
      {"text":"A Phage Bursts Another Cell Later.","meaning":"Attach, Penetrate, Biosynthesis, Assembly, Cell Lysis."},
    ],
  },
  'mc-prions': {
    tips: [
      "Contrast virus, viroid and prion.",
    ],
    mnemonics: [
      {"text":"Viroid is RNA, Prion is Protein.","meaning":"What each is made of."},
    ],
  },
  'mc-fungi': {
    tips: [
      "Give useful and harmful examples.",
    ],
    mnemonics: [
      {"text":"Fungi Feed Outside.","meaning":"Digest first, absorb after."},
    ],
  },
  'mc-algae': {
    tips: [
      "Name the pigment and one use per group.",
    ],
    mnemonics: [
      {"text":"Green, Brown, Red: grass, kelp, agar.","meaning":"Group and example."},
    ],
  },
  'mc-protozoa': {
    tips: [
      "Give the movement and disease for each.",
    ],
    mnemonics: [
      {"text":"False feet, Flags, Fur, Fixed.","meaning":"Amoeba, flagellate, ciliate, apicomplexan."},
    ],
  },
  'mc-energy': {
    tips: [
      "Compare respiration and fermentation.",
    ],
    mnemonics: [
      {"text":"Glad The Energy Arrived.","meaning":"Glycolysis, TCA, Electron chain, ATP."},
    ],
  },
  'mc-fermentation': {
    tips: [
      "Write one equation and one organism.",
    ],
    mnemonics: [
      {"text":"Yeast boozes, Lacto sours.","meaning":"Main products."},
    ],
  },
  'mc-nitrogen': {
    tips: [
      "Draw the nodule formation steps.",
    ],
    mnemonics: [
      {"text":"Signal, Sneak, Swell, Supply.","meaning":"Nodule stages."},
    ],
  },
  'mc-conjugation': {
    tips: [
      "Contrast F-plus, Hfr and F-prime.",
    ],
    mnemonics: [
      {"text":"Conjugation is Contact.","meaning":"Needs touching cells."},
    ],
  },
  'mc-transformation': {
    tips: [
      "Compare the three transfers in a table.",
    ],
    mnemonics: [
      {"text":"Form is Free, Duct is Delivery by phage.","meaning":"Transformation and transduction."},
    ],
  },
  'mc-antimicrobials': {
    tips: [
      "Give a drug for each mode of action.",
    ],
    mnemonics: [
      {"text":"Wall, Membrane, Protein, Nucleic acid, Folate.","meaning":"Five targets."},
    ],
  },
  'mc-resistance': {
    tips: [
      "Give mechanism with one example each.",
    ],
    mnemonics: [
      {"text":"Destroy, Disguise, Dump, Deny.","meaning":"Four strategies."},
    ],
  },
  'mc-industrial': {
    tips: [
      "Draw a stirred tank fermenter.",
    ],
    mnemonics: [
      {"text":"Select, Set up, Stir, Separate.","meaning":"The process."},
    ],
  },
  'mc-food': {
    tips: [
      "Give examples for each group.",
    ],
    mnemonics: [
      {"text":"Make, Spoil, Sicken, Save.","meaning":"Four themes."},
    ],
  },
  'mc-water': {
    tips: [
      "Draw the treatment flow chart.",
    ],
    mnemonics: [
      {"text":"Screen, Settle, Stir, Sterilise.","meaning":"The stages in order."},
    ],
  },
  'mc-soil': {
    tips: [
      "Draw the nitrogen cycle.",
    ],
    mnemonics: [
      {"text":"Fix, Free, Feed, Fly.","meaning":"The four cycle steps."},
    ],
  },
  'mc-flora': {
    tips: [
      "Compare exotoxin and endotoxin.",
    ],
    mnemonics: [
      {"text":"Enter, Attach, Damage, Defend, Depart.","meaning":"Course of infection."},
    ],
  },
  'mc-vaccines': {
    tips: [
      "Give one example per vaccine type.",
    ],
    mnemonics: [
      {"text":"LIST.","meaning":"Live, Inactivated, Subunit, Toxoid."},
    ],
  },
  'mc-biofertilizers': {
    tips: [
      "Separate fertiliser examples from pesticide examples.",
    ],
    mnemonics: [
      {"text":"Feed the crop, Fight the pest.","meaning":"The two roles."},
    ],
  },
  pcr: {
    tips: [
      'Know the three steps with temperatures: denaturation about 95 °C, annealing 50-65 °C, extension about 72 °C.',
      'After n cycles you get about 2^n copies (theoretical).',
      'Primers decide the specificity of PCR.',
    ],
    mnemonics: [
      { text: 'Hot, Cool, Warm: 95 melts, 55 anneals, 72 extends.', meaning: 'Order and rough temperatures of a PCR cycle.' },
    ],
  },
};

export const extras = { ...baseExtras, ...geneticsExtras, ...biochemistryExtras, ...immunologyExtras, ...genengExtras, ...bioprocessExtras, ...enzymeExtras, ...plantExtras, ...animalExtras, ...envExtras, ...industrialExtras, ...bioinfoExtras, ...genomicsExtras };
