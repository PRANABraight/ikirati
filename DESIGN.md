---
name: Kirati Heart
description: Our stories, woven back together. A Kirati heritage site built like dhaka cloth.
world: "seed:4914e239a24b80b7"
colors:
  loom: "#151114"
  loom-soft: "#231c21"
  loom-muted: "#b9b0b5"
  dhaka: "#b51f2c"
  dhaka-deep: "#7d1420"
  cotton: "#f3efe8"
  cotton-deep: "#e6dfd4"
  ink: "#1e1a1d"
  ink-muted: "#5a5257"
  marigold: "#f2a516"
  orange: "#e0601b"
  leaf: "#2f7d3a"
typography:
  script:
    fontFamily: "Noto Sans Limbu, sans-serif"
    fontSize: "6rem"
    fontWeight: 400
    lineHeight: 1
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Familjen Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
rounded:
  none: "0px"
spacing:
  gutter: "16px"
  gutter-sm: "24px"
  row: "32px"
  section-sm: "48px"
  section: "64px"
  section-lg: "80px"
  container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.dhaka}"
    textColor: "{colors.cotton}"
    rounded: "{rounded.none}"
    padding: "16px 28px"
  button-primary-hover:
    backgroundColor: "{colors.dhaka-deep}"
    textColor: "{colors.cotton}"
  button-ghost-dark:
    backgroundColor: "transparent"
    textColor: "{colors.cotton}"
    rounded: "{rounded.none}"
    padding: "16px 28px"
  button-ghost-dark-hover:
    backgroundColor: "{colors.cotton}"
    textColor: "{colors.loom}"
  button-ghost-light:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px 28px"
  button-ghost-light-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cotton}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "8px 16px"
  nav-bar:
    backgroundColor: "{colors.cotton}"
    textColor: "{colors.ink}"
    height: "64px"
  page-header:
    backgroundColor: "{colors.dhaka}"
    textColor: "{colors.cotton}"
    typography: "{typography.display}"
  tab-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cotton}"
    typography: "{typography.title}"
    padding: "16px 24px"
  script-grid:
    backgroundColor: "{colors.cotton-deep}"
    textColor: "{colors.ink}"
    typography: "{typography.script}"
  peoples-circle:
    backgroundColor: "{colors.dhaka}"
    textColor: "{colors.cotton}"
    typography: "{typography.headline}"
  contribute-section:
    backgroundColor: "{colors.cotton-deep}"
    textColor: "{colors.ink}"
    padding: "80px 24px"
---

# Design System: Kirati Heart

## Overview

**Creative North Star: "Dhaka Weave"**

The site is built the way dhaka cloth is built: solid fields of dhaka red and unbleached cotton, divided and framed by woven bands, with loom black kept for the dark ground of the weave and the footer. Home opens on a saffron (marigold) ground, where the first thing a Kirati reader meets is their own greeting in Sirijunga script in dhaka red at display size, glossed in ink underneath, beside a tall panel of stacked woven bands with an elder's portrait set into it, running off the right edge of the page. Inner pages open on a dhaka-red header under a cotton lozenge band.

Density is generous but not airy. Text sits on a twelve-column grid inside a 1280px container, like the body of a cloth, while photographs and cloth run past it to one page edge, like a selvedge, alternating sides from section to section. Sections stack as full-width colour blocks rather than floating cards, and stories sit on a shelf of two columns with every third story across the full width. Corners are square everywhere. Original photography is shown full colour and large, set inside woven borders or sitting on a thick dhaka-red or marigold rule, never tinted or overlaid.

Motion has a stepped, loom-like cadence: woven bands weave in left to right in twelve hard steps, once, on page load; on Home the One Circle ring draws itself in once as it scrolls into view; four pairs of chibi Sakela dancers travel the ring anticlockwise, one round in 40s, kept upright and passing over the name boxes under the haloed names: a woman and a man of each people in its own dress (drawn by `frontend/scripts/dancers.mjs` into `frontend/src/assets/dancers/` and inlined), each blinking on its own beat and keeping the basic step (a sway from foot to foot, knees giving twice in 1.8s) until a sili gives them its own: sowing bends and flings seed, harvest cuts and lifts, daily work pounds, birds and animals flap, peck and hop; on the Timeline a red thread fills down the spine as you scroll. Modals fade and scale gently. With reduced motion everything is static and fully drawn.

**Key Characteristics:**
- Whole regions owned by dhaka red or cotton, with the Home first viewport on a marigold (saffron) ground; loom black kept to the footer and band grounds.
- A pixel-woven dhaka band (authored SVG tile in three patterns: diamond, peaks, lozenge) heads every coloured region.
- Text on the grid, photographs and cloth bleeding off one page edge, alternating by section (the selvedge).
- Square corners and 2px thread rules; no radius anywhere.
- Grotesque type throughout: heavy, tight Bricolage display over Familjen text, with Noto Sans Limbu and Noto Sans Sunuwar for the Kirati scripts.
- Full-colour photography framed by weave or a dhaka-red or marigold edge rule.
- Loom-like motion: stepped weave-in, the One Circle ring drawn once, and the Timeline thread fill.

## Colors

A cloth palette: dhaka red and cotton own space, loom black is the dark ground of the weave, and three thread colours live in the weave, with marigold allowed out.

### Primary
- **Dhaka Red** (dhaka): the field colour. Owns whole sections (inner page headers, the 404, the One Circle section on Home, the Timeline door) and the story image fallback (a red block with the greeting in cotton Limbu). On cotton it carries the Sirijunga greeting on Home, the "Heart" half of the wordmark and its mountain mark, and the active nav underline. It fills the primary button and draws the edge rule under photographs (8px under the featured story, 4px under shelf and archive images), the Timeline thread fill and marker borders, recipe bullets and step numerals, error borders, and the scrollbar thumb and text caret.
- **Deep Dhaka** (dhaka-deep): pressed state of red. Primary button hover, inline red link hover, audio play hover.

### Secondary
- **Marigold Thread** (marigold): the saffron thread, the one allowed to leave the band. It owns the Home first viewport as a ground under ink text (greeting gloss, H1 and intro all in full ink) and the dhaka-red display greeting. On dhaka it edges the page-header photograph with an 8px rule (left on desktop, top on mobile), rules the image fallbacks, and underlines a people's own name. On loom it marks the footer wordmark, footer column headings and link hover. Elsewhere it appears only as Timeline diamond markers, the skip link, the text selection fill, the range-input accent and the focus outline on loom and dhaka grounds.

### Tertiary
- **Orange Thread** (orange) and **Leaf Thread** (leaf): live only inside the dhaka band tile: orange as the inner diamond, the peak outlines and the lozenge cores; leaf as the edge pips, the peaks base row and the lozenge outlines. No component uses them outside the weave.

### Neutral
- **Loom Black** (loom): the dark ground, no longer a page field. The footer, the ground of most band tiles and of the Home cloth panel, modal scrims (at 85%), the dialog close button and the audio player.
- **Loom Shadow** (loom-soft): hairline dividers and hover fills on loom (footer legal rule, mute button hover).
- **Loom Mist** (loom-muted): secondary text on loom: footer prose and the audio timecode.
- **Unbleached Cotton** (cotton): the page background and the reading surface; the ground of the nav, the cotton bands in the cloth panel and the script letter cells; also text and the 404's primary block on red.
- **Washed Cotton** (cotton-deep): a recessed cotton for the "Written in our own letters" script section, the Archive door, the contribute section, the chronicles strip, expanded recipe panels, share previews and loading skeletons.
- **Ink** (ink): body and nav text, all text on the marigold hero except the greeting, the nav's 2px bottom rule, dark rules on cotton and washed cotton (including the script letter cells); the active tab fill in the archive and script tabs.
- **Faded Ink** (ink-muted): metadata, teller credits, reading time, inactive nav links, the consonant names in the script grid, secondary prose on cotton. Never used on the marigold hero.

### Named Rules
**The Two Grounds Rule.** Dhaka red and cotton own whole full-width regions, and marigold may own one section on Home, the first viewport; red is never a small chip or card background floating on cotton. Loom black is not a page ground: it stays in the footer, the band and frame tiles, the audio player and the modal scrim.

**The Thread Rule.** Orange and leaf appear only inside the woven band. Marigold may leave the band as a whole ground under ink (the Home first viewport), as an 8px rule, 3px frame or underline on dhaka, as a mark on loom, or as a small diamond marker; it is never text on cotton.

### Palette Provenance
The palette is drawn from Kirati material, not invented. Saffron (golden yellow), red and white are the colours of the Kirat flag: saffron for "the sun that never sets", red for brotherhood and courage, white for purity (source: FOTW, np-kir). Dhaka's traditional threads are black, white, red and orange, with green, which gives loom, cotton, dhaka red, the orange thread and leaf. White also symbolises purity in Limbu Mangsewa worship, which is why unbleached cotton is a ground and not just a neutral. The flag itself is deliberately never used as an ornament, because it is political; only its colours are carried.

## Typography

**Display Font:** Bricolage Grotesque (with system-ui, sans-serif)
**Body Font:** Familjen Grotesk (with system-ui, sans-serif)
**Script Fonts:** Noto Sans Limbu for Sirijunga (`font-limbu`), Noto Sans Sunuwar for Jenticha (`font-sunuwar`) and SIL's Kanchenjunga 2.001 for Kirat Rai (`font-kiratrai`), each with sans-serif. Kanchenjunga is self-hosted unmodified (OFL 1.1 with Reserved Font Name, licence at `/fonts/Kanchenjunga-OFL.txt`) and limited by `unicode-range` to U+16D40–16D7F so its Latin never shows. Coverage checked against Unicode 16: Limbu 68/68, Sunuwar 44/44, Kirat Rai 58/58. Yakkha has no script of its own in Unicode.

**Character:** A heavy, slightly wonky grotesque for headings set tight and close, against a plainer grotesque that reads cleanly at length on a phone. All four faces are self-hosted as woff2 subsets with `font-display: swap`; the Limbu and Sunuwar faces are subset to their own Unicode blocks.

### Hierarchy
- **Script** (400, 3.75rem mobile to 6rem desktop, line-height 1): the Sirijunga greeting in dhaka red on the marigold hero (3.2:1, legible only at this display size); in cotton on dhaka it fills the placeholder block when a story has no image; at 2.25rem it sets the Sirijunga and Jenticha letter cells in dhaka red on cotton. Always tagged with its language (`lif` for Limbu, `suz` for Sunuwar, `bap-Krai` for Kirat Rai) and followed by a romanised gloss or Unicode name.
- **Display** (800, 3rem mobile to 4.5rem desktop, line-height 0.95, tracking -0.025em): one H1 per page, in the Home first viewport, page headers and 404.
- **Headline** (800, 2.25rem to 3.75rem, line-height 1, tracking -0.025em): section headings ("Newest stories", "Written in our own letters", "The Archive", "Send your family's story"); 1.875 to 2.25rem for era and list headings.
- **Title** (700, 1.875rem): story row titles, archive item names (up to 2.25rem at 800), people names at 2.25 to 3rem, tab labels at 1.25rem.
- **Body** (400, 1.125rem, line-height 1.625): long reading in story modals and archive entries, capped at `max-w-prose` (65ch). Intros run 1.125 to 1.25rem.
- **Label** (400, 0.875rem): teller credit and reading time ("Told by ... · 4 min read"), audio timecode with tabular numerals; semibold faded ink for the letter names in the script cells. No uppercase labels.

### Named Rules
**The Balanced Heading Rule.** H1 to H3 use the display face with `text-wrap: balance`; paragraphs use `text-wrap: pretty`.

**The Glossed Script Rule.** A Kirati script (Sirijunga, Jenticha) is never shown alone as decoration on a content surface: it carries a language tag and an adjacent gloss, or it is hidden from assistive tech as a placeholder.

## Layout

Text sits on a 1280px container (`max-w-7xl`) with a 16px gutter on phones and 24px from 640px up. Composition uses a twelve-column grid that collapses to one column below 768px, the main layout breakpoint. Common splits: 7/5 for the Home first viewport, page headers and the featured story; 7/5 inside a wide shelf story; 4/8 for heading-plus-list strips and the Timeline chronicles; 5/7 for archive rows; 5/3/4 in the footer. The body clips horizontal overflow (`overflow-x: clip`) so a bleed can never scroll the page sideways.

Photographs and cloth do not stay on the grid. A bleed utility (`bleed-l`, `bleed-r`) pulls an element out to one page edge by the gutter plus the space outside the container (16px on phones; from 640px, the larger of 24px and half the viewport beyond 1280px, plus 24px). The Home cloth panel and the page-header photograph bleed right, the featured story image bleeds left, and the Timeline era plates bleed right. Archive rows alternate their image side (left, then right) but stay inside the grid.

Home stacks its grounds in order: the marigold first viewport (greeting picker, H1 and buttons on the left, the cloth panel bleeding right); the cotton Season Thread; the dhaka-red One Circle with its sili; What We Wear on cotton; the washed-cotton loom; newest stories on cotton (a featured story, then the shelf); the washed-cotton script panels; two doors as a full-width 2-column link pair (the Archive on washed cotton, the Timeline on dhaka red) under a lozenge band; the contribute section; and the loom footer.

Sections are full-bleed colour blocks stacked vertically with vertical padding of 48px (strips), 64px (page bodies), or 64 to 96px (Home sections). Inner pages use a compact dhaka header whose photograph is a 224px strip on phones and up to min(28rem, 60vh) tall on desktop, so content starts within the first screen.

The Timeline hangs on a 6px vertical spine at the 25% column line (left edge on mobile); years sit right-aligned left of the spine, events to its right. Each era opens with a plate: a small band in that era's pattern over a 224 to 320px photograph that bleeds right.

### Named Rules
**The Selvedge Rule.** Text stays on the `max-w-7xl` grid; photographs and cloth run off one page edge, alternating sides by section, the way a cloth's finished edge runs past its body. Never bleed text, and never bleed both edges in one section. Ground changes happen at woven bands. On Home a band opens the circle (diamond), the letters (diamond) and the stories (lozenge).

## Elevation & Depth

The world is flat. Depth comes from colour fields (red and marigold over cotton, washed cotton recessed beneath cotton) and from 2px rules, not from shadows. The single exception is the modal panel, which lifts over an 85% loom scrim with a large soft shadow.

### Shadow Vocabulary
- **Dialog lift** (`box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25)`): story and share dialog panels only.

### Named Rules
**The Flat Cloth Rule.** Cards, rows, buttons and images carry no shadow. Separation is a rule line or a change of ground.

## Shapes

Square corners throughout; no border radius exists in the system. Lines are the form language: 2px rules divide ruled lists (ink at 15%) and open lists (full ink), 2px ink rules also grid the script letter cells and underline the nav; 4px rules mark the tab bars and the active nav item. Photographs sit on a dhaka-red edge rule (8px under the featured story and the share dialog, 4px under shelf and archive images); an 8px marigold rule edges the page-header photograph and the image fallbacks. The woven band is a 16 by 9 cell tile in three patterns (diamond, peaks, lozenge) on a loom or cotton ground, rendered with crisp edges and pixelated scaling at 3, 4 or 6px per cell (27, 36 or 54px tall). The one circle in the system is the hairline ring of the One Circle. Markers are small squares or diamonds (8px recipe bullets, 14px marigold Timeline diamonds rotated 45 degrees with a 2px dhaka border), never dots.

## Components

### Buttons
Blocky, weighty and plain: a solid colour block or a 2px outline, square, with semibold 1.125rem text and an inline 20px icon.
- **Shape:** square (0px), 16px by 28px padding, 12px icon gap.
- **Primary:** dhaka red block with cotton text; the main action on any page ("Read the stories", "Read the story", "Email it", "Try again"). On a dhaka ground (the 404) the primary action inverts to a cotton block with ink text, washed cotton on hover.
- **Ghost dark:** 2px cotton outline at 70% on loom or red grounds; fills cotton with loom text on hover.
- **Ghost light:** 2px ink outline on light grounds (the marigold Home hero, contribute); fills ink with cotton text on hover.
- **Quiet:** smaller utility action (Download, Share, share-dialog options): 2px ink outline at 20% that darkens to full ink on hover, 8px by 16px padding.
- **Hover / Focus:** colour transitions at 200ms; focus shows a 3px outline offset 3px: ink on cotton grounds, marigold on loom and dhaka grounds (marigold on cotton is only 1.8:1).

### Story Shelf (story list)
Stories sit on a shelf, not in ruled rows: a 2-column grid (one column on phones) with 40px column and 56px row gaps, where every third story spans the full width and splits 7/5 with a 16:9 image; the others stack a 4:3 image over their text. Each story is one button: an image on a 4px dhaka-red rule, a 1.875rem title that turns dhaka red on hover, a two-line excerpt, and the credit ("Told by ..." or "Teller not recorded") plus reading time. A story without an image shows a dhaka-red block on a marigold rule with the greeting in cotton Limbu, hidden from assistive tech.

### Featured Story
The newest story given a spread on Home: a 7/5 split with the image (4:3, 16:11 on desktop, on an 8px dhaka-red rule) bleeding off the left edge, and a text column with a headline-size title, the credit and reading time, a five-line excerpt and a primary "Read the story" button. The shelf follows below it.

### Tabs
The tab bar sits on a 4px ink rule. The active tab is a solid ink block with cotton text; inactive tabs are faded ink that darken on hover. Arrow keys move between tabs. The archive and the script panels share this pattern.

### Navigation
A 64px sticky cotton bar with ink text and a 2px ink bottom rule. Wordmark in extrabold display with "Heart" and the mountain mark in dhaka red. Desktop links are full-height semibold items; the active link carries a 4px dhaka-red underline, inactive links are faded ink turning ink on hover. On mobile a menu button opens a stacked cotton list of 1.5rem display links with a 4px dhaka-red left rule on the active item; Escape closes it.

### Page Header (signature)
The compact dhaka-red header for inner pages: a small peaks band weaving in at the top, then a 7/5 split with an extrabold display title in cotton and a cotton intro at 85% on the left. The photograph bleeds off the right edge on desktop, up to min(28rem, 60vh) tall with an 8px marigold rule on its left; on phones it becomes a full-width 224px strip under the text with the marigold rule on top.

### Dhaka Band (signature)
The woven divider, with `size` (sm, md, lg), `pattern` (diamond, peaks, lozenge; default diamond), `ground` (loom, cotton; default cotton) and `weave` props. The tiles are drawn thread by thread in `frontend/src/lib/dhaka.ts` and shared as CSS background images. Every repeat sits between red rules on a 16 by 9 grid: diamond is a stepped marigold, orange and cotton diamond with leaf pips; peaks is stepped marigold, orange and cotton hills over a leaf row; lozenge is paired leaf lozenges with cotton and orange cores between marigold dotted rows. Section bands are on the cotton ground and alternate diamond and lozenge: lozenge heads the dhaka grounds (page headers, 404); on Home, diamond and lozenge alternate down the page (first viewport diamond, Season Thread lozenge, One Circle diamond, What We Wear lozenge, loom diamond, stories lozenge, letters diamond, two doors lozenge); diamond heads the footer and sits under the story dialog's image; each Timeline era plate takes its own pattern. Peaks and the loom ground stay in the cloth panel and the Season Thread's woven year. Header bands weave in with a 1.2s twelve-step clip reveal on load; all other bands are static.

### Cloth Panel (signature)
A tall panel of dhaka cloth beside the Home greeting: twelve large (54px) bands stacked in the order of a woven shawl (lozenge on loom, peaks on cotton, diamond on loom, peaks on loom, lozenge on cotton, diamond on loom, twice), with a portrait inset 32px (64px from 768px) from the top and left and running off the right edge under a 3px loom border. It bleeds right, is 288px tall on phones and at least 640px on desktop. The bands are hidden from assistive tech; the portrait keeps its alt text.

### One Circle (signature)
The dhaka-red section after the Home first viewport, drawn after the Sakela dance circle: a cotton hairline ring (SVG, up to 620px wide) with four pairs of dancers on its diagonals and the four peoples at its compass points (Rai, Limbu, Yakkha, Sunuwar from the top clockwise), each name in extrabold display over "own name" and the people's own name (Khambu, Yakthung, Yakkha, Koĩch) underlined in marigold. The heading "One circle" and its line sit inside the ring on desktop and above it on phones. The ring draws itself in once (1.6s, expo out) as it scrolls into view and is complete under reduced motion. Names come from `peoples` in `frontend/src/data/index.ts`.

**The One Circle Rule.** Each people dances in its own dress, its pair standing clockwise of its name; every pair keeps the same step, so no people leads the ring. Dress comes only from the sourced `garments` list; a piece with no recorded colour is drawn in line only, a piece whose shape or placement is not recorded is left off rather than guessed, and no ritual dress or object is drawn.

### Script Panels
The washed-cotton "Written in our own letters" section on Home: one tab per Kirati script, each tab carrying the script name and the people who write it. Sirijunga (Limbu, Yakthung) and Jenticha (Sunuwar, Koĩch) show their letters in ruled cells, 5 columns on phones, 8 from 640px and 15 from 1024px, on 2px ink rules; each cotton cell holds the glyph in dhaka red, tagged with its language, over its Unicode name in semibold faded ink. Kirat Rai (Rai, Khambu) shows its 32 letters, A to HA, in Kanchenjunga; Yakkha is an invitation to send writing by email. Letters come from `sirijungaLetters` and `jentichaLetters` in `frontend/src/data/index.ts`.

### Two Doors
The pair of links near the end of Home, under a lozenge band: two full-height halves on desktop (stacked on phones), each a 2:1 photograph over a headline, a line of intro and an underlined "Open the archive" or "Walk the timeline". The Archive door is washed cotton and its title turns dhaka red on hover; the Timeline door is dhaka red with cotton text and a marigold underline.

### Woven Sash (signature)
The site wears a sash: an 18px woven strip under the nav, on a washed-cotton track over a 2px ink rule, that weaves itself across in whole-repeat steps as the reader scrolls. It wears the house diamond until the reader weaves their own on the Home loom and ties it on; that choice is kept in localStorage (`kh-sash`) and worn on every page. Hidden from assistive tech.

### Greeting Picker
The Home greeting is chosen by people: a radio group of underlined text tabs after a small "Greet as" (Rai, Limbu, Yakkha, Sunuwar; the chosen tongue carries a 3px dhaka-red underline, the rest ink at 80%) swaps the display greeting with a weave-in. Only greetings we can source are shown (Sewaro in Sirijunga for Limbu, in Devanagari for Rai); Yakkha and Sunuwar show "Your word here" as an emailed invitation, never a guess.

### Season Thread
A cotton strip under the hero: the headline counts down to the next full-moon dance (Ubhauli, Baisakh purnima; Udhauli, Mangsir purnima) or says it is being danced during its fifteen days. The year is cloth on the loom: a peaks band is woven from the last dance to today, with bare warp (1px ink lines at 22%) ahead and a 20px marigold diamond at today; under each end, what each people keeps then. Dates come from a hand-kept table in `seasons` (to 2028).

### Sili and Many Names
Inside One Circle: four sili buttons (sowing, harvest, daily work, birds and animals; lucide icons on a cotton-ruled grid) each give the dancers that sili's step and rewrite the ring's line; a Pause the dance button stops the circle and every step (WCAG 2.2.2). Beside them, Sakela by its village names.

### What We Wear (Home door)
On Home, a cotton section under a lozenge band: the headline, a line, a primary "See each people's dress" button, and a ruled row of eight pieces, one per people and wearer (3 columns on phones, 4 from 640px, 8 from 1024px). Each cell links straight to that piece on the dress page and turns marigold on hover.

### Dress Page (/dress)
Inner page with the standard dhaka header (photograph of a man and woman in festival dress). Under it, the people tabs (Rai, Limbu, Yakkha, Sunuwar with their own names; the archive tab style, four columns on phones) share a 4px ink rule with a Women / Men switch (2px ink outline, the chosen half dhaka red). The flat-lay grid (3 columns, 4 from 1024px) sits in 7 columns; the picked piece shows large on washed cotton in the 5-column detail, sticky on desktop, with its name, other names, gloss and a "Tell us" mail link. People, wearer and piece live in the URL (`?people=&dress=&piece=`) so a family can send a link to their own dress. Pieces from a single weak source carry `unconfirmed`: when every piece shown is unconfirmed, a red-ruled band above the grid asks that people to check them, and each such piece's detail says "Not yet confirmed by a … family". A people and wearer with no pieces shows an invitation to name them instead. Then "The cloth itself" on washed cotton, its loom photograph bleeding left, and the contribute section. On the Dress page the picked people's dancer stands still (`dz-still`) beside the piece, showing the whole dress worn. Dancers and Dress page share one list: a garment marked `worn` is on that people's dancer (each SVG names its pieces in `data-pieces`, and a test holds the two together). A garment with no sourced colour carries `plain` and is drawn in line only, paper fill and ink lines (`.piece-plain`), with "No source records its colour" under its name; the dancers use the same paper white. Nothing is drawn on a dancer whose shape, colour or placement rests on assumption.

All pieces are authored SVGs in `frontend/src/components/DressPiece.tsx`, cut from the dhaka tiles and a few cloth patterns (allo hatch, black with white dots, stripes). Ritual dress is never drawn: no Nakchhong headdress, no drums, and the sayabung is drawn wound flat, without the hanging tail that only Mangpa, Mangma, Nakchhong and Mundhum scholars wear. Data, with sources noted in research, is `garments` in `frontend/src/data/index.ts`.

### Weave Your Own (loom)
A 16 by 9 loom on washed cotton under a diamond band on cotton, set left (7 columns) with its controls right (5), the same grid the bands are drawn on: thread swatches are the one place orange and leaf leave the band, because they are threads on a loom. Drag or use arrow keys and Space to weave; mirroring four ways is on by default; presets load the house bands. "Wear it as my sash" ties the weave on as the Patuka Sash; "Download" saves an eight-repeat SVG strip. The finished cloth runs off the right edge below.

### Archive Rows
Archive entries are ruled rows (2px ink at 15%) with a 4:3 image on a 4px dhaka-red rule in five columns and the text in seven; the image switches sides on every other row.

### Contribute Section
The one contribution pattern, closing every page: washed cotton block, a headline "Send ...", a credit promise in faded ink, a ruled checklist of what to include, a primary "Email it" button, a ghost-light "Copy address" button, and the address shown selectable as plain text.

### Data States
Loading shows pulsing washed-cotton skeleton rows. Errors sit between 2px dhaka-red rules with a headline, a short explanation, a primary retry and a ghost-light way out. Empty states sit between faded rules with one 1.25rem sentence.

### Dialogs
Built on one accessible modal primitive (focus trap, Escape, scroll lock, focus restore). Cotton panel, square, over an 85% loom scrim; opens with a 250ms fade and a 0.95 to 1 scale, closes in 200ms. Close buttons are loom squares that turn red on hover.

### Audio Player
A loom block with a red square play button, title and tabular timecode in loom mist, a mute toggle, and a native range input accented marigold.

## Do's and Don'ts

### Do:
- **Do** head the dhaka and loom regions with a dhaka band (peaks on dhaka, diamond on loom), mark a change of ground with a band, and weave a band in only once on load.
- **Do** keep text on the `max-w-7xl` grid and let a section's photograph or cloth bleed off one page edge, alternating sides by section.
- **Do** give dhaka red and cotton whole full-width sections; keep loom black for the footer, band grounds and scrims.
- **Do** keep every corner square and divide with 2px rules.
- **Do** show original photography in full colour, framed by the weave tile or a dhaka-red or marigold edge rule.
- **Do** credit the teller on every story surface, or say "Teller not recorded".
- **Do** pair any Kirati script with its `lang` tag and a romanised gloss or Unicode name.
- **Do** honour reduced motion: bands, the circle ring, dialogs and the Timeline thread render complete and still.

### Don't:
- **Don't** use orange or leaf outside the woven band.
- **Don't** set marigold as text on cotton.
- **Don't** add border radius, card shadows or floating cards; the only shadow is the dialog lift.
- **Don't** bleed text, or bleed both edges in one section.
- **Don't** dress a dancer in a piece missing from the sourced `garments` list, or draw ritual dress.
- **Don't** open a page on an edge-to-edge photograph with a centred serif headline above a grid of cards; that generic heritage layout is what this world replaces.
- **Don't** use Mundhum or ritual material as pattern or decoration; the only ornament is dhaka textile geometry.
- **Don't** tint, duotone or overlay text on the photographs.
