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
