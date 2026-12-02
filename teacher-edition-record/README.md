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
