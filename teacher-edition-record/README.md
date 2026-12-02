# Teacher platform record

Live file stays PRIVATE. Live is gen 26 v114 (untouched).

## Welcome draft, iteration 3 — 2026-12-02 (UNPUBLISHED, draft revision filerevision-01M8T9HXQ71FE6M57HSZF2J0DX)

Yasser loved the welcome with the desk banner and asked: welcome = banner +
title + one button "Let's explore · هيا نستكشف"; the button opens a tools
screen with four small icons.

- Screen 1 (welcome): desk banner, E badge, teacher-platform pill, Easy
  English title, bilingual tagline, credit pill, big "Let's explore" button.
  Old chips row, "Let's get started" and Skip removed; how-to guide moved to
  the tools screen.
- Screen 2 (tools): 2x2 small-icon grid, mobile-first:
  - 📁 Files · الملفات → #/tbooks (teacher guides + audio library)
  - 🔗 Official links · الروابط الرسمية → https://lms.moe.gov.om/ (Noor)
  - 📋 Lesson prep · تحضير الدروس → #/lprep
  - 🧮 Grade recorder · رصد الدرجات → https://files.instinct.com/brqjeco05qzd-easy-english-grade-recorder (unchanged grade-book link)
  Plus the how-to guide and Back/Home links.
- Implementation: delegated click listener (data-explore / data-welc-back);
  icons are plain anchors (work despite the draft's forced-welcome mock).
  No inline handlers. Link, address, icon and grade book unchanged.
- Open judgment calls for Yasser: Files icon points to the Teacher's Books /
  audio-library page; Official-links icon points to Noor (lms.moe.gov.om) as
  the single official destination. Easy to retarget on his word.

Update (same draft line, revision filerevision-01M8T9N1GTDH76V53HFRVHEPWS):
Yasser renamed the Links icon to "روابط تهمك · Links for you" (applied on the
tools screen and in the how-to guide text). Still unpublished.

Update (draft revision filerevision-01M8T9QS3N9AGTZAEC6DHYSYQM): welcome
button renamed to "هيا نعمل · Let's work" per Yasser. Still unpublished.

## v115 — 2026-12-02 PUBLISHED (gen 27, revision filerevision-01M8TC39A6R8NE4ZSEQ00GJZSC, PRIVATE)

Yasser's go (7:12-7:13 AM, relayed by main): adopt the welcome draft, apply
edits, publish as v115.

- Welcome adopted as published: desk banner, "هيا نعمل · Let's work", tools
  screen with "روابط تهمك".
- Lesson-prep icon renamed to "مكتبة التحاضير · Lesson library" → new
  #/lplib page with two entries: "دليل المعلم · Teacher guide" → #/tbooks and
  "تحضيري · My lesson prep" → #/lprep (existing content reused).
- New tools icon + page "ملفات رصد جاهزة للطباعة" (#/rasdprint): three
  printable grade-recording files (G5-9, G10-11, G12), each Excel + PDF,
  marked مسودة DRAFT, branded Yasser Hassan, not an official document.
  Files live in this repo at rasd-print/ (served via GitHub Pages, verified
  200). Mark distribution mirrors the grade book app (GRADE_STRUCTURES):
  G5-9 CA60 + semester test 40; G10-11 CA40 + test 60; G12 Core CA30.
- Grade book icon and address untouched. Link, address, access unchanged.
- Rollback: v114 source at teacher-edition-record/src-v114-rollback/
  (published revision filerevision-01M8SJYGKFVVV55NGV38NTQC3P, gen 26).

## v116 — 2026-12-02 PUBLISHED (gen 28, revision filerevision-01M8TCV8CGT53HKQEKWN7S5BA9, PRIVATE)

Yasser (7:29 AM, relayed by main): printable grade files as small green
rectangles labelled only with the grade: ٥/٩، ١٠/١١، ١٢ (English 5/9, 10/11,
12). Tapping a rectangle reveals two small buttons, Excel and PDF. Draft
label kept. #/rasdprint rebuilt accordingly (native details/summary toggle,
no JS handlers). Grade book icon/address still untouched.
Update (same v116): student rows per sheet reduced 30 → 20 per Yasser (7:31
AM); files regenerated and replaced at the same rasd-print/ URLs, so no app
republish was needed. One page per grade now, formulas intact.

## 2 Dec 2026 - DRAFT (unpublished): writing-types icon
Same Yasser request (7:36-7:37 AM): icon on the teacher platform too.
- New icon in twelcomeTools: 📝 "أنواع الكتابة · Writing types" (sub: Final
  exams · Grades 5-10) -> #/wtypes.
- wtypesPage: same table as the student draft, plain chips (no practice
  links), same credit line. Draft: filerevision-01M8TD9J90W47J7HRHM3MXKBBT
  (op teach-wtypes-1). NOT published: awaiting Yasser's OK. On publish: bump
  footer to v117. Teacher file stays PRIVATE.
Update (same draft, rev2): G6 Term 2 email chip reads "50-80 · من ٥٠/٨٠ كلمة"
per Yasser (7:48 AM). New draft build: filerevision-01M8TDWGV7M81TQJF7SJ1YCPP4
(op teach-wtypes-2). Still unpublished.
PUBLISHED (7:50 AM, Yasser 👍 7:49): writing-types icon live as v117
(gen 29, PRIVATE, published revision filerevision-01M8TE03T9FQDQWWZQ46SZM72H).
Footer v116 -> v117 (both footers). Live verified at 390px: tools icon opens
#/wtypes with the 50-80 G6 chip, footer v117. Rollback: src-v116-published.

## 2 Dec 2026 - DRAFT (unpublished): navigation (numbered circles + in-tool bar)
Yasser (8:01-8:03 AM, relayed by main): numbered icons on the welcome page,
more than one navigation/return style, prev/next on the tools page; main
added: small circles, each a different colour, each matching its tool icon.
- Welcome: six small (36px) numbered circles under "هيا نعمل":
  1 #/tbooks teal, 2 lms.moe.gov.om (external) navy, 3 #/lplib purple,
  4 grade recorder (external) pink, 5 #/rasdprint orange, 6 #/wtypes
  teal-green. Each circle's colour matches its tools-screen icon (icons
  recoloured to six distinct colours for this).
- In-tool compact bar on the four internal tools (TOOLNAV = tbooks, lplib,
  rasdprint, wtypes): ‹ previous name · 🧭 الأدوات · next name ›, injected
  at the top of #app on those routes. External tools open externally and
  stay out of the cycle.
- Tools-page back link relabelled "→ رجوع لصفحة الترحيب · Back to welcome"
  (data-welc-tools handler → twelcomeTools).
- Draft: filerevision-01M8TEVP546E7GYRMZ8CM2WQ1N (op teach-nav-2; nav-1
  superseded before icon colours). Verified live at 390px with trusted
  taps: circles navigate, bar cycles, 🧭 opens tools, back link returns to
  welcome. NOT published: awaiting Yasser's OK. On publish: bump both
  footers v117 -> v118. Teacher file stays PRIVATE (gen 29 live).
Update (same draft, op teach-nav-3): Yasser (9:00 AM) asked for a Unit
planner icon on the Lesson library page. Added a third card
"🗓️ مخطط الوحدة · Unit planner" (same card design) -> #/planner, the
existing open interactive unit planner (Grades 5-12, both terms, "Draft for
review", his name). New draft build: filerevision-01M8TJ16PVHPGVHJ8BYGKV7GHV.
Verified live at 390px: card renders on #/lplib and opens the planner.
Still unpublished: v118 awaits Yasser's OK.
Update (same draft, op teach-nav-4): Yasser (10:48 AM) + main's approved
proposal (his "ممتازة الفكرة" 10:49): tools screen is now two big cards:
"📚 مكتبة المعلم · Teacher library" -> #/tlib (lesson library, unit
planner, grade recorder, printable files) and "🧰 مصادر وأدوات · Resources
and tools" -> #/tres (links for you, files, writing types). Same colours
kept per tool; unit planner icon amber #b45309. Welcome's six numbered
circles unchanged (still direct-open each tool). In-tool bar cycle is now
tbooks -> lplib -> planner -> rasdprint -> wtypes (planner slotted in).
New draft build: filerevision-01M8TR8KRSZX9QHAQE3PADSEVJ. Verified live at
390px: two cards, both sub-screens, planner shows the nav bar. Still
unpublished: v118 awaits Yasser's OK.
PUBLISHED (10:53 AM, Yasser 10:52 "اقصد تفعيل ازار التنقل بين الصفحات، تمام"
relayed by main): teacher v118 live (gen 30, PRIVATE, published revision
filerevision-01M8TRE9SE8A7ASFBK0V14SHZ2). Footers v117 -> v118 (all four:
welcome, tools, tlib, tres). Live verified at 390px: welcome shows the six
circles, tools screen shows the two cards, planner carries the nav bar.
Rollback: src-v116-published.

## 2 Dec 2026 - DRAFT (unpublished): student-platform icon
Yasser (10:55 AM): link the student platform from the teacher platform.
- New 4th icon in #/tres (Resources and tools): 🎓 "منصة الطالب · Student
  platform" -> https://files.instinct.com/h8ge2farn4zu-easy-english-with-yasser-hassan,
  opens in a new tab, green #16a34a (its own colour).
- Matching circle 7 (green, external) added on the welcome page, consistent
  with circles 2 and 4 which are also external. In-tool nav cycle unchanged
  (internal tools only).
- Draft: filerevision-01M8TRNADBK9Q2CBE1348R83RR (op teach-nav-5). Verified
  live at 390px: welcome shows circles 1-7, tres shows the four icons.
PUBLISHED (11:01 AM, Yasser "اعتمد" 11:00 AM relayed by main): teacher v119
  live (gen 31, PRIVATE, published revision filerevision-01M8TRX0RS3PEF84CNQCM5567X).
  Footers v118 -> v119 (all four). Live verified: canonical URL serves the
  published revision, welcome shows circles 1-7, footer v119. Rollback:
  src-v116-published (v118 snapshot also in src-v118-published).

## 2 Dec 2026 - DRAFT (unpublished): bottom number bar on every page
Yasser (11:06 AM): circles 1-7 at the bottom of all pages; the open page's
number is white, the rest blue; tapping a number jumps to its tool.
- bottomNumInject appends a static pill bar (7 circles, 30px) at the end of
  every page except the welcome page (which already has its own coloured
  circles). Static, not fixed: in this host fixed elements anchor to the
  document bottom anyway, and he asked for the numbers AT the bottom.
- Current = white circle, blue border and number; others blue #0b3d91.
  External tools (2 Ministry, 4 grade recorder, 7 student platform) open in
  a new tab and are never current. Sub-pages light their parent: lesson
  prep, planner and scripts -> 3 (library); hubs (tools, tlib, tres) show
  all blue.
- Floating home button raised 14px -> 76px so it clears the bar.
- Draft: filerevision-01M8TSB0G3KSE8V7XNZ2TEGFWH (op teach-nav-7).
  Verified live at 390px: welcome has no bar, planner shows bar with 3
  white, tap 6 opens #/wtypes with 6 white, tres shows all blue, home
  button clear of the bar. NOT published: would be v120; bump footers
  v119 -> v120 at publish.
  PUBLISHED 2 Dec 12:30 as v120 (Yasser WhatsApp "تمام نفذ" 12:29:51, wamid.HBgLOTY4NzkwNzQxNzIVAgASGCBBNTA2N0QzNjREMEIwNEEzM0E1QkRBMkRFNThDQjBEMgA=): generation 32,
  published revision filerevision-01M8TY0DNN6BJM6J54VT1B62RH, access PRIVATE.
  Footers bumped v119 -> v120. Verified live: live URL serves the v120
  revision; #/wtypes shows the bar with 6 white; #/tres footer reads v120.

## 2 Dec 2026 - v121 PUBLISHED (gen 33), PRIVATE
Yasser (👍 12:50 on the proposal after Houssem's opinion): bottom number bar
improved - numbered circles kept; the current page's NAME now shows under
the bar (e.g. "مخطط الوحدة · Unit planner" on the planner, hub names on
hubs), plus clear "← رجوع · Back" and "🏠 الرئيسية · Home" pill buttons.
Floating home button raised 76px -> 102px. Footers v120 -> v121.
Published revision filerevision-01M8TZCJ38CB4XCVPP0RZ6NEVH.
Note: `node --check` does NOT catch errors in this ESM file; use
`node --input-type=module --check < src/appCode.js` before building.
Size: 8.9M project / 2.0M appCode.js.

## 2 Dec 2026 - v122 PUBLISHED (gen 34, revision filerevision-01M8V6DATA0ZYR2BRET4TE2QHN), PRIVATE
Yasser (👍 2:54 PM on main's proposal): the Unit planner card was removed
from مكتبة المعلم (#/tlib); it stays in مكتبة التحاضير (#/lplib) and in the
top tools nav. The planner page itself is untouched - it was always one
page with several entry cards. Footers v121 -> v122 (all four).
Verified live at 390px: #/tlib shows only Lesson library, Grade recorder
and Printable grade files; #/lplib still shows the planner card; footer
v122. Size: 8.9M project / 2.0M appCode.js.

## v123 (2 Dec 2026) Drafts icon + Presentation Sheet
New "مسودات · Drafts" icon in the Teacher library (#/drafts), first entry "Presentation Sheet" (#/drafts/presentation): redesigned presentation outline (Greetings, Introduction, Topic, Main ideas a/b/c, Thanking, Questions, criteria table Fluency/Accuracy/Body language/Eye contact/Confidence with Arabic labels), model for "How do you spend your free time?", blank/model toggle, print layout. Branded Yasser Hassan, no student or colleague names, grade blank. Teacher platform stays PRIVATE; drafts route listed in __TROUTES so student/school editions block it. Revision filerevision-01M8VTCVZTQD71JHBEAFAF6Y58.

## v124 (2 Dec 2026) Presentation Sheet: English-only sheet, score circle (out of 5), highlighted key words. Private.

## v125 (2 Dec 2026) Presentation Sheet: Print button removed (window.print blocked in sandboxed iframe); two PDF buttons (model, blank) bundled in the app.

## v126 (2 Dec 2026) Presentation Sheet section headings enlarged (19px) on page and both PDFs.

## v127 (2 Dec 2026) Presentation Sheet: top line 'Easy English with Yasser Hassan · Yasser Hassan' removed (page and both PDFs); footer 'Prepared by Yasser Hassan' kept.
