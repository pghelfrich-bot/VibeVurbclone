# Slide Archetype Blueprints

Concrete layouts for each archetype in the Phase-3 catalog, keyed to the engine's
**960×540 stage** (position in absolute px; the stage scales as one unit). Pick ONE
archetype per slide and commit — do not blend two. Every blueprint assumes the
design tokens from Phase 4 (`--ink`, `--accent`, `--font-display`, etc.).

Shared helpers you'll reuse:
```css
.eyebrow{ font-family:var(--font-ui); font-size:15px; letter-spacing:.22em;
  text-transform:uppercase; color:var(--accent); font-weight:700; }
.kicker-line{ position:absolute; bottom:32px; left:0; right:0; text-align:center;
  font-weight:700; font-size:25px; padding:0 70px; }        /* the one takeaway, ONE line */
/* Structure with hairlines + whitespace, NOT bordered cards (see the anti-slop rule). */
.rule-v{ border-left:1px solid rgba(255,255,255,.16); }     /* divide two columns */
.rule-t{ border-top:1px solid rgba(255,255,255,.15); }      /* divide stacked rows */
.tint  { background:rgba(255,255,255,.04); }                /* faint emphasis, no border */
.figure{ border:2.5px solid #fff; border-radius:3px; box-shadow:0 10px 34px rgba(0,0,0,.55);
  object-fit:cover; }                                        /* a PHOTO frame is fine */
```
Every text element over a photo gets `class="shadowed"`. **Do not** wrap content groups in
outlined rounded rectangles — that repeated card is the deck's #1 slop tell. Separate with the
hairlines and whitespace above; earn a border only when a group must read as a discrete object.

---

## 1. Opener  *(the deck's hero)*
One title at viewport scale, one accent image, enormous whitespace. No bullets, no agenda.
```html
<section class="slide framed" style="background-image:linear-gradient(rgba(6,22,40,.3),rgba(4,14,28,.55)),url(BG);background-size:cover">
  <img class="figure" style="position:absolute;right:46px;top:44px;width:250px" src="ACCENT">
  <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
    <div class="shadowed" style="font-family:var(--font-display);font-size:80px;line-height:1">Deck Title</div>
    <div class="shadowed" style="font-style:italic;font-size:34px;margin-top:20px">A one-line framing</div>
    <div class="shadowed" style="font-size:24px;margin-top:24px;color:var(--ink-soft)">Presenter · Course/Context</div>
  </div>
</section>
```
Keep the title to ≤4 words tall; put any framing on the subtitle line. The accent
image sits in the top band so it never collides with the centered title.

## 2. Section Divider  *(a breath)*
Near-empty canvas announcing a new part. Resets attention between the author's sections.
```html
<div class="eyebrow shadowed" style="position:absolute;left:60px;top:238px">Part 02</div>
<div class="shadowed" style="position:absolute;left:60px;top:262px;font-family:var(--font-display);font-size:64px">Obligate Parasitism</div>
```
A giant faint part-number behind the title (opacity ~.12) is a good move. No body text.

## 3. Statement  *(one claim, whole screen)*
A single sentence at display scale — the slide equivalent of a pull quote you wrote.
```html
<div style="position:absolute;inset:0;display:flex;align-items:center;padding:0 90px">
  <div class="shadowed" style="font-family:var(--font-display);font-size:52px;line-height:1.2;max-width:20ch">
    Each accepted egg selects for a little <em>more</em> cheating.</div>
</div>
```
Set the one or two words that carry the idea in the accent color or italic. Nothing else on the slide.

## 4. Focal Image  *(carried by one figure)*
The image is the slide; text is a minimal overlay.
```html
<img style="position:absolute;inset:0;width:960px;height:540px;object-fit:cover" src="IMG">
<div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.7),transparent 55%)"></div>
<div class="shadowed" style="position:absolute;left:56px;bottom:54px;font-family:var(--font-display);font-size:44px">What the image shows</div>
<div class="shadowed" style="position:absolute;left:56px;bottom:30px;font-family:var(--font-ui);font-size:13px;color:var(--ink-soft)">Credit / caption</div>
```

## 5. Two-Up  *(contrast / vs)*
Two columns held apart by whitespace and a single hairline — **no bordered panels**. If one
side dominates the argument, make it wider; do not force 50/50.
```html
<div style="position:absolute;left:62px;right:62px;top:170px;display:flex">
  <div style="flex:1;padding-right:30px"><div class="eyebrow">Specialist</div>
    <div class="shadowed" style="font-size:24px;line-height:1.4;margin-top:12px">Cuckoo forges the host's egg exactly.</div></div>
  <div class="rule-v" style="flex:1;padding-left:30px"><div class="eyebrow">Generalist</div>
    <div class="shadowed" style="font-size:24px;line-height:1.4;margin-top:12px">Cowbird mimics no one and out-begs the brood.</div></div>
</div>
```
Color the two labels differently so the axis of contrast reads instantly. For a good-vs-bad
comparison, mark each column with a thin **colored top-rule** (`border-top:2px solid <hue>`) and a
matching label color — a semantic accent, never a full colored box.

## 6. Stat  *(monumental numbers)*
One to four figures as the biggest thing on the slide; tiny labels; lots of air.
Numbers divided by thin vertical hairlines — **never boxed in tiles**.
```css
.statrow{ position:absolute;left:56px;right:56px;top:190px;display:flex }  /* no gap: rules divide */
.stat{ flex:1;text-align:center;min-height:120px;display:flex;flex-direction:column;
  align-items:center;justify-content:center;padding:8px 14px }
.stat + .stat{ border-left:1px solid rgba(255,255,255,.16) }   /* the divider */
.sv{ font-size:44px;font-weight:700;color:var(--accent);line-height:1.05;white-space:nowrap;
  font-variant-numeric:tabular-nums }
.sl{ font-family:var(--font-ui);font-size:17px;line-height:1.25;color:var(--ink-soft);margin-top:9px }
```
Give each stat equal height (`min-height`+flex-center) so a two-line figure doesn't
misalign the row. One `.kicker-line` underneath states what the numbers mean.

## 7. Chart  *(load `dataviz` first)*
One chart, well-labeled, plus a single takeaway line. Never a chart with no conclusion.
Build the chart inline (SVG/Canvas) sized to ~760×360 centered; put the takeaway in `.kicker-line`.
Match the chart palette to `--accent` + neutrals; label axes; emphasize the one series that matters.

## 8. Diagram  *(load `artifact-diagramming` first)*
An inline-SVG mechanism that shows how something actually works — the highest-value
anti-slop move, because it replaces a paragraph with a picture. Draw the real relationship
(nodes + directed edges, a cycle, a nesting), label every part, and let one element carry `--accent`.
Keep strokes on `--line`, text in `--ink`; size the SVG to the stage with `viewBox="0 0 960 540"`.

## 9. Process  *(ordered steps)*
Accent numerals, headings, and arrows on open space — **no box per step**. Use when order
carries meaning. (For a vertical *ladder*, stack the steps and divide them with `.rule-t`
instead of boxing each rung.)
```html
<div style="position:absolute;left:56px;right:56px;top:150px;display:flex">
  <div style="flex:1;padding:0 18px"><div style="width:40px;height:40px;border-radius:50%;
    background:var(--accent);color:#10233a;font-family:var(--font-ui);font-weight:700;font-size:22px;
    display:flex;align-items:center;justify-content:center;margin-bottom:12px">1</div>
    <div class="shadowed" style="font-size:24px;font-weight:700;margin-bottom:8px">Step name</div>
    <div class="shadowed" style="font-size:19px;line-height:1.34;color:var(--ink-soft)">One line of detail.</div></div>
  <div style="align-self:center;font-size:40px;color:var(--accent)">→</div>
  <div style="flex:1;padding:0 18px">…step 2…</div>
</div>
```

## 10. Quote  *(a voice / primary source)*
One quotation, large, attributed. The source is the slide.
```html
<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 96px">
  <div style="font-family:var(--font-display);font-size:40px;line-height:1.3">“The exact quotation, unedited.”</div>
  <div style="font-family:var(--font-ui);font-size:18px;color:var(--ink-soft);margin-top:22px">— Attribution, source</div>
</div>
```

## 11. Structured List  *(bullets done right — ≤4 items)*
Not a bulleted paragraph dump, and not a stack of cards. Each item is one line: a small accent
marker, a bold label, one line of explanation — separated by generous vertical space (or a
`.rule-t` hairline between rows). If you have >4 items or multi-line items, switch to two slides
or a Matrix.
```html
<ul style="position:absolute;left:62px;top:168px;width:850px;list-style:none">
  <li style="font-size:28px;line-height:1.4;margin-bottom:17px;padding-left:30px;position:relative">
    <span style="position:absolute;left:0;color:var(--accent)">◆</span>
    <b>Label.</b> One tight line of explanation.</li>
  <!-- ≤4 of these -->
</ul>
```

## 12. Split  *(figure + explanation)*
Image on one side, tight text on the other. Alternate which side the image is on across
consecutive Split slides so they don't read as a template.
```html
<img class="figure" style="position:absolute;right:48px;top:150px;width:352px;height:208px" src="IMG">
<div style="position:absolute;left:62px;top:150px;width:440px;font-size:26px;line-height:1.5">
  Two short paragraphs at most. The figure does the heavy lifting.</div>
```

## 13. Matrix  *(2×2 typology)*
Two axes, four quadrants defined by **a single hairline cross** — not four bordered cards.
Highlight the key quadrant with a faint `.tint` (no border) and an accent label; dim the empty
one with `opacity`. Great when the author's content is a classification.
```css
.matrix{ position:relative }
.matrix::before{ content:"";position:absolute;left:50%;top:6px;bottom:6px;width:1px;background:rgba(255,255,255,.18) }
.matrix::after { content:"";position:absolute;top:50%;left:6px;right:6px;height:1px;background:rgba(255,255,255,.18) }
.q{ padding:16px 26px } .q.hot{ background:rgba(255,255,255,.05) } .q.dim{ opacity:.5 }
```
```html
<div class="matrix" style="position:absolute;left:210px;top:150px;width:700px;height:300px;
  display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr">
  <div class="q"><div class="eyebrow">Axis A · Axis B</div>
    <div class="shadowed" style="font-size:20px;line-height:1.34;margin-top:8px">cell text</div></div>
  <!-- 4 cells: add class "hot" to the key quadrant, "dim" to an empty one -->
</div>
<!-- label the two column headers above, and rotate two row headers down the left edge -->
```

## 14. Closer  *(recap / ask)*
Either the through-line as ≤4 crisp takeaways (Structured List styling) beside an accent
image, or a single closing question at Statement scale. End on the argument, not "Thank you".

---

## Rhythm reminder
As you place these, keep the Phase-3 rules live: **no two adjacent slides share an
archetype or layout direction; one breath (Divider / Focal Image / Stat) every 3–5 slides;
≤4 items and ≤~25 words of body per slide.** When a slide won't fit that budget, the fix is
always to split the idea across two slides — never to shrink the type.
