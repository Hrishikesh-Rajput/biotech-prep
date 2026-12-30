// Study tips and mnemonics for Unit 2.
export default {
  'gx-cloning-strategy': {
    tips: [
      "Learn the order: cut, clean, ligate, transform, select, screen, confirm.",
      "Practise the ng insert formula with two sets of numbers.",
      "Draw a plasmid with ori, AmpR and lacZ alpha MCS and mark the insert.",
    ],
    mnemonics: [
      {"text":"Cut Paste Put Pick","meaning":"Cut with enzymes, paste with ligase, put into cells, pick the right colony."},
    ],
  },
  'gx-libraries': {
    tips: [
      "Make a two column table of genomic versus cDNA with five rows.",
      "Work the N formula once for a small genome and once for human DNA.",
      "Remember cDNA clones in bacteria will not splice introns, so use cDNA for expression.",
    ],
    mnemonics: [
      {"text":"cDNA = Copy of expressed DNA, no introns","meaning":"The c stands for complementary, made from mRNA."},
    ],
  },
  'gx-pcr': {
    tips: [
      "Draw the three temperature steps as a graph repeated in cycles.",
      "Compute 2^10 = 1,024, 2^20 = about 10^6 and 2^30 = about 10^9 to remember scale.",
      "Link each variant to one use: RT-PCR for RNA, qPCR for quantity, nested for specificity.",
    ],
    mnemonics: [
      {"text":"Do An Excellent copy","meaning":"Denature, Anneal, Extend."},
    ],
  },
  'gx-screening': {
    tips: [
      "Draw a master plate and its filter with three dark spots.",
      "Make a table of probe type and what each detects: DNA, RNA and antibody.",
      "Remember the pair: selection for growth, screening for identity.",
    ],
    mnemonics: [
      {"text":"SELect lets live, SCReen sees","meaning":"Selection allows survival, screening shows identity."},
    ],
  },
  'gx-mutagenesis-crispr': {
    tips: [
      "Draw Cas9, sgRNA, target DNA and the PAM in one picture.",
      "Make a table of NHEJ against HDR with four rows.",
      "Remember that CRISPR requires NGG next to the 20 nt target, not inside it.",
    ],
    mnemonics: [
      {"text":"NHEJ = Noisy, HDR = Homology and Healing","meaning":"NHEJ makes errors; HDR repairs precisely."},
    ],
  },
};
