import cellBiology from './cellbiology';
import pcr from './topics/pcr';

const stub = (id, title, icon, color) => ({ id, title, icon, color, chapters: [] });

export const subjects = [
  cellBiology,
  {
    id: 'molbio', title: 'Molecular Biology', icon: '🧬', color: '#3B82F6',
    chapters: [{ id: 'mb-temp', title: 'DNA Technology (sample)', topics: [pcr] }],
  },
  stub('genetics', 'Genetics', '🧫', '#8B5CF6'),
  stub('microbio', 'Microbiology', '🦠', '#F59E0B'),
  stub('biochem', 'Biochemistry', '⚗️', '#EF4444'),
  stub('immuno', 'Immunology', '🛡️', '#EC4899'),
  stub('geneng', 'Genetic Engineering', '✂️', '#14B8A6'),
  stub('bioprocess', 'Bioprocess Engineering', '🏭', '#6366F1'),
  stub('enzyme', 'Enzyme Technology', '🔩', '#F97316'),
  stub('plantbt', 'Plant Biotechnology', '🌱', '#22C55E'),
  stub('animalbt', 'Animal Biotechnology', '🐄', '#A16207'),
  stub('envbt', 'Environmental Biotechnology', '🌍', '#0EA5E9'),
  stub('indbt', 'Industrial Biotechnology', '🧪', '#64748B'),
  stub('bioinfo', 'Bioinformatics', '💻', '#7C3AED'),
  stub('genomics', 'Genomics and Proteomics', '🧬', '#DB2777'),
];

export const allTopics = subjects.flatMap((s) =>
  s.chapters.flatMap((c) =>
    c.topics.map((t) => ({ ...t, subjectId: s.id, subjectTitle: s.title, chapterTitle: c.title }))
  )
);
export const findTopic = (id) => allTopics.find((t) => t.id === id);

export const topicText = (t) =>
  [
    t.title, t.summary, t.why, t.now,
    (t.how || []).join(' '),
    (t.keyPoints || []).join(' '),
    (t.history || []).map((h) => h.event).join(' '),
    (t.production || []).map((p) => p.title + ' ' + p.text).join(' '),
  ].join(' ').toLowerCase();