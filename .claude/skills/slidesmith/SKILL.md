---
name: slidesmith
description: Awwwards-tier slide deck pipeline. Builds beautiful, non-formulaic HTML presentations from an outline, notes, a paper, or a topic. Use this whenever the user wants to build, design, or improve a slide deck, presentation, lecture slides, a talk, a keynote, a webinar, or a "web deck" — including turning an outline/reading/doc into slides, or making an existing deck "look better", "less generic", or "match my outline". Fires even when the user doesn't say the word "slides" but clearly wants a presentation. This is the slide analogue of the awwwards-hero / awwwards-sections web skills: it treats every slide as a full-viewport hero and the deck as a sequenced argument. Not for .pptx generation (use `pptx`) or replicating an existing deck pixel-for-pixel (use `pixel-perfect`).
---

# Slidesmith — Awwwards-Tier Slide Decks

> This skill builds **self-contained 16:9 HTML decks** (keyboard-navigable, fullscreen, publishable as an Artifact). It fires whenever someone wants a presentation built or redesigned from content they provide.

**The two ideas the whole skill rests on:**

1. **A slide is a hero.** Each slide is one full-viewport composition with a single focal idea — exactly what `awwwards-hero` builds. So the hero fundamentals (one focal point, viewport-scale type, extreme whitespace, tight palette, atmosphere) are the *per-slide* fundamentals. A slide is never a page of notes.
2. **A deck is a sequenced argument**, not a stack of slides — exactly what `awwwards-sections` treats a landing page as. So the deck gets a narrative arc, named slide archetypes chosen per slide (never a default), rhythm rules, an anti-slop pass, and a whole-deck composition diff.

**Why decks come out formulaic (the failure this skill exists to prevent):** the model reaches for one default layout — a title with a bulleted list — and repeats it on every slide, loosely paraphrasing the source instead of honoring the author's actual structure and emphasis. Two disciplines fix that: **archetype variety** (Phase 3) and **outline fidelity** (Phase 1). Do not skip either.

**The aesthetic default is *handmade*, not templated.** The deepest slop tell is not any one slide — it's the *system*: the same eyebrow label, bottom takeaway bar, progress bar, and single accent colour repeating on every slide. Real decks have no such scaffolding; each slide is composed by hand. So the default look is **upright white serif on photography, image-led, with a conversational voice and full-screen question slides pacing the sections — and none of the template chrome.** (No tilted text, no faux-hand-drawn arrows — both were tried and cut as gimmicks; connect with a plain `→` glyph only when a flow needs it.) Read **`references/handmade.md`** and build on the handmade `scripts/deck_engine.html`. Use the gridded archetypes only for decks that explicitly want a formal/corporate restraint.

```
OUTLINE/BRIEF IN
  └─ Phase 1: Outline Read      (honor the author's structure; one idea → one slide)
  └─ Phase 2: Deck Arc          (sequence the slides into an argument)
  └─ Phase 3: Assign Archetypes (one named archetype per slide; enforce rhythm)
  └─ Phase 4: Build             (each slide as a hero; the shared engine renders it)
  └─ Phase 5: Composition Diff  (render every slide to PNG; eyeball; anti-slop)
  Each phase has a ✓ gate. A failed gate blocks the next.
```

---

## Phase 1: Outline Read — honor the author's structure

This is the phase whose absence makes a deck "not match my outline." The source (an outline, lecture notes, a paper, bullet points, a topic) is the **spec for content and sequence**. Your job is translation, not summary.

### → Map the source to slides

- **Parse the source into atomic ideas.** One idea becomes one slide. If a single bullet carries two distinct ideas, **split** it into two slides. Never **merge** two of the author's distinct points onto one slide to save space — that is the flattening that loses their intent.
- **Preserve their order and their section boundaries.** If the outline has parts (I, II, III), those become section dividers. Don't reorder to fit a generic template.
- **Preserve emphasis and vocabulary.** If they bolded a term, spent three sub-points on something, or used a specific phrase, that weight carries to the slide. Use their terminology, not synonyms.
- **Keep their level of depth.** A four-line outline is not a mandate for four slides of your invented detail; a dense page is not something to compress to three slides. Match the granularity they gave you.

### → Read the subject's world (this is where distinctive design comes from)

| Signal | Why it matters |
|---|---|
| **Subject & its materials** | The subject's own vernacular, textures, and imagery are the design direction. A deck on deep-sea biology, a Series-A raise, and a Roman-history lecture should look like three different worlds — not the same template recolored. |
| **Audience** | Students need scaffolding and definitions; investors need proof and momentum; peers need density. This sets tone and pace. |
| **The deck's one job** | Teach a concept? Win a decision? Report a result? Every slide serves it. |
| **Assets on hand** | Real images, charts, data, a reference deck, brand colors? Or text-only? Determines which archetypes are reachable. |
| **Reference / brand** | If they gave a deck to match, extract its palette/type/frame and reuse it. If a reference deck exists and they want it matched *exactly*, stop and use `pixel-perfect` instead. |

### → Output an Outline Map before building

A short table: **their outline point → the slide(s) it becomes → the archetype you're leaning toward**. This lets the author confirm fidelity before you spend effort. Example:

> *II. Obligate parasites (cowbirds & cuckoos, ~1%, evolved ~5×) → Slide 8 "Obligate Brood Parasites" (Stat archetype: the 5 independent origins as monumental figures). The three egg-count numbers you emphasized → their own callout on the same slide.*

### ✓ Gate: Outline Read
- Every point in the source appears in the slide map, in the author's order.
- No two distinct source ideas were merged onto one slide.
- You've named the subject's world and the deck's one job.
- You know whether real assets/brand/reference exist.

---

## Phase 2: Deck Arc — sequence into an argument

A deck is a narrative. The author's outline is the spine; the arc only supplies the connective tissue they didn't write (an opener, dividers between their sections, a synthesis, a close).

### → Pick an arc, then let the outline override it

| Deck type | Arc |
|---|---|
| **Lecture / teaching** | Hook → Why-it-matters → Objectives → [their sections, each: divider → concept → evidence → example] → Synthesis → Recap/Questions |
| **Pitch** | Problem → Stakes → Solution → How it works → Proof/traction → Market → Ask |
| **Talk / keynote** | Provocation → Tension → Turn → Idea → Implications → Memorable close |
| **Report / readout** | TL;DR up front → Context → Findings (most→least important) → Implications → Next steps |

The arc is a default; **the author's structure wins** wherever they specified it. Slide count follows content density — don't pad a tight outline to hit a number, don't cram a rich one.

### ✓ Gate: Arc
- The author's sections are intact and bounded by dividers.
- Openers/synthesis/closer are added where the source implied them, not bolted on.
- Slide count matches density.

---

## Phase 3: Assign Archetypes + enforce rhythm

Give **every slide exactly one named archetype** from the catalog. The catalog exists so you never fall back to "title + bullets" by default. Pick the archetype that fits the *idea's shape* (a comparison wants Two-Up; a mechanism wants Diagram; a single number wants Stat).

### The Slide Archetype Catalog

Full CSS blueprints live in **`references/archetypes.md`** — read it in Phase 4. Here is the catalog and when each fits:

| # | Archetype | Use when the idea is… | Focal move |
|---|---|---|---|
| 1 | **Opener** | the title / who / what | Hero: viewport-scale title, one accent image, huge whitespace |
| 2 | **Section Divider** | a new part beginning | A breath: number + part title on near-empty canvas |
| 3 | **Statement** | one claim that deserves the whole screen | A single sentence at viewport scale, nothing else |
| 4 | **Focal Image** | carried by one photograph/figure | Full-bleed image, minimal caption, text as overlay |
| 5 | **Two-Up** | a contrast / this-vs-that | Two panels in tension (not equal-weight if one dominates) |
| 6 | **Stat** | one or a few striking numbers | Monumental figures, tiny labels, lots of air |
| 7 | **Chart** | a trend / distribution / comparison of values | One well-labeled chart, one takeaway line (load `dataviz`) |
| 8 | **Diagram** | how something works / a relationship | An inline-SVG mechanism, labels, a flow (load `artifact-diagramming`) |
| 9 | **Process** | ordered steps / a sequence | Numbered steps with a connective line or arrows |
| 10 | **Quote** | a voice / primary source | One quotation, large, attributed; the source *is* the slide |
| 11 | **Structured List** | genuinely parallel items (≤4) | Not bullets — rows or cards with a label + one line each |
| 12 | **Split** | a figure that needs explaining | Image one side, tight explanation the other |
| 13 | **Matrix** | two axes / a 2×2 typology | Four quadrants, one highlighted |
| 14 | **Closer** | the takeaways / the ask | Recap of the through-line, or a single closing question |

### Rhythm rules (transferred from the sections skill — this is what kills "wall of same")

| Rule | Why |
|---|---|
| **No two adjacent content slides share an archetype or layout direction** | Two Structured-Lists in a row is the deck equivalent of the 3-card-grid wall. Alternate. |
| **Vary title scale and slide density** | A dense concept slide should be followed by a spare Statement or Divider. Monotone density = monotone deck. |
| **One "breath" every 3–5 slides** | A Divider, a full-bleed Focal Image, or a single Stat resets the viewer's attention. |
| **Kill the third list** | If you've reached for Structured List twice recently, the next parallel content becomes a Matrix, a Two-Up, or a Diagram instead. |
| **≤4 items on any list slide; ≤~25 words of body per slide** | A slide is a hero, not a document. Overflow is a content problem — split into two slides. |

### ✓ Gate: Archetypes
- Every slide has exactly one archetype, chosen for the idea's shape.
- No adjacent repeats; at least one breath per 3–5 slides.
- No slide exceeds the item/word budget (if it does, split it).

---

## Phase 4: Build — each slide is a hero

Read **`references/archetypes.md`** for the per-archetype CSS, and use the shared engine so you don't reinvent the deck shell.

### → The engine (don't hand-roll it)

`scripts/deck_engine.html` is the substrate: a 960×540 stage scaled to the viewport, keyboard/click navigation (←/→/space, Home/End, F fullscreen), a progress bar, an auto-hiding HUD, and deep-linkable slides. Copy it and inject your slides into `#stage` as `<section class="slide">…</section>`. It renders self-contained and publishes directly as an Artifact.

### → Per-slide fundamentals (the hero rules, applied to every slide)

- **One focal point.** Count elements competing at the same scale. If >2, reduce until one dominates.
- **Viewport-scale type.** Titles are architecture, not "big text." On a 960-wide stage, opener titles run ~64–96px; statements larger. Tight tracking, compressed line-height on display type.
- **Extreme whitespace.** The empty canvas is the design. Anchor content deliberately; never fill every corner.
- **Tight palette.** ≤3 hues plus the subject accent. Pick neutrals with a hue bias toward the subject — never a default mid-grey. Design *one* look and commit (a deck is a single visual world; single-theme is correct — paint every color explicitly).
- **Atmosphere, not flat.** A subtle gradient, grain, a photographic ground, or a hairline frame — give the surface depth. But decoration must never fight the content.
- **Structure without boxes.** The single biggest AI-slop tell in a deck is the outlined, rounded-rectangle "card" repeated as the container for every group — matrix cells, stat tiles, comparison panels, step boxes. Editorial design separates content with **whitespace, hairline rules, type hierarchy, and color** instead. A 2×2 is a single hairline cross, not four bordered cards; a stat row is big numerals divided by thin vertical rules, not tiles; a comparison is two columns split by one hairline, with distinct labels; a step flow is accent numerals and arrows on open space. A border is earned only when a group genuinely must read as a discrete object (and a *photo* keeps its frame — a matted photo is not a box). Reach for a faint background *tint* (no border) before you reach for an outline, and never let the same card treatment repeat across slides.
- **Type pairing.** A characteristic display face + a readable companion, grounded in the subject (link Google Fonts, or embed). Avoid the AI-default faces (Inter/Roboto/Poppins as display).

### → Motion (optional, restrained)

If motion is wanted, keep it to per-slide *build* and *transition*: a staggered fade-up-deblur on a slide's elements as it enters, a clean cross-fade or slide between slides. Easing `cubic-bezier(0.16,1,0.3,1)`; animate only `transform`/`opacity`; gate behind `prefers-reduced-motion`. Motion is choreography, not confetti — see `awwwards-motion` for the deeper toolkit.

### ✓ Gate: Build
- Each slide honors the hero fundamentals (one focal point, viewport-scale type, whitespace, tight palette).
- The shared engine is used; the deck is self-contained.
- Real content throughout — the author's words, never lorem or invented filler.

---

## Phase 5: Composition Diff — render, eyeball, audit

**Rendering every slide and looking at it is mandatory.** Layout collisions, off-canvas elements, and overflow are invisible in source and obvious in a screenshot. Use `scripts/shoot.sh` (headless Chromium) to capture each slide, then read the images.

### Visual QA (per slide)
- Nothing overflows the 960×540 stage or collides with the frame/HUD.
- Text is legible over its ground (add a scrim if a photo fights it).
- One focal point actually reads; the eye lands where intended.
- **Portrait/mobile:** the engine ships a `viewport` meta tag so the stage scales to
  device width — never omit it, or phones lay the deck out at ~980px and clip it.
  Render once at a phone size (e.g. 412×915) to confirm the slide fills the width and
  letterboxes cleanly top/bottom, rather than floating tiny and clipped.

### Fidelity Diff (the anti-"doesn't match my outline" pass)
- Every source point is present, in the author's order.
- One idea per slide; nothing distinct was merged away.
- The author's emphasis and terminology survived.

### Rhythm & Anti-Slop Diff
- No adjacent slides share a layout; breaths are present.
- **None of these slop patterns appear:** title-plus-bullets on every slide · a wall of 6+ bullets · body text shrunk to fit · clip-art or emoji icons · three equal cards · the same outlined rounded-rectangle "card" repeated as the container across slides · everything centered every slide · reading a source paragraph verbatim onto a slide · a decorative background that says nothing about the subject.
- **No *system* tells** (the handmade check): an ALL-CAPS eyebrow label on every slide · a bold "takeaway" bar pinned to every bottom · a progress bar or persistent nav pill · one accent colour applied to bullets + numbers + rules alike · neat centred columns slide after slide. These repeating elements are what read as machine-made — see `references/handmade.md`.
- **No em dashes** in the prose. The em dash (`—`) used as a sentence connector is now a widely-recognized AI tell; replace it with a period, comma, colon, or parentheses (rework the sentence, don't just swap punctuation). En dashes in number ranges (`30–40`, `38–65%`) are fine — those are not the tell.
- **Emphasis means something.** Use **bold** as the one consistent marker of the key idea/term on a slide, applied with discipline (roughly one idea per slide) so a student can scan for it. Bold on every other word makes bold meaningless.

### Content Diff
- No placeholder text, no AI clichés ("Elevate", "Seamless", "Unleash", "Delve").
- Numbers are specific; claims are concrete.

Fix every FAIL, re-render, re-check. Then publish as an Artifact and hand over the link.

---

## Core principles

> **One idea per slide.** If it needs two, it's two slides.
> **A slide is a hero.** One focal point, viewport-scale type, real whitespace, a tight palette — every slide, no exceptions.
> **The deck is an argument.** Sequence it; don't stack it.
> **Honor the outline.** The author's structure, order, and emphasis are the spec. Translate, don't summarize.
> **Design from the subject.** The distinctive look comes from the subject's own world, not a template.
> **Show, don't tell.** A figure, a number, a diagram beats a sentence describing it.
> **Structure with space, not boxes.** Whitespace, a hairline rule, and type hierarchy separate content; a repeated bordered card is the slop tell. Borders are earned, not the default.
> **Escape the template.** The system is the slop — drop the eyebrows, the bottom bar, the progress chrome, the accent-on-everything. Default to a handmade look: upright white serif on photography, image-led, a conversational voice, question slides between sections, each slide composed by hand (`references/handmade.md`). No tilt, no faux-hand-drawn strokes.
> **Vary the rhythm.** Alternate archetype, density, and scale. Kill the third list.
> **QA by eye.** Render every slide and look. The collision you didn't see is the one the audience will.

## Bundled resources
- `references/handmade.md` — **the default aesthetic**: white serif on photography, hand-drawn marks, tilted labels, no template chrome. Read in Phase 4 before composing.
- `references/archetypes.md` — gridded blueprints for a formal/corporate deck that wants restraint. Read in Phase 4.
- `references/deck-arcs.md` — expanded arc templates per deck type. Read in Phase 2 if the deck type is unusual.
- `scripts/deck_engine.html` — the 16:9 stage + navigation shell. Copy and fill.
- `scripts/shoot.sh` — headless-Chromium screenshotter for Phase 5 QA.
- For turning a **scanned/paper PDF** into slide content, extract text/figures first (see `pdf`); for replicating an **existing deck exactly**, use `pixel-perfect`, not this skill.
