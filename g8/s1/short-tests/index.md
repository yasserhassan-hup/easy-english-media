# Grade 8 · Semester One · Short Tests 1–10 (English Language, 2026/2027)

Prepared by Yasser Hassan. Built Dec 2, 2026 from 10 source PDFs (SHORT TEST 1–10).
Not published anywhere — stored here until requested. Options in every test were
reordered once (standing rule: reorder any test file; finals excluded), so the
answer letters differ from the original papers.

## Layout / الترتيب

```
g8/s1/short-tests/
  index.md                     this file
  print/                       print PDFs, same two-page design as the originals
    g8-s1-short-test-01.pdf … g8-s1-short-test-10.pdf   (2 pages each)
    g8-s1-short-tests-all.pdf                           (all 10 tests, 20 pages)
  answer-keys/                 answer keys: section 1 letters + model writing answer
    g8-s1-short-test-01-answer-key.pdf … -10-answer-key.pdf
    g8-s1-short-tests-all-answer-keys.pdf               (all keys, 6 pages)
  interactive/                 self-marking HTML (open in any browser)
    g8-s1-short-test-01-interactive.html … -10-interactive.html
    g8-s1-short-tests-all-interactive.html              (all 10, with test picker)
  generator/                   everything needed to regenerate or add variants
    data.py  models.py  gen_print.py  gen_pert.py  gen_interactive.py
```

## Hand over one test / تسليم اختبار واحد

Asked for "short test N, grade 8, semester 1"? Send:
- `print/g8-s1-short-test-0N.pdf` (the test, 2 pages, original design)
- `answer-keys/g8-s1-short-test-0N-answer-key.pdf` (its answer key)
- optionally `interactive/g8-s1-short-test-0N-interactive.html`

## Add a new variant / إضافة نموذج جديد

1. Edit `generator/data.py`: add a test dict (n, survey, text with (1)–(5) gaps,
   five [options, correct_index] pairs, pie and bar chart data).
2. Add its model writing answer in `generator/models.py`.
3. Run from the generator folder: `python3 gen_print.py` (combined PDFs),
   `python3 gen_pert.py` (per-test PDFs, needs google-chrome for PDF rendering),
   `python3 gen_interactive.py` (interactive HTML).
4. Copy outputs into print/, answer-keys/, interactive/ as above.

Note: gen_pert.py renders PDFs with headless Chrome
(`google-chrome --headless --print-to-pdf=…`).
