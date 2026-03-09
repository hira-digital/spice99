# Spice Recordings — spice99

Webbplats för Spice Recordings, ett skivbolag och klubb i Stockholm.

- **Adress:** Götgatan 99, 116 62 Stockholm
- **Kontakt:** spice99@gmail.com
- **Öppettider klubb:** 21:00–03:00

## Stack

- [Astro 5](https://astro.build) — statisk site generator
- [Tailwind CSS v4](https://tailwindcss.com) — styling
- [WordPress](https://wordpress.org) — headless CMS via REST API (under utveckling)
- [Shopify Storefront API](https://shopify.dev/docs/api/storefront) — shop (planerad)
- **Hosting:** Netlify (frontend) + Oderland (WordPress)

## Sidor

| Rutt             | Sida                                              |
| ---------------- | ------------------------------------------------- |
| `/`              | Startsida — tre kolumner: Merch, Releases, Events |
| `/label`         | Lista över releases med accordion                 |
| `/label/[slug]`  | Enskild release                                   |
| `/events`        | Events grupperade per datum                       |
| `/artist`        | Artistgrid                                        |
| `/artist/[slug]` | Artistsida med bildspel                           |
| `/shop`          | Platshållare — länk till Shopify                  |

## Komma igång

```bash
npm install
npm run dev
```

Öppna [localhost:4321](http://localhost:4321) i webbläsaren.

## Kommandon

| Kommando          | Beskrivning                             |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Startar dev-server på `localhost:4321`  |
| `npm run build`   | Bygger produktionssajten till `./dist/` |
| `npm run preview` | Förhandsgranskar bygget lokalt          |

## Design

Design av Maja. Designfiler (PDF + PNG) finns i `public/design/`.

### Färger

| Namn             | Hex       |
| ---------------- | --------- |
| Svart (bakgrund) | `#000000` |
| Röd (accent)     | `#ed1c24` |
| Ljusgrå          | `#c7c7c6` |
| Mörkgrå          | `#727373` |
| Sidfot           | `#f0efef` |

### Typsnitt

- **Space Mono** — används för all text (laddas via Google Fonts)
- **Dirty Bleed Display** — används endast för shop/cart (lokal font i `public/fonts/`)

## Filstruktur

```
src/
  components/
    Ticker.astro       Scrollande röd ticker längst upp
    LogoBand.astro     Scrollande logotypband
    Nav.astro          Huvudnavigation
    Footer.astro       Sidfot
  layouts/
    layout.astro       Gemensam layout för alla sidor
  pages/
    index.astro
    label/
    events/
    artist/
    shop/
  styles/
    global.css
public/
  fonts/               Dirty Bleed Display
  icons/               SVG-ikoner (Instagram, Bandcamp, Spotify)
  images/              Bilder (artists, releases, home, logos)
  design/              Designfiler från Maja
```
