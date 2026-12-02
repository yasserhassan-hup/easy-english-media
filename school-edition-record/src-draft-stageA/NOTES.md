# School edition — STAGE A draft (2 Dec 2026, ~06:47)

Base: live v159 (gen 43). UNPUBLISHED draft. Draft revision filerevision-01M8TADDXKJBHE1QZM6MCX69YJ (build sch-stageA-2; sch-stageA-1 superseded).
Working copy: /tmp/ee-sch-stageA (pre-edit backup /tmp/appCode.stageA.prewedit.bak).

## What Stage A changed (Houssem's new direction, structure only)
1. Home is now ONLY two cards: "صفّي · My class" → #/myclass (the stage cards moved there), "مهاراتي · My skills" → #/skills (بنك القواعد · Grammar Bank → #/grammar, مهارات الكتابة · Writing Skills → #/writing/all, قاموس ناطق · Talking dictionary → #/talk).
2. Welcome page shows on EVERY visit (fresh page load). Implementation: in-memory flag `_welcThisVisit` (no storage), because the hosted iframe sandbox can block storage; Enter/Skip sets it so in-session Home links work; refresh/new visit shows welcome again.
3. Empty steps hidden from unit navs (deep links to a hidden step redirect to the first visible step):
   - g5b-g8b units: Dialogue hidden (12 steps).
   - g12 A/B units: Dialogue, Listening, Summary hidden (10 steps).
   - g9 (9A) units: Dialogue, Summary hidden.
   - g9 (9B): Listening/Videos were 'off' (greyed) — uniShell now hides 'off' rows entirely.
   - g5a: only Dialogue, Grammar 1, Listening, Unit quiz, Dictionary visible.
   - g6a/g7a/g8a: only Dialogue, Grammar, Listening, Unit quiz, Summary, Dictionary visible.
   - g10/g11 (gxUnit): visible steps computed from available content (vocab, vocab practice, g1, g2 + Dictionary).
   - Progress/certificates unaffected: progress functions already excluded these steps.
4. Footer stays "v159 school" (version bumps only on publish).

## Not in Stage A
Grammar Bank rebuild (3 sections, levels, rule+3 examples+practice), unit→topic link table, اختبر نفسك changes = Stage B/C. Arabic-only exam draft stays separate (filerevision-01M8T6G23JRAHJYFK5PG8HCPE9, unpublished). v159 keep/rollback, Arabic-only on unit pages, buttons, "Each task is worth 5 marks" — untouched pending Houssem.

## Verified (mobile 390px, cloud browser, trusted taps)
Welcome on two separate fresh loads; two-card home; #/myclass (3 stage cards); #/skills (3 cards); g5b u5 (12 steps, no Dialogue); g5a u1 (5 visible steps); g12a u1 (10 steps, no Dialogue/Listening/Summary); g9b u1 (no Listening/Videos).

## Do NOT cross editions
These changes are school-only. Student platform keeps its own home/structure unless Yasser asks.
