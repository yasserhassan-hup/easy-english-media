const UNITS = [
  { n: 1, name: 'Our planet', ar: '', stations: [
    { label: 'Words', page: 5 }, { label: 'Grammar', page: 6 }, { label: 'Grammar', page: 7 },
    { label: 'Practice', page: 8 }, { label: 'Practice', page: 9 }, { label: 'Reading', page: 10 },
    { label: 'Listening', page: 11 }, { label: 'Writing', page: 12 } ] },
  { n: 2, name: 'Adventure sports', ar: '', stations: [
    { label: 'Words', page: 13 }, { label: 'Grammar', page: 14 }, { label: 'Grammar', page: 15 },
    { label: 'Practice', page: 16 }, { label: 'Practice', page: 17 }, { label: 'Reading', page: 18 },
    { label: 'Listening', page: 19 }, { label: 'Writing', page: 20 } ] },
  { n: 3, name: 'Spend or save?', ar: '', stations: [
    { label: 'Words', page: 21 }, { label: 'Grammar', page: 22 }, { label: 'Grammar', page: 23 },
    { label: 'Learning Club', page: 24 }, { label: 'Practice', page: 25 }, { label: 'Practice', page: 26 },
    { label: 'Reading', page: 27 }, { label: 'Listening', page: 28 }, { label: 'Writing', page: 29 } ] }
];

const TEST_BOX = [
  { label: 'Test skills', page: 30 }, { label: 'Know your test', page: 38 },
  { label: 'Mock A', page: 39 }, { label: 'Mock B', page: 48 },
  { label: 'The night before', page: 57 }, { label: 'Coverage map', page: 60 }
];

const LESSONS = {
  5: 'Unit 1 · Vocabulary', 6: 'Unit 1 · Grammar 1 — modals of obligation',
  7: 'Unit 1 · Grammar 2 — reported speech', 8: 'Unit 1 · Vocabulary practice',
  9: 'Unit 1 · Grammar practice', 10: 'Unit 1 · Reading practice',
  11: 'Unit 1 · Listening practice', 12: 'Unit 1 · Writing',
  13: 'Unit 2 · Vocabulary', 14: 'Unit 2 · Grammar 1 — reflexive pronouns',
  15: 'Unit 2 · Grammar 2 — past perfect', 16: 'Unit 2 · Vocabulary practice',
  17: 'Unit 2 · Grammar practice', 18: 'Unit 2 · Reading practice',
  19: 'Unit 2 · Listening practice', 20: 'Unit 2 · Writing',
  21: 'Unit 3 · Vocabulary', 22: 'Unit 3 · Grammar 1 — zero and first conditionals',
  23: 'Unit 3 · Grammar 2 — second conditional', 24: 'Learning Club 1',
  25: 'Unit 3 · Vocabulary practice', 26: 'Unit 3 · Grammar practice',
  27: 'Unit 3 · Reading practice', 28: 'Unit 3 · Listening practice',
  29: 'Unit 3 · Writing',
  1: 'Cover', 2: 'Index', 3: 'How English is marked this semester', 4: 'The Semester One test: format, marks and tasks', 30: 'Test skills · Listening', 38: 'Know your test', 39: 'Mock test A · cover page', 48: 'Mock test B · cover page', 40: 'Mock test A · test page 1 of 8', 41: 'Mock test A · test page 2 of 8', 42: 'Mock test A · test page 3 of 8', 43: 'Mock test A · test page 4 of 8', 44: 'Mock test A · test page 5 of 8', 45: 'Mock test A · test page 6 of 8', 46: 'Mock test A · test page 7 of 8', 47: 'Mock test A · test page 8 of 8', 49: 'Mock test B · test page 1 of 8', 50: 'Mock test B · test page 2 of 8', 51: 'Mock test B · test page 3 of 8', 52: 'Mock test B · test page 4 of 8', 53: 'Mock test B · test page 5 of 8', 54: 'Mock test B · test page 6 of 8', 55: 'Mock test B · test page 7 of 8', 56: 'Mock test B · test page 8 of 8', 57: 'The night before', 58: 'The night before', 59: 'The night before', 60: 'What this kit covers', 61: 'Vocabulary with meanings', 62: 'Vocabulary with meanings', 63: 'Vocabulary with meanings', 64: 'Answers to the practice pages', 65: 'Answers to the practice pages', 66: 'Answers to the practice pages', 67: 'Listening scripts', 68: 'Listening scripts', 69: 'Listening scripts', 70: 'Listening scripts', 71: 'Listening scripts', 72: 'Listening scripts', 73: 'Listening scripts', 74: 'Back cover'
};

const BOOK = {
  id: 'g8-s1-kit-74',
  title: 'Grade 8 · Semester 1',
  pages: 74,
  pdf: '../../../handbooks/hb-grade8a.pdf',
};

const BANKS = {
  A: [
    { page: 6, unit: 1, q: 'You ______ wear a seat belt in the front of the car. It is the law.',
      opts: ['must', 'might', 'could', 'needn\u2019t'], a: 0 },
    { page: 7, unit: 1, q: 'She asked me ______ I had finished my homework.',
      opts: ['if', 'that', 'what', 'which'], a: 0 },
    { page: 5, unit: 1, q: 'A long period with no rain at all is called a ______.',
      opts: ['drought', 'flood', 'heatwave', 'thunderstorm'], a: 0 },
    { page: 14, unit: 2, q: 'The children made the cake ______ while their mother was out.',
      opts: ['themselves', 'theirselves', 'themself', 'itself'], a: 0 },
    { page: 15, unit: 2, q: 'The shop ______ by the time we arrived.',
      opts: ['had closed', 'has closed', 'closes', 'is closing'], a: 0 },
    { page: 22, unit: 3, q: 'If you don\u2019t hurry, you ______ the bus.',
      opts: ['will miss', 'missed', 'would miss', 'miss'], a: 0 },
    { page: 23, unit: 3, q: 'If I ______ more time, I would learn to play the guitar.',
      opts: ['had', 'have', 'will have', 'would have'], a: 0 },
    { page: 5, unit: 1, q: 'We must ______ the rainforests. They are home to thousands of animals.',
      opts: ['protect', 'destroy', 'waste', 'pollute'], a: 0 }
  ],
  B: [
    { page: 6, unit: 1, q: 'Visitors ______ take photographs here. It is not allowed.',
      opts: ['mustn\u2019t', 'don\u2019t have to', 'may not want to', 'needn\u2019t'], a: 0 },
    { page: 7, unit: 1, q: 'The teacher told us ______ quiet during the test.',
      opts: ['to keep', 'keep', 'keeping', 'kept'], a: 0 },
    { page: 21, unit: 3, q: 'The piece of paper the shop gives you after you pay is a ______.',
      opts: ['receipt', 'refund', 'till', 'queue'], a: 0 },
    { page: 14, unit: 2, q: 'She hurt ______ while she was cooking dinner.',
      opts: ['herself', 'himself', 'themselves', 'itself'], a: 0 },
    { page: 15, unit: 2, q: 'When we got to the cinema, the film ______.',
      opts: ['had started', 'has started', 'starts', 'is starting'], a: 0 },
    { page: 22, unit: 3, q: 'If it rains tomorrow, we ______ at home.',
      opts: ['will stay', 'stayed', 'would stay', 'stay'], a: 0 },
    { page: 23, unit: 3, q: 'If I ______ you, I would apologise to her today.',
      opts: ['were', 'am', 'will be', 'would be'], a: 0 },
    { page: 5, unit: 1, q: 'We should ______ water instead of wasting it.',
      opts: ['save', 'waste', 'pollute', 'destroy'], a: 0 }
  ]
};
