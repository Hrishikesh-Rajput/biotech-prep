import cellBiology from './cellbiology';
import molbio from './molbio';
import genetics from './genetics';
import microbiology from './microbiology';
import biochemistry from './biochemistry';
import immunology from './immunology';
import geneticEngineering from './geneticengineering';
import bioprocess from './bioprocess';
import enzyme from './enzyme';
import plantBiotech from './plantbiotech';
import animalBiotech from './animalbiotech';
import environmentalBiotech from './environmentalbiotech';
import industrialBiotech from './industrialbiotech';
import bioinformatics from './bioinformatics';
import genomics from './genomics';

// Add content in each subject folder, not here.
export const subjects = [
  cellBiology,
  molbio,
  genetics,
  microbiology,
  biochemistry,
  immunology,
  geneticEngineering,
  bioprocess,
  enzyme,
  plantBiotech,
  animalBiotech,
  environmentalBiotech,
  industrialBiotech,
  bioinformatics,
  genomics,
];

export const allTopics = subjects.flatMap((s) =>
  s.chapters.flatMap((c) =>
    c.topics.map((t) => ({ ...t, subjectId: s.id, subjectTitle: s.title, chapterTitle: c.title }))
  )
);
export const findTopic = (id) => allTopics.find((t) => t.id === id);

export const topicText = (t) =>
  [
    t.title, t.summary, t.what, t.why, t.now,
    (t.how || []).join(' '),
    (t.keyPoints || []).join(' '),
    (t.history || []).map((h) => h.event).join(' '),
    (t.production || []).map((p) => p.title + ' ' + p.text).join(' '),
    (t.examNotes?.notes || []).join(' '),
    (t.exam ? [...t.exam.mcqs, ...t.exam.theory] : []).map((x) => x.q).join(' '),
  ].join(' ').toLowerCase();