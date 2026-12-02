# School edition change record (Wadi Al-Hawasina)

Saved record of every change made for the Wadi Al-Hawasina school edition
(Houssem's requests and related fixes), kept for later reuse on the main
student platform. Recorded 1 December 2026.

Live school edition: file-01M8PTRSYDFQ5S55GDS5554BAB
https://files.instinct.com/cqq9exuk4xgy-easy-english-wadi-al-hawasina-school
(link stays stable; it is for the principal)

## Snapshots in this folder

- `src-live-v155/` — the PUBLISHED live code (generation 38, "v155 school").
  Contains the welcome-page button fix (v154) and the rating-dialog fix (v155).
- `src-draft-v156-round3/` — the UNPUBLISHED round-3 draft ("v156 school").
  Do not publish until Houssem approves.

## Chronology of changes

### Houssem rounds 1–2 (already live before this record)
- School edition created from the student platform with: school welcome page
  (Sultan portrait, flag, ministry and school logos, vision and mission),
  school identity band, About-the-school page, exams section, and teacher
  routes removed/blocked (school edition is student-facing only).

### Welcome page reliability fix (published as v154, generation 37)
- The welcome page buttons ("Let's get started", Skip) used inline `onclick`
  handlers and `location.hash` navigation, which break inside the hosted
  file's sandboxed iframe on real phones (iOS/in-app browsers).
- Fix: delegated `addEventListener` handlers (`data-go-home`, `data-skip`)
  calling `route()`/DOM directly, wrapped in try/catch. This is now the
  standard pattern for ALL interactive controls in these apps.
- Decision still open: whether the welcome shows on every visit. The host
  sandbox wipes per-device storage between loads, so "show once" cannot
  persist; current behavior is every-visit unless Yasser decides otherwise.

### Rating dialog Close fix (published as v155, generation 38)
- Bug: after rating with stars, the thank-you dialog's Close ("إغلاق")
  button did nothing (same inline-onclick/sandbox cause).
- Fix: home "Rate this platform" card `onclick="showRate()"` →
  `data-rateopen` + delegated listener; "Maybe later" and thank-you
  "Close إغلاق" inline `onclick ...remove()` → `data-rateclose` + delegated
  listener; tapping the backdrop outside the dialog also closes it
  (overlay `id="rateov"` target check). All handlers in try/catch.
- Same bug exists in the student and teacher editions (same one-line
  pattern); Yasser approved applying the same fix there.

### Round 3 — grouped grade picker + home compaction (DRAFT, unpublished)
Requested by Houssem; previewed only, awaiting his approval.
1. Home page reorganized as a grouped grade picker: three stage cards
   (Grades 1–4 / 5–9 / 10–12) under "Choose your stage", then all other
   home sections as small cards under "Explore". Nothing removed at that
   step; v154 welcome kept as-is.
2. Then removed the last three Explore cards completely: Welcome,
   About the school, My Noor account.
3. Added a small "About the school · عن المدرسة" text link in the home
   footer (Yasser's amendment) so About stays reachable. NOTE: the app
   header already carries a persistent "عن المدرسة" link (appBody.ts,
   `a.habout`) on every page, so About was never orphaned. The About page
   itself remains in the code (`aboutPage()`, route `#/about`).
4. One-screen compaction (Houssem: page 2 must fit one screen, especially
   on mobile): all scoped to a `.homec` wrapper on the home page only, in
   ehub.css (search "home one-screen compaction"). Shrinks hero, header,
   cards, tags and the daily challenge; 3-column card grid and hidden card
   descriptions on ≤420px; horizontal daily-challenge pills on desktop.
   Result: app content ≈820px tall on a 390×844 phone (fits); ≈1060px on
   desktop 1920×1080 (fits; the Instinct host shell adds its own header).

## Final card set (round-3 draft home)
- Choose your stage: 3 stage cards (1–4, 5–9, 10–12).
- Explore: Grammar Review, Talking dictionary, Writing Skills,
  Daily challenge (full width), My progress, Rate this platform.
- Footer: version · About-the-school link · video-help link.
- Removed: Welcome card, About card, My Noor account card.

## When porting these edits to the main student platform (ONLY when Yasser asks)
- Remove EVERYTHING specific to Wadi Al-Hawasina school: the school name
  (English and Arabic), the school welcome banner and identity band, the
  administration names, the school logos, and the school vision/mission
  text. The About page and welcome page must be dropped or rewritten for
  the generic platform.
- Keep the portable parts: the delegated-listener button pattern, the
  rating-dialog fix, the grouped grade-picker layout, the one-screen
  `.homec` compaction CSS, and the footer About-link pattern (only if an
  About page exists there).
- Do NOT apply any of this to the student platform until Yasser asks.

## Update 2026-12-02: round 3b (welcome absorbs About, DRAFT, not published)
- About page, banner (#schband) and all entries removed entirely: aboutPage(), #/about route, band injection in App.tsx, header habout link, footer About link (the round-3a footer link is superseded by 3b).
- Welcome is now the single front page: logo banner reordered Ministry of Education, school, Oman Vision 2040; school name on two lines (Arabic line, English line); administration names moved from About (principal فاطمة البوسعيدية right, assistant ناصر السعيدي left); vision and mission as a collapsible accordion (Arabic and English inside); Sultan portrait with flags, creator pill and "Let's get started" unchanged; creator pill split to two lines so the credit never wraps awkwardly.
- src-draft-v156-round3/ re-snapshotted with these changes (build filerevision-01M8SK8H7WBP2MTRBS27GTQB10, preview only, awaiting Houssem's approval; school live stays at gen 38 / v155).
- Also 2026-12-02: the rating dialog fix (delegated listeners + visible-band centering) was applied to the student platform (v144, gen 139) and teacher platform (v114, gen 26) with Yasser's approval — same pattern as school v155.
- Standing reminder: when these saved edits are later applied to the main student platform, strip everything specific to Wadi Al-Hawasina (school name, banner, administration names, school logos, vision text).

## Update 2026-12-02 (later): round 3 PUBLISHED (Houssem approved, Yasser approved publish)
- First publish (gen 39, filerevision-01M8SK8H7WBP2MTRBS27GTQB10) surfaced a regression: the round-3 draft branch still carried the pre-v155 rating dialog close (inline onclick), so "Maybe later" and backdrop close were broken in the sandbox again. Caught in live verification.
- Ported the v155 close fix into the draft (data-rateclose + delegated listener with try/catch + backdrop close) and republished: gen 40, filerevision-01M8SKTM9ZVJSSBXATBSJGVEP6, v156 school. Live-verified: welcome, logo order, admin names, two-line creator pill, accordion toggle, Let's get started, Skip, one-screen home, rating open/Maybe later/backdrop.
- src-draft-v156-round3/ re-snapshotted to the published gen 40 source.

## Update 2026-12-02 (evening): v157 - thank-you Close fix (Houssem bug report, Android Chrome)
- Bug: after tapping a rating star, the thank-you view's Close button did nothing on Android Chrome (popup stuck).
- Cause: same class as v155 - the thank-you view (injected by the [data-rate] star handler) still used an inline onclick attribute; inline handlers are blocked on the hosted file, delegated listeners work. v155 fixed the rate dialog but missed this second Close.
- Fix: Close now uses data-rateclose (handled by the existing delegated listener, which also covers child-element taps via closest()); backdrop close unchanged. Published as v157, generation 41, revision filerevision-01M8SMKVA3TPJMRRN9DZE49JDA. Live-verified: star -> thank-you -> Close (child span tap) closes; Maybe later still closes.
- Student and teacher editions checked: their stars are external WhatsApp links with no [data-rate] handler and no thank-you step, so this bug does not exist there. No republish needed.
- KNOWN REMAINING RISK (not yet fixed): a few exam navigation buttons still use inline onclick (window.gxExam, window.sem30Exam, window.eaUnit - appCode.js ~3265/3323/3358) and are very likely dead on phones for the same reason. Recommend a follow-up fix round converting them to delegated listeners.
- src-live-v157/ snapshots the published source.

## Standing instruction (2 Dec 2026, Yasser): keep the teacher-desk banner image
Yasser finds the teacher-desk banner (laptop with "Easy English" on screen, "One place for your files / Hand in hand" artwork on the teacher home) very expressive. Preserve it in any future teacher welcome page / page-2 redesign and in the trial teachers edition. Do not remove or replace it.

## Update 2026-12-02 (night): v158 - all remaining inline onclick converted to delegated listeners
- The known remaining risk from the v157 note is fixed: every inline `onclick="..."` attribute is gone from the school edition. Converted: retry, retryTF, speakDia (listening "Listen" buttons), vidGo/vidToggle (slideshow video player), say/g5-g8Say (computer-voice Listen fallback), gxExam, sem30Exam, eaUnit, eaExam. One delegated `[data-act]` click listener with closest() + try/catch now handles all of them (appCode.js ~315).
- Published as v158, generation 42, revision filerevision-01M8SMR8YJ552705GX98941VAG. Footer label v158.
- Live-verified on the published file (trusted taps, mobile 390px): gxExam regenerates G10 exam, sem30Exam regenerates G7B practice exam, eaExam regenerates G1 exam, eaUnit regenerates G1 unit practice, retry resets a completed quiz, speakDia fires speech synthesis (instrumented, 2 utterances).
- Unreachable on this edition but converted in code: vidGo/vidToggle (slideshow player never renders because __VIDS has a real video file for every G5-G8 unit/kind), say (recorded audio in __LIS, 153 keys, covers every listening/dialogue spot), retryTF (same dispatch path as retry, verified).
- Still inline-attribute (CSP-blocked, low impact, candidates for the next batch): the real-video markup's onended/onloadeddata/onerror/oncontextmenu attributes (video-end showRate, loading-message removal, load-error message, context-menu block). The onerror one means a failing video never shows the "run the video check" link.
- src-live-v158/ snapshots the published source.

## APPROVED FOR THE SCHOOL-EDITION DRAFT (2 Dec 2026) - NOT YET PUBLISHED - DO NOT COPY TO STUDENT PLATFORM
- Approval provenance: Yasser's confirmation was relayed to the task agent by the main agent on 2 Dec 2026 (~00:30 +04) as a thumbs-up on the removal proposal; this README is documentation of that relay, not the approval source itself. Originals (WhatsApp, 2 Dec 2026, Asia/Muscat): Yasser wrote "احذفها" (delete them) at 00:29:21-00:30:01, reacted thumbs-up at 00:30:38 to the main agent's question "should I delete all three (Rate platform, My progress, Daily challenge)?", and wrote "بالضبط" (exactly) at 00:30:46 (wamid.HBgLOTY4NzkwNzQxNzIVAgASGCBBNTM1NzNGRTM2RjJBMENGRDAzQ0QwRjdFMTZCNjM4QwA=). He also confirmed he wants the welcome gate kept. Standing grant (00:18:47): "اي تعليقات اضافيه من الاستاذ حسام نفذ" - execute Houssem's further comments on the school edition.
- Yasser confirmed: in the school edition only, remove "Rate this platform" (card, rating dialog, [data-rate]/showRate logic), "My progress" (card, #/progress route, progressPage) and the Daily challenge (home card/section). Keep the welcome gate page (he likes it).
- These removals are for the school edition only and must NOT be carried to the student platform if these saved edits are ever ported. The student platform keeps its own rating/progress/challenge features unchanged.
- Draft build pending; publish only on Yasser's/Houssem's explicit go.

## DRAFT v159 (2 Dec 2026) - Houssem batch - BUILT, NOT PUBLISHED (publish only on Yasser's/Houssem's go)
Draft revision filerevision-01M8SNN17WXWMNWRQ8FYJJ3YAZ (footer label "v159 draft school"). Snapshot: src-draft-v159-houssem-batch/. Contents:
- Approved removals: Rate this platform (card, dialog, showRate, [data-rate] and rateopen/rateclose listeners, back-button trap, video onended), My progress (card, #/progress route, progressPage), Daily challenge (home card, dailyHTML, data-chal listener). Welcome gate KEPT per Yasser. DO NOT PORT these removals to the student platform.
- E10: Arabic listening labels fixed to match each exam's script: G7 سلمى وأمها (was لينا), G6 حمد وأمه, G8 حمد ومعلمته; G5 (Lina) already correct.
- C3: grade-1 "In preparation" placeholder grid removed; gxHub empty-term placeholder and Short Tests off-card removed; step-level prepPanel reduced to a one-line "Coming soon · قريباً" note.
- C4: repeated WR_NOTE box removed from every writing sub-page and the rubric page; one small credit line remains on the Writing hub only.
- C5: home "Easy English" hero card removed (branding lives in the welcome page); single footer credit "Easy English with Yasser Hassan".
- C6: #/talk goes straight to the dictionary (2-card landing skipped).
- D7: grades 10/11 hub term sections are now collapsible <details> groups (open by default).
- D8: "Semester" replaced by "Term" everywhere (75 spots).
- D9: bottom "← Home" buttons removed (top logo is the only Home link); Writing breadcrumb no longer shows "Home › Home".
- E11: video-check page shows "App version: v159" and no longer lists browser UA / fetch-native technical lines.
- E12: footer "Video not playing?" link removed from both footers.
- A2: speak() now calls speechSynthesis.resume() and defers speak() 70ms after cancel() (Android Chrome cancel-then-speak race); the silent-failure watchdog note now also covers dictionary .dsay/.usay buttons so a failed tap tells the user what to do.
Verified on the private preview (desktop): welcome gate intact, home clean, G11 collapsible terms, G7 exam label, G1 hub without placeholders, writing hub breadcrumb + single credit, #/talk dictionary. Mobile (390px) pass still pending.
Still open from the batch: the /30-vs-40 marks-text inconsistency and grade-coverage question (progress-related, under investigation); mobile visual pass.

## v159 PUBLISHED (2 Dec 2026, gen 43, revision filerevision-01M8SNWYZVJ7FTP3GAYY77EAHJ) - Houssem batch, live
Published on Yasser's go after desktop screenshots were sent and the 390px mobile pass found no layout problems. Snapshot: src-v159-published/. Footer "v159 school". On top of the draft listed above:
- The blue "Content by Yasser Hassan, for review. Unit topics are suggested." notice (EA_NOTE) removed from the grade 1-4 hubs, unit pages and exam pages too.
- Marks-display consistency: exam total chips now read "Auto-marked X / 20 (+5 writing, self-marked)" on the 5 term-1 exam pages and "Auto-marked X / 30 (+10 writing, self-marked)" on the term-2 practice exam, matching the 25-mark / 40-mark headers and cards (the chips previously showed /20 and /30 with no explanation).
Live-verified with trusted taps: welcome gate, home (no Rate/progress/daily), #/talk direct to dictionary, G7 exam start + answer tap marks correctly, Arabic سلمى وأمها live. DO NOT PORT the school removals to the student platform.
Still open: real-device check of the Android Chrome dictionary voice fix (A2).

## DRAFT (2 Dec 2026) - Arabic-only exam instructions - NOT PUBLISHED (Houssem's explicit OK required)
Draft revision filerevision-01M8SPD5BG4P67V0E589EJTBKA. Snapshot: src-draft-v160-ar-instructions/. Student-facing instruction lines on exam pages (and short-test pages) are now Arabic-only; the English duplicates were dropped. English kept: exam titles, section titles, questions, answer options, listening scripts, reading texts, marks chips, True/False options. Applied to: examPage, short tests, g9exam, g5a-g8a exams, gxExam (G10/11), sem30Exam (G7/G9 term-2 practice), eaExam (G1-4), exam12PageA/exam12Page (G12), and the shared listening-player "computer voices" note (g5-g8 players - shared with unit pages). NOT changed (flagged to main): the "Practice exam by Yasser Hassan, for review" provenance box on gxExam/sem30Exam; G12 "Full practice test with answer key in the page" descriptor; practice-tasks note in start() ("model answers are drafts for the teacher's review"); button labels (Listen, Start, Show model answer), feedback phrases, and unit-page instructions (out of exam scope). Rollback to live v159: src-v159-published/.

## DRAFT UPDATE (2 Dec 2026, still NOT PUBLISHED): Q1 removals added to the Arabic-instructions draft
Draft revision filerevision-01M8T6G23JRAHJYFK5PG8HCPE9 (snapshot src-draft-v160-ar-instructions/ refreshed). Per Houssem via main: the blue "Practice exam by Yasser Hassan, for review" box removed entirely from the G10/G11 practice exams (gxExam) and the term-2 practice exam (sem30Exam); the teacher-review sentence removed from the Practice tasks note on the G8 writing email page (#/writing/8/email), keeping the student-useful "Each task is worth 5 marks in class / كل مهمة ٥ درجات في الصف". Q2 (Arabic-only on unit pages) and Q3 (button labels) untouched per main. Snapshot updated; still draft-only, no publish without Houssem's explicit OK relayed by main.

## Grammar Bank school-edition DRAFT (2 Dec 2026, NOT PUBLISHED)
Draft revision filerevision-01M8VK3Z7X8ST64MCGG2HNADWS (build op sch-gb-draft-2), base v161 gen 45 (live unchanged). Student-style Grammar Bank (hub, 3 parent icons, topic pages) with English explanations plus a short Arabic hint ("تلميح") per topic, Arabic labels on hub and sections, footer v162 school. Houssem's explicit OK is required before any publish.

## Grammar Bank merged DRAFT (2 Dec 2026, NOT PUBLISHED)
Draft revision filerevision-01M8VTPVZQ5RQNJM92Q8G0BSPG (build op sch-gb-draft-3), footer v163 school, base v161 gen 45 (live unchanged). One icon-style bank, no level chips. Phase B's 109 unit links (UNIT_GR) point into #/gbank/<topic>; chip on each unit's g1/g2/gram step; the topic page shows "Back to the unit" (top and bottom) returning to the same step. Houssem's explicit OK required.

## v163 school PUBLISHED (2 Dec 2026, gen 46)
Revision filerevision-01M8VTPVZQ5RQNJM92Q8G0BSPG. Approval: Houssem's explicit OK via his Instinct (i2i, 9:06 PM Dec 2), relayed by parent. Scope: merged Grammar Bank + 109 unit links only. Arabic-only exam draft and other open items not included. Link/address/icon unchanged.

- v164 school (DRAFT, NOT published, awaiting Houssem explicit OK): G11 hub Tests and practice card for interactive v2 added after Term practice exam cards. Built from gen 46 base.
