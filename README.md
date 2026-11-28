# Vivekananda Student Circle · IIT Roorkee

Website of the Vivekananda Student Circle (VSC), IIT Roorkee.
*Building Youth, Building Bharat.*

Live at **https://vsc-iitr.github.io/** (served by GitHub Pages).

This is a single-page placeholder: plain HTML, CSS and a small JavaScript file.
There is no build step, framework or package manager. Edit a file, commit, push, and GitHub Pages publishes it within a minute or two.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The whole page: hero, Why VSC, verse, Pillars, Activities, Join, footer. |
| `assets/css/style.css` | All styles. Brand colours and fonts are CSS variables at the top (`:root`). |
| `assets/js/main.js` | Mobile menu, scroll-reveal animations, the Self → Samaj → Rashtra ring highlight, footer year. The page works without it. |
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
2. **Hero sticker** ("Full site coming soon") and the note under Activities ("Event calendar, photos and sign-ups are landing here soon"). Remove or reword them once there is real content.
3. **Footer**: "This site is a work in progress."
4. If the site ever moves to a different address (a custom domain, or a repository not named `vsc-iitr.github.io`),
   update the absolute URLs in the `<head>` of `index.html` (`canonical`, `og:url`, `og:image`).
   For a custom domain, also add a `CNAME` file containing the domain.

## Brand

| Token | Hex | Use |
| --- | --- | --- |
| `--saffron` | `#F57C1F` | Logo orange: fills, accents, text on dark backgrounds |
| `--saffron-deep` | `#C2570A` | Large saffron text on cream (readable contrast) |
| `--saffron-text` | `#A84A06` | Small saffron text on cream |
| `--ink` | `#1E1719` | Text, outlines, dark sections |
| `--paper` | `#FBF6EE` | Page background |

Fonts (Google Fonts): **Poppins** (headings and body; matches the logo wordmark), **Instrument Serif** italic (accent words), **Tiro Devanagari Sanskrit** (Sanskrit and Hindi text).

## Preview locally

From the repository folder, run

```bash
python3 -m http.server 8000
```

then open http://localhost:8000.

## Content source

The text paraphrases the VSC charter (vision, mission, objectives and activities).
The verse is Katha Upanishad 1.3.14, *uttiṣṭhata jāgrata prāpya varān nibodhata*, in the rendering associated with Swami Vivekananda: "Arise, awake, and stop not till the goal is reached."
