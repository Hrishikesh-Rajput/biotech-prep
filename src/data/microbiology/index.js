import historyScope from './unit1/historyScope';
import industrialMicrobes from './unit1/industrialMicrobes';
import isolation from './unit1/isolation';
import screening from './unit1/screening';
import strainImprovement from './unit1/strainImprovement';
import preservation from './unit1/preservation';
import inoculumDevelopment from './unit1/inoculumDevelopment';
import unit1Exam from './unit1/exam';
import unit1Notes from './unit1/examNotes';
import unit1Extras from './unit1/extras';
import unit1Glossary from './unit1/glossary';
import fermentationTypes from './unit2/fermentationTypes';
import fermentationModes from './unit2/fermentationModes';
import growthKinetics from './unit2/growthKinetics';
import bioreactors from './unit2/bioreactors';
import oxygenControl from './unit2/oxygenControl';
import mediaDesign from './unit2/mediaDesign';
import sterilizationKinetics from './unit2/sterilizationKinetics';
import downstream from './unit2/downstream';
import unit2Exam from './unit2/exam';
import unit2Notes from './unit2/examNotes';
import unit2Extras from './unit2/extras';
import unit2Glossary from './unit2/glossary';
import citricLactic from './unit3/citricLactic';
import aminoAcids from './unit3/aminoAcids';
import vitaminsB12Riboflavin from './unit3/vitaminsB12Riboflavin';
import antibiotics from './unit3/antibiotics';
import industrialEnzymes from './unit3/industrialEnzymes';
import ethanolPolymersScp from './unit3/ethanolPolymersScp';
import unit3Exam from './unit3/exam';
import unit3Notes from './unit3/examNotes';
import unit3Extras from './unit3/extras';
import unit3Glossary from './unit3/glossary';
import biofertilizers from './unit4/biofertilizers';
import biopesticides from './unit4/biopesticides';
import bioremediation from './unit4/bioremediation';
import wastewater from './unit4/wastewater';
import leaching from './unit4/leaching';
import biofuels from './unit4/biofuels';
import fermentedFoods from './unit4/fermentedFoods';
import unit4Exam from './unit4/exam';
import unit4Notes from './unit4/examNotes';
import unit4Extras from './unit4/extras';
import unit4Glossary from './unit4/glossary';

// Study tips and glossary terms for this subject are merged in src/data/extras.js and glossary.js.
export const subjectExtras = { ...unit1Extras, ...unit2Extras, ...unit3Extras, ...unit4Extras };
export const subjectGlossary = [...unit1Glossary, ...unit2Glossary, ...unit3Glossary, ...unit4Glossary];

export default {
  id: "microbio",
  title: "Microbiology",
  icon: "🦠",
  color: "#F59E0B",
  chapters: [
    {
      id: 'mb-u1',
      title: "Basics and Industrial Strains",
      topics: [
        ...[
          historyScope,
          industrialMicrobes,
          isolation,
          screening,
          strainImprovement,
          preservation,
          inoculumDevelopment,
        ].map((t) => ({ ...t, examNotes: unit1Notes[t.id] })),
        unit1Exam,
      ],
    },
    {
      id: 'mb-u2',
      title: "Fermentation Technology",
      topics: [
        ...[
          fermentationTypes,
          fermentationModes,
          growthKinetics,
          bioreactors,
          oxygenControl,
          mediaDesign,
          sterilizationKinetics,
          downstream,
        ].map((t) => ({ ...t, examNotes: unit2Notes[t.id] })),
        unit2Exam,
      ],
    },
    {
      id: 'mb-u3',
      title: "Industrial Products",
      topics: [
        ...[
          citricLactic,
          aminoAcids,
          vitaminsB12Riboflavin,
          antibiotics,
          industrialEnzymes,
          ethanolPolymersScp,
        ].map((t) => ({ ...t, examNotes: unit3Notes[t.id] })),
        unit3Exam,
      ],
    },
    {
      id: 'mb-u4',
      title: "Applications and Safety",
      topics: [
        ...[
          biofertilizers,
          biopesticides,
          bioremediation,
          wastewater,
          leaching,
          biofuels,
          fermentedFoods,
        ].map((t) => ({ ...t, examNotes: unit4Notes[t.id] })),
        unit4Exam,
      ],
    },
  ],
};
