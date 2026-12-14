/* Grade 7 · Term 1 · Unit 2 "Awesome animals" — authored sections.
   Word lists and the grammar sequence follow the unit's own study pack
   (Grade 7 · Term 1 · Unit 2, "Awesome Animals", based on Oman 7A).
   Every text below was written for this platform; no text is copied from the
   Class Book, the Teacher's Book or the study pack.

   Loaded as a classic script before the app module, after g7a-u1-content.js.
   The app calls window.G7A1(section, unit, {d, E}); this file answers for
   unit 2 and passes every other call to the previous handler. */
(function () {
  "use strict";

  var BODY = [
    ["beak", "منقار", "A bird picks up food with its beak."],
    ["tongue", "لسان", "A cat uses its tongue to drink water."],
    ["hump", "سنام", "A camel keeps fat in its hump."],
    ["whiskers", "شوارب", "A cat feels its way with its whiskers."],
    ["antennae", "قرون استشعار", "An insect touches things with its antennae."],
    ["spines", "أشواك", "A hedgehog has sharp spines on its back."],
    ["scales", "حراشف", "A fish is covered in small scales."],
    ["fin", "زعنفة", "A fish steers with its tail fin."],
    ["paws", "كفوف", "A cat has soft paws and walks quietly."],
    ["claws", "مخالب", "An eagle holds its food with its claws."],
    ["flippers", "زعانف السباحة", "A turtle swims with its flippers."],
    ["horns", "قرون", "An oryx has two long horns."]
  ];

  var VERBS = [
    ["bite", "يعضّ", "Some dogs bite if you touch their food."],
    ["sting", "يلسع", "A bee can sting you if you are not careful."],
    ["roar", "يزأر", "A lion roars at night."],
    ["fight", "يتقاتل", "Two males sometimes fight over food."],
    ["dive", "يغوص", "A dolphin dives under the boat."],
    ["dig", "يحفر", "A rabbit digs a hole in the ground."],
    ["hide", "يختبئ", "The lizard hides under a stone."],
    ["lay eggs", "يضع بيضاً", "A turtle lays eggs on the beach."],
    ["curl up", "يتكوّر", "A hedgehog curls up when it is afraid."],
    ["fly away", "يطير بعيداً", "The birds fly away when we come near."],
    ["run away", "يهرب", "The gazelle runs away from the car."],
    ["die", "يموت", "Plants die without water."]
  ];

  function esc(d, s) { return d ? d(s) : s; }

  function wordBlock(d, list) {
    return list.map(function (w) {
      return '<div style="padding:9px 0;border-bottom:1px solid #eceff1">' +
        '<div><b>' + esc(d, w[0]) + '</b> <span style="color:#6b7a80">·</span> ' +
        '<span class="ar" style="color:#4a5a60">' + esc(d, w[1]) + '</span></div>' +
        '<div style="color:#5a6a70;font-size:14px;margin-top:2px">' + esc(d, w[2]) + '</div>' +
        '</div>';
    }).join("");
  }

  function h3(en, ar) {
    return '<h3 style="margin:18px 0 4px">' + en + ' <span class="ar" style="color:#4a5a60">· ' + ar + '</span></h3>';
  }

  function note(html) {
    return '<div class="panel" style="background:#f4f9fa;border-radius:10px;padding:12px 14px;margin:14px 0">' + html + '</div>';
  }

  var S = {};

  /* ---------------- Vocabulary ---------------- */
  S.vocab = function (d) {
    return '<p style="color:#4a5a60">This unit has two word sets: the parts of an animal\'s body, and the verbs we use for what animals do. ' +
      'Learn one set, then the other. <span class="ar">هذه الوحدة فيها مجموعتان من المفردات: أجزاء جسم الحيوان، وأفعال الحيوانات.</span></p>' +
      h3("Animal body parts", "أجزاء جسم الحيوان") +
      wordBlock(d, BODY) +
      note('<b>Word pairs · أزواج الكلمات</b><br>One animal, one part: a bird has a <b>beak</b>, a fish has <b>scales</b> and <b>fins</b>, ' +
        'a cat has <b>whiskers</b> and <b>paws</b>, an oryx has <b>horns</b>, a hedgehog has <b>spines</b>, a camel has a <b>hump</b>. ' +
        '<span class="ar">اربط كل حيوان بالجزء الذي يميزه.</span>') +
      h3("Animal verbs", "أفعال الحيوانات") +
      wordBlock(d, VERBS) +
      note('<b>Irregular past forms · الماضي الشاذ</b><br>bite – bit · fight – fought · dig – dug · hide – hid · lay – laid · fly – flew · run – ran · die – died. ' +
        '<span class="ar">احفظ الماضي مع الفعل: هذه الأفعال لا تأخذ ed.</span>');
  };

  /* ---------------- Vocabulary practice ---------------- */
  S.vprac = function (d, E) {
    var qs = [
      { q: "A camel keeps fat in its ___.", o: ["hump", "beak", "fin"], a: 0 },
      { q: "A bird eats with its ___.", o: ["paws", "beak", "flippers"], a: 1 },
      { q: "A hedgehog has sharp ___ on its back.", o: ["whiskers", "scales", "spines"], a: 2 },
      { q: "A fish swims with its ___.", o: ["fin", "claws", "horns"], a: 0 },
      { q: "An insect feels the air with its ___.", o: ["tongue", "antennae", "hump"], a: 1 },
      { q: "A turtle lays its eggs on the beach and then ___ them in the sand.", o: ["digs", "roars", "stings"], a: 0 },
      { q: "When it is afraid, a hedgehog ___ into a ball.", o: ["flies away", "curls up", "lays eggs"], a: 1 },
      { q: "A bee can ___ you if you touch it.", o: ["sting", "bite", "roar"], a: 0 },
      { q: "Which word does NOT belong in the group?", o: ["claws", "paws", "scales"], a: 2 },
      { q: "The gazelle saw the car and ___ across the field.", o: ["ran away", "dug", "hid"], a: 0 }
    ];
    return E(qs, "g7a2-vprac", '<p>Ten questions on this unit\'s words. Choose a, b or c. ' +
      '<span class="ar">عشرة أسئلة على مفردات الوحدة: اختر أ أو ب أو ج.</span></p>') +
      '<div class="panel" style="margin-top:14px"><b>Now write · اكتب الآن</b><p style="margin:6px 0 0">' +
      'Choose one animal you have seen in Oman. Write three sentences: one about its body, one about what it does, ' +
      'and one about what it does when it is afraid. <span class="ar">اختر حيواناً رأيته في عُمان واكتب ثلاث جمل: عن جسمه، وعما يفعله، وعما يفعله عندما يخاف.</span></p></div>';
  };

  /* ---------------- Grammar 2: first conditional ---------------- */
  S.g2 = function (d, E) {
    var qs = [
      { q: "If you ___ to the animal park, you will see the oryx.", o: ["go", "will go", "went"], a: 0 },
      { q: "If it ___, we will stay at home.", o: ["will rain", "rains", "rained"], a: 1 },
      { q: "The camel ___ thirsty if it does not drink.", o: ["is", "will be", "was"], a: 1 },
      { q: "If you are quiet, the birds ___ away.", o: ["will not fly", "do not fly", "did not fly"], a: 0 },
      { q: "What ___ if the fish swims away?", o: ["will happen", "happens", "happened"], a: 0 },
      { q: "We will go to the beach if the weather ___ good.", o: ["will be", "is", "was"], a: 1 },
      { q: "Which sentence is correct?", o: ["If I will see a snake, I will run.", "If I see a snake, I will run.", "If I see a snake, I run will."], a: 1 }
    ];
    return '<p style="color:#4a5a60">Use the first conditional for something real that may happen in the future, and its result. ' +
      '<span class="ar">نستخدم الجملة الشرطية الأولى لحدث حقيقي محتمل في المستقبل ونتيجته.</span></p>' +
      note('<b>Form · الصيغة</b><br>' +
        '<div style="margin:6px 0;line-height:1.7"><b>If</b> + present simple, <b>will</b> + base verb</div>' +
        '<div>If it <b>rains</b>, we <b>will stay</b> at home. · If you <b>come</b> with us, you<b>\'ll see</b> the best animals.</div>' +
        '<div style="margin-top:6px">Negative: If you <b>don\'t</b> hurry, we <b>won\'t</b> catch the bus.</div>' +
        '<div>The if-part can come second, and then there is no comma: We <b>will stay</b> at home if it <b>rains</b>.</div>' +
        '<div style="margin-top:6px">Never use <b>will</b> after <b>if</b>: <s>If it will rain</s> → If it rains.</div>') +
      note('<b>Watch out · انتبه</b><br>The result can also be an imperative: <i>If you find a hedgehog, don\'t touch it.</i>' +
        '<div style="margin-top:6px" class="ar">النتيجة قد تكون جملة أمر: إذا وجدت قنفذاً فلا تلمسه.</div>') +
      '<h3 style="margin:16px 0 6px">Practice <span class="ar" style="color:#4a5a60">· تدريب</span></h3>' +
      E(qs, "g7a2-g2", "");
  };

  /* ---------------- Reading 1: a folk tale ---------------- */
  S.r1 = function (d, E) {
    var tale =
      '<div class="read" style="background:#fffdf6;border:1px solid #f0e6cf;border-radius:10px;padding:14px">' +
      '<h3 style="margin:0 0 10px">The oryx and the falcon <span class="ar" style="color:#4a5a60">· المها والصقر</span></h3>' +
      '<p style="margin:0 0 10px">An oryx was drinking at the edge of the wadi when a falcon landed on a rock beside her. ' +
      '"Come with me," said the falcon. "If you come with me, you will see the whole desert from the sky. You will never be thirsty again."</p>' +
      '<p style="margin:0 0 10px">The oryx looked at her own long horns in the water. "I cannot fly," she said. "That can\'t be right. ' +
      'I have horns, not wings."</p>' +
      '<p style="margin:0 0 10px">"Then I will bring the sky down to you," said the falcon, and he flew up until he was a small dark mark. ' +
      'The oryx waited. The sun moved. At last the falcon came back with a drop of water in his beak, and put it on the hot stone. ' +
      'It dried before she could drink it.</p>' +
      '<p style="margin:0 0 10px">The oryx laughed. "You may be fast, but you can\'t carry the wadi on your back. I will stay here, ' +
      'where the water is, and you can visit me when you are thirsty."</p>' +
      '<p style="margin:0 0 0">So the falcon visits her still, in the cool hour before sunset. If you are quiet at a wadi in the evening, ' +
      'you may see them together: the bird who owns the sky, and the animal who knows where the water is.</p>' +
      '</div>';
    var qs = [
      { q: "Where does the story happen?", o: ["at the edge of a wadi", "on a mountain top", "in a city market"], a: 0 },
      { q: "What does the falcon promise the oryx?", o: ["food for the winter", "the whole desert from the sky", "a new pair of horns"], a: 1 },
      { q: "Why does the oryx say she cannot fly?", o: ["she has horns, not wings", "she is too old", "she is afraid of the sky"], a: 0 },
      { q: "What happens to the drop of water?", o: ["the oryx drinks it", "it dries on the hot stone", "the falcon takes it back"], a: 1 },
      { q: "When does the falcon visit the oryx now?", o: ["before sunset", "at midnight", "in the early morning"], a: 0 },
      { q: "Which sentence best gives the lesson of the story?", o: ["A bird is better than an animal.", "Everyone is strong in their own place.", "Never talk to birds."], a: 1 }
    ];
    return '<p style="color:#4a5a60">Read the folk tale, then answer the questions. ' +
      '<span class="ar">اقرأ الحكاية الشعبية ثم أجب عن الأسئلة.</span></p>' + tale +
      note('<b>Literature: a folk tale · الأدب: الحكاية الشعبية</b><br>A folk tale is a story people tell to each other, so nobody knows who wrote it. ' +
        'It usually has two animals or two people, a problem between them, and a lesson at the end. It uses <b>said</b> a lot, and the past simple. ' +
        '<span class="ar">الحكاية الشعبية: شخصيتان، مشكلة، ودرس في النهاية، وتُروى بالماضي.</span>') +
      E(qs, "g7a2-r1", "");
  };

  /* ---------------- Reading 2: an information text ---------------- */
  S.r2 = function (d, E) {
    var text =
      '<div class="read" style="background:#f3fbf7;border:1px solid #cfe9dc;border-radius:10px;padding:14px">' +
      '<h3 style="margin:0 0 2px;color:#0b6b4f">The Arabian oryx <span class="ar" style="color:#3b5a4e">· المها العربية</span></h3>' +
      '<p style="margin:0 0 8px"><i>An animal that came back from the edge.</i></p>' +
      '<p style="margin:0 0 8px">The Arabian oryx is a white antelope with two long, straight horns. It lives in the deserts of Oman, ' +
      'where the ground is hot and dry. It can walk for many kilometres without drinking, because it takes water from the plants it eats.</p>' +
      '<p style="margin:0 0 8px">Its white coat is useful. The sun shines back off it, so the animal does not get too hot. In the middle of ' +
      'the day the oryx digs a shallow hole in the shade and lies in it, and it feeds early in the morning and late in the evening.</p>' +
      '<p style="margin:0 0 8px">Hunters killed almost all of them, and by 1972 there were no oryx left in the wild in Oman. Then a few ' +
      'were bred in zoos, and in 1982 the first animals came home to the desert. Today you can see them again in the wild, and in the ' +
      'Oman Mammal House in Al Amerat.</p>' +
      '<p style="margin:0">If you drive in the desert at night, drive slowly. An oryx on the road looks white in your lights, and it will ' +
      'not move quickly.</p>' +
      '</div>';
    var qs = [
      { q: "The oryx is a kind of ___.", o: ["antelope", "hedgehog", "falcon"], a: 0 },
      { q: "How does it get water?", o: ["from the plants it eats", "from the sea", "from rivers"], a: 0 },
      { q: "Why is its white coat useful?", o: ["it shines the sun back", "it keeps it warm at night", "it hides it in the sand"], a: 0 },
      { q: "There were no oryx left in the wild in Oman in ___.", o: ["1972", "1982", "2020"], a: 0 },
      { q: "The text tells drivers to drive slowly at night because ___.", o: ["the road is bad", "oryx on the road do not move quickly", "there are no lights"], a: 1 },
      { q: "Which sentence is true about this text?", o: ["It gives facts in the present simple.", "It is a letter to a friend.", "It tells a story in the past."], a: 0 }
    ];
    return '<p style="color:#4a5a60">Read the information text, then answer the questions. ' +
      '<span class="ar">اقرأ النص المعلوماتي ثم أجب عن الأسئلة.</span></p>' + text +
      note('<b>Literacy: an information text · النص المعلوماتي</b><br>An information text gives facts, not a story. It uses the present simple ' +
        '(<i>The oryx lives…</i>), it groups the facts into paragraphs, and it often ends with advice. ' +
        '<span class="ar">النص المعلوماتي: حقائق في المضارع البسيط، فقرة لكل فكرة، ونصيحة في النهاية.</span>') +
      E(qs, "g7a2-r2", "");
  };

  /* ---------------- Writing ---------------- */
  S.w = function (d) {
    return '<p style="color:#4a5a60">In this lesson you write an information text about an animal you know. ' +
      '<span class="ar">في هذا الدرس تكتب نصاً معلوماتياً عن حيوان تعرفه.</span></p>' +
      '<h3 style="margin:14px 0 6px">A model <span class="ar" style="color:#4a5a60">· نموذج</span></h3>' +
      '<div class="read" style="background:#f7f9fb;border:1px solid #e3e9ee;border-radius:10px;padding:14px">' +
      '<p style="margin:0 0 2px"><b style="color:#1f4e79">The desert hedgehog</b></p>' +
      '<p style="margin:0 0 8px">The desert hedgehog is a small animal that lives in the dry valleys of Oman. It has about 5,000 ' +
      'sharp spines on its back and soft fur on its face.</p>' +
      '<p style="margin:0 0 8px">It sleeps during the day and looks for food at night. It eats insects and snails, so it is useful ' +
      'in a garden. If it is afraid, it curls up into a ball, and its spines protect it.</p>' +
      '<p style="margin:0 0 8px">If you find one, do not touch it. Put a little water in a dish near the wall, and it will drink ' +
      'when it is ready.</p>' +
      '<p style="margin:0">Hedgehogs must be one of the quietest animals in the country.</p>' +
      '</div>' +
      note('<b>How to write an information text · كيف تكتب نصاً معلوماتياً</b>' +
        '<ol style="margin:6px 0 0 18px;padding:0">' +
        '<li>Start with a name and one sentence that says what the animal is.</li>' +
        '<li>Describe its body in the present simple: <i>It has… It is…</i></li>' +
        '<li>Say where it lives, what it eats and what it does.</li>' +
        '<li>Add one conditional sentence: <i>If it is afraid, it will…</i></li>' +
        '<li>Finish with one deduction of your own: <i>It must be…</i></li>' +
        '</ol>' +
        '<div style="margin-top:6px" class="ar">ابدأ بالاسم وجملة تعريف، ثم الوصف في المضارع البسيط، ثم المكان والغذاء والسلوك، ثم جملة شرطية، وأخيراً استنتاج بـ must.</div>') +
      '<h3 style="margin:16px 0 6px">Your task <span class="ar" style="color:#4a5a60">· مهمتك</span></h3>' +
      '<div class="panel"><p style="margin:0 0 8px">Write an information text of 60-80 words about an animal you have seen in Oman, ' +
      'or an animal you would like to see. <span class="ar">اكتب نصاً معلوماتياً من ٦٠ إلى ٨٠ كلمة عن حيوان رأيته في عُمان أو تحب أن تراه.</span></p>' +
      '<p style="margin:0"><b>Check your text:</b> name and first sentence · what it looks like · where it lives · what it eats · ' +
      'one sentence with <i>if</i> · one sentence with <i>must</i> or <i>can\'t</i> · present simple · capital letters and full stops.</p></div>' +
      '<details style="margin-top:12px"><summary>Show a model answer · عرض إجابة نموذجية</summary>' +
      '<div class="read" style="margin-top:8px;background:#fffdf6;border:1px solid #f0e6cf;border-radius:10px;padding:12px">' +
      '<p style="margin:0 0 2px"><b>The Arabian oryx</b></p>' +
      '<p style="margin:0 0 8px">The Arabian oryx is a white antelope that lives in the desert. It has two long horns and a white coat ' +
      'that shines the sun away.</p>' +
      '<p style="margin:0 0 8px">It eats desert plants, and it can go for weeks without drinking. If the day is very hot, it digs a ' +
      'shallow hole in the shade and waits there.</p>' +
      '<p style="margin:0">It can\'t be easy to live in the desert, but the oryx is at home there.</p>' +
      '</div></details>';
  };

  function ensureCss() {
    if (document.getElementById("g7a2-css")) return;
    var st = document.createElement("style");
    st.id = "g7a2-css";
    st.textContent = ".g7a1 .ar{unicode-bidi:isolate}.g7a1 table{border-collapse:collapse}";
    document.head.appendChild(st);
  }

  /* Dictionary entries for the platform's unit dictionary (the Dictionary tab and
     the Grade 7 dictionary page both read this). Same word data as the lesson. */
  var DICT = BODY.concat(VERBS).map(function (w) {
    var slug = w[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return {
      w: w[0], pos: w[0].indexOf(" ") === -1 ? "noun" : "verb", f: slug, sp: w[0],
      s: [{ ar: w[1], ex: w[2], g: ["7"], t: "Awesome animals (Term 1)", u: ["g7a/u2"] }]
    };
  });
  window.G7A1_DICT = (window.G7A1_DICT || []).concat(DICT);

  var prev = window.G7A1;

  window.G7A1 = function (sec, unit, ctx) {
    if (unit === 2 && S[sec]) {
      var d = ctx && ctx.d, E = ctx && ctx.E;
      try {
        ensureCss();
        return '<div class="g7a1">' + S[sec](d, E) + '</div>';
      } catch (e) {
        return null;
      }
    }
    return prev ? prev(sec, unit, ctx) : null;
  };
})();
