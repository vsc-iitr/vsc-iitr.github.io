# Vivekananda Student Circle · IIT Roorkee

Website of the Vivekananda Student Circle (VSC), IIT Roorkee.
*Building Youth, Building Bharat.*

Live at **https://vsc-iitr.github.io/** (served by GitHub Pages).

This is a single-page placeholder: plain HTML, CSS and a small JavaScript file.
There is no build step, framework or package manager. Edit a file, commit, push, and GitHub Pages publishes it within a minute or two.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The whole page: hero, The idea, What we do, "Is it for me?" checklist, Why the name, Join, footer. |
| `assets/css/style.css` | All styles. Brand colours and fonts are CSS variables at the top (`:root`). |
| `assets/js/main.js` | Mobile menu, scroll-reveal animations, the "Is it for me?" checklist (nothing is stored or sent), footer year. The page works without it. |
| `assets/img/` | Logos and icons (see below). |
| `404.html` | Shown by GitHub Pages for any missing URL. |
| `favicon.ico` | Browser tab icon. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are, without running Jekyll. |

### Images in `assets/img/`

- `emblem.webp` / `emblem.png`: the circular portrait from the logo, without the wordmark (used in the nav, hero and footer).
- `logo-horizontal.*`: emblem with the "VIVEKANANDA / STUDENT CIRCLE" wordmark.
- `logo-round.*`: emblem with the name set around the circle.
- `og-image.png` (1200×630): the preview image shown when the link is shared on WhatsApp, LinkedIn and similar apps.
- `favicon-32.png`, `icon-192.png`, `apple-touch-icon.png`: icons.

## Things still to fill in

Search `index.html` for `TODO` and `soon`:

1. **Join section**: the "Instagram" and "Write to us" buttons are placeholders (`<span class="btn ... is-soon">`).
   Replace each with a real link, for example
   `<a class="btn btn--ink" href="https://instagram.com/HANDLE">Instagram</a>`.
2. **"What we do" note** ("Event calendar, photos and sign-ups are landing here soon"). Replace it with real events or photos when you have them.
3. **Footer**: "This site is a work in progress."
4. If the site ever moves to a different address (a custom domain, or a repository not named `vsc-iitr.github.io`),
   update the absolute URLs in the `<head>` of `index.html` (`canonical`, `og:url`, `og:image`).
   For a custom domain, also add a `CNAME` file containing the domain.

## Brand

| Token | Hex | Use |
| --- | --- | --- |
| `--orange` | `#F77F1E` | Logo saffron: primary accent, buttons, stickers |
| `--blue` | `#2E5BFF` | Secondary accent (marquee, tags, cards) |
| `--yellow` | `#FFD43B` | Highlights and stickers |
| `--green` | `#2BC48A` | Small accents (checkboxes, status dot) |
| `--ink` | `#111015` | Text, 2px outlines, hard shadows, dark cards |
| `--bg` | `#FBFBF8` | Page background (graph-paper grid in some sections) |

Style: bold type, 2px black outlines with hard offset shadows, slightly tilted "sticker" labels, and hand-written notes.
Colours are CSS variables at the top of `assets/css/style.css`; change them there.

Fonts (Google Fonts): **Bricolage Grotesque** (headings), **Inter** (body text), **Caveat** (hand-written notes).

## Preview locally

From the repository folder, run

```bash
python3 -m http.server 8000
```

then open http://localhost:8000.

## Content source

The text paraphrases the VSC charter (vision, mission, objectives, activities and team structure).
The "Why the name?" section uses three well-known facts about Swami Vivekananda: his 1893 address in Chicago (he was born on 12 January 1863, so he was 30), and India's observance of his birthday, 12 January, as National Youth Day.
