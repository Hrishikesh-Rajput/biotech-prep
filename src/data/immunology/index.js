import innateAdaptive from './unit1/innateAdaptive';
import immuneCells from './unit1/immuneCells';
import lymphoidOrgans from './unit1/lymphoidOrgans';
import haematopoiesis from './unit1/haematopoiesis';
import unit1Exam from './unit1/exam';
import unit1Notes from './unit1/examNotes';
import unit1Extras from './unit1/extras';
import unit1Glossary from './unit1/glossary';
import antigens from './unit2/antigens';
import antibodies from './unit2/antibodies';
import antibodyDiversity from './unit2/antibodyDiversity';
import hybridoma from './unit2/hybridoma';
import unit2Exam from './unit2/exam';
import unit2Notes from './unit2/examNotes';
import unit2Extras from './unit2/extras';
import unit2Glossary from './unit2/glossary';
import mhcProcessing from './unit3/mhcProcessing';
import lymphocyteActivation from './unit3/lymphocyteActivation';
import cytokines from './unit3/cytokines';
import complement from './unit3/complement';
import unit3Exam from './unit3/exam';
import unit3Notes from './unit3/examNotes';
import unit3Extras from './unit3/extras';
import unit3Glossary from './unit3/glossary';
import immunoassays from './unit4/immunoassays';
import vaccines from './unit4/vaccines';
import hypersensitivity from './unit4/hypersensitivity';
import immuneDisorders from './unit4/immuneDisorders';
import unit4Exam from './unit4/exam';
import unit4Notes from './unit4/examNotes';
import unit4Extras from './unit4/extras';
import unit4Glossary from './unit4/glossary';

// Study tips and glossary terms for this subject are merged in src/data/extras.js and glossary.js.
export const subjectExtras = { ...unit1Extras, ...unit2Extras, ...unit3Extras, ...unit4Extras };
export const subjectGlossary = [...unit1Glossary, ...unit2Glossary, ...unit3Glossary, ...unit4Glossary];

export default {
  id: "immunology",
  title: "Immunology",
  icon: "🛡️",
  color: "#EC4899",
  chapters: [
    {
      id: 'im-u1',
      title: "Immune System Basics",
      topics: [
        ...[
          innateAdaptive,
          immuneCells,
          lymphoidOrgans,
          haematopoiesis,
        ].map((t) => ({ ...t, examNotes: unit1Notes[t.id] })),
        unit1Exam,
      ],
    },
    {
      id: 'im-u2',
      title: "Antigens and Antibodies",
      topics: [
        ...[
          antigens,
          antibodies,
          antibodyDiversity,
          hybridoma,
        ].map((t) => ({ ...t, examNotes: unit2Notes[t.id] })),
        unit2Exam,
      ],
    },
    {
      id: 'im-u3',
      title: "Immune Responses",
      topics: [
        ...[
          mhcProcessing,
          lymphocyteActivation,
          cytokines,
          complement,
        ].map((t) => ({ ...t, examNotes: unit3Notes[t.id] })),
        unit3Exam,
      ],
    },
    {
      id: 'im-u4',
      title: "Applications and Disorders",
      topics: [
        ...[
          immunoassays,
          vaccines,
          hypersensitivity,
          immuneDisorders,
        ].map((t) => ({ ...t, examNotes: unit4Notes[t.id] })),
        unit4Exam,
      ],
    },
  ],
};
