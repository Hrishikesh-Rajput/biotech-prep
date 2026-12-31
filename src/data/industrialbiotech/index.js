import scopeStrains from './unit1/scopeStrains';
import fermentationReactors from './unit1/fermentationReactors';
import rawMaterialsMedia from './unit1/rawMaterialsMedia';
import sterilizationControl from './unit1/sterilizationControl';
import downstreamRecovery from './unit1/downstreamRecovery';
import unit1Exam from './unit1/exam';
import unit1Notes from './unit1/examNotes';
import unit1Extras from './unit1/extras';
import unit1Glossary from './unit1/glossary';
import alcoholsSolvents from './unit2/alcoholsSolvents';
import organicAcids from './unit2/organicAcids';
import aminoAcidsVitamins from './unit2/aminoAcidsVitamins';
import antibiotics from './unit2/antibiotics';
import steroidsBioconversion from './unit2/steroidsBioconversion';
import unit2Exam from './unit2/exam';
import unit2Notes from './unit2/examNotes';
import unit2Extras from './unit2/extras';
import unit2Glossary from './unit2/glossary';
import recombinantTherapeutics from './unit3/recombinantTherapeutics';
import vaccinesAntibodies from './unit3/vaccinesAntibodies';
import industrialEnzymes from './unit3/industrialEnzymes';
import biopolymers from './unit3/biopolymers';
import scpProbiotics from './unit3/scpProbiotics';
import unit3Exam from './unit3/exam';
import unit3Notes from './unit3/examNotes';
import unit3Extras from './unit3/extras';
import unit3Glossary from './unit3/glossary';
import biofuelsBiorefinery from './unit4/biofuelsBiorefinery';
import bioplasticsChemicals from './unit4/bioplasticsChemicals';
import qualityGmp from './unit4/qualityGmp';
import intellectualProperty from './unit4/intellectualProperty';
import caseStudiesEconomics from './unit4/caseStudiesEconomics';
import unit4Exam from './unit4/exam';
import unit4Notes from './unit4/examNotes';
import unit4Extras from './unit4/extras';
import unit4Glossary from './unit4/glossary';

// Study tips and glossary terms for this subject are merged in src/data/extras.js and glossary.js.
export const subjectExtras = { ...unit1Extras, ...unit2Extras, ...unit3Extras, ...unit4Extras };
export const subjectGlossary = [...unit1Glossary, ...unit2Glossary, ...unit3Glossary, ...unit4Glossary];

export default {
  id: "indbt",
  title: "Industrial Biotechnology",
  icon: "🧪",
  color: "#64748B",
  chapters: [
    {
      id: 'ib-u1',
      title: "Process fundamentals",
      topics: [
        ...[
          scopeStrains,
          fermentationReactors,
          rawMaterialsMedia,
          sterilizationControl,
          downstreamRecovery,
        ].map((t) => ({ ...t, examNotes: unit1Notes[t.id] })),
        unit1Exam,
      ],
    },
    {
      id: 'ib-u2',
      title: "Primary and secondary metabolites",
      topics: [
        ...[
          alcoholsSolvents,
          organicAcids,
          aminoAcidsVitamins,
          antibiotics,
          steroidsBioconversion,
        ].map((t) => ({ ...t, examNotes: unit2Notes[t.id] })),
        unit2Exam,
      ],
    },
    {
      id: 'ib-u3',
      title: "Biopharmaceuticals and enzymes",
      topics: [
        ...[
          recombinantTherapeutics,
          vaccinesAntibodies,
          industrialEnzymes,
          biopolymers,
          scpProbiotics,
        ].map((t) => ({ ...t, examNotes: unit3Notes[t.id] })),
        unit3Exam,
      ],
    },
    {
      id: 'ib-u4',
      title: "Green biotechnology, business and regulation",
      topics: [
        ...[
          biofuelsBiorefinery,
          bioplasticsChemicals,
          qualityGmp,
          intellectualProperty,
          caseStudiesEconomics,
        ].map((t) => ({ ...t, examNotes: unit4Notes[t.id] })),
        unit4Exam,
      ],
    },
  ],
};
