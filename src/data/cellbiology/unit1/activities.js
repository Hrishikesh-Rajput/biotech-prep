export const whichCell = {
  type: 'cellQuiz',
  title: 'Which cell am I?',
  choices: ['Bacterium', 'Plant cell', 'Animal cell'],
  riddles: [
    { clue: 'My DNA floats in a nucleoid. I have no nucleus.', answer: 0 },
    { clue: 'I have a cellulose wall and green chloroplasts.', answer: 1 },
    { clue: 'I have a nucleus and centrioles, but no wall.', answer: 2 },
    { clue: 'My wall is made of peptidoglycan.', answer: 0 },
    { clue: 'One huge central vacuole keeps me firm.', answer: 1 },
    { clue: 'I store sugar as glycogen and have a true nucleus.', answer: 2 },
    { clue: 'I divide by binary fission.', answer: 0 },
    { clue: 'I talk to my neighbours through plasmodesmata.', answer: 1 },
    { clue: 'I divide by forming a cleavage furrow and have no cell wall.', answer: 2 },
    { clue: 'I often carry plasmids and have 70S ribosomes in my cytoplasm.', answer: 0 },
  ],
};
