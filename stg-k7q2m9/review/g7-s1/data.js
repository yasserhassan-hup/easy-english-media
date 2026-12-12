const UNITS = [
 {
  "n": 1,
  "name": "Entertainment",
  "ar": "",
  "stations": [
   {
    "label": "Words",
    "page": 7
   },
   {
    "label": "Practice",
    "page": 9
   },
   {
    "label": "Grammar",
    "page": 10
   },
   {
    "label": "Grammar",
    "page": 11
   },
   {
    "label": "Practice",
    "page": 12
   },
   {
    "label": "Ten-gap",
    "page": 13
   },
   {
    "label": "Reading",
    "page": 14
   },
   {
    "label": "Listening",
    "page": 16
   },
   {
    "label": "Writing",
    "page": 18
   }
  ]
 },
 {
  "n": 2,
  "name": "Awesome animals",
  "ar": "",
  "stations": [
   {
    "label": "Words",
    "page": 21
   },
   {
    "label": "Practice",
    "page": 23
   },
   {
    "label": "Grammar",
    "page": 24
   },
   {
    "label": "Grammar",
    "page": 25
   },
   {
    "label": "Practice",
    "page": 26
   },
   {
    "label": "Ten-gap",
    "page": 27
   },
   {
    "label": "Reading",
    "page": 28
   },
   {
    "label": "Listening",
    "page": 30
   },
   {
    "label": "Writing",
    "page": 32
   }
  ]
 },
 {
  "n": 3,
  "name": "Travel",
  "ar": "",
  "stations": [
   {
    "label": "Words",
    "page": 35
   },
   {
    "label": "Practice",
    "page": 37
   },
   {
    "label": "Grammar",
    "page": 38
   },
   {
    "label": "Grammar",
    "page": 39
   },
   {
    "label": "Practice",
    "page": 40
   },
   {
    "label": "Ten-gap",
    "page": 41
   },
   {
    "label": "Reading",
    "page": 42
   },
   {
    "label": "Listening",
    "page": 44
   },
   {
    "label": "Writing",
    "page": 46
   }
  ]
 }
];

const TEST_BOX = [
 {
  "label": "Test skills",
  "page": 55
 },
 {
  "label": "Know your test",
  "page": 5
 },
 {
  "label": "Mock A",
  "page": 62
 },
 {
  "label": "Mock B",
  "page": 71
 },
 {
  "label": "The night before",
  "page": 80
 },
 {
  "label": "Vocabulary",
  "page": 81
 }
];

const LESSONS = {
 "1": "Cover",
 "2": "Index",
 "3": "How English is marked this semester",
 "4": "Your seven-day plan",
 "5": "Know your test",
 "6": "Unit 1 · Entertainment",
 "7": "Unit 1 · Vocabulary — the twelve jobs",
 "8": "Unit 1 · Vocabulary — the twelve places",
 "9": "Unit 1 · Vocabulary practice",
 "10": "Unit 1 · Grammar 1 — present perfect with since and for",
 "11": "Unit 1 · Grammar 2 — present continuous for future arrangements",
 "12": "Unit 1 · Grammar practice",
 "13": "Unit 1 · Grammar and vocabulary — the ten-gap text",
 "14": "Unit 1 · Reading 1 — matching five texts",
 "15": "Unit 1 · Reading 2 — short answers",
 "16": "Unit 1 · Listening practice",
 "17": "Unit 1 · Listening script",
 "18": "Unit 1 · Writing 1 — a paragraph from a box of notes",
 "19": "Unit 1 · Writing 2 — the email of at least 80 words",
 "20": "Unit 2 · Awesome animals",
 "21": "Unit 2 · Vocabulary — the twelve body parts",
 "22": "Unit 2 · Vocabulary — the twelve animal verbs",
 "23": "Unit 2 · Vocabulary practice",
 "24": "Unit 2 · Grammar 1 — modals of deduction",
 "25": "Unit 2 · Grammar 2 — the first conditional",
 "26": "Unit 2 · Grammar practice",
 "27": "Unit 2 · Grammar and vocabulary — the ten-gap text",
 "28": "Unit 2 · Reading 1 — matching five texts",
 "29": "Unit 2 · Reading 2 — short answers",
 "30": "Unit 2 · Listening practice",
 "31": "Unit 2 · Listening script",
 "32": "Unit 2 · Writing 1 — an information text from a box of notes",
 "33": "Unit 2 · Writing 2 — the email of at least 80 words",
 "34": "Unit 3 · Travel",
 "35": "Unit 3 · Vocabulary — the twelve pieces of equipment",
 "36": "Unit 3 · Vocabulary — the twelve transport verbs",
 "37": "Unit 3 · Vocabulary practice",
 "38": "Unit 3 · Grammar 1 — going to and will",
 "39": "Unit 3 · Grammar 2 — present simple for timetables",
 "40": "Unit 3 · Grammar practice",
 "41": "Unit 3 · Grammar and vocabulary — the ten-gap text",
 "42": "Unit 3 · Reading 1 — matching five texts",
 "43": "Unit 3 · Reading 2 — short answers",
 "44": "Unit 3 · Listening practice",
 "45": "Unit 3 · Listening script",
 "46": "Unit 3 · Writing 1 — a paragraph from a box of notes",
 "47": "Unit 3 · Writing 2 — the email of at least 80 words",
 "48": "Before you start · twenty items from all three units",
 "49": "Review · Units 1 and 2 — words and grammar",
 "50": "Review · Units 1 and 2 — reading and writing",
 "51": "Review · Unit 3 — words and grammar",
 "52": "Review · Unit 3 — reading and writing",
 "53": "WOW! Learning Club — months and seasons",
 "54": "WOW! Learning Club — need and does not need",
 "55": "Test skills · Listening 1 — five items, three pictures each",
 "56": "Test skills · Listening 2 — five statements, true or false",
 "57": "Test skills · Grammar and vocabulary — the ten-gap text",
 "58": "Test skills · Reading 1 — match five texts to six",
 "59": "Test skills · Reading 2 — five written answers",
 "60": "Test skills · Writing 1 — the paragraph from a notes box",
 "61": "Test skills · Writing 2 — the email",
 "62": "Mock paper A · cover page",
 "63": "Mock paper A · test page 1 of 8",
 "64": "Mock paper A · test page 2 of 8",
 "65": "Mock paper A · test page 3 of 8",
 "66": "Mock paper A · test page 4 of 8",
 "67": "Mock paper A · test page 5 of 8",
 "68": "Mock paper A · test page 6 of 8",
 "69": "Mock paper A · test page 7 of 8",
 "70": "Mock paper A · test page 8 of 8",
 "71": "Mock paper B · cover page",
 "72": "Mock paper B · test page 1 of 8",
 "73": "Mock paper B · test page 2 of 8",
 "74": "Mock paper B · test page 3 of 8",
 "75": "Mock paper B · test page 4 of 8",
 "76": "Mock paper B · test page 5 of 8",
 "77": "Mock paper B · test page 6 of 8",
 "78": "Mock paper B · test page 7 of 8",
 "79": "Mock paper B · test page 8 of 8",
 "80": "The night before the paper",
 "81": "Vocabulary with meanings — Units 1 and 2",
 "82": "Vocabulary with meanings — Units 2 and 3",
 "83": "Answers · Unit 1",
 "84": "Answers · Unit 2",
 "85": "Answers · Unit 3",
 "86": "Answers · the review pages and the test skills",
 "87": "Answers · Mock paper A",
 "88": "Answers · Mock paper B",
 "89": "The writing models"
};

const BOOK = {
 "id": "g7-s1-kit-89",
 "title": "Grade 7 · Semester 1",
 "grade": "Grade 7",
 "pages": 89,
 "mockA": 62,
 "mockB": 71,
 "nightBefore": 80,
 "pdf": "../../../handbooks/hb-grade7a.pdf",
};

const BANKS = {
 "A": [
  {
   "page": 7,
   "unit": 1,
   "q": "The ______ draws every picture of the cartoon, one after another.",
   "opts": [
    "animator",
    "presenter",
    "camera operator"
   ],
   "a": 0,
   "tag": "Unit 1 · Words"
  },
  {
   "page": 10,
   "unit": 1,
   "q": "My uncle has worked at the studio ______ 2015.",
   "opts": [
    "since",
    "for",
    "from"
   ],
   "a": 0,
   "tag": "Unit 1 · Grammar 1 — since and for"
  },
  {
   "page": 11,
   "unit": 1,
   "q": "We ______ the aquarium on Friday. I have already bought the tickets.",
   "opts": [
    "are visiting",
    "visit",
    "visited"
   ],
   "a": 0,
   "tag": "Unit 1 · Grammar 2 — present continuous for the future"
  },
  {
   "page": 21,
   "unit": 2,
   "q": "A hedgehog has sharp ______ all over its back.",
   "opts": [
    "spines",
    "scales",
    "flippers"
   ],
   "a": 0,
   "tag": "Unit 2 · Words — body parts"
  },
  {
   "page": 24,
   "unit": 2,
   "q": "It has six legs and no wings, so it ______ be a bird.",
   "opts": [
    "can't",
    "must",
    "might"
   ],
   "a": 0,
   "tag": "Unit 2 · Grammar 1 — modals of deduction"
  },
  {
   "page": 25,
   "unit": 2,
   "q": "If it ______ tomorrow, we will stay in the hotel.",
   "opts": [
    "rains",
    "will rain",
    "rained"
   ],
   "a": 0,
   "tag": "Unit 2 · Grammar 2 — first conditional"
  },
  {
   "page": 38,
   "unit": 3,
   "q": "The phone is ringing. I ______ it.",
   "opts": [
    "'ll answer",
    "'m going to answer",
    "answer"
   ],
   "a": 0,
   "tag": "Unit 3 · Grammar 1 — going to and will"
  },
  {
   "page": 39,
   "unit": 3,
   "q": "The train ______ at seven fifteen tomorrow morning.",
   "opts": [
    "leaves",
    "leave",
    "leaving"
   ],
   "a": 0,
   "tag": "Unit 3 · Grammar 2 — present simple for timetables"
  }
 ],
 "B": [
  {
   "page": 7,
   "unit": 1,
   "q": "The ______ paints the actor's face before the show.",
   "opts": [
    "make-up artist",
    "sound editor",
    "stunt performer"
   ],
   "a": 0,
   "tag": "Unit 1 · Words"
  },
  {
   "page": 10,
   "unit": 1,
   "q": "She has lived in Muscat ______ six years.",
   "opts": [
    "for",
    "since",
    "from"
   ],
   "a": 0,
   "tag": "Unit 1 · Grammar 1 — since and for"
  },
  {
   "page": 11,
   "unit": 1,
   "q": "They ______ at the door at six o'clock. The seats are booked.",
   "opts": [
    "are meeting",
    "meet",
    "met"
   ],
   "a": 0,
   "tag": "Unit 1 · Grammar 2 — present continuous for the future"
  },
  {
   "page": 21,
   "unit": 2,
   "q": "A camel keeps fat in the ______ on its back.",
   "opts": [
    "hump",
    "horn",
    "claw"
   ],
   "a": 0,
   "tag": "Unit 2 · Words — body parts"
  },
  {
   "page": 24,
   "unit": 2,
   "q": "It has a hump and long eyelashes, so it ______ be a camel.",
   "opts": [
    "must",
    "can't",
    "might"
   ],
   "a": 0,
   "tag": "Unit 2 · Grammar 1 — modals of deduction"
  },
  {
   "page": 25,
   "unit": 2,
   "q": "If you don't hurry, you ______ the train.",
   "opts": [
    "will miss",
    "miss",
    "missed"
   ],
   "a": 0,
   "tag": "Unit 2 · Grammar 2 — first conditional"
  },
  {
   "page": 38,
   "unit": 3,
   "q": "Look at those clouds. It ______ rain.",
   "opts": [
    "is going to",
    "will",
    "rains"
   ],
   "a": 0,
   "tag": "Unit 3 · Grammar 1 — going to and will"
  },
  {
   "page": 39,
   "unit": 3,
   "q": "The museum ______ at ten every day.",
   "opts": [
    "opens",
    "open",
    "opening"
   ],
   "a": 0,
   "tag": "Unit 3 · Grammar 2 — present simple for timetables"
  }
 ]
};
