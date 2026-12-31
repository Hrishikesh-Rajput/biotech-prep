// Short revision notes and a labelled drawing for each Unit 1 topic.
import { ci, re, pa, arrow, down, note, C } from '../../molbio/draw';

export default {
  'bi-introduction': note(['Draw DNA, RNA and protein feeding the databases.'], 'Central dogma and data', [
    re(15, 30, 70, 40, 8, C.lblue, C.blue), arrow(88, 50, 117), re(120, 30, 70, 40, 8, C.lamber, C.amber), arrow(193, 50, 222), re(225, 30, 70, 40, 8, C.lgreen, C.green),
    down(50, 75, 118), down(155, 75, 118), down(260, 75, 118), re(15, 120, 290, 30, 10, C.lviolet, C.violet), re(105, 165, 110, 28, 6, C.cream, C.grey),
  ], [[20, 12, 50, 35, 'DNA', 'Genomics data.'], [160, 12, 155, 35, 'RNA', 'Transcriptomics data.'], [300, 12, 265, 35, 'Protein', 'Proteomics data.'],
    [30, 180, 60, 135, 'Databases', 'Store all data types.'], [270, 180, 215, 180, 'Analysis tools', 'Compare and interpret.']]),
  'bi-sequence-databases': note(['Draw three archives exchanging data; write an accession.'], 'INSDC partners', [
    pa('M60 150 L160 50 L260 150 Z', C.grey, 3), ci(60, 150, 28, C.lblue, C.blue), ci(260, 150, 28, C.lgreen, C.green), ci(160, 50, 28, C.lamber, C.amber), re(130, 103, 60, 28, 4, C.cream, C.amber),
  ], [[25, 20, 40, 130, 'GenBank', 'NCBI, USA.'], [295, 20, 270, 130, 'ENA / EMBL', 'EMBL-EBI, UK.'], [225, 25, 185, 42, 'DDBJ', 'Mishima, Japan.'],
    [160, 190, 160, 150, 'Daily exchange', 'All three hold the same data.'], [90, 70, 132, 108, 'Accession', 'Permanent ID plus version.']]),
  'bi-protein-structure-databases': note(['Draw the protein at the centre linked to four databases.'], 'Database map', [
    pa('M160 100 L60 37 M160 100 L260 37 M160 100 L60 163 M160 100 L260 163', C.grey, 3), ci(160, 100, 28, C.lviolet, C.violet),
    re(20, 20, 80, 34, 6, C.lblue, C.blue), re(220, 20, 80, 34, 6, C.lgreen, C.green), re(20, 146, 80, 34, 6, C.lamber, C.amber), re(220, 146, 80, 34, 6, C.lred, C.red),
  ], [[10, 10, 50, 35, 'UniProt', 'Sequence and function.'], [310, 10, 262, 35, 'PDB', '3D structures.'], [10, 190, 50, 165, 'Pfam', 'Families and domains.'],
    [310, 190, 262, 165, 'KEGG', 'Pathways and diseases.'], [160, 190, 160, 128, 'Protein of interest', 'Cross-references link all four.']]),
  'bi-file-formats': note(['Show FASTA, FASTQ and one PDB atom row.'], 'File format examples', [
    re(30, 30, 100, 16, 3, C.lblue, C.blue), re(30, 52, 100, 16, 3, C.lgreen, C.green), re(30, 72, 100, 16, 3, C.lgreen, C.green),
    re(180, 30, 100, 16, 3, C.lblue, C.blue), re(180, 52, 100, 16, 3, C.lgreen, C.green), re(180, 72, 100, 16, 3, '#E2E8F0', C.grey), re(180, 92, 100, 16, 3, C.lamber, C.amber),
    re(30, 128, 260, 28, 4, C.lviolet, C.violet), re(190, 134, 24, 16, 2, '#FFFFFF', C.violet), re(220, 134, 24, 16, 2, '#FFFFFF', C.violet), re(250, 134, 24, 16, 2, '#FFFFFF', C.violet),
  ], [[12, 38, 30, 38, 'FASTA header', 'Starts with the sign >.'], [155, 70, 130, 70, 'FASTA sequence', 'One letter codes.'], [300, 38, 280, 38, 'FASTQ identifier', 'Starts with @.'],
    [300, 100, 280, 100, 'FASTQ quality', 'One character per base.'], [60, 180, 60, 156, 'PDB ATOM line', 'Atom, residue, chain.'], [230, 180, 232, 150, 'x, y, z', 'Coordinates in angstroms.']]),
  'bi-data-retrieval': note(['Draw the workflow from query to download.'], 'Retrieval workflow', [
    re(15, 30, 80, 40, 8, C.lblue, C.blue), arrow(98, 50, 117), re(120, 30, 80, 40, 8, C.lamber, C.amber), arrow(203, 50, 222), re(225, 30, 80, 40, 8, C.lgreen, C.green),
    down(265, 75, 117), re(225, 120, 80, 40, 8, C.lviolet, C.violet), pa('M222 140 H203 l6 -5 m-6 5 l6 5', '#334155', 2.5), re(120, 120, 80, 40, 8, C.lred, C.red),
    pa('M117 140 H98 l6 -5 m-6 5 l6 5', '#334155', 2.5), re(15, 120, 80, 40, 8, C.cream, C.grey),
  ], [[15, 12, 55, 50, 'Query', 'Keywords, AND OR NOT, field tags.'], [120, 12, 160, 50, 'Database', 'Entrez, UniProt or ExPASy.'], [305, 12, 265, 50, 'Hit list', 'Filter the results.'],
    [305, 185, 265, 150, 'Record', 'Check accession and version.'], [160, 185, 160, 150, 'Download', 'FASTA or GenBank format.'], [15, 185, 55, 150, 'Next tool', 'Send to BLAST.']]),
};
