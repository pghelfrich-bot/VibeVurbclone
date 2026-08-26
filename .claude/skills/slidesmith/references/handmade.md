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
4. **Text as tilted labels, placed freely.** Instead of a paragraph, scatter 2–3 short
   **curiosity-labels** at gentle angles near what they describe ("she's counting",
   "it fools no one"). Vary rotation and position; never grid them.
5. **Hand-drawn marks.** Connect and annotate with **rough, marker-like arrows and
   rules** (the `#rough` SVG filter below), not tidy CSS borders. A hand-drawn arrow
   from a note to the thing it points at reads instantly as human.
6. **A conversational voice + a signature motif.** Talk to the room ("So why doesn't
   everyone do it?", "…and they never notice."). Carry one recurring scholarly motif —
   an **etymology** line, a Latin binomial, a repeated question — as the deck's fingerprint.
7. **Compose each slide differently.** Asymmetry over centring. Vary where the title
   sits, which side the image is on, the background crop (`background-position` per slide
   so the one photo never looks like a flat template). A "monster/imagine" hook slide,
   a huge single number, a spectrum line — let form follow the idea.

## The devices (drop-in)

Put this filter once near the top of the page:
```html
<svg width="0" height="0" style="position:absolute"><defs>
  <filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="7"/></filter></defs></svg>
```
Hand-drawn arrow / rule (a cubic path through the `#rough` filter). Coordinates are in the
960×540 stage; end near the thing you point at:
```html
<svg class="draw" viewBox="0 0 960 540"><path d="M 626 214 C 690 244, 720 262, 748 292"
  fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" filter="url(#rough)"/></svg>
```
The type + image classes:
```css
.t,.sub,.ety,.lab,.hand,.body,.credit{ position:absolute;
  text-shadow:0 2px 7px rgba(0,0,0,.55),0 0 2px rgba(0,0,0,.4); }   /* legible on photo */
.t{ font-family:var(--font); font-weight:400; line-height:1.05; }    /* any size, set inline */
.ety{ font-style:italic; }                     /* the etymology / motif line */
.lab{ line-height:1.18; }                      /* a tilted curiosity-label: transform:rotate(±Ndeg) inline */
.hand{ line-height:1.22; }                      /* a handwritten-style note beside an arrow */
.bleed{ position:absolute; }                    /* image off the edge — negative left/right, no border */
.framed-photo{ position:absolute; border:3px solid #fff; box-shadow:0 12px 34px rgba(0,0,0,.5);
  object-fit:cover; }                           /* a taped photo — add transform:rotate(±Ndeg) inline */
.draw{ position:absolute; inset:0; width:960px; height:540px; overflow:visible; pointer-events:none; }
.ghost{ position:absolute; font-family:var(--font); font-style:italic; line-height:.8;
  color:rgba(255,255,255,.10); }                /* a giant faint part-numeral on a divider */
```
Per-slide background crop (variety from one photo): give each `<section>` a `data-pos`
(`"center 30%"`, `"left 45%"`, …) and `s.style.backgroundPosition = s.dataset.pos`.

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
