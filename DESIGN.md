# DESIGN.md — matthewvisher.com

> Lemon page, black type, ruled rows. One look on every page. Independent work; never Alpha Vision cyan/navy.
> Agents: read this before writing UI. Static HTML, no build step. Colours come from tokens, never inline hex.

## Files

| File | Loaded on |
|---|---|
| `assets/css/site.css` | every page: tokens, header, page heads, rows, articles, About, Contact, footer, print |
| `assets/css/home.css` + `assets/js/home/` | `/` only: the camera game, the flight through the lens |
| `lab/window/window.css`, `lab/wrong-car/wrong-car.css` | those two pages |
| `assets/js/about.js`, `assets/js/contact.js` | those two pages |

Stylesheets and scripts are cached hard. Change one → bump its `?v=YYYYMMDDx` on every page that links it.

## Tokens (`site.css` `:root`)

| Token | Hex | Role |
|---|---|---|
| `--lemon` | #ffda13 | header, page heads, the home opening, row hover, text on black buttons |
| `--ink` | #151510 | all text, rules, black buttons, specimens |
| `--paper` | #f8f7ef | everything below the page head |
| `--white` | #fffef4 | the ticket, button hover |
| `--muted` | #5a5950 | captions and the "for whom" line, on paper only |
| `--on-dark` / `--muted-on-dark` | #fffef4 / #c9c7b8 | text on ink |
| `--rust` | #ff8a66 | failed or denied, on ink. Never decoration |

`--pad` 5.4vw is the one page margin. `--col` 23% is the label column. No radius except pills; no shadow except the home ticket.
Inside a specimen, lemon = verified and rust = denied. Never swap them.

## Type

Arial/Helvetica, from the reader's device; mono labels from `--mono`. No web fonts, no font request.
(`scripts/og-note.py` draws the note preview cards in this look and uses `lab/window/fonts/jetbrains-mono.woff2` for the labels. `assets/og/og-home.png` and `og-notes.png` were made by hand in the same style.)

- Page title `.head h1` `clamp(56px, 9.1vw, 176px)` / .88 / −.08em. Article title `clamp(46px, 7.2vw, 136px)` / .92, ≤19ch.
- Section title `clamp(38px, 5vw, 90px)` / 1 / −.07em. Row title `clamp(25px, 2.25vw, 44px)`.
- Body 17/1.5, article body 19/1.6 in a 66ch column.
- `.micro`: mono 600 12px uppercase .075em (11px on phones). Labels only.

## Pieces

- **Header** `.site-nav`: name + eye mark, then Lab · Notes · About · Résumé · Contact (pill). Same markup on every page; no menu button, the five links wrap under the name on phones. `aria-current="page"` on the page itself, `"true"` on pages inside a section.
- **Project bar** `.quick`: all seven projects, on Home and at the foot of every Lab page head.
- **Page head** `.head`: lemon, one big line, a lead, optional buttons.
- **Rows** `.list > .card`: label column, title, text, ruled in ink. With a link in the `h2`, the whole row opens it and turns lemon on hover.
- **Article** `.article-head` (back link + number, kicker, title, dek, then `.article-byline` or `.lab-meta`), `.article-body` (h2 in the label column, text beside it), `.article-sources`, `.article-nav`, `.article-signoff`.
- **Specimen** `<pre class="specimen" role="figure">`: ink block, lemon `<b>`, rust `<b class="no">`.
- **Buttons** `.btn` outline pill, `.btn--primary` black, `.btn--small`.
- **Footer** `.foot`: "Get in touch", back to top, four links, the employer disclaimer.
- Arrows: only ← ↑ ↓. The north-east arrow turns into an emoji on iPhones.

## Lab order

EdgeProof 01, Agent Action Receipts 02, onvif-mcp 03, camspec 04, Commissioning Walk 05, The Window 06, 72 Visible, Wrong Car 07. The same order on Home, the Lab index, the project bar, the "NN / 07" labels and previous/next.
Version, date and test counts on a Lab page come from the project's GitHub repo; check them there before changing one.

## Home

1. `.open`: "Lose the camera." A security camera hunts a pawn the visitor moves. `asc.js` prints the scene in black and white characters while the 3D code loads, and only then; it runs before `ptz-kit.js` and has no minimum wait. `game.js` runs the game.
2. `#ride` (`ride.js`): scroll flies through the lens along 151 real frames (`assets/img/frames-atlas.jpg`, 16 across). "Illustration" labels stay wherever the picture is not a record.
3. `.work` project rows. 4. `.hm-notes` three newest notes, rebuilt by `scripts/publish-note.py` (one `hm-notes` section holding one `hm-cards` div). 5. About.

The scene is framed for the whole first screen, so above 760px `.open` slides under the 85px header. Change the header height in `site.css` → change it in `home.css`.
`home.js` runs in the head and sets `.play` and `.fly` on `<html>`; no class, no game or no flight, just text. Classes `in-play`/`no-play` and `in-fly`/`no-fly` pick the words for each case. They come off when 3D, a script or the frame sheet fails. Reduced motion: the game starts paused (Play / Pause in the corner) and the flight is text. Crossing 760px rebuilds the game for the other layout.
`ptz-kit.js` is a bundle (three.js r188, MIT, plus the camera model); its source is in the vault under `2026-12-26-site-review/ptz-home/source/`.

## Rules that are easy to break

- `_headers` allows no inline scripts anywhere and no `data:` images. `/lab/window/` also refuses inline styles, so no `style=` there.
- `publish-note.py` clones the newest note page: keep `.article-title`, `.article-kicker`, the description meta, the `<span>Month D, YYYY</span>` byline, `.article-sources`, the Series nav, and `<ul class="list">` on the notes index. Test with `--dry-run`.
- AI-generated footage carries its label on screen.
- Phone check at 390 wide: nothing scrolls sideways; touch targets in the header and project bar stay ≥32px tall.
