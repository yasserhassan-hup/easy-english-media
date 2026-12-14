/* =====================================================================
   Easy English with Yasser Hassan
   GAME DATA · Grade 6 · Semester 1 · Unit 1 "Free-time fun"
   ---------------------------------------------------------------------
   This file holds only the words and the questions.
   index.html holds the game itself.
   To make a game for another unit, copy this file, change the content
   below, and point index.html at the new file. The engine does not
   need to change.
   ===================================================================== */

window.UNIT_DATA = {
  meta: {
    grade: "Grade 6",
    term: "Semester 1",
    unit: "Unit 1",
    title: "Free-time fun",
    chip: "Grade 6 · Unit 1",
    lede: "Present simple or present continuous?",
    arLine: "لعبة تفاعلية عن المضارع البسيط والمضارع المستمر · ٤ جولات و٢٩ سؤالاً"
  },

  rules: [
    { t: "Present simple",
      ex: "I do karate every Monday.\nShe plays hockey.",
      d: "Habits and routines. Add s for he, she and it." },
    { t: "Present continuous",
      ex: "Look! I’m doing karate now.\nIs he running?",
      d: "What is happening now. am / is / are + verb-ing. Signal words: now, at the moment, Look, Listen." },
    { t: "Simple or continuous?",
      ex: "I usually play volleyball, but today we’re playing hockey.",
      d: "The simple tells us what we usually do. The continuous tells us what is different today." },
    { t: "State verbs",
      ex: "I like this song.\nDo you know this song?",
      d: "Feelings and thoughts (like, love, hate, know, want, need, understand) stay in the present simple. Say “I like it”, not “I am liking it”." }
  ],

  rounds: [
    {
      n: 1, type: "sort",
      title: "Every day or right now?",
      ar: "كل يوم أم الآن؟",
      instr: "Is it a habit or happening now?",
      arInstr: "هل هي عادة أم تحدث الآن؟",
      items: [
        { s: "Look! Hamad is playing hockey.", a: "now",
          why: "“Look!” tells us it is happening now, so we use the present continuous: <b>is playing.</b>" },
        { s: "I go skiing every winter.", a: "simple",
          why: "“every winter” is a routine, so we use the present simple: <b>go.</b>" },
        { s: "My sister does gymnastics on Thursdays.", a: "simple",
          why: "“on Thursdays” is a habit, so we use the present simple: <b>does.</b>" },
        { s: "They are making a model at the moment.", a: "now",
          why: "“at the moment” means now, so we use the present continuous: <b>are making.</b>" },
        { s: "We play board games on rainy days.", a: "simple",
          why: "“on rainy days” is a routine, so we use the present simple: <b>play.</b>" },
        { s: "Listen! Dana is playing the guitar.", a: "now",
          why: "“Listen!” shows it is happening now, so we use the present continuous: <b>is playing.</b>" },
        { s: "He collects cards of famous players.", a: "simple",
          why: "This is something he always does, so we use the present simple: <b>collects.</b>" },
        { s: "She is writing her diary right now.", a: "now",
          why: "“right now” means at this moment, so we use the present continuous: <b>is writing.</b>" }
      ]
    },
    {
      n: 2, type: "choice",
      title: "Choose the right form",
      ar: "اختر الصيغة الصحيحة",
      instr: "Tap the form that fits the sentence.",
      arInstr: "اختر الصيغة الصحيحة للفراغ.",
      items: [
        { pre: "My brother", post: "swimming every Friday.", opts: ["goes", "is going", "go"], a: 0,
          why: "“every Friday” is a routine, so we use the present simple: <b>goes.</b>" },
        { pre: "Look! The children", post: "hockey in the playground.", opts: ["play", "are playing", "plays"], a: 1,
          why: "“Look!” shows it is happening now, so we use the present continuous: <b>are playing.</b>" },
        { pre: "Dana", post: "gymnastics at the sports club.", opts: ["is doing", "does", "do"], a: 1,
          why: "A regular activity, so we use the present simple: <b>does</b> (he, she, it + s)." },
        { pre: "Listen! Someone", post: "the guitar.", opts: ["plays", "is playing", "play"], a: 1,
          why: "“Listen!” shows it is happening now, so we use the present continuous: <b>is playing.</b>" },
        { pre: "We", post: "board games on rainy days.", opts: ["play", "are playing", "plays"], a: 0,
          why: "“on rainy days” is a habit, so we use the present simple: <b>play.</b>" },
        { pre: "At the moment, Salim", post: "a video about his town.", opts: ["makes", "is making", "make"], a: 1,
          why: "“At the moment” means now, so we use the present continuous: <b>is making.</b>" },
        { pre: "My uncle", post: "table tennis very well.", opts: ["plays", "is playing", "play"], a: 0,
          why: "A general fact about him, so we use the present simple: <b>plays.</b>" },
        { pre: "Be quiet! The baby", post: "cartoons.", opts: ["watches", "is watching", "watch"], a: 1,
          why: "It is happening now, so we use the present continuous: <b>is watching.</b>" },
        { pre: "I", post: "cycling with my cousins after school.", opts: ["go", "am going", "goes"], a: 0,
          why: "“after school” is a routine, so we use the present simple: <b>go.</b>" },
        { pre: "Right now, they", post: "ice skating at the mall.", opts: ["go", "are going", "goes"], a: 1,
          why: "“Right now” means now, so we use the present continuous: <b>are going.</b>" }
      ]
    },
    {
      n: 3, type: "choice",
      title: "State verbs",
      ar: "أفعال الحالة",
      instr: "Feelings and thoughts stay in the present simple.",
      arInstr: "أفعال الحالة لا تأخذ ing.",
      items: [
        { pre: "I", post: "this song. It’s great!", opts: ["like", "am liking", "likes"], a: 0,
          why: "“like” is a feeling, so we use the present simple: <b>like.</b> We do not say “am liking”." },
        { pre: "Do you", post: "the answer?", opts: ["knowing", "are knowing", "know"], a: 2,
          why: "“know” is a thought, so we use the present simple: <b>know.</b>" },
        { pre: "She", post: "a new skateboard.", opts: ["is wanting", "wants", "want"], a: 1,
          why: "“want” is a state verb, so we use the present simple: <b>wants.</b>" },
        { pre: "We", post: "help with our project.", opts: ["need", "are needing", "needs"], a: 0,
          why: "“need” is a state verb, so we use the present simple: <b>need.</b>" },
        { pre: "He", post: "playing video games all day.", opts: ["is hating", "hate", "hates"], a: 2,
          why: "“hate” is a feeling, so we use the present simple: <b>hates.</b>" },
        { pre: "I", post: "understand this question.", opts: ["am not", "don’t", "doesn’t"], a: 1,
          why: "“understand” is a state verb. The negative is <b>don’t</b> + verb." }
      ]
    },
    {
      n: 4, type: "build",
      title: "Build the sentence",
      ar: "كوّن الجملة",
      instr: "Tap the words in the right order.",
      arInstr: "اضغط الكلمات بالترتيب الصحيح.",
      items: [
        { words: ["She", "plays", "hockey", "every", "Monday."],
          why: "“every Monday” is a routine, so we use the present simple: <b>She plays hockey every Monday.</b>" },
        { words: ["Look!", "He", "is", "doing", "karate."],
          why: "“Look!” shows it is happening now, so we use the present continuous: <b>Look! He is doing karate.</b>" },
        { words: ["They", "are", "watching", "cartoons", "now."],
          why: "“now” means at this moment, so we use the present continuous: <b>They are watching cartoons now.</b>" },
        { words: ["My", "sister", "collects", "cards."],
          why: "A routine, so we use the present simple with s: <b>My sister collects cards.</b>" },
        { words: ["I", "am", "making", "a", "model", "today."],
          why: "It is happening today, so we use the present continuous: <b>I am making a model today.</b>" }
      ]
    }
  ]
};
