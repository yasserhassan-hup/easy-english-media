/* Grade 7 · Term 1 · Unit 1 "Entertainment" — authored sections.
   Word lists checked against the Oman 7A Teacher's Book (Trial Edition 2025),
   unit objectives page (printed p.32 / PDF p.34). Lesson types follow the Class Book
   (printed pp.14-31). Every text below was written for this platform; no text is copied
   from the Class Book or the Teacher's Book.

   Loaded as a classic script before the app module. The app calls
   window.G7A1(section, unit, {d, E}) and falls back to the "in preparation"
   panel when this returns null. */
(function () {
  "use strict";

  var JOBS = [
    ["presenter", "مقدّم برامج", "The presenter welcomes the audience and starts the show."],
    ["performer", "مؤدٍّ على المسرح", "The performer sings and dances on stage."],
    ["comedian", "ممثل كوميدي", "The comedian tells jokes and everybody laughs."],
    ["clown", "مهرّج", "The clown has a red nose and big shoes."],
    ["puppeteer", "محرّك الدمى", "The puppeteer moves the puppet with strings."],
    ["sound editor", "محرّر الصوت", "The sound editor makes the voices clear."],
    ["stunt performer", "مؤدّي المشاهد الخطرة", "The stunt performer jumps from a high wall."],
    ["animator", "رسّام تحريك", "The animator draws the characters for the cartoon."],
    ["writer", "كاتب", "The writer writes the story of the show."],
    ["costume designer", "مصمّم أزياء", "The costume designer makes the actors' clothes."],
    ["make-up artist", "خبير مكياج", "The make-up artist paints the actor's face."],
    ["camera operator", "مشغّل الكاميرا", "The camera operator films the stage."]
  ];

  var PLACES = [
    ["soft play centre", "مركز ألعاب داخلية", "Small children climb and slide at the soft play centre."],
    ["science museum", "متحف العلوم", "We pressed buttons and saw robots at the science museum."],
    ["3D cinema", "سينما ثلاثية الأبعاد", "At the 3D cinema the film looks real."],
    ["art gallery", "صالة عرض فنية", "There are paintings on every wall of the art gallery."],
    ["planetarium", "القبة الفلكية", "Stars shine on the roof of the planetarium."],
    ["circus", "سيرك", "The circus has clowns, acrobats and music."],
    ["aquarium", "حوض أسماك", "We watched the sharks swim in the aquarium."],
    ["bowling alley", "صالة بولينج", "We played two games at the bowling alley."],
    ["ice rink", "حلبة تزلج", "My sister skates fast on the ice rink."],
    ["theme park", "مدينة ملاهٍ", "The theme park has big rides and a tall wheel."],
    ["adventure playground", "ملعب مغامرات", "The adventure playground has ropes, bridges and towers."],
    ["safari park", "محمية سفاري", "We saw lions and giraffes at the safari park."]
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
    return '<p style="color:#4a5a60">This unit has two word sets: jobs in entertainment and places of entertainment. ' +
      'Learn one set, then the other. <span class="ar">هذه الوحدة فيها مجموعتان من المفردات: وظائف في الترفيه، وأماكن الترفيه.</span></p>' +
      h3("Jobs in entertainment", "وظائف في الترفيه") +
      wordBlock(d, JOBS) +
      note('<b>Sound it out · انطقها</b><br>In job words the last part is weak: presenter, performer, comedian, puppeteer, ' +
        'animator, writer, designer, operator. Say it softly: <i>pre-SEN-tuh</i>, not <i>pre-sen-TOR</i>. ' +
        '<span class="ar">المقطع الأخير في أسماء الوظائف يُنطق خفيفاً.</span>') +
      h3("Places of entertainment", "أماكن الترفيه") +
      wordBlock(d, PLACES) +
      note('<b>Word building · بناء الكلمة</b><br>Many job words end in <b>-er</b> or <b>-or</b>: they name the person who does the job. ' +
        'perform → performer, design → designer, operate → operator, animate → animator. ' +
        '<span class="ar">كثير من أسماء الوظائف تنتهي بـ er أو or وتدل على من يقوم بالعمل.</span>');
  };

  /* ---------------- Vocabulary practice ---------------- */
  S.vprac = function (d, E) {
    var qs = [
      { q: "A ___ tells jokes and everybody laughs.", o: ["comedian", "camera operator", "puppeteer"], a: 0 },
      { q: "The ___ moves the puppet with strings.", o: ["sound editor", "puppeteer", "presenter"], a: 1 },
      { q: "You can watch sharks and fish at the ___.", o: ["planetarium", "art gallery", "aquarium"], a: 2 },
      { q: "The ___ draws the characters for a cartoon film.", o: ["animator", "writer", "clown"], a: 0 },
      { q: "We put on skates and went round the ___.", o: ["bowling alley", "ice rink", "soft play centre"], a: 1 },
      { q: "A ___ does the dangerous jumps in a film.", o: ["make-up artist", "stunt performer", "presenter"], a: 1 },
      { q: "Stars and planets appear on the roof of the ___.", o: ["safari park", "theme park", "planetarium"], a: 2 },
      { q: "Which word does NOT belong in the group?", o: ["clown", "comedian", "planetarium"], a: 2 },
      { q: "The ___ makes the actor's face look different.", o: ["make-up artist", "costume designer", "camera operator"], a: 0 },
      { q: "We roll a heavy ball and knock down ten pins at the ___.", o: ["bowling alley", "science museum", "art gallery"], a: 0 }
    ];
    return E(qs, "g7a1-vprac", '<p>Ten questions on this unit\'s words. Choose a, b or c. ' +
      '<span class="ar">عشرة أسئلة على مفردات الوحدة: اختر أ أو ب أو ج.</span></p>') +
      '<div class="panel" style="margin-top:14px"><b>Now write · اكتب الآن</b><p style="margin:6px 0 0">' +
      'Write three sentences about entertainment where you live. Use one job word and one place word in each sentence. ' +
      '<span class="ar">اكتب ثلاث جمل عن الترفيه في مكانك: استخدم كلمة وظيفة وكلمة مكان في كل جملة.</span></p></div>';
  };

  /* ---------------- Grammar 2: present continuous for future ---------------- */
  S.g2 = function (d, E) {
    var qs = [
      { q: "We ___ the science museum on Thursday.", o: ["are visiting", "visit", "visited"], a: 0 },
      { q: "I ___ my cousin at the circus tonight.", o: ["meet", "am meeting", "met"], a: 1 },
      { q: "We ___ my grandparents next Friday; it is all arranged.", o: ["are visiting", "visit", "visited"], a: 0 },
      { q: "They ___ a film tomorrow afternoon.", o: ["watch", "watched", "are watching"], a: 2 },
      { q: "Which question asks about a plan?", o: ["What are you doing on Friday?", "What did you do on Friday?", "What do you usually do on Friday?"], a: 0 },
      { q: "She ___ her aunt at the airport next week.", o: ["is meeting", "meets", "meet"], a: 0 }
    ];
    return '<p style="color:#4a5a60">Use the present continuous for a plan you have already arranged, with a time. ' +
      '<span class="ar">نستخدم المضارع المستمر للخطط المؤكدة التي لها وقت محدد.</span></p>' +
      note('<b>Form · الصيغة</b><br>' +
        '<div style="margin:6px 0;line-height:1.7"><b>I am</b> meeting…<br><b>He / She / It is</b> meeting…<br>' +
        '<b>We / You / They are</b> meeting…</div>' +
        '<div>I<b>\'m</b> meeting friends <b>tonight</b>. · We<b>\'re</b> visiting the aquarium <b>on Saturday</b>. · ' +
        'She<b>\'s</b> watching the show <b>tomorrow</b>.</div>' +
        '<div style="margin-top:6px">Negative: He <b>isn\'t coming</b> with us. · Question: <b>Are</b> you <b>going</b> to the circus?</div>') +
      note('<b>Time words · كلمات الوقت</b><br>tonight · tomorrow · next week · on Saturday · at five o\'clock · this evening' +
        '<div style="margin-top:6px">Spelling: make → making, write → writing (drop the e). run → running, swim → swimming (double the last letter).</div>') +
      '<h3 style="margin:16px 0 6px">Practice <span class="ar" style="color:#4a5a60">· تدريب</span></h3>' +
      E(qs, "g7a1-g2", "");
  };

  /* ---------------- Reading 1: a diary ---------------- */
  S.r1 = function (d, E) {
    var diary =
      '<div class="read" style="background:#fffdf6;border:1px solid #f0e6cf;border-radius:10px;padding:14px">' +
      '<h3 style="margin:0 0 10px">A weekend in Nizwa <span class="ar" style="color:#4a5a60">· عطلة في نزوى</span></h3>' +
      '<p style="margin:0 0 4px"><b>Friday 6th March, morning</b></p>' +
      '<p style="margin:0 0 12px">We left home early and drove to Nizwa with my uncle and his two sons. The road climbed ' +
      'through the mountains and the air outside the car got cooler. I counted the date palms from the window until I fell asleep.</p>' +
      '<p style="margin:0 0 4px"><b>Friday evening</b></p>' +
      '<p style="margin:0 0 12px">After lunch we walked round the fort. My uncle told us that the big round tower has a ' +
      'staircase with seven ways out, so the guards could surprise anyone who came up. I went up twice. From the top the ' +
      'whole town looked like a map, and the falaj water ran along the street below.</p>' +
      '<p style="margin:0 0 4px"><b>Saturday, half past six in the morning</b></p>' +
      '<p style="margin:0 0 12px">My cousin woke me before sunrise. "The animal market!" he said. We bought fresh bread on the ' +
      'way and watched the goats arrive in small trucks. A man sold three goats in five minutes. I could not understand a word, ' +
      'because he spoke so fast, but everybody around him was laughing.</p>' +
      '<p style="margin:0 0 4px"><b>Saturday night</b></p>' +
      '<p style="margin:0 0 0">We are driving home tomorrow, so tonight we are sitting outside and drinking tea. My legs hurt ' +
      'from all the stairs, and my camera is full of photos. I want to come back in the winter, when the mountains are green.</p>' +
      '</div>';
    var qs = [
      { q: "Who did the writer travel with?", o: ["his uncle and two cousins", "his parents", "his school friends"], a: 0 },
      { q: "What did the writer do in the car?", o: ["He read a book.", "He counted date palms and then slept.", "He drove for an hour."], a: 1 },
      { q: "Why does the round tower have seven ways out?", o: ["to let in fresh air", "to help the guards surprise people", "to hold more water"], a: 1 },
      { q: "When did the writer visit the animal market?", o: ["on Friday evening", "on Saturday morning", "on Saturday night"], a: 1 },
      { q: "Why did the writer not understand the seller?", o: ["The seller spoke very fast.", "The seller spoke another language.", "The market was too quiet."], a: 0 },
      { q: "Which sentence is true about this text?", o: ["It has dates as headings and uses I.", "It is a letter to a friend.", "It tells the story in the third person."], a: 0 }
    ];
    return '<p style="color:#4a5a60">Read the diary, then answer the questions. ' +
      '<span class="ar">اقرأ المذكرات ثم أجب عن الأسئلة.</span></p>' + diary +
      note('<b>Literature: a diary · الأدب: المذكرات اليومية</b><br>A diary has a date for each part, is written in the first person ' +
        '(<b>I</b>), uses the past simple for what happened, and shows the writer\'s feelings. ' +
        '<span class="ar">المذكرات: تاريخ لكل جزء، ضمير المتكلم، الماضي البسيط، ومشاعر الكاتب.</span>') +
      E(qs, "g7a1-r1", "");
  };

  /* ---------------- Reading 2: an advert ---------------- */
  S.r2 = function (d, E) {
    var ad =
      '<div class="read" style="background:#f3fbf7;border:1px solid #cfe9dc;border-radius:10px;padding:14px">' +
      '<h3 style="margin:0 0 2px;color:#0b6b4f">Wadi Splash Water Park</h3>' +
      '<p style="margin:0 0 10px;color:#3b5a4e"><i>The coolest day out in the mountains!</i></p>' +
      '<p style="margin:0 0 8px"><b>Come and spend the day with us. There is something for everyone!</b></p>' +
      '<ul style="margin:0 0 10px 18px;padding:0">' +
      '<li>Race down the 20-metre slide, the fastest in the wadi!</li>' +
      '<li>Swim in the warm pool while the little ones play in the shallow water.</li>' +
      '<li>Eat fresh fish and salad at the family restaurant.</li>' +
      '<li>Relax under the palms and forget your homework.</li>' +
      '</ul>' +
      '<p style="margin:0 0 6px"><b>Prices:</b> adults 3 OMR · children 1.5 OMR · under three free</p>' +
      '<p style="margin:0 0 6px"><b>Open:</b> every day, 9 a.m. to 7 p.m.</p>' +
      '<p style="margin:0 0 6px"><b>Special offer:</b> two tickets for the price of one until 30 April.</p>' +
      '<p style="margin:0"><b>Call 9123 4567</b> or visit wadisplash.example to book your tickets today!</p>' +
      '</div>';
    var qs = [
      { q: "The park opens at nine in the morning.", o: ["True", "False", "Doesn't say"], a: 0 },
      { q: "You can buy lunch inside the park.", o: ["True", "False", "Doesn't say"], a: 0 },
      { q: "The slide is the tallest slide in Oman.", o: ["True", "False", "Doesn't say"], a: 2 },
      { q: "A family with two adults and two children pays 9 OMR.", o: ["True", "False", "Doesn't say"], a: 0 },
      { q: "The park closes at six in the evening.", o: ["True", "False", "Doesn't say"], a: 1 },
      { q: "Which words show the advert wants you to act now?", o: ["\"until 30 April\" and \"book your tickets today\"", "\"the warm pool\" and \"fresh fish\"", "\"the mountains\" and \"the palms\""], a: 0 },
      { q: "Why does the advert use short lines with dots in front?", o: ["to make the information easy to read quickly", "to tell a story", "to give the price of the tickets"], a: 0 }
    ];
    return '<p style="color:#4a5a60">Read the advert, then answer the questions. ' +
      '<span class="ar">اقرأ الإعلان ثم أجب عن الأسئلة.</span></p>' + ad +
      note('<b>Literacy: adverts · الإعلان</b><br>An advert uses a big title, imperative verbs (Come, Race, Relax), bullet points, ' +
        'prices, opening times, a phone number and a special offer. Exclamation marks make it sound exciting. ' +
        '<span class="ar">الإعلان: عنوان كبير، أفعال أمر، نقاط، أسعار، رقم هاتف، وعرض خاص.</span>') +
      E(qs, "g7a1-r2", "");
  };

  /* ---------------- Writing ---------------- */
  S.w = function (d) {
    return '<p style="color:#4a5a60">In this lesson you write an advert for a place of entertainment. ' +
      '<span class="ar">في هذا الدرس تكتب إعلاناً عن مكان للترفيه.</span></p>' +
      '<h3 style="margin:14px 0 6px">A model <span class="ar" style="color:#4a5a60">· نموذج</span></h3>' +
      '<div class="read" style="background:#f7f9fb;border:1px solid #e3e9ee;border-radius:10px;padding:14px">' +
      '<p style="margin:0 0 2px"><b style="color:#1f4e79">GREEN VALLEY FUN PARK</b></p>' +
      '<p style="margin:0 0 8px"><i>A whole day of fun, ten minutes from the city.</i></p>' +
      '<ul style="margin:0 0 8px 18px;padding:0">' +
      '<li>Climb the climbing wall and race your friends!</li>' +
      '<li>Ride the small train round the lake.</li>' +
      '<li>Eat ice cream under the trees.</li>' +
      '</ul>' +
      '<p style="margin:0 0 4px">Tickets: 2 OMR. Children under four: free.</p>' +
      '<p style="margin:0 0 4px">Open Friday and Saturday, 10 a.m. to 8 p.m.</p>' +
      '<p style="margin:0">Family offer: four tickets for 6 OMR this month. Call 9000 1234.</p>' +
      '</div>' +
      note('<b>How to write an advert · كيف تكتب إعلاناً</b>' +
        '<ol style="margin:6px 0 0 18px;padding:0">' +
        '<li>Write a short name for the place in big letters.</li>' +
        '<li>Add one line that makes people want to come.</li>' +
        '<li>Use three or four bullets. Start each one with a verb: <i>Climb, Ride, Eat, Relax</i>.</li>' +
        '<li>Give the price, the opening times and a phone number.</li>' +
        '<li>Finish with a special offer and an exclamation mark.</li>' +
        '</ol>' +
        '<div style="margin-top:6px" class="ar">اكتب الاسم، ثم جملة جاذبة، ثم ثلاث أو أربع نقاط تبدأ بفعل، ثم السعر والمواعيد ورقم الهاتف، وأخيراً عرض خاص.</div>') +
      '<h3 style="margin:16px 0 6px">Your task <span class="ar" style="color:#4a5a60">· مهمتك</span></h3>' +
      '<div class="panel"><p style="margin:0 0 8px">Choose a place of entertainment in your town, real or invented. ' +
      'Write an advert of 50-70 words. <span class="ar">اختر مكاناً للترفيه في مدينتك واكتب إعلاناً من ٥٠ إلى ٧٠ كلمة.</span></p>' +
      '<p style="margin:0"><b>Check your advert:</b> name and big title · one exciting line · 3-4 bullets starting with a verb · ' +
      'price · opening times · phone number · special offer · capital letters and full stops.</p></div>' +
      '<details style="margin-top:12px"><summary>Show a model answer · عرض إجابة نموذجية</summary>' +
      '<div class="read" style="margin-top:8px;background:#fffdf6;border:1px solid #f0e6cf;border-radius:10px;padding:12px">' +
      '<p style="margin:0 0 2px"><b>THE OLD WATCH TOWER</b></p>' +
      '<p style="margin:0 0 8px"><i>Step back in time, right in the middle of town.</i></p>' +
      '<ul style="margin:0 0 8px 18px;padding:0">' +
      '<li>Climb 40 steps to the best view in the city!</li>' +
      '<li>Listen to stories about the tower every evening at six.</li>' +
      '<li>Drink Omani coffee in the small café below.</li>' +
      '</ul>' +
      '<p style="margin:0 0 4px">Tickets: 1 OMR. Students: half price.</p>' +
      '<p style="margin:0 0 4px">Open every day except Monday, 9 a.m. to 6 p.m.</p>' +
      '<p style="margin:0">Family offer: two adults and two children for 2.5 OMR this month. Call 9111 2233.</p>' +
      '</div></details>';
  };

  function ensureCss() {
    if (document.getElementById("g7a1-css")) return;
    var st = document.createElement("style");
    st.id = "g7a1-css";
    st.textContent = ".g7a1 .ar{unicode-bidi:isolate}.g7a1 table{border-collapse:collapse}";
    document.head.appendChild(st);
  }

  /* Dictionary entries for the platform's unit dictionary (the Dictionary tab and
     the Grade 7 dictionary page both read this). Same word data as the lesson. */
  var DICT = JOBS.concat(PLACES).map(function (w) {
    var slug = w[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return {
      w: w[0], pos: "noun", f: slug, sp: w[0],
      s: [{ ar: w[1], ex: w[2], g: ["7"], t: "Entertainment (Term 1)", u: ["g7a/u1"] }]
    };
  });
  window.G7A1_DICT = DICT;

  window.G7A1 = function (sec, unit, ctx) {
    if (unit !== 1 || !S[sec]) return null;
    var d = ctx && ctx.d, E = ctx && ctx.E;
    try {
      ensureCss();
      return '<div class="g7a1">' + S[sec](d, E) + '</div>';
    } catch (e) {
      return null;
    }
  };
})();
