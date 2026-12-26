# Stage 2 — Design system

The live, rendered version is in the prototype at `#/brand`. Tokens are in `assets/css/app.css` (`:root`).

## Identity
- **Symbol: "The turn".** A closing quotation mark meeting an opening one (”“): the end of one person's story becomes the beginning of another's. The closing pair is Paper or Ink, and the opening pair is always Daybreak. It is drawn as custom geometry, not a font glyph (`App.mark()` and `assets/favicon.svg`).
- **Primary wordmark:** symbol + "Stories Beyond Sundays" in Inter Tight 650, −0.03em, one colour. The name stays plain so the stories carry the emotion.
- **Secondary wordmark:** stacked "My Story / Your Story" without the symbol, for square formats, social avatars and merchandise.
- **Monogram:** the symbol alone, for favicons, end frames and watermarks.

## Typography: two voices
| Role | Face | Use |
|---|---|---|
| Platform | **Inter Tight** (variable, OFL) | Navigation, headings, UI, body. Display 600 with tight tracking (−0.045em at 128px). |
| People | **Instrument Serif** (OFL) | *Only* storytellers' own words: quotes, story headlines, narrative, prayer. |
| Metadata | **Geist Mono** (OFL) | Names, places, durations, labels. 10–11px, uppercase, +0.08em. |

Scale: 128 / 76 / 44 / 30 / 22 / 20 / 16 / 13 / 11 (fluid via `clamp`). Non-Latin and RTL scripts fall back to Noto Sans or Noto Sans Arabic, and the layout uses logical properties.

## Colour
| Token | Hex | Role |
|---|---|---|
| Ink | `#0F0E0D` | Primary canvas for discovery and viewing |
| Paper | `#F3EEE6` | Editorial reading, gospel, response, journey |
| Daybreak | `#FF6B3D` | The single signal colour: play progress, primary response |
| Fog | `#A79F94` | Secondary text on Ink |
| Stone | `#6C655D` / `#4F4A44` | Secondary text on Paper (AA-compliant) |
| Story accent | per story | Sampled from each story's film light, used on its own page only |

Ratio: about 70% imagery, 25% Ink or Paper, 5% Daybreak. No gradients except scrims over imagery for legibility.

## Components
Buttons (primary, signal, ghost, small; hover, press, focus and disabled states), chips, tags, the play dot, story card (4:5), clip tile (9:16), landscape card (16:10), rails with arrow controls, video player, vertical clip feed, sheet/dialog, toast, consent banner, form fields, option cards, step indicator, timeline, panels, KPI tiles, tables, status pills, bar chart and funnel.

Focus: 2px Daybreak ring with 3px offset. Minimum target 40×40. Every component is keyboard-operable.

## Layout & spacing
4px base: 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 144. Gutters run 16–40px (fluid), with a max content width of 1440px. Rails show 5 cards on desktop, 3 on tablet and about 1.6 on mobile, so there is always a visible "more". Breakpoints: 640 / 820 / 1100.

## Motion
Ease `cubic-bezier(.2,.7,.1,1)`. UI transitions take 250–700ms; image drift takes 20–30s. Only one thing moves at a time: hover previews are muted and singular, and the featured story's ambient preview pauses off-screen. `prefers-reduced-motion` and Save-Data disable previews, drift and smooth scroll.

## Video language
- **Title treatment:** mono eyebrow ("THE STORY · NAME"), serif headline in quotes, symbol + "Illustrative story" mark.
- **Lower third:** a 3px Daybreak rule, name in Inter Tight 600, role · city in mono.
- **End frame:** Ink field, Daybreak symbol, "This is my story." in serif and "Could it become yours?" in italic serif, with the wordmark in mono.
- **Captions:** Inter Tight 500 on a 62% black box, positioned centrally in vertical video (clear of UI) and lower-third in landscape.

## Social templates
9:16 Reel, 4:5 post, 1:1 square (shown at `#/brand`). Name in mono at the top, symbol at top right, serif quote at the bottom, URL in mono.

## Direction for the two videographers
1. **Pre-interview** by phone (30 min) to find three moments. Never script answers.
2. **Location:** the storyteller's own place, with window or practical light from the side. Avoid church interiors unless the story happens there.
3. **Cameras:** A-cam medium at 50mm, B-cam tight at 85mm, eyeline just off-lens to the interviewer. The final line can go direct to lens.
4. **Sound:** lav + boom and 20s of room tone. Turn off fridges. Sound matters more than picture.
5. **B-roll:** hands, objects, the commute, the place where it happened. No re-enactments.
6. **Edit:** open on a moment within 3 seconds (the hook). Let silence breathe. Music enters late and never swells under the decision.
7. **Three cuts from every shoot:** Discover (15–30s, the hook + one line), Encounter (30–90s, a complete arc), The Story (3–10 min).
8. **Consent on set:** a recorded verbal consent plus the signed form. Show the storyteller the cut before publication.
