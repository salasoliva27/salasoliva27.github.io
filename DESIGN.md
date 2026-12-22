# Portfolio design system (v9, 2026-10-29)

Jano asked for "a clean color for the theme just like the one you used for ClippMX, the clean one". The look is
ClippMX's **Limpio / Clean** theme (`projects/clippmx/app/public/style.css`, `html[data-theme="clean"]`). It is now the
only theme, so the five-theme picker from v3 is gone.

## Tokens (`style.css` `:root`)

| Token | Value | Use |
|---|---|---|
| `--paper` | `#f5f5f7` | page |
| `--surface` | `#ffffff` | section frames, windows |
| `--rule` / `--rule-strong` | `#e8e8ed` / `#d2d2d7` | hairlines |
| `--ink` / `--ink2` / `--muted` | `#1d1d1f` / `#424245` / `#6e6e73` | text |
| `--primary` | `#0071e3` | the one filled action per view (a pill) |
| `--link` | `#0066cc` | text actions, the brand's O |
| hues | news `#0066cc` · clips `#c41e5b` · models `#1b7f37` · market `#b9470b` · photos `#9a5800` · ops `#48484d` | one per automation: icon, flow, status |
| type | system stack (SF Pro / Segoe UI Variable) | body 17px / 1.5, tight tracking |
| radii | frame 22px, window 18px, pill 980px | |

## UI UX Pro Max (`~/.claude/skills/ui-ux-pro-max`, `py -3 scripts/search.py`)

1. `"personal portfolio data AI engineer clean apple minimal" --design-system -p "Portfolio v9"` → pattern
   *Scroll-Triggered Storytelling* (keep it readable without the motion; final state under reduced motion), palette
   *Monochrome + blue accent* (#18181B / #2563EB on #FAFAFA). Its style, *Brutalism*, does not fit "clean" and was
   not used; the palette agrees with ClippMX Clean, which is what was used.
2. `"apple clean minimal light grey white surfaces" --domain style` → *Minimalism & Swiss Style*: subtle hover
   200–250 ms, clear hierarchy, a single accent.
3. `"modal dialog detail window" --domain ux` → *Focus States*: a visible focus indicator on every control, inside
   windows too.
4. `"portfolio case study interactive" --domain ux` → *Hover States*: pointer cursor and a subtle change on everything
   clickable.

## Rules

- No boxes beyond the allowed cases (`concepts/containment-budget.md` in janus-ia): section frames (real estate),
  windows, flow nodes (the datum), the one primary pill. Everything else is text, hue and hairlines.
- Click → window: every project, automation, flow step, tracker and technology opens a window that explains it.
  Windows open from what was clicked, stack, drag by the title bar on desktop and become a bottom sheet on a phone.
  Esc closes the top one; focus goes back to what opened it.
- Motion is CSS (plus the window transition) and stops under `prefers-reduced-motion`.
- Numbers on the page trace to a file in janus-ia (see the v9 loop: `.planning/loops/2026-10-29-48a5d7d5.md`).

## v10 (2026-10-29): its own composition, not ClippMX's

Jano: "the section in the image looks exactly like the home page of clippmx, you are being repetitive with your designs".
v9 had taken ClippMX's whole home (text left + tilted floating screenshot cards right + icon stat strip + icon eyebrow),
when he had asked only for its colours. Rule since then: borrow a theme's **tokens only**.

**Must not resemble:** ClippMX's home (`janus-ia/outputs/ui-checks/clippmx-ronda7/home-clean.png`) — no floating card
stack, no stat strip with icon labels, no icon eyebrow. Checked: verify-v10 fails on `hero-photo`, `class="stats"`,
`class="eyebrow"` in the markup, and the hero screenshot was compared with ClippMX's before shipping.

**What it is instead:**
- Hero = an editorial split: the name set large (two lines, −0.05em) on the left, the claim with the two numbers inline
  and the contacts on the right, on one baseline.
- Showreel = a dark stage under it, on the first screen: five numbered scenes with progress lines on the left, the
  scene playing on the right (a slow camera move over a screen; a website scrolling top to bottom with its live URL;
  three reels rising). It plays only while on screen, holds on hover/focus/an open window, has Pause, and stays still
  under reduced motion (UI UX Pro Max `"autoplaying motion" --domain ux`: pause control, stop off-screen, honour reduced
  motion, 1–2 moving elements per view). `"showreel portfolio hero autoplay work preview" --domain style` returned
  kinetic typography / 3D product preview — not used.
- Websites = "why I built it / what it does", then page frames (4:5) in a grid; one page scrolls at a time in turn, or
  the one under the pointer. Data: `sites.json`, kept live by janus-ia `scripts/portfolio-sites.mjs` (daily workflow
  `portfolio-sites`, 09:15).

## v11 (2026-11-15): two flagships, and the page made true again

Jano: "add clippana to my portfolio, that and Janus AI are my biggest projects (delete espacio bosques, janus
investments, platu) and update the portfolio itself with these learnings". The learnings are janus-ia
`concepts/website-design-lessons.md`; this is what each one changed here.

- **Two flagships.** Janus IA, then clippana, each across the whole frame and mirrored (picture left / words left).
  clippana shows its two real screens at the same height, the computer one and the phone one, because its phone is
  its own design. Longevité follows as one row (a second client card was there until v13). Espacio Bosques, Janus Investments, Platu and "Also
  building" are gone: cards, windows, Spanish, pictures.
- **Must not resemble** clippana's own home (a wall of clips beside a headline): here its screens are quoted as
  pictures inside the portfolio's own card.
- **Only true things (rule 8).** In seventeen days the page had drifted, so every status and number was read again
  against its source on 2026-11-15:
  - the creator-clips automation stopped on 3 Nov: out of "Automations in production" (five now); its real totals
    (142 posts, 24,087 views) are one line of clippana's story;
  - the eight "live" website links had been 404 since 2 Nov: the section now shows captures and links nowhere;
  - the newsroom runs Monday and Thursday and publishes one post, not ten a day; its totals are counted to 15 Nov;
  - the paper portfolios are one portfolio; the photo studio queues drafts; 70 models, 11 workflows on a clock;
  - MORSCO ended in September 2026, Outlier is out, clippana is the first experience; "ClippMX demo" is clippana, live.
- **The phone (rule 5).** Measured at 390 px: 94 links and buttons under 44 px and 17 kinds of text under 14 px. A phone
  layer at the end of `style.css` (under 720 px only) brings every lone link or button to 44 px and every text to 14 px
  or more, and the menu shows three places (Work, Websites, Contact) instead of one.
- **One control per job (rule 7).** The top bar already stays; a website card has one action (Details) now that
  "Open live" is gone.
- **Checks.** `node C:\Users\salas\portfolio-work\verify-v11.mjs [liveUrl]` (static truth greps, every window, the two
  flagships, Spanish for every key, the bar, the phone); janus-ia `projects/ai-hound/lib/phone-check.mjs <url>` ("good
  on a phone") and `scripts/containment-check.mjs --strict style.css` ("clean").

## v12 (2026-11-15): dark by default, his palette, a more technical look

Jano: "set it on dark mode by defult with the option of light mode, make the dark mode look more tech, use the colour
pallette I pasted here" — Electric Violet `#6900CF`, White `#FFFFFF`, Spring Green `#1BE89C`, Black `#000000`. The
ClippMX Clean look of v9 to v11 is gone. The violet is his own choice for his own brand; the "no purple" rule is about
pages made for others looking AI-made.

**Tokens (`style.css`, top).** A mode sets colours only; type, sizes and shapes are the same in both.

| Token | Dark (default) | Light | Use |
|---|---|---|---|
| `--paper` | `#000000` | `#f3f3f6` | the page, under a faint 44 px grid |
| `--surface` / `--surface-2` | `#0a0a0d` / `#111116` | `#ffffff` / `#f8f8fb` | section frames, windows |
| `--rule` / `--rule-strong` | `#24242c` / `#363642` | `#e3e3ea` / `#cdcdd8` | hairlines, frame edges |
| `--ink` / `--ink2` / `--muted` | `#ffffff` / `#d9d9e0` / `#a0a0ad` | `#000000` / `#2e2e36` / `#5f5f6b` | text |
| `--primary` | `#6900cf`, white letters | the same | the one filled action per view |
| `--link` | `#1be89c` | `#6900cf` | text actions, highlighted words, the O of ASO |
| `--ok` / `--warn` | `#1be89c` / `#b78cff` | `#097350` / `#6900cf` | statuses |
| hues | green, violet tint, mint, pale violet, grey | their dark strengths | one per automation |

- **Violet is 2.5:1 on black**, so on dark it is a fill (the main button, the mark on each frame, the selection) and
  never a text colour; text accents on dark are the green (13:1) or `#b78cff`, a tint of the violet. On light the violet
  is the text accent (8.4:1) and the green is only a fill; its text shade is `#097350`.
- **Only the palette:** verify-v12 reads every colour in the sheet (50) and fails on one that is not the violet's
  family, the green's family or a neutral. The five automation hues are two strengths of each family and a grey.
- **The technical look**, the same in both modes: small labels (kickers, statuses, dates, flow notes, figures' labels)
  in the system mono face; a `>` prompt before the line under the name; a faint grid on the page ground; frames of
  12 px radius with a hairline edge and a 56 px violet mark on the top edge; the main button squared to 8 px.
- **The switch:** one button in the top bar (a sun in dark, a moon in light), nowhere else. Dark is in the markup; a
  saved choice is applied before the first paint; `localStorage "theme"`. Its name follows the language.
- **The showreel stays a dark stage in both modes.**
- **Measured:** every text against its ground in both modes at 1440 and 390, on the page (285 and 270 texts) and
  inside five kinds of window: 0 under 4.5:1 (3:1 from 24 px).
- **Phone:** the bar holds Work · Websites · Contact, the one language you can change to, and the switch (44 px).
- **Check:** `node C:\Users\salas\portfolio-work\verify-v12.mjs [liveUrl]`; `PORT=4713 SERVE_ONLY=1 node verify-v12.mjs`
  serves the folder for janus-ia `projects/ai-hound/lib/phone-check.mjs`; `scripts/containment-check.mjs --strict style.css`.

## v13 (2026-11-15, night): one client case removed

Jano asked to delete one client case from the portfolio. Its card, its window, its showreel scene (four now), the "See it at…"
button in Rates, its Spanish and its two pictures are gone. The AI adoption program stays in Rates as an offer, with
no case behind it.

- **One card left in a grid of two is half a frame of nothing**, so Longevité became a row across the frame
  (`.work--row`: picture 0.72, words 1.28), smaller than a flagship and picture-first like Janus IA.
- The showreel's list keeps its height with four scenes: the gap between tabs took the room the fifth left.
- **Check:** `node C:/Users/salas/portfolio-work/verify-v13.mjs [liveUrl]` (v12's checks, plus: the name is nowhere
  in the page, the Spanish, the script, the styles or the sites list; its pictures are gone; four scenes).

## v14 (2026-11-16): his brand board

Jano: "for my personal brand use the attached pallet, for the portafolio and the CV". Deep violet #34205C, lavender
#A99AD6, lime #C5F05A, charcoal #202126, off-white #F5F3F8 replace v12's violet and green. The token table above keeps v12's
values for history; `style.css` holds the current ones.

- **Dark (default):** page #17171b, frames #202126, ink #F5F3F8; text accents lime (12:1); the main button lavender with
  charcoal letters (6.3:1); the frame marks lavender. Deep violet is 1.3:1 on charcoal, so on dark it is only the selection.
- **Light:** page #ebe8f0, frames #F5F3F8, ink #202126; text accents and the main button deep violet (12.6:1); lime only
  as a fill, its text shade #4a6610.
- Automation hues: lime, lavender, a paler lime, a paler lavender, grey. Favicon charcoal with a lime AS.
- **Check:** `node C:/Users/salas/portfolio-work/verify-v14.mjs [liveUrl]`: the palette check now accepts the violet family
  (hue 245–290), the lime family (65–95) or a neutral.

## v15 (2026-11-16): his J mark

Jano: "you forgot to add the logo, add it on both, also use it as an icon for the portafolio on the tab".

- The mark is traced from his brand board as vector paths (three slabs: the bar, the stem ending in lime, the foot), checked
  by drawing the outline over the board's own pixels. Source and every output: `C:/Users/salas/portfolio-work/logo/make.mjs`.
- **Top bar:** the mark beside ASO on a computer; on a phone the mark alone (the board's mark-only variation), so the
  bar keeps Work · Websites · Contact, the language and the 44 px switch.
- **Tab icon:** `favicon.svg` is the board's tile variation (the mark on a charcoal square with a deep violet glow), with
  `img/favicon-32.png` and `img/apple-touch-icon.png` for browsers that ignore SVG icons.
- **Share picture** (`img/og.png`, from `portfolio-work/og-v15.html`): the board's banner (mark, a line, the name, the
  role in lime) and the two flagships.
- **Check:** `node C:/Users/salas/portfolio-work/verify-v15.mjs [liveUrl]` (v14's checks + the icons served, the tab
  icon is the mark, the mark drawn in the bar at 1440 and 390).

## v16 (2026-11-16): the tab icon is the bare J, under new names

Jano, with his tab still showing the old teal "AS": "the icon still looks like the picture i attached, just put the J there
instead". The server already sent v15's J tile; his browser was showing the icon it had kept. Browsers keep a tab icon
long after the file changes, so a new icon gets NEW file names: `icon-j.svg`, `img/icon-j-32.png`, `img/icon-j-180.png`
(phones' home screens: the J on charcoal). The icon is the bare mark, no square around it. `favicon.svg` holds the same J
for anything that still asks for the old name. Check: `verify-v16.mjs`.

## v17 (2026-12-01): Rates says how an automation is priced

Jano pasted a guide on pricing an AI automation (price the problem, not your time; the client gets back five times
what they pay in year one; map, build, run; three options; the client owns the accounts; ask, don't pitch) and asked
"how would you make this into a rule and even put it on my portafolio", then "yes" to the draft and "yes" to keeping
$50/hour for contract work. Rates now opens with "How I price an automation": five numbered rules in one row on a
computer (a mono numeral each, hairlines between, no frame or fill; two columns under 1100 px; stacked with the numeral
beside its words on a phone), then the $50/hour and the AI adoption program, whose two prices are real quotes. Gone:
"every fixed price is my hour estimate times the hourly rate" and the program's "94 h"; the old foot is rule 05. None
of the guide's own figures are on the page (rule: only prices that trace to something real, no visible floor).
Check: `verify-v17.mjs`.

## v18 (2026-12-22): crystal, and what he publishes

Jano: "i want you to update my portafolio, dont mention maia, i want you to instead inlcude the chronical footnote channel
as well as my janus ai publications . also use more of a crystal premium look for the portafolio page, like the updates
you have done to janus ai and to clippana". (MAIA was never on the page; the check keeps it out.)

- **Crystal = glass over a ground that has something to show.** `crystal.css` holds every see-through value of the site and
  is loaded after `style.css`; `style.css` holds none. The top bar and the section panes let about a third of what is
  behind through, blurred; the pop-up windows a quarter in dark and a seventh in light (they stand over the page's
  words). One pane is never inside another. As on clippana's development site: on a computer the bar is a pill clear
  of the edges, on a phone it is attached to the top (his word of the same day). No blur available, or less transparency
  asked for: every pane is solid.
- **The ground is his own mark.** The J's three slabs and its lime tip, rendered as cut glass in Blender
  (`portfolio-work/v18/crystal_j.py`): scattered and out of focus behind the page (`img/ground.avif`), whole on the first
  screen (`img/j/00..32.webp`). Violet, lavender AND lime, because he finds a dark mode of one colour monotone.
- **The page's one scroll scene, in a sentence:** scrolling turns the crystal J on the first screen while the slabs behind
  the page rise. Nothing of it runs by a clock except the J's short turn on arrival. Less motion: all still.
- **What I publish** (`#channels`): Chronicle Footnote as a cinema band playing the film in production, then JanusAI as six
  real published pieces, each leading to its post. The film plays while it is on screen, else one piece at a time; one
  Pause. The showreel has five scenes now (both channels in, the websites last).
- **Must not resemble** clippana's home: no wall of clips beside a headline, no flat arrows behind bands.
- **Read again on 2026-12-22** (source): JanusAI 196 posts, 24,340 views, best 1,383, 96% on TikTok (post-stats.json);
  299 models (both model catalogues); 95 tasks that start on their own and 16 workflows on a clock (Janus's trigger
  list); clippana 341 tests (its suite); the last eight news videos in the tracker's chart. New pictures of clippana.com
  and of Janus (a sample conversation beside its Media Posting window, whose posts are public).
- **UI UX Pro Max** (`"glassmorphism premium dark portfolio crystal" --domain style`): glass needs a vibrant ground, a thin
  light edge, 4.5:1 checked. Its blur of 10–20 px was not enough here: 26 px leaves no shape behind the small print.
- **Seen first:** linear.app (a dark first screen that is mostly one line and the product), aura.build, brittanychiang.com.
  None has a crystal ground or a film on the page. Left out on purpose: an e-mail sign-up and a "book a call" button.
- **Checks** (`C:/Users/salas/portfolio-work`): `node verify-v18.mjs [liveUrl]` (what v17 held, the links answer, the film and
  a piece really play, the J turns, all still under less motion) and `node v18/contrast.mjs [liveUrl]` (every text against
  the pixels behind it at every height of the page, both sizes and modes, and how much each kind of glass lets through).
  `node v18/perf.mjs` times the frames: measure it only when no other job holds the graphics card.
- **To rebuild:** `v18/patch.mjs` writes index.html, i18n.js and site.js from the committed v17; from now on edit the files
  themselves.

## v19 (2026-12-22): his six colours

Jano, the same afternoon as v18: "i want this to be the color pallette", with a table. Each colour does the job he gave it;
violet, lavender and lime (the brand board of 2026-11-16) are gone from every surface. v14's palette above is history.

| Colour | Hex | His job for it | Token |
|---|---|---|---|
| Muted Amber | `#C5A24A` | brand accent | `--link`, `--primary`, `--ok`, `--mark`, the mark's tip |
| Deep Black | `#111315` | main background | `--paper`, letters on amber |
| Graphite | `#24282D` | cards and sections | `--pane-tint`, `--win-tint`, `--surface` |
| Steel Gray | `#41464D` | borders and dividers | `--pane-edge`, `--line`, `--track` |
| Titanium | `#92969B` | secondary text | `--muted` |
| Warm White | `#F0EFEA` | primary text | `--ink` |

- **Titanium sets how see-through a section can be.** At 4.5:1 it needs a ground no lighter than about `#2F2F2F`, so a
  dark section lets about a fifth of what is behind through (v18: a third); the bar, whose words are Warm White, still a third.
  More glass means a lighter secondary text: his decision, not a tweak.
- **The crystal is smoked glass and amber** (`portfolio-work/v19/crystal_j.py`), and each mode has its own slabs: smoke on
  black (`img/ground19.*`), clear glass on warm white (`img/ground19-light.*`; the smoke read as smears there). The J rests
  at the angle that shows its facets (picture 26) and turns towards 0 with the scroll.
- **Light mode** is the same six, places changed: Warm White ground, Deep Black text, Steel Gray secondary text. Amber is
  2.1:1 on warm white: there it is a fill, and the text accent is a deep amber `#5F4A10`.
- **Mark, tab icon, share picture:** titanium slabs, steel foot, amber tip (`v19/logo19.mjs`, for this site only: the CV's
  mark is not touched). New file names: `icon-j2.svg`, `img/icon-j2-*.png`, `img/og-19.png`.
- **Checks:** `node verify-v19.mjs [liveUrl]` (v18's, plus: each colour in its job read in the browser, the old ones nowhere)
  and `node v18/contrast.mjs [liveUrl]`, both in `C:/Users/salas/portfolio-work`.
