import waterInteractions from './unit1/waterInteractions';
import phBuffers from './unit1/phBuffers';
import spectroscopy from './unit1/spectroscopy';
import unit1Exam from './unit1/exam';
import unit1Notes from './unit1/examNotes';
import unit1Extras from './unit1/extras';
import unit1Glossary from './unit1/glossary';
import carbohydrates from './unit2/carbohydrates';
import aminoAcidsProteins from './unit2/aminoAcidsProteins';
import lipidsMembranes from './unit2/lipidsMembranes';
import nucleotides from './unit2/nucleotides';
import unit2Exam from './unit2/exam';
import unit2Notes from './unit2/examNotes';
import unit2Extras from './unit2/extras';
import unit2Glossary from './unit2/glossary';
import enzymeBasics from './unit3/enzymeBasics';
import enzymeKinetics from './unit3/enzymeKinetics';
import enzymeRegulation from './unit3/enzymeRegulation';
import bioenergetics from './unit3/bioenergetics';
import unit3Exam from './unit3/exam';
import unit3Notes from './unit3/examNotes';
import unit3Extras from './unit3/extras';
import unit3Glossary from './unit3/glossary';
import carbMetabolism from './unit4/carbMetabolism';
import oxidativePhosphorylation from './unit4/oxidativePhosphorylation';
import lipidMetabolism from './unit4/lipidMetabolism';
import aminoAcidMetabolism from './unit4/aminoAcidMetabolism';
import unit4Exam from './unit4/exam';
import unit4Notes from './unit4/examNotes';
import unit4Extras from './unit4/extras';
import unit4Glossary from './unit4/glossary';

// Study tips and glossary terms for this subject are merged in src/data/extras.js and glossary.js.
export const subjectExtras = { ...unit1Extras, ...unit2Extras, ...unit3Extras, ...unit4Extras };
export const subjectGlossary = [...unit1Glossary, ...unit2Glossary, ...unit3Glossary, ...unit4Glossary];

export default {
  id: "biochemistry",
  title: "Biochemistry",
  icon: "⚗️",
  color: "#EF4444",
  chapters: [
    {
      id: 'bc-u1',
      title: "Water, pH and Buffers",
      topics: [
        ...[
          waterInteractions,
          phBuffers,
          spectroscopy,
        ].map((t) => ({ ...t, examNotes: unit1Notes[t.id] })),
        unit1Exam,
      ],
    },
    {
      id: 'bc-u2',
      title: "Biomolecules",
      topics: [
        ...[
          carbohydrates,
          aminoAcidsProteins,
          lipidsMembranes,
          nucleotides,
        ].map((t) => ({ ...t, examNotes: unit2Notes[t.id] })),
        unit2Exam,
      ],
    },
    {
      id: 'bc-u3',
      title: "Enzymes and Bioenergetics",
      topics: [
        ...[
          enzymeBasics,
          enzymeKinetics,
          enzymeRegulation,
          bioenergetics,
        ].map((t) => ({ ...t, examNotes: unit3Notes[t.id] })),
        unit3Exam,
      ],
    },
    {
      id: 'bc-u4',
      title: "Metabolism",
      topics: [
        ...[
          carbMetabolism,
          oxidativePhosphorylation,
          lipidMetabolism,
          aminoAcidMetabolism,
        ].map((t) => ({ ...t, examNotes: unit4Notes[t.id] })),
        unit4Exam,
      ],
    },
  ],
};
