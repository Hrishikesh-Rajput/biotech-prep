import history from './unit1/history';
import koch from './unit1/koch';
import classification from './unit1/classification';
import microscopy from './unit1/microscopy';
import staining from './unit1/staining';
import bacterialStructure from './unit1/bacterialStructure';
import unit1Exam from './unit1/exam';
import unit1Notes from './unit1/examNotes';
import nutrition from './unit2/nutrition';
import media from './unit2/media';
import sterilization from './unit2/sterilization';
import pureCulture from './unit2/pureCulture';
import growthCurve from './unit2/growthCurve';
import measureGrowth from './unit2/measureGrowth';
import growthFactors from './unit2/growthFactors';
import unit2Exam from './unit2/exam';
import unit2Notes from './unit2/examNotes';
import virus from './unit3/virus';
import phage from './unit3/phage';
import prions from './unit3/prions';
import fungi from './unit3/fungi';
import algae from './unit3/algae';
import protozoa from './unit3/protozoa';
import unit3Exam from './unit3/exam';
import unit3Notes from './unit3/examNotes';
import energy from './unit4/energy';
import fermentation from './unit4/fermentation';
import nitrogen from './unit4/nitrogen';
import conjugation from './unit4/conjugation';
import transfer from './unit4/transfer';
import antimicrobials from './unit4/antimicrobials';
import resistance from './unit4/resistance';
import unit4Exam from './unit4/exam';
import unit4Notes from './unit4/examNotes';
import industrial from './unit5/industrial';
import food from './unit5/food';
import water from './unit5/water';
import soil from './unit5/soil';
import flora from './unit5/flora';
import vaccines from './unit5/vaccines';
import biofertilizers from './unit5/biofertilizers';
import unit5Exam from './unit5/exam';
import unit5Notes from './unit5/examNotes';
import { gramStages, growthStages, lyticStages, sewageStages } from './activities';

export default {
  id: 'microbio',
  title: 'Microbiology',
  icon: '🦠',
  color: '#F59E0B',
  chapters: [
    {
      id: 'mc-u1',
      title: 'History and the Microbial World',
      topics: [
        ...[
          history,
          koch,
          classification,
          microscopy,
          { ...staining, explorer: gramStages },
          bacterialStructure,
        ].map((t) => ({ ...t, examNotes: unit1Notes[t.id] })),
        unit1Exam,
      ],
    },
    {
      id: 'mc-u2',
      title: 'Nutrition, Culture and Growth',
      topics: [
        ...[
          nutrition,
          media,
          sterilization,
          pureCulture,
          { ...growthCurve, explorer: growthStages },
          measureGrowth,
          growthFactors,
        ].map((t) => ({ ...t, examNotes: unit2Notes[t.id] })),
        unit2Exam,
      ],
    },
    {
      id: 'mc-u3',
      title: 'Viruses, Fungi, Algae and Protozoa',
      topics: [
        ...[
          virus,
          { ...phage, explorer: lyticStages },
          prions,
          fungi,
          algae,
          protozoa,
        ].map((t) => ({ ...t, examNotes: unit3Notes[t.id] })),
        unit3Exam,
      ],
    },
    {
      id: 'mc-u4',
      title: 'Metabolism, Genetics and Control',
      topics: [
        ...[
          energy,
          fermentation,
          nitrogen,
          conjugation,
          transfer,
          antimicrobials,
          resistance,
        ].map((t) => ({ ...t, examNotes: unit4Notes[t.id] })),
        unit4Exam,
      ],
    },
    {
      id: 'mc-u5',
      title: 'Applied Microbiology',
      topics: [
        ...[
          industrial,
          food,
          { ...water, explorer: sewageStages },
          soil,
          flora,
          vaccines,
          biofertilizers,
        ].map((t) => ({ ...t, examNotes: unit5Notes[t.id] })),
        unit5Exam,
      ],
    },
  ],
};
