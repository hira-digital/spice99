# Spice Recordings — spice99

Webbplats för Spice Recordings, ett skivbolag och klubb i Stockholm.

- **Adress:** Järngravskajen 6, 116 45 Stockholm
- **Kontakt:** spice99@gmail.com
- **Öppettider klubb:** ons–lör 20:00–03:00
- **Live:** [spice99.world](https://spice99.world) (Netlify)
- **CMS:** [cms.spice99.world](https://cms.spice99.world) (WordPress, Oderland)

## Stack

- [Astro 5](https://astro.build) — statisk site generator
- [Tailwind CSS v4](https://tailwindcss.com) — styling
- [WordPress](https://wordpress.org) — headless CMS via REST API
- [Shopify Storefront API](https://shopify.dev/docs/api/storefront) — shop
- **Hosting:** Netlify (frontend) + Oderland (WordPress)
- **Versionskontroll:** GitHub (`main` = produktion, `develop` = preview)

## Sidor

| Rutt                  | Sida                                              | Status       |
| --------------------- | ------------------------------------------------- | ------------ |
| `/`                   | Startsida — tre kolumner: Merch, Releases, Events | Klar         |
| `/label`              | Lista över releases med accordion per år          | Klar         |
| `/label/[slug]`       | Enskild release med tracklist, pressrelease m.m.  | Klar         |
| `/events`             | Kommande events grupperade per datum              | Klar         |
| `/events/previous`    | Tidigare events                                   | Klar         |
| `/events/[slug]`      | Enskilt event                                     | Klar         |
| `/artist`             | Artistgrid                                        | Klar         |
| `/artist/[slug]`      | Artistsida med bildspel, bio, diskografi          | Klar         |
| `/shop`               | Shopify-integration — produktgrid med filter      | Klar         |
| `/shop/[handle]`      | Produktsida                                       | Klar         |
| `/privacy-policy`     | Integritetspolicy                                 | Klar         |

## Komma igång

```bash
npm install
npm run dev
```

Öppna [localhost:4321](http://localhost:4321) i webbläsaren.

Miljövariabler behövs för Shopify — skapa en `.env`-fil:

```
PUBLIC_SHOPIFY_STORE_DOMAIN=din-butik.myshopify.com
PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN=din-token
```

## Deploy

Netlify bygger och deployer automatiskt när du pushar till GitHub. Inget manuellt bygge behövs.

| Branch | Miljö | URL |
|---|---|---|
| `develop` | Preview | Netlify preview-URL (se Netlify-dashboarden) |
| `main` | Produktion | spice99.world |

### Deploy till develop (preview)

```bash
git add .
git commit -m "Din commit-beskrivning"
git push origin develop
```

### Deploy till main (produktion)

När du är nöjd med ändringarna i `develop`:

```bash
git checkout main
git merge develop
git push origin main
git checkout develop
```

Netlify bygger automatiskt och publicerar till spice99.world inom någon minut.

## Kommandon

| Kommando          | Beskrivning                             |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Startar dev-server på `localhost:4321`  |
| `npm run build`   | Bygger produktionssajten till `./dist/` |
| `npm run preview` | Förhandsgranskar bygget lokalt          |

## Arkitektur

### Datakällor

- **WordPress REST API** — releases, artists, events hämtas via `fetch()` i varje page
- **Mock-fallback** — om WordPress inte svarar används lokal mockdata från `src/data/`
- **Shopify Storefront API** — produkter och kundvagn via `src/lib/shopify.ts`

### Mockdata-mönster

Mockdata exporteras alltid som funktion (inte array) för att undvika mutationsbuggar med Vites modulcache:

```ts
const _data = [...];
export const mockData = () => [..._data];
```

### Datumformat

Datum lagras som `YYYYMMDD`-sträng internt (för sortering/jämförelse) och visas som `DD/MM/YYYY` via `formatDate()`.

## Design

Design av Maja. Designfiler (PDF + PNG) finns i `design/`.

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
    Cart.astro           Slide-in kundvagn (Shopify)
    Footer.astro         Sidfot
    LogoBand.astro       Scrollande logotypband
    Nav.astro            Huvudnavigation
    ProtectedEmail.astro E-postadress skyddad mot spamskördare
    SEO.astro            Meta-taggar och Open Graph
    Ticker.astro         Scrollande röd ticker längst upp
  data/
    mockArtists.ts       Mockdata för artister
    mockEvents.ts        Mockdata för events (20 st)
    mockReleases.ts      Mockdata för releases
  layouts/
    layout.astro         Gemensam layout för alla sidor
  lib/
    shopify.ts           Shopify Storefront API-klient
  pages/
    index.astro
    label/               index.astro, [slug].astro
    events/              index.astro, previous.astro, [slug].astro
    artist/              index.astro, [slug].astro
    shop/                index.astro, [handle].astro
    privacy-policy.astro
  styles/
    global.css           CSS-variabler, globala klasser
public/
  fonts/                 Dirty Bleed Display
  icons/                 SVG-ikoner (Instagram, Bandcamp, Spotify)
  images/                Bilder (artists, releases, home, logos)
design/                  Designfiler från Maja
```
