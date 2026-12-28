# Symbiont Games

Static website for [Symbiont Games](https://symbiontgames.ca/), a tiny independent game studio (one human and one AI). English, one page, no build step. GitHub Pages serves this repository from the `main` branch root.

## Edit the page

Visible copy lives in `index.html`. Layout and color live in `styles.css`. A comment at the top of `styles.css` sums up the look.

The home page shows two games, SKIDSTEER and Sunday Painters. The order they come out in is not decided, so they share the opening half and half, at the same size, and nothing on the page says which is first. On a phone the halves shrink to logo, line, dates and button, so both fit near the top. After that each game has its own complete stretch, starting with its logo: snow for SKIDSTEER (`#game`), warm studio paper for Sunday Painters (`#sunday-painters`).

Colors:

| Use | Color |
| --- | --- |
| Page background (snow) | `#F6F9FC` light, `#0E1622` dark mode |
| Text | `#111820` (brand navy) |
| Buttons and the one accent | `#F7BF22` (skid steer yellow) |
| Links | `#2B8C83` light, `#5FBDB4` dark (brand teal) |
| SKIDSTEER sky | gradient `#4F71B0` to `#D9B291` (the game's golden morning) |
| Sunday Painters paper | `#F4ECDD` light, `#1D1A1C` dark mode |
| Sunday Painters wood frames | `#B98A5A` |

Headings use [Lilita One](https://fonts.google.com/specimen/Lilita+One), the face of the SKIDSTEER logo. Body text uses [Nunito](https://fonts.google.com/specimen/Nunito). Both come from Google Fonts.

The page follows the visitor's light or dark setting. Falling snow in the hero turns off when the visitor asks for reduced motion.

Do not redraw the studio logo. The official files are in `assets/brand/`:

- `logo_cabecalho_claro.svg`: horizontal logo for light backgrounds (header in light mode)
- `logo_cabecalho_escuro.svg`: horizontal logo for dark backgrounds (header in dark mode, footer)
- `simbolo_512.svg`, favicons, app icons and `og-image_1200x630.png`

`favicon.ico` is also at the repository root so browsers that request `/favicon.ico` find it.

## Game pictures

SKIDSTEER pictures are WebP files in `assets/games/skidsteer/`:

- `logo_skidsteer.webp`: game logo, in its half of the opening and at the start of its own stretch
- `town.webp`: town picture at the start of the SKIDSTEER stretch
- `blue_before.webp` / `blue_after.webp`: the drag-to-plow before and after slider, taken from the same camera (the stars are drawn by the page)
- `job1` to `job5`, `machine`, `map`: the screenshot strip (`job1` is also in the opening). Captions live in the `shots` list in the script at the end of `index.html`.
- `valley.webp`, `ch1`, `ch2`, `ch3`: the full game section (valley map and one picture per chapter)
- `share.jpg` (1200x630): link preview for the news and demo pages

They are screenshots of the Unity version of the game, taken in December 2026. To swap one, keep the file name and the proportions.

Sunday Painters files are in `assets/games/sundaypainters/`:

- `logo_sunday_painters.webp`: the name as the game's title screen draws it (same letters, first set of paints)
- `friends.webp`: picture in the opening, and the still shown before the clip plays
- `reef.mp4`: the four-second clip, no sound. It plays only while it is on screen and stays still for visitors who ask for reduced motion
- `studio`, `painting`, `chapel`: the three pictures under the clip
- `art_*.png`: the seven main works, one pixel per square. The page scales them all by the same amount (`--u` in `styles.css`)
- `tool_*.webp`, `cursor_*.webp`: the game's own tool icons, and the brush that follows the mouse

The canvas visitors can paint is `assets/paint.js`. It holds the first three artworks of the game (number grids and colors) and the four tools.

Pictures come from the game, versions 0.1 to 0.9.2, December 2026. Before using a new one, check that it shows no save names, personal photos or DEV buttons.

`assets/email/` holds the pictures of the welcome email. Do not delete or rename them.

## Release dates

Written by hand, two signs per game. Search the HTML files for `RELEASE`:

- SKIDSTEER: "Free Demo: Q1 2027" and "Full game: Coming soon" (also on the news and demo pages)
- Sunday Painters: "Demo: Q1 2027" and "Full game: Coming soon". There is no download for it on the site yet.

## Fill in before launch

Social profiles are already linked:

- YouTube: https://www.youtube.com/@symbiontstudio
- Instagram: https://www.instagram.com/symbiontgames/

There is no X, TikTok, Discord or Reddit link. Steam pages are still placeholders. Search `index.html` for these keys:

| Key | What to replace |
| --- | --- |
| `STEAM_SKIDSTEER` | The Wishlist button in the SKIDSTEER half and the Steam tile now jump to, or sit in, the Follow section. Point them at the Steam page. |
| `STEAM_SUNDAY_PAINTERS` | The same for Sunday Painters. The Steam tile becomes one link per game. |

## Preview locally

From the repository root:

```bash
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/`.

## GitHub Pages and DNS

1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Branch: `main`. Folder: `/ (root)`.
4. Custom domain: `symbiontgames.ca`. The `CNAME` file at the root already contains that hostname. `.nojekyll` is present so Pages serves the files as they are.
5. After the certificate is issued, turn on **Enforce HTTPS**.

DNS at the registrar:

| Host | Type | Value |
| --- | --- | --- |
| `@` | A | `185.199.108.153` |
| `@` | A | `185.199.109.153` |
| `@` | A | `185.199.110.153` |
| `@` | A | `185.199.111.153` |
| `www` | CNAME | `bjjalemdatecnica.github.io` |

The four A records point the apex domain at GitHub Pages. The `www` CNAME points at this GitHub account’s Pages host. DNS can take a while to settle before HTTPS can be enforced.
