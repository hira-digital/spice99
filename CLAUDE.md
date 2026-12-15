# CLAUDE.md — Spice Recordings (spice99)

## Om projektet
Webbplats för Spice Recordings, ett skivbolag och klubb i Stockholm.
Adress: Järngravskajen 6, 116 45 Stockholm
Kontakt: spice99@gmail.com
Öppettider klubb: ons–lör 20:00–03:00

## Stack
- Astro 5 (statisk site generator)
- Tailwind CSS v4
- WordPress headless CMS (Local WP under utveckling, sedan Oderland i produktion)
- Shopify Storefront API (shop-delen, byggs senare)
- Hosting: Netlify (frontend) + Oderland (WordPress)
- Versionskontroll: GitHub

## Design
Designen är gjord av en extern designer och finns som PDF-referens.
Estetik: underground/klubb, mörk och råare känsla.

### Färger
- Svart: #000000 (bakgrund)
- Röd: #ed1c24 (accent, knappar, rubriker)
- Ljusgrå: #c7c7c6
- Mörkgrå: #727373
- Sidfot: #f0efef

### Typsnitt
- Space Mono (Google Fonts) — används för ALL text på sajten
  - Regular 14pt: ticker, sidfot
  - Regular 16pt: brödtext
  - Regular 18pt: rullgardinsmeny/header
  - Bold 24pt: produkttitlar i shop
  - Bold 32pt: navigation (START LABEL EVENTS SHOP ARTIST)
  - Bold 64pt: artistnamn
- Dirty Bleed Display Regular 18pt — används ENDAST för: Cart, Total, Checkout, Add to cart

### Logotyper
- Spice-99 wordmark (dekorativ gothic-stil)
- S99 emblem
- Bakgrundsmönster (opacity 30%)

## Sidor
1. **Start (/)** — Landningssida med tre kolumner: Merch, Releases, Events. JOIN THE COMMUNITY-knapp.
2. **Label (/label)** — Lista över releases uppdelade i utgivna och kommande. Artist + katalognummer + omslagsbild.
3. **Label/release (/label/[slug])** — Enskild release: omslagsbild, titel, format, datum, pressrelease, tracklist, producent, foto, mixing, studio, mastering, stream/köp-länkar.
4. **Events (/events)** — Lista grupperad per datum. Tid, evenemangsnamn, beskrivning, bild, sociala medier-ikoner.
5. **Shop (/shop)** — Shopify-integration (byggs senare). Produktgrid med filter och sök. Produktsida med bild, pris, beskrivning, material, skötselanvisning, tillverkare. Kundvagn som slide-in panel.
6. **Artist (/artist)** — Grid med alla artister: foto, namn, Bandcamp/Spotify/Socials-knappar.
7. **Artist/[slug] (/artist/[slug])** — Artistsida: foto (bildspel), namn, riktigt namn, biografi, diskografi, Artist webpage/Wiki/Buy Digital/Merch-länkar, sociala medier.

## Navigation
- Röd ticker-rad längst upp: "Spice 99 — Järngravskajen 6 / Wed 20–03 / Thur 20–03 / Fri 20–03 / Sat 20–03 /" som scrollar i loop
- Horisontell meny: START LABEL EVENTS SHOP ARTIST
- Aktiv sida är markerad/understruken i menyn
- Mobilmeny: egen lösning (ej Bootstrap)

## Footer
- Vänster: S99-logotyp
- Mitten: SPICE RECORDINGS + spice99@gmail.com + Järngravskajen 6, 116 45
- Höger: All rights reserved
- Bakgrundsfärg: #f0efef
- Typsnitt: Space Mono Regular 14pt

## WordPress CMS (headless)
Data hämtas via WordPress REST API.

### Custom Post Types
- **Releases** — fält: titel, artist, katalognummer, format, datum, omslagsbild, pressrelease, tracklist, producent, foto, mixing, studio, mastering, stream-länk, köp-länk
- **Artists** — fält: artistnamn, riktigt namn, foto, biografi, diskografi, bandcamp, spotify, instagram, webpage, wiki
- **Events** — fält: datum, tid, evenemangsnamn, beskrivning, bild, instagram, bandcamp, spotify, länk

### Plugin
- ACF (Advanced Custom Fields) för alla anpassade fält

## Shop (Shopify — byggs senare)
- Shopify Storefront API
- Produkter: t-shirts, vinyl, merchandise
- Kundvagn som slide-in panel från höger
- Filter på artist och format
- Dirty Bleed Display-typsnitt på Cart/Checkout/Add to cart

## Komponenter att bygga
- `Ticker.astro` — scrollande ticker-rad
- `Nav.astro` — huvudnavigation
- `Footer.astro` — sidfot
- `ReleaseCard.astro` — kort för release i lista
- `ArtistCard.astro` — kort för artist i grid
- `EventRow.astro` — rad för event i lista
- `ProductCard.astro` — kort för produkt i shop

## Filstruktur (mål)
```
src/
  components/
    Ticker.astro
    Nav.astro
    Footer.astro
    ReleaseCard.astro
    ArtistCard.astro
    EventRow.astro
    ProductCard.astro
  layouts/
    layout.astro
  pages/
    index.astro
    label/
      index.astro
      [slug].astro
    events/
      index.astro
    shop/
      index.astro
      [slug].astro
    artist/
      index.astro
      [slug].astro
  styles/
    global.css
```

## Utvecklaren
- 20 års erfarenhet av WordPress + Bootstrap
- Byter nu till Astro + Tailwind
- Stark på HTML/CSS, svagare på JavaScript
- Använder Claude som AI-assistent

## Viktigt att tänka på
- Mobilanpassad design (mobile first)
- Inga externa CSS-ramverk utöver Tailwind (ingen Bootstrap)
- All data från WordPress hämtas via REST API med `fetch()` i Astro
- Shop-delen (Shopify) byggs i ett senare skede — platshållarsida räcker tills vidare
- Space Mono laddas via Google Fonts i layout.astro
- Dirty Bleed Display är en lokal font — måste laddas via @font-face i global.css
