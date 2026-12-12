# Free-time Fun · present simple or present continuous

Interactive game for Grade 6, Semester 1, Unit 1 ("Free-time fun").
Prepared by Yasser Hassan. No external fonts, images, scripts or tracking: it runs offline from a phone or a laptop.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The game itself: screens, scoring, sound, stars, grammar reminder. |
| `data-g6u1.js` | All the words and questions for this unit. Nothing else. |
| `free-time-fun-game.html` | The same game as one self-contained file, for hosting or sharing on its own. |
| `preview-game.mp4` | 32-second screen recording of the game being played. |
| `shots/` | Screenshots of every screen (phone and desktop). |

To host it, copy the whole folder to the site. Opening `index.html` needs `data-g6u1.js` in the same folder.
`free-time-fun-game.html` needs nothing else.

## Making a game for another unit

The engine never changes. Copy `data-g6u1.js`, edit the content, and point the script tag in `index.html` at the new file.
The data file holds four things:

- `meta` — grade, term, unit, title, the small chip, the headline line, the Arabic line.
- `rules` — the grammar reminder sheet (title, examples, explanation).
- `rounds` — one entry per round. Each round has a `type`:
  - `sort` — a sentence and `a: "simple"` or `a: "now"`.
  - `choice` — `pre`, `post`, `opts`, and `a` (the index of the right option).
  - `build` — `words` in the correct order; the tray is shuffled for the player.
- Every item has a `why`: the explanation shown after the answer. Keep the answer itself in bold.

Adding or removing items changes the question count, the stars and the total score automatically.

## Content

The 24 words and the four grammar rules come from the Grade 6 Unit 1 material already on the platform
(go skiing, go swimming, go ice skating, go cycling, go scooting, play volleyball, play table tennis,
play hockey, play badminton, do karate, do gymnastics, do athletics, do photography, do puzzles,
do the gardening, play board games, put on shows, play video games, play musical instruments,
make models, make videos, collect cards, watch cartoons, write a diary).

## Notes

- Sound is on by default (short tones only). The speaker button turns it off.
- Keyboard: 1/2/3 answers, Enter goes to the next question. Useful on a projector.
- Best score is remembered in the browser. It is skipped silently when storage is blocked.
- No agent or platform branding anywhere. Design follows the platform colours: teal #0f8b8d / #0b6e70,
  ink #17324d, page #f4f8fb.
