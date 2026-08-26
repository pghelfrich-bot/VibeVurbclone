# Slide Archetype Blueprints

Concrete layouts for each archetype in the Phase-3 catalog, keyed to the engine's
**960×540 stage** (position in absolute px; the stage scales as one unit). Pick ONE
archetype per slide and commit — do not blend two. Every blueprint assumes the
design tokens from Phase 4 (`--ink`, `--accent`, `--font-display`, etc.).

Shared helpers you'll reuse:
```css
.eyebrow{ font-family:var(--font-ui); font-size:15px; letter-spacing:.22em;
  text-transform:uppercase; color:var(--accent); font-weight:700; }
.kicker-line{ position:absolute; bottom:30px; left:0; right:0; text-align:center;
  font-weight:700; font-size:28px; padding:0 60px; }        /* the one takeaway */
.panel{ background:var(--panel); border:1.4px solid var(--line); border-radius:10px;
  backdrop-filter:blur(2px); }
.figure{ border:2.5px solid #fff; border-radius:3px; box-shadow:0 10px 34px rgba(0,0,0,.55);
  object-fit:cover; }
```
Every text element that sits over a photo gets `class="shadowed"`.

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
Two panels in deliberate tension. If one side dominates the argument, make it wider — do not force 50/50.
```html
<div style="position:absolute;left:60px;right:60px;top:150px;display:flex;gap:22px">
  <div class="panel" style="flex:1;padding:20px"><div class="eyebrow">Specialist</div>
    <div style="font-size:23px;line-height:1.35;margin-top:8px">Cuckoo forges the host's egg exactly.</div></div>
  <div class="panel" style="flex:1;padding:20px;border-color:var(--accent)"><div class="eyebrow">Generalist</div>
    <div style="font-size:23px;line-height:1.35;margin-top:8px">Cowbird mimics no one and out-begs the brood.</div></div>
</div>
```
Color the two labels differently (e.g. host vs parasite) so the axis of contrast reads instantly.

## 6. Stat  *(monumental numbers)*
One to four figures as the biggest thing on the slide; tiny labels; lots of air.
```css
.statrow{ position:absolute;left:56px;right:56px;top:190px;display:flex;gap:14px }
.stat{ flex:1;text-align:center;min-height:150px;display:flex;flex-direction:column;
  align-items:center;justify-content:center }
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
Numbered steps connected by a line or arrows. Use when order carries meaning.
```html
<div style="position:absolute;left:56px;right:56px;top:150px;display:flex;gap:8px">
  <div class="panel" style="flex:1;padding:18px"><div style="width:40px;height:40px;border-radius:50%;
    background:var(--accent);color:#10233a;font-family:var(--font-ui);font-weight:700;font-size:22px;
    display:flex;align-items:center;justify-content:center;margin-bottom:12px">1</div>
    <div style="font-size:24px;font-weight:700;margin-bottom:8px">Step name</div>
    <div style="font-size:19px;line-height:1.34;color:var(--ink-soft)">One line of detail.</div></div>
  <div style="align-self:center;font-size:40px;color:var(--accent)">→</div>
  <div class="panel" style="flex:1;padding:18px">…step 2…</div>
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
Not a bulleted paragraph dump. Each item is a row/card: a bold label + one line. If you
have >4 items or multi-line items, switch to two slides or a Matrix.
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
Two axes, four quadrants, one highlighted. Great when the author's content is a classification.
```html
<div style="position:absolute;left:210px;top:150px;width:700px;height:300px;display:grid;
  grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:14px">
  <div class="panel" style="padding:14px 16px"><div class="eyebrow">Axis A · Axis B</div>
    <div style="font-size:19px;line-height:1.32;margin-top:7px">cell text</div></div>
  <!-- 4 cells; give the important quadrant border-color:var(--accent) and a warm tint -->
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
