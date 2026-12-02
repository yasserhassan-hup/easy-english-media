# Student platform record

Live link (unchanged): https://files.instinct.com/h8ge2farn4zu-easy-english-with-yasser-hassan

## v145 — 2026-12-02 (published, generation 140)

Delegated-listener fix, student platform only.

- All 15 remaining inline `onclick` handlers converted to `data-act` attributes
  (retry, retryTF, speakDia, vidGo x3, vidToggle, g5Say-g8Say via say + data-fn,
  gxExam, sem30Exam, eaUnit, eaExam) and one delegated document-level click
  listener added (same pattern as school edition v158). Hosted files block
  inline handlers (CSP), so these buttons did nothing before this fix.
- Footer version bumped v144 -> v145.
- No school-edition edits carried over. School-only strings checked absent
  (school name, reviewer names). Link, address and icon unchanged.
- Verified on the draft preview with real taps before publishing:
  New exam (G11 + G7 practice) regenerates questions; Listen buttons speak
  (speech synthesis fires); Try again resets both quiz types; New questions /
  New exam on the G1-G4 pages regenerate.
- Verified again on the live link after publishing: New exam regenerates,
  footer shows v145.
- Diff: v144-to-v145.diff (144 lines, source backup of v144 kept as
  /tmp/appCode.student.v144.bak on the build machine).

Note: this fix is student-platform-specific. The school edition already has
its own copy of the same listener pattern (v158). Do not copy school-edition
content changes (Arabic instructions draft, for-review box removals) into the
student platform unless Yasser asks.

## 2 Dec 2026 - DRAFT (unpublished): exam writing-types table + icon
Per Yasser (7:34-7:36 AM): reference image of writing types in final exams
(grades 5-10, per term, minimum words); "استفيد منها لربط انواع الكتابة" then
"اعمل منها أيقونة توضح أنواع الكتابة". Built with our own design; the
colleague's name and the image's design/credit line are NOT used anywhere.
- New route #/wtypes (wtypesPage): full table, grades 5-10, Term 1/Term 2,
  type chips with min words (40/50/80/100). Chips that have a practice page
  are solid teal links: 5/descriptive, 5/email, 6/picture-story,
  6/game-review, 6/email, 8/email, 9/narrative, 9/hobby-email. Others plain.
- New home card in English Corner: "أنواع الكتابة في الاختبارات · Exam
  writing types" (blue #0b3d91).
- Link to #/wtypes added under every writing-hub header (writingHub).
- Credit on page: "إعداد: ياسر حسن · مسودة للمراجعة — ليست وثيقة رسمية".
- Draft build: filerevision-01M8TD9ES9J8Q8SETFRHXJQTW9 (op stu-wtypes-1).
  NOT published: awaiting Yasser's OK. On publish: bump footer to v146.
- Known mismatch to raise: G6 email practice page min is 80 words; the
  reference says 50 for G6. Left as-is pending Yasser's decision.
- Grades 7 and 10 have no writing hub on the student platform; their exam
  types appear on the table only (no practice pages to link).
Update (same draft, rev2): per Yasser (7:48 AM) the G6 Term 2 email chip now
reads "50-80 · من ٥٠/٨٠ كلمة" (chips support an optional label override; the
G6 email practice page itself stays at 80 words). New draft build:
filerevision-01M8TDWDQHSGHM7ZSXNSHS0BQS (op stu-wtypes-2). Still unpublished.
PUBLISHED (7:50 AM, Yasser 👍 7:49): writing-types icon + table live as v146
(gen 141, published revision filerevision-01M8TE004N08K7S4A46M5ZJD2R).
Footer corrected v139 -> v146 (it had been left stale since v139). Live
verified at 390px: home card opens #/wtypes, G6 email chip reads
"50-80 · من ٥٠/٨٠ كلمة", footer v146. Rollback: src-v145-published snapshot
(published revision filerevision-01M8T8RV460Q7ED7R79KFM0NFA).

## 2 Dec 2026 - DRAFT (unpublished): G7 + G10 writing sections
Per Yasser ("نفذ" 7:52 AM): full writing practice sections for the exam types
that had no pages. Own content (models written for the platform, Omani
context), "Draft for review" src labels, his name in each hub sub.
- WR7 (min 80): fact-file, email (Sem 1) + opinion, story (Sem 2).
- WR10 (min 100): data-summary, email (Sem 1) + evaluative, narrative (Sem 2).
- wrCfg branches '7' (hub #/g7) and '10' (hub #/g10) added; #/writing/7 and
  #/writing/10 now live in the draft.
- WT_DATA (both platforms' source): G7 and G10 chips now carry link ids, so on
  the student table every G7/G10 chip is a teal link to its practice page.
- Writing cards added: g7a page, g7 (7B) page, gxHub (G10 only, conditional).
- Draft build: filerevision-01M8TE90BGTGC60ACVFK0CZPFE (op stu-g710-1).
  Verified 390px: both hubs, fact-file page, table tap G7 fact-file, cards on
  g7a/g7b/g10 pages. NOT published: awaiting Yasser's OK. On publish: v147.

## v147 — 2 Dec 2026 PUBLISHED (gen 142, revision filerevision-01M8TRN1AXBGPW93JFYTSH4CHM)
Yasser "أعتمد" (10:55 AM, relayed by main): G7 + G10 writing sections live.
- Grade 7 hub #/writing/7 and Grade 10 hub #/writing/10, four entries each
  (two per semester) with the six-part pattern, Omani-context models,
  live word counter, "Draft for review" labels, his name in the headers.
- Writing-types table: G7 and G10 chips are now teal links to the pages.
- Writing cards on the G7 T1, G7 T2 and G10 grade pages.
- Footer v146 -> v147 (home). Live verified at 390px: G10 hub renders its
  four entries, footer v147. Rollback: src-v145-published.

## 2 Dec 2026 - v148 PUBLISHED (gen 143)
Yasser ("انشر يا بطل" 12:46, reply to the publish offer): added a "Practice
Exam · ministry shape" card to Grade 5 · Term 1 Tests, linking to the new
all-new-questions interactive exam hosted on GitHub Pages
(grade-5/semester-1/practice-exam/). Footer v147 -> v148.
Size at publish: 21M project / 2.1M appCode.js.
NOTE - future plan (Yasser 12:48): if the student platform keeps growing,
split it into THREE sections, each its own platform under the same name.
Size reports should flag when the split should start.

## 2 Dec 2026 - v149 PUBLISHED (gen 144)
Yasser ("تمام يا بطل الأبطال" 2:18, reply to the link offer): added a
"Semester 1 Practice Exam · ministry shape" card to Grade 11 Tests and
practice, linking to the new G11 interactive exam on GitHub Pages
(grade-11/semester-1/practice-exam/). Footer v148 -> v149.
Size: 21M project / 2.1M appCode.js.

## 2 Dec 2026 - v150 PUBLISHED (gen 145, revision filerevision-01M8V5B56T9CAC9D7GW7DZEEQV)
Yasser (2:35 PM, relayed by main): Grades 10, 11 and 12 have no first or
second short test, so the "Short Tests" off-card in their Tests and
practice section is now "General activities" / "أنشطة عامة" (star icon and
"In preparation" tag kept). The card lives once in the gxHub template that
serves both G10 and G11. Grade 12 has no Short Tests card (its section
holds Practice tests and Ministry exams), so nothing changed there.
Footer v149 -> v150. Verified live at 390px: G10 and G11 show the new
card, no "Short Tests" left. Rollback: src-v145-published.
Size: 21M project / 2.1M appCode.js.

## 2 Dec 2026 - v151 PUBLISHED (gen 146, revision filerevision-01M8VJKP4A03MNA2H08DTR92S4)
Yasser (6:26 and 6:28 PM, relayed by main): Grammar Bank. New #/gbank hub
with three parent icons: Parts of speech (10 topics), Tenses (11) and More
grammar (20). Each opens a page of related topic icons grouped (Present /
Past / Future for tenses); each topic page is English only: explanation,
practice quiz (same scores as the old Grammar Review), and related-topic
chips. Reuses the existing authored topics; two new original topics added:
Present perfect continuous and Future continuous (10 questions each).
Home English Corner card "Grammar Review" is now "Grammar Bank" (the old
#/grammar page still works). Footer v150 -> v151. Student edition only;
school edition untouched (Houssem's opinion pending, no school publish).
Verified live at 390px. Rollback: src-v145-published. Size: 21M / 2.2M appCode.js.

## 2 Dec 2026 - v152 PUBLISHED (gen 147, revision filerevision-01M8VJVV71F908NT9SSAYSWGBG)
Yasser (👍, relayed by main) on Houssem's suggestion: the third Grammar Bank
icon is now "Sentence building and linking" (route #/gbank/more unchanged,
all topic links unchanged). Groups: Linking ideas (linkers, conjunctions,
relative clauses), Conditionals, Passive and reported speech, Question forms,
Building sentences (sentences, there is/are, subject-verb agreement, modals,
gerund/infinitive, phrasal verbs), Comparing and quantity, Writing rules.
Conjunctions also stays under Parts of speech. Tenses and Parts of speech
kept. Footer v151 -> v152. Student edition only. Rollback: src-v145-published.

## v153 (2 Dec 2026, gen 148)
Grammar Bank topic pages: short Arabic hint ("تلميح") under each English explanation (32 topics). Per Yasser 6:37 PM: English with a little Arabic in both editions. Revision filerevision-01M8VK3QTTCR7WPWHQNWX13XFY.

## v154 (2 Dec 2026, gen 149)
Unit grammar steps (g1/g2/gram) get a chip to the Grammar Bank topic (same 109-link table) and the topic page has "Back to the unit". Per Yasser 8:50 PM. Revision filerevision-01M8VTPNDFG5B8QKPRH3W7N9BD.

- v155 (gen 150, published): G11 hub "Semester 1 Practice Exam" card now opens interactive v2 (calm blue palette, one-line tips). Size ~21M, appCode 2.16 MB.
