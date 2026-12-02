# Symbiont Games

Static website for [Symbiont Games](https://symbiontgamesstudio.com/), a solo indie studio. English, one page, no build step. GitHub Pages serves this repository from the `main` branch root.

## Edit the page

Visible copy lives in `index.html`. Layout and color live in `styles.css`.

Brand colors, already set in `styles.css`:

| Use | Color |
| --- | --- |
| Dark background | `#111820` |
| Text on dark, and primary buttons | `#E8E0CF` |
| Accent on dark | `#5FBDB4` |
| Light sections | `#F3EEE3` background, `#111820` text |
| Accent on light (rules and underlines) | `#2B8C83` |

Type is [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts: SemiBold (600) for headings, Regular (400) for body. Section headings use wide letter-spacing, in the spirit of the wordmark.

Do not redraw the logo. The official files are in `assets/brand/`:

- `logo_cabecalho_escuro.svg` — horizontal logo for dark backgrounds (site header)
- `logo_cabecalho_claro.svg` — horizontal logo for light backgrounds (footer)
- `simbolo_512.svg` — symbol used in the hero
- Favicons, app icons, and `og-image_1200x630.png`

`favicon.ico` is also at the repository root so browsers that request `/favicon.ico` find it.

## Drop in game art

Game screenshots and key art do not go in `assets/brand/`. Save them here:

- `assets/fight-and-rise.png`
- `assets/skidsteer-every-snow-flake.png`

In `index.html`, search for `TODO: ART`. Each note shows the `img` tag to put in place of the placeholder.

## Fill in before launch

Search `index.html` for these keys. Social links are the `href="#"` values on the footer anchors.

| Key | What to replace |
| --- | --- |
| `YOUTUBE_URL` | Footer YouTube `href="#"`. Then remove the “(soon)” text. |
| `INSTAGRAM_URL` | Footer Instagram `href="#"`. Then remove the “(soon)” text. |
| `STEAM_FIGHT_AND_RISE` | Disabled button on Fight & Rise! |
| `STEAM_SKIDSTEER` | Disabled button on Skidsteer: Every Snow Flake |
| `TODO: ART` | Placeholder frames for both games |

There is no X or TikTok link. When a social URL is a real `https` link, you can add `target="_blank"` and `rel="noopener noreferrer"`. After both social links are real, delete the small script at the bottom of `index.html`. It only stops the placeholder `#` links from jumping to the top.

Add the same profile URLs to the `sameAs` list in the JSON-LD block when they exist.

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
4. Custom domain: `symbiontgamesstudio.com`. The `CNAME` file at the root already contains that hostname. `.nojekyll` is present so Pages serves the files as they are.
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
