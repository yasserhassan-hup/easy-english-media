/* Grade 7 · Term 1 · Unit 3 "Travel" — authored sections.
   Word lists and the grammar sequence follow the unit's own study pack
   (Grade 7 · Term 1 · Unit 3, "Travel", based on Oman 7A).
   Every text below was written for this platform; no text is copied from the
   Class Book, the Teacher's Book or the study pack.

   Loaded as a classic script before the app module, after g7a-u1-content.js and
   g7a-u2-content.js. The app calls window.G7A1(section, unit, {d, E}); this file
   answers for unit 3 and passes every other call to the previous handler. */
(function () {
  "use strict";

  var KIT = [
    ["passport", "جواز سفر", "You show your passport at the airport."],
    ["guidebook", "دليل سياحي", "The guidebook shows the best places to visit."],
    ["charger", "شاحن", "I need my charger because my phone is nearly empty."],
    ["suitcase", "حقيبة سفر", "She put her clothes in the suitcase."],
    ["raincoat", "معطف مطر", "Take a raincoat because it may rain in Salalah."],
    ["medicine", "دواء", "Put the medicine in your washbag."],
    ["umbrella", "مظلة", "We opened the umbrella when the rain started."],
    ["flip-flops", "نعال شاطئ", "We wear flip-flops on the beach."],
    ["pillow", "وسادة", "The pillow on the train was very small."],
    ["washbag", "حقيبة أدوات النظافة", "My toothbrush and soap are in the washbag."],
    ["toothbrush", "فرشاة أسنان", "I forgot my toothbrush at the hotel."],
    ["soap", "صابون", "There was no soap in the bathroom."]
  ];

  var TRAVEL = [
    ["pack your suitcase", "يحزم حقيبته", "I pack my suitcase the night before the journey."],
    ["go on a journey", "يذهب في رحلة", "They went on a long journey by bus."],
    ["travel by train", "يسافر بالقطار", "We travel by train when we go to Sohar."],
    ["catch a bus", "يلحق بالحافلة", "We must leave now to catch the bus."],
    ["get on", "يصعد إلى", "Get on the bus at the front."],
    ["get off", "ينزل من", "We get off the train at the last station."],
    ["take off", "تقلع (الطائرة)", "The plane takes off at seven."],
    ["land", "تهبط", "The plane lands in Muscat at ten past nine."],
    ["arrive", "يصل", "We arrive at the hotel in the afternoon."],
    ["leave", "يغادر", "The bus leaves from the station every hour."],
    ["explore", "يستكشف", "We are going to explore the old town."],
    ["take a seat", "يجلس", "Please take a seat and wait for your name."]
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
    return '<p style="color:#4a5a60">This unit has two word sets: what you put in your bag, and the verbs of a journey. ' +
      'Learn one set, then the other. <span class="ar">هذه الوحدة فيها مجموعتان: ما تضعه في حقيبتك، وأفعال الرحلة.</span></p>' +
      h3("Holiday equipment", "معدّات العطلة") +
      wordBlock(d, KIT) +
      note('<b>Three bags · ثلاث حقائب</b><br>Not every bag is a suitcase: a <b>washbag</b> holds your toothbrush and soap, ' +
        'a <b>backpack</b> goes on your back for a short walk, and a <b>suitcase</b> holds your clothes for the whole trip. ' +
        '<span class="ar">حقيبة السفر للسفر الطويل، وحقيبة النظافة للأدوات الصغيرة.</span>') +
      h3("Transport verbs", "أفعال السفر") +
      wordBlock(d, TRAVEL) +
      note('<b>Get on / get off · يصعد وينزل</b><br>We <b>get on</b> and <b>get off</b> a bus, a train or a plane, ' +
        'but we <b>get in</b> and <b>get out of</b> a car or a taxi. A plane <b>takes off</b> and <b>lands</b>; ' +
        'a bus <b>leaves</b> and <b>arrives</b>. <span class="ar">نصعد الحافلة والقطار والطائرة بـ get on، ونصعد السيارة بـ get in.</span>');
  };

  /* ---------------- Vocabulary practice ---------------- */
  S.vprac = function (d, E) {
    var qs = [
      { q: "You show your ___ at the airport.", o: ["pillow", "passport", "soap"], a: 1 },
      { q: "I need a ___ because my phone is nearly empty.", o: ["charger", "guidebook", "raincoat"], a: 0 },
      { q: "Put your toothbrush and soap in the ___.", o: ["suitcase", "washbag", "pillow"], a: 1 },
      { q: "We wear ___ on the beach.", o: ["flip-flops", "horns", "medicine"], a: 0 },
      { q: "The plane ___ at seven and ___ in Muscat at nine.", o: ["lands … takes off", "takes off … lands", "leaves … catches"], a: 1 },
      { q: "We must leave now to ___ the bus.", o: ["catch", "get off", "explore"], a: 0 },
      { q: "Please ___ a seat and wait for your name.", o: ["take", "pack", "arrive"], a: 0 },
      { q: "Which word does NOT belong in the group?", o: ["suitcase", "washbag", "land"], a: 2 },
      { q: "Take an umbrella because it ___ rain.", o: ["might", "must", "can't"], a: 0 },
      { q: "We are going to ___ the old town on foot.", o: ["explore", "land", "pack"], a: 0 }
    ];
    return E(qs, "g7a3-vprac", '<p>Ten questions on this unit\'s words. Choose a, b or c. ' +
      '<span class="ar">عشرة أسئلة على مفردات الوحدة: اختر أ أو ب أو ج.</span></p>') +
      '<div class="panel" style="margin-top:14px"><b>Now write · اكتب الآن</b><p style="margin:6px 0 0">' +
      'Write three sentences about a journey you made. Use one thing from your bag, one transport verb, and one time. ' +
      '<span class="ar">اكتب ثلاث جمل عن رحلة قمت بها: استخدم شيئاً من حقيبتك، وفعلاً من أفعال السفر، ووقتاً محدداً.</span></p></div>';
  };

  /* ---------------- Grammar 2: present simple for the future ---------------- */
  S.g2 = function (d, E) {
    var qs = [
      { q: "The train ___ at 7.15 tomorrow morning.", o: ["leaves", "is leaving now", "left"], a: 0 },
      { q: "What time ___ the flight ___?", o: ["does … land", "is … land", "do … lands"], a: 0 },
      { q: "The museum ___ at nine o'clock every day.", o: ["open", "opens", "is opening"], a: 1 },
      { q: "The bus ___ until ten, so we have time.", o: ["doesn't leave", "isn't leave", "not leaves"], a: 0 },
      { q: "The film ___ in ten minutes.", o: ["start", "starts", "is start"], a: 1 },
      { q: "When ___ the ferry ___ in Khasab?", o: ["does … arrive", "do … arrives", "is … arriving"], a: 0 },
      { q: "Which sentence talks about a timetable?", o: ["The plane takes off at 6.40.", "The plane took off at 6.40.", "The plane is taking off, look!"], a: 0 }
    ];
    return '<p style="color:#4a5a60">Use the present simple for timetables: trains, planes, buses, ferries, lessons, films and opening times. ' +
      '<span class="ar">نستخدم المضارع البسيط للجداول: القطارات والطائرات والحافلات والدروس والمواعيد.</span></p>' +
      note('<b>Form · الصيغة</b><br>' +
        '<div style="margin:6px 0;line-height:1.7">The train <b>leaves</b> in 15 minutes. · The film <b>starts</b> at eight.<br>' +
        '<b>What time does</b> the flight <b>land</b>? · It <b>lands</b> at 6.30.<br>' +
        'The bus <b>doesn\'t leave</b> until ten. · <b>Does</b> the ferry <b>arrive</b> at nine?</div>' +
        '<div style="margin-top:6px">The time can be in the sentence or understood: <i>The train leaves in 15 minutes.</i></div>') +
      note('<b>Not the same as a plan · ليست خطة</b><br>A timetable is fixed by the company: <i>The train leaves at 7.15.</i> ' +
        'A plan is your own decision: <i>I\'m going to travel by train.</i> ' +
        '<div style="margin-top:6px" class="ar">الجدول ثابت من الشركة، والخطة قرارك أنت.</div>') +
      '<h3 style="margin:16px 0 6px">Practice <span class="ar" style="color:#4a5a60">· تدريب</span></h3>' +
      E(qs, "g7a3-g2", "");
  };

  /* ---------------- Reading 1: a science fiction story ---------------- */
  S.r1 = function (d, E) {
    var story =
      '<div class="read" style="background:#f6f7ff;border:1px solid #dcdef5;border-radius:10px;padding:14px">' +
      '<h3 style="margin:0 0 10px">The nine o\'clock shuttle <span class="ar" style="color:#4a5a60">· رحلة الساعة التاسعة</span></h3>' +
      '<p style="margin:0 0 10px">Maha had never been off the planet. Now she stood in the cold hall of the spaceport with her father, ' +
      'holding a small bag and a paper ticket. "The shuttle leaves at nine," her father said. "It always leaves at nine. It has left at ' +
      'nine every day for forty years."</p>' +
      '<p style="margin:0 0 10px">At five past nine the door was still closed. A woman in a grey coat spoke into a machine, and then ' +
      'turned to the hall. "The shuttle does not leave today. There is dust in the number two engine."</p>' +
      '<p style="margin:0 0 10px">Maha\'s father looked at his ticket. "We\'ll go tomorrow," he said. "I\'ll take the early bus to the ' +
      'port, and we\'ll be back here by eight."</p>' +
      '<p style="margin:0 0 10px">"No," said Maha. "If we wait, the dust will still be there tomorrow. Let me look at the engine." ' +
      'She had watched her mother clean engines at home for years, and she knew what dust did to a filter.</p>' +
      '<p style="margin:0 0 10px">The woman in the grey coat looked at her for a long time. Then she opened the door to the engine room. ' +
      'Twenty minutes later Maha came out with black hands and a clean filter in a box.</p>' +
      '<p style="margin:0 0 0">The shuttle left at nine forty. Maha sat by the window and watched her planet turn from a country into a ' +
      'small blue ball. "It must be the most beautiful thing I have ever seen," she said.</p>' +
      '</div>';
    var qs = [
      { q: "When does the shuttle leave every day?", o: ["at nine", "at nine forty", "at eight"], a: 0 },
      { q: "Why does the shuttle not leave at five past nine?", o: ["there is dust in an engine", "there is no pilot", "the hall is closed"], a: 0 },
      { q: "What does Maha's father plan to do?", o: ["go home and come back tomorrow", "take a different shuttle", "clean the engine himself"], a: 0 },
      { q: "Why does Maha know about engines?", o: ["she watched her mother clean them", "she read a guidebook", "she works at the port"], a: 0 },
      { q: "What time does the shuttle finally leave?", o: ["nine forty", "nine", "ten"], a: 0 },
      { q: "Which sentence shows a deduction?", o: ["It must be the most beautiful thing I have ever seen.", "We'll go tomorrow.", "The shuttle does not leave today."], a: 0 }
    ];
    return '<p style="color:#4a5a60">Read the science fiction story, then answer the questions. ' +
      '<span class="ar">اقرأ قصة الخيال العلمي ثم أجب عن الأسئلة.</span></p>' + story +
      note('<b>Literature: science fiction · الأدب: الخيال العلمي</b><br>Science fiction happens in the future, or somewhere we cannot go yet. ' +
        'It uses the same grammar as any story, but it puts timetables, machines and journeys in a strange place. ' +
        '<span class="ar">الخيال العلمي: أحداث في المستقبل أو في مكان لا نستطيع الوصول إليه، مع آلات وجداول زمنية.</span>') +
      E(qs, "g7a3-r1", "");
  };

  /* ---------------- Reading 2: an email ---------------- */
  S.r2 = function (d, E) {
    var mail =
      '<div class="read" style="background:#fffdf6;border:1px solid #f0e6cf;border-radius:10px;padding:14px">' +
      '<p style="margin:0 0 4px"><b>From:</b> Aisha &lt;aisha@example.om&gt;</p>' +
      '<p style="margin:0 0 4px"><b>To:</b> Salma &lt;salma@example.om&gt;</p>' +
      '<p style="margin:0 0 4px"><b>Subject:</b> Musandam next week!</p>' +
      '<p style="margin:0 0 12px;color:#8a7a5a">Sent: Saturday, 6 p.m.</p>' +
      '<p style="margin:0 0 8px">Hi Salma,</p>' +
      '<p style="margin:0 0 8px">I\'m so excited! We\'re going to Khasab next week. The ferry leaves from Shinas at eight in the morning, ' +
      'so we\'re going to get up at five. My brother says the ferry arrives in Khasab at about eleven.</p>' +
      '<p style="margin:0 0 8px">I\'ve already packed my suitcase. I\'m taking my passport, a hat and my flip-flops. I\'ll take my ' +
      'charger too, because I want to film the dolphins from the boat. My mother is going to pack the medicine, just in case.</p>' +
      '<p style="margin:0 0 8px">On the second day we\'re going to explore the old village and eat fish by the water. My father says ' +
      'the water there is the clearest in Oman, and I think he\'s right.</p>' +
      '<p style="margin:0 0 8px">What are you doing this month? Write soon!</p>' +
      '<p style="margin:0">Your friend,<br>Aisha</p>' +
      '</div>';
    var qs = [
      { q: "Where is Aisha going?", o: ["Khasab", "Salalah", "Nizwa"], a: 0 },
      { q: "How is she travelling?", o: ["by ferry", "by plane", "by train"], a: 0 },
      { q: "What time does the ferry leave?", o: ["eight in the morning", "five in the morning", "eleven in the morning"], a: 0 },
      { q: "Why will she take her charger?", o: ["to film the dolphins", "to call her mother", "to read a guidebook"], a: 0 },
      { q: "What are they going to do on the second day?", o: ["explore the old village", "climb a mountain", "stay at the hotel"], a: 0 },
      { q: "Which words show she is writing to a friend, not to an office?", o: ["Hi Salma … Write soon!", "Dear Sir or Madam", "Yours faithfully"], a: 0 }
    ];
    return '<p style="color:#4a5a60">Read the email, then answer the questions. ' +
      '<span class="ar">اقرأ الرسالة الإلكترونية ثم أجب عن الأسئلة.</span></p>' + mail +
      note('<b>Literacy: an email to a friend · رسالة إلكترونية لصديق</b><br>An email has a From, To and Subject line at the top. ' +
        'To a friend it starts <i>Hi …</i> and ends <i>Write soon! Your friend, …</i> It uses contractions (I\'m, we\'re) and short sentences. ' +
        '<span class="ar">الرسالة لصديق: من وإلى وموضوع، بداية Hi ونهاية Write soon.</span>') +
      E(qs, "g7a3-r2", "");
  };

  /* ---------------- Writing ---------------- */
  S.w = function (d) {
    return '<p style="color:#4a5a60">In this lesson you write an email to a friend about your holiday plans. ' +
      '<span class="ar">في هذا الدرس تكتب رسالة إلكترونية لصديق عن خطط عطلتك.</span></p>' +
      '<h3 style="margin:14px 0 6px">A model <span class="ar" style="color:#4a5a60">· نموذج</span></h3>' +
      '<div class="read" style="background:#f7f9fb;border:1px solid #e3e9ee;border-radius:10px;padding:14px">' +
      '<p style="margin:0 0 4px"><b>Subject:</b> Salalah in July</p>' +
      '<p style="margin:0 0 8px">Hi Hamad,</p>' +
      '<p style="margin:0 0 8px">I\'m so excited! We\'re going to Salalah in July. The bus leaves at six in the evening and arrives ' +
      'at about six in the morning, so we\'re going to sleep on the bus.</p>' +
      '<p style="margin:0 0 8px">I\'m going to take a raincoat, because it rains there in July. I\'ll take my charger too, and my ' +
      'cousin is going to bring a football.</p>' +
      '<p style="margin:0 0 8px">We\'re going to explore the mountains and swim at the beach. What are you doing in July?</p>' +
      '<p style="margin:0">Write soon!<br>Your friend, Ali</p>' +
      '</div>' +
      note('<b>How to write the email · كيف تكتب الرسالة</b>' +
        '<ol style="margin:6px 0 0 18px;padding:0">' +
        '<li>Write a short subject line with the place in it.</li>' +
        '<li>Start <i>Hi …</i> and say where you are going.</li>' +
        '<li>Give one timetable: <i>The bus leaves at …</i></li>' +
        '<li>Use <i>going to</i> for your plans and <i>will</i> for a decision you make now: <i>I\'ll take my charger too.</i></li>' +
        '<li>Ask your friend a question, then finish <i>Write soon! Your friend, …</i></li>' +
        '</ol>' +
        '<div style="margin-top:6px" class="ar">سطر موضوع قصير، ثم Hi ومكان الرحلة، ثم موعد من الجدول، ثم going to للخطط وwill للقرار اللحظي، ثم سؤال للصديق وخاتمة.</div>') +
      '<h3 style="margin:16px 0 6px">Your task <span class="ar" style="color:#4a5a60">· مهمتك</span></h3>' +
      '<div class="panel"><p style="margin:0 0 8px">Write an email of 60-80 words to a friend about a trip you are going to make, ' +
      'real or invented. <span class="ar">اكتب رسالة من ٦٠ إلى ٨٠ كلمة لصديق عن رحلة ستقوم بها، حقيقية أو متخيلة.</span></p>' +
      '<p style="margin:0"><b>Check your email:</b> subject line · Hi … · where you are going · one timetable sentence · ' +
      'two <i>going to</i> plans · one <i>will</i> decision · what you are taking · a question · Write soon!</p></div>' +
      '<details style="margin-top:12px"><summary>Show a model answer · عرض إجابة نموذجية</summary>' +
      '<div class="read" style="margin-top:8px;background:#fffdf6;border:1px solid #f0e6cf;border-radius:10px;padding:12px">' +
      '<p style="margin:0 0 4px"><b>Subject:</b> A weekend in the mountains</p>' +
      '<p style="margin:0 0 8px">Hi Salma,</p>' +
      '<p style="margin:0 0 8px">I\'m so excited! We\'re going to Jebel Shams next weekend. The bus leaves at seven in the morning, ' +
      'so we\'re going to get up very early.</p>' +
      '<p style="margin:0 0 8px">I\'m going to take a warm jacket because it is cold up there. I\'ll take my camera too. We\'re going ' +
      'to walk to the top on the first day.</p>' +
      '<p style="margin:0 0 8px">What are you doing next weekend?</p>' +
      '<p style="margin:0">Write soon!<br>Your friend, Aisha</p>' +
      '</div></details>';
  };

  function ensureCss() {
    if (document.getElementById("g7a3-css")) return;
    var st = document.createElement("style");
    st.id = "g7a3-css";
    st.textContent = ".g7a1 .ar{unicode-bidi:isolate}.g7a1 table{border-collapse:collapse}";
    document.head.appendChild(st);
  }

  /* Dictionary entries for the platform's unit dictionary (the Dictionary tab and
     the Grade 7 dictionary page both read this). Same word data as the lesson. */
  var DICT = KIT.concat(TRAVEL).map(function (w) {
    var slug = w[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return {
      w: w[0], pos: w[0].indexOf(" ") === -1 ? "noun" : "verb", f: slug, sp: w[0],
      s: [{ ar: w[1], ex: w[2], g: ["7"], t: "Travel (Term 1)", u: ["g7a/u3"] }]
    };
  });
  window.G7A1_DICT = (window.G7A1_DICT || []).concat(DICT);

  var prev = window.G7A1;

  window.G7A1 = function (sec, unit, ctx) {
    if (unit === 3 && S[sec]) {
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
