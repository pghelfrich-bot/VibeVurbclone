# The Handmade Default — escaping the template

The clearest tell that a deck was machine-made is not any single slide — it's the
**system**: the same eyebrow label, the same bottom "takeaway" bar, the same progress
bar, the same single accent colour, the same evenly-spaced columns, slide after slide.
Human decks (a professor's own slides, a designer's talk) have no such scaffolding —
each slide is composed by hand around its content. This file is how slidesmith gets
that quality. **Treat it as the default look**; fall back to the gridded archetypes in
`archetypes.md` only for genuinely corporate/text-only decks that ask for restraint.

## The seven moves (each one removes a system)

1. **White serif, almost nothing else.** One serif (Times, or the subject's face) in
   white on the photograph. Colour comes from the *images*, not from a UI accent.
   Kill the gold/blue accent applied to bullets, numbers, and rules — that repetition
   is the tell. Bold is your only emphasis; reserve one true colour for at most one word.
2. **No template chrome.** No progress bar. No persistent nav pill (hide it until the
   mouse moves). No ALL-CAPS eyebrow label on every slide. No identical bold "takeaway"
   bar pinned to every bottom — write a *different* conversational line where the
   composition wants one, or none at all.
3. **Image-led, images bleeding.** Where a real photo/figure exists, make it big and let
   it **bleed off an edge** or sit **taped at a slight tilt** (a 2–4° rotate + white
   border + shadow). The picture is the slide; text labels orbit it.
4. **Text as free-placed labels — upright.** Instead of a paragraph, place 2–3 short
   **curiosity-labels** near what they describe ("she's counting"). Vary their position
   and size to break the grid, but keep every line **upright**. Tilting/rotating text
   (and tilting the photos) reads as a gimmick, not a hand — it was tried and cut.
5. **Connect sparingly, and cleanly.** Prefer whitespace and proximity to any drawn
   connector. Where a flow genuinely needs one (a → b → c), use a **plain typographic
   arrow glyph** (`&rarr;`), upright, in muted white. **Do not** use faux-hand-drawn /
   roughened SVG strokes — they render as broken scribbles, not charm. Put a note
   *beside* the thing it refers to (a caption under a photo) rather than drawing a line
   to it.
6. **A conversational voice + a signature motif.** Talk to the room ("So why doesn't
   everyone do it?", "…and they never notice."). Carry one recurring scholarly motif —
   an **etymology** line, a Latin binomial, a repeated question — as the deck's fingerprint.
7. **Compose each slide differently.** Asymmetry over centring. Vary where the title
   sits, which side the image is on, the background crop (`background-position` per slide
   so the one photo never looks like a flat template). A "monster/imagine" hook slide,
   a huge single number, a spectrum line — let form follow the idea.

## The devices (drop-in)

Everything is upright white serif on the photo — no rotation, no SVG scribbles.
```css
.t,.sub,.ety,.lab,.body,.credit{ position:absolute;
  text-shadow:0 2px 7px rgba(0,0,0,.55),0 0 2px rgba(0,0,0,.4); }   /* legible on photo */
.t{ font-family:var(--font); font-weight:400; line-height:1.05; }    /* titles & big lines — size inline */
.ety{ font-style:italic; }                     /* the etymology / motif line */
.lab{ line-height:1.18; }                      /* a free-placed label — upright, position set inline */
.body{ line-height:1.4; }                       /* a short block of running text */
.credit{ font-family:system-ui,sans-serif; font-size:13px; opacity:.9; }  /* a caption under a photo */
.bleed{ position:absolute; }                    /* image off the edge — negative left/right, no border */
.framed-photo{ position:absolute; border:3px solid #fff; box-shadow:0 12px 34px rgba(0,0,0,.5);
  object-fit:cover; }                           /* a straight framed photo — no tilt */
.ghost{ position:absolute; font-family:var(--font); font-style:italic; line-height:.8;
  color:rgba(255,255,255,.10); }                /* a giant faint part-numeral on a divider */
```
A flow connector, when one genuinely helps, is just a glyph between blocks:
```html
<div class="t" style="left:305px;top:212px;font-size:40px;color:#dfe8ef">&rarr;</div>
```
Per-slide background crop (variety from one photo): give each `<section>` a `data-pos`
(`"center 30%"`, `"left 45%"`, …) and `s.style.backgroundPosition = s.dataset.pos`.

## Copy & emphasis
- **No em dashes.** The `—` used to join clauses reads as an AI tell. Rewrite: a period
  ("Some cuckoos even warm the egg. A reflex older than sight."), a colon (for a list or
  definition), a comma, or parentheses. Rework the sentence rather than swapping one dash
  for another. Keep en dashes in number ranges (`30–40`, `2–4`, `38–65%`) — not the tell.
- **Bold = the key idea.** Use **bold** as the one consistent "this matters" marker, about
  one idea per slide, on the term or figure a student should carry out. Reserve it; bold
  everywhere means nothing. This is the deck's emphasis convention — do not also add a
  colour accent for the same job (that becomes the accent-on-everything tell).
- **Talk to the room.** Contractions, direct address, a question, a wry aside. The line at
  the bottom of a content slide is the one sentence you'd say out loud, not a label.

## Bookend the deck
- **Roadmap, early.** Right after the hook, one slide that names the deck's 3–4 movements
  as a plain numbered itinerary (bold the key phrase of each leg) with a one-line framing.
  It orients students and its numbers can echo the section dividers.
- **Key takeaways, at the end.** Before the closer, one slide with the 3–4 things to
  remember, each a single line with its key concept in bold. Then a minimal closer
  (the thesis as a quiet line, a big "Questions?").

## Question transition slides (pacing)
Between major sections, drop in a **full-screen question** — the actual question a student
would ask next ("If a parasite's egg is this costly… why don't hosts just throw it out?").
It hands the audience a hook the next section answers, and it breaks the rhythm like a
divider. One big serif question, one small italic teaser under it, nothing else. Use two or
three across a lecture, placed at the real hinges (before a new mechanism, before the stakes).

## Reworking the gridded archetypes, handmade

| Archetype | Handmade form |
|---|---|
| Stat row | Numbers as **scattered tilted annotations**, or one **huge** number with a hand-drawn note pointing at the turn |
| Matrix | A **hand-drawn cross** (rough rules) with tilted quadrant labels — not four cells |
| Two-Up | Two blocks split by **one hand-drawn vertical rule**, each headed by a tilted label |
| Process | Stage words joined by **hand-drawn arrows** across open space |
| Structured list | 3 facts as **tilted labels** at different angles/positions, not a bulleted stack |
| Divider | Big serif title + a giant faint `.ghost` numeral + one conversational sub-line |
| Split | Taped/tilted photo one side; **right-aligned** labels + a hand-drawn arrow to a detail |

## Where it can't go all the way
Pure text/data slides with no imagery can't be image-led. They still drop **all** the
system tells (chrome, accent, eyebrows, centred grids) and lean on big asymmetric serif,
hand-drawn marks, and a conversational line. If a deck has almost no images and must stay
formal, say so and use `archetypes.md` — but keep move #1 and #2 regardless.

## Still run Phase 5
Handmade means bespoke placement, which means **more** chance of overlap. Render every
slide (`scripts/shoot.sh`) and fix collisions — tilted labels crossing an image, a note
over a numeral, an arrow landing nowhere. The hand is the point; the mess is not.
