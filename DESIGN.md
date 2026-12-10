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
  magenta: "#c2185b"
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
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.ink}"
    typography: "{typography.script}"
  contribute-section:
    backgroundColor: "{colors.cotton-deep}"
    textColor: "{colors.ink}"
    padding: "80px 24px"
---

# Design System: Kirati Heart

## Overview

**Creative North Star: "Dhaka Weave"**

The site is built the way dhaka cloth is built: solid fields of dhaka red and unbleached cotton, divided and framed by woven bands, with loom black kept for the dark ground of the weave and the footer. Home opens on cotton, where the first thing a Kirati reader meets is their own greeting in Sirijunga script in dhaka red, glossed in English underneath, and the first viewport closes on a sash of three woven bands. Inner pages open on a dhaka-red header under a band of stepped peaks.

Density is generous but not airy. Content is laid on a twelve-column grid inside a 1280px container, sections stack as full-width colour blocks rather than floating cards, and lists read as ruled ledger rows separated by 2px thread lines. Corners are square everywhere. Original photography is shown full colour and large, set inside woven borders or sitting on a thick dhaka-red or marigold rule, never tinted or overlaid.

Motion is a single gesture with a stepped, loom-like cadence: woven bands weave in left to right in twelve hard steps, once, on page load; on the Timeline a red thread fills down the spine as you scroll. Modals fade and scale gently. With reduced motion everything is static and fully drawn.

**Key Characteristics:**
- Whole regions owned by dhaka red or cotton, with one marigold section on Home; loom black kept to the footer and band grounds.
- A pixel-woven dhaka band (authored SVG tile in three patterns: diamond, peaks, lozenge) heads every coloured region.
- Square corners and 2px thread rules; no radius anywhere.
- Grotesque type throughout: heavy, tight Bricolage display over Familjen text, with Noto Sans Limbu for script.
- Full-colour photography framed by weave or a dhaka-red or marigold edge rule.
- One loom-like motion: stepped weave-in, plus the Timeline thread fill.

## Colors

A cloth palette: dhaka red and cotton own space, loom black is the dark ground of the weave, and three thread colours live in the weave, with marigold allowed out.

### Primary
- **Dhaka Red** (dhaka): the field colour. Owns whole sections (inner page headers, the 404, the Peoples band, the Timeline teaser) and the story image fallback (a red block with the greeting in cotton Limbu). On cotton it carries the Sirijunga greeting on Home, the "Heart" half of the wordmark and its mountain mark, and the active nav underline. It fills the primary button and draws the 8px edge rule under feature photographs, the Timeline thread fill and marker borders, recipe bullets and step numerals, error borders, and the scrollbar thumb and text caret.
- **Deep Dhaka** (dhaka-deep): pressed state of red. Primary button hover, inline red link hover, audio play hover.

### Secondary
- **Marigold Thread** (marigold): the one thread allowed to leave the band. It owns one full section on Home, "Written in our own letters", as a ground under ink text and 2px ink rules. On dhaka it caps the page-header photograph and the featured-story fallback with an 8px rule and underlines a people's own name. On loom it marks the footer wordmark, footer column headings and link hover. Elsewhere it appears only as Timeline diamond markers, the skip link, the text selection fill, the range-input accent and the focus outline on loom and dhaka grounds.

### Tertiary
- **Magenta Thread** (magenta) and **Leaf Thread** (leaf): live only inside the dhaka band tile, as the inner diamond and the edge pips. No component uses them outside the weave.

### Neutral
- **Loom Black** (loom): the dark ground, no longer a page field. The footer, the ground of the diamond and lozenge band tiles and of the Home portrait frame, modal scrims (at 85%), the dialog close button and the audio player.
- **Loom Shadow** (loom-soft): hairline dividers and hover fills on loom (footer legal rule, mute button hover).
- **Loom Mist** (loom-muted): secondary text on loom: footer prose and the audio timecode.
- **Unbleached Cotton** (cotton): the page background and the reading surface; the ground of the nav, the Home first viewport, the Archive band and the peaks band in the Home sash; also text and the 404's primary block on red.
- **Washed Cotton** (cotton-deep): a recessed cotton for the contribute section, the chronicles strip, expanded recipe panels, share previews and loading skeletons.
- **Ink** (ink): body and nav text, the nav's 2px bottom rule, dark rules on cotton and marigold; the active archive tab fill.
- **Faded Ink** (ink-muted): metadata, teller credits, reading time, inactive nav links, the hero gloss and intro, secondary prose on cotton.

### Named Rules
**The Two Grounds Rule.** Dhaka red and cotton own whole full-width regions, and marigold may own one section on Home; red is never a small chip or card background floating on cotton. Loom black is not a page ground: it stays in the footer, the band and frame tiles, the audio player and the modal scrim.

**The Thread Rule.** Magenta and leaf appear only inside the woven band. Marigold may leave the band as a whole ground under ink (the script section), as an 8px rule or underline on dhaka, as a mark on loom, or as a small diamond marker; it is never text on cotton.

## Typography

**Display Font:** Bricolage Grotesque (with system-ui, sans-serif)
**Body Font:** Familjen Grotesk (with system-ui, sans-serif)
**Script Font:** Noto Sans Limbu (with sans-serif)

**Character:** A heavy, slightly wonky grotesque for headings set tight and close, against a plainer grotesque that reads cleanly at length on a phone. All three faces are self-hosted as woff2 subsets with `font-display: swap`; the Limbu face is subset to the Limbu block.

### Hierarchy
- **Script** (400, 3.75rem mobile to 6rem desktop, line-height 1): the Sirijunga greeting in dhaka red on cotton; in cotton on dhaka it fills the placeholder block when a story has no image; at 2.25 to 3rem it sets the consonant grid on marigold. Always tagged `lang="lif"` and followed by a romanised gloss.
- **Display** (800, 3rem mobile to 4.5rem desktop, line-height 0.95, tracking -0.025em): one H1 per page, in the Home first viewport, page headers and 404.
- **Headline** (800, 2.25rem to 3.75rem, line-height 1, tracking -0.025em): section headings ("Newest stories", "Written in our own letters", "The Archive", "Send your family's story"); 1.875 to 2.25rem for era and list headings.
- **Title** (700, 1.875rem): story row titles, archive item names (up to 2.25rem at 800), people names at 2.25 to 3rem, tab labels at 1.25rem.
- **Body** (400, 1.125rem, line-height 1.625): long reading in story modals and archive entries, capped at `max-w-prose` (65ch). Intros run 1.125 to 1.25rem.
- **Label** (400, 0.875rem): teller credit and reading time ("Told by ... · 4 min read"), audio timecode with tabular numerals; semibold for the consonant names in the script grid. No uppercase labels.

### Named Rules
**The Balanced Heading Rule.** H1 to H3 use the display face with `text-wrap: balance`; paragraphs use `text-wrap: pretty`.

**The Glossed Script Rule.** Sirijunga is never shown alone as decoration on a content surface: it carries a language tag and an adjacent gloss, or it is hidden from assistive tech as a placeholder.

## Layout

A 1280px container (`max-w-7xl`) with a 16px gutter on phones and 24px from 640px up. Composition uses a twelve-column grid that collapses to one column below 768px, the main layout breakpoint; the script grid also steps from 5 to 6 columns at 640px. Common splits: 6/6 for the Home first viewport, 7/5 for page headers and image-led feature rows, 3/7/2 for story ledger rows (image, text, credit), 4/8 for heading-plus-list strips and the script section, 5/3/4 in the footer.

Sections are full-bleed colour blocks stacked vertically with vertical padding of 48px (strips), 56 to 64px (page bodies), or 80px (Home sections and the contribute block). Ledger rows breathe at 32 to 40px each. Inner pages use a compact dhaka header (title, one-line intro, a 288px-tall image on desktop) so content starts within the first screen. Feature rows alternate image side on desktop and put the image first on mobile.

The Timeline hangs on a 6px vertical spine at the 25% column line (left edge on mobile); years sit right-aligned left of the spine, events to its right.

## Elevation & Depth

The world is flat. Depth comes from colour fields (red and marigold over cotton, washed cotton recessed beneath cotton) and from 2px rules, not from shadows. The single exception is the modal panel, which lifts over an 85% loom scrim with a large soft shadow.

### Shadow Vocabulary
- **Dialog lift** (`box-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25)`): story and share dialog panels only.

### Named Rules
**The Flat Cloth Rule.** Cards, rows, buttons and images carry no shadow. Separation is a rule line or a change of ground.

## Shapes

Square corners throughout; no border radius exists in the system. Lines are the form language: 2px rules divide ledger rows (ink at 15%) and open lists (full ink), 2px ink rules also grid the script section and underline the nav; 4px rules mark the archive tab bar and the active nav item; an 8px dhaka-red bar sits on one edge of feature photographs and the share dialog, and an 8px marigold bar tops the page-header photograph and the featured-story fallback. The woven band is a 16 by 9 cell tile in three patterns (diamond, peaks, lozenge) on a loom or cotton ground, rendered with crisp edges and pixelated scaling at 3, 4 or 6px per cell (27, 36 or 54px tall); the Home portrait sits inside an 18px frame of the diamond-on-loom tile. Markers are small squares or diamonds (8px recipe bullets, 14px marigold Timeline diamonds rotated 45 degrees with a 2px dhaka border), never dots.

## Components

### Buttons
Blocky, weighty and plain: a solid colour block or a 2px outline, square, with semibold 1.125rem text and an inline 20px icon.
- **Shape:** square (0px), 16px by 28px padding, 12px icon gap.
- **Primary:** dhaka red block with cotton text; the main action on any page ("Read the stories", "Email it", "Try again"). On a dhaka ground (the 404) the primary action inverts to a cotton block with ink text, washed cotton on hover.
- **Ghost dark:** 2px cotton outline at 70% on loom or red grounds; fills cotton with loom text on hover.
- **Ghost light:** 2px ink outline on cotton (Home hero, Archive band, contribute); fills ink with cotton text on hover.
- **Quiet:** smaller utility action (Download, Share, share-dialog options): 2px ink outline at 20% that darkens to full ink on hover, 8px by 16px padding.
- **Hover / Focus:** colour transitions at 200ms; focus shows a 3px outline offset 3px: ink on cotton grounds, marigold on loom and dhaka grounds (marigold on cotton is only 1.8:1).

### Ledger Rows (story list)
Stories are an ordered list of full-width ruled rows, not cards: a 2px ink rule on top, 2px faded rules between rows. Each row is one button with a 4:3 image, a title that turns dhaka red on hover, a two-line excerpt, and a right-aligned credit ("Told by ..." or "Teller not recorded") plus reading time. A story without an image shows a dhaka-red block with the greeting in cotton Limbu, hidden from assistive tech.

### Tabs
The archive tab bar sits on a 4px ink rule. The active tab is a solid ink block with cotton text; inactive tabs are faded ink that darken on hover. Arrow keys move between tabs.

### Navigation
A 64px sticky cotton bar with ink text and a 2px ink bottom rule. Wordmark in extrabold display with "Heart" and the mountain mark in dhaka red. Desktop links are full-height semibold items; the active link carries a 4px dhaka-red underline, inactive links are faded ink turning ink on hover. On mobile a menu button opens a stacked cotton list of 1.5rem display links with a 4px dhaka-red left rule on the active item; Escape closes it.

### Page Header (signature)
The compact dhaka-red header for inner pages: a small peaks band weaving in at the top, then an extrabold display title in cotton and a cotton intro at 85% on the left, and on desktop a photograph capped by an 8px marigold top rule on the right.

### Dhaka Band (signature)
The woven divider, with `pattern` (diamond, peaks, lozenge; default diamond) and `ground` (loom, cotton; default loom) props. Every repeat sits between red rules on a 16 by 9 grid: diamond is a stepped marigold, magenta and cotton diamond with leaf pips; peaks is stepped hills over a leaf row; lozenge is paired leaf and cotton lozenges between marigold dotted rows. Peaks heads the dhaka grounds (page headers, 404); diamond heads the Home first viewport and the footer and sits under the story dialog's image; lozenge heads the Home Archive block. On load, header bands weave in with a 1.2s twelve-step clip reveal; footer, sash and secondary bands are static.

### Home Sash (signature)
Three stacked bands close the Home first viewport, as bands sit on a topi or shawl: lozenge on loom (36px), peaks on cotton (54px), diamond on loom (36px). Static and hidden from assistive tech.

### Script Grid
The marigold "Written in our own letters" section on Home: a 4/8 split with heading and intro in ink, and the 30 Sirijunga consonants (U+1901 to U+191E) in a 5-column grid (6 from 640px) ruled with 2px ink lines. Each cell is a `lang="lif"` glyph in ink over its Unicode name as a semibold label.

### Contribute Section
The one contribution pattern, closing every page: washed cotton block, a headline "Send ...", a credit promise in faded ink, a ruled checklist of what to include, a primary "Email it" button, a ghost-light "Copy address" button, and the address shown selectable as plain text.

### Data States
Loading shows pulsing washed-cotton skeleton rows in the ledger shape. Errors sit between 2px dhaka-red rules with a headline, a short explanation, a primary retry and a ghost-light way out. Empty states sit between faded rules with one 1.25rem sentence.

### Dialogs
Built on one accessible modal primitive (focus trap, Escape, scroll lock, focus restore). Cotton panel, square, over an 85% loom scrim; opens with a 250ms fade and a 0.95 to 1 scale, closes in 200ms. Close buttons are loom squares that turn red on hover.

### Audio Player
A loom block with a red square play button, title and tabular timecode in loom mist, a mute toggle, and a native range input accented marigold.

## Do's and Don'ts

### Do:
- **Do** head every dhaka and loom region with a dhaka band (peaks on dhaka, diamond on loom), and weave it in only once on load.
- **Do** give dhaka red and cotton whole full-width sections; keep loom black for the footer, band grounds and scrims.
- **Do** keep every corner square and divide with 2px rules.
- **Do** show original photography in full colour, framed by the weave tile or an 8px dhaka-red or marigold edge rule.
- **Do** credit the teller on every story surface, or say "Teller not recorded".
- **Do** pair any Sirijunga text with `lang="lif"` and a romanised gloss.
- **Do** honour reduced motion: bands, dialogs and the Timeline thread render complete and still.

### Don't:
- **Don't** use magenta or leaf outside the woven band.
- **Don't** set marigold as text on cotton.
- **Don't** add border radius, card shadows or floating cards; the only shadow is the dialog lift.
- **Don't** open a page on an edge-to-edge photograph with a centred serif headline above a grid of cards; that generic heritage layout is what this world replaces.
- **Don't** use Mundhum or ritual material as pattern or decoration; the only ornament is dhaka textile geometry.
- **Don't** tint, duotone or overlay text on the photographs.
