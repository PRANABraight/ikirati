# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: Kirati people of the diaspora (abroad, or in cities away from their home villages) reconnecting with their own heritage: Rai, Limbu, Yakkha and Sunuwar stories, songs, recipes, language and history. They are insiders who may have lost daily contact with the culture, often reading on a phone. They want depth and authenticity, not an introduction written for tourists.

Secondary (confirmed only as a reader, not a design target): outsiders who arrive curious. Kirati terms should carry a short gloss so they are not shut out, but the voice speaks to the community.

## Product Purpose

Kirati Heart is a place where Kirati people can return to their stories, songs, recipes and history, and add their own family knowledge so it is not lost. Success means community members find material that feels genuinely theirs, and send in stories and recipes from their own families.

## Positioning

A personal project by a Kirati maintainer, not an institution or a tourism site. Material is held in the community's own terms and credited to the people who tell it.

## Operating Context

- Content (stories, recipes, songs, elders, vocabulary, events, crafts, gallery) is managed in Sanity Studio and fetched client-side. The Home carousel and Timeline use static data in `frontend/src/data/index.ts`.
- Contributions arrive by email to the maintainer; there is no form backend.
- Currently routed pages: Home, Stories, Archive (recipes, songs), Timeline, 404. Other content types exist in the CMS schema but their pages are switched off.

## Capabilities and Constraints

- React + Vite + Tailwind SPA; the Express backend serves the built frontend in production but is not used for content.
- Contributed stories remain the teller's. Each contribution is credited to the teller by name. The exact rights and consent wording is **undecided** and still to be drafted; the site must not claim a formal policy until it exists.
- Terminology: Kirati, Rai, Limbu, Yakkha, Sunuwar, Mundhum, Hang, Sakela/Sakewa, Sirijunga (Limbu script).
- **Mundhum and ritual material is sensitive:** reference it factually, never use it as decoration or motif.

## Brand Commitments

- Name: Kirati Heart (wordmark "KiratiHeart", mountain mark).
- Cultural material approved for the visual identity: Sirijunga (Limbu) script and Kirati-language words, always with a translation or gloss; dhaka and other Kirati textile geometry.
- Voice: warm, first-person-plural ("our"), speaking to the community.

## Evidence on Hand

- Original photography in `frontend/src/assets/` (elder in headdress, Sakela dancers, women in traditional dress, mountain/lake with yak, weaving, crafts, festivals, wedding).
- Sanity content: not confirmed as published. Treat stories, recipes and songs as forthcoming; never fabricate entries.
- The Home carousel quotes in `frontend/src/data/index.ts` are placeholder text attributed to "Hang"; they must not be presented as real attributed testimony.
- Timeline and overview history claims (Mahabharata mention, Kirati dynasty) have no sources on hand.
- No testimonials, partner organisations, press or contributor counts exist; do not invent them.

## Product Principles

1. Speak to the community first; explain for newcomers without rewriting for them.
2. The people who tell a story are named and credited; their knowledge stays theirs.
3. Cultural forms are used with care: script and textile with meaning and translation, sacred material never as ornament.
4. Real material over filler: show nothing rather than invent content, quotes or claims.
5. Easy to contribute: anyone with a family story should know exactly how to send it and what happens next.

## Accessibility & Inclusion

WCAG 2.2 AA. Many readers are on phones and variable connections, so mobile-first and resilient loading/error states. Respect reduced motion. Limbu script and romanised Kirati words must render correctly (font coverage) and be readable by screen readers alongside their gloss.
