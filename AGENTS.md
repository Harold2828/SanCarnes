# San Carnes — agent guide

San Carnes is a Colombian startup that prepares standardized meat products, freezes them, and supplies that base to street-food vendors and small food businesses. The first market is Bucaramanga and its metropolitan area.

This repository is a single static page plus brand documentation. Customer-facing copy is Colombian Spanish (`es-CO`). Code, comments, and technical docs are English.

## Stack

- Deploy only `site/`. It is static HTML, CSS, one small script, and image assets.
- Do not add a framework, package manager, bundler, backend, database, CMS, analytics, form service, or third-party script.
- `site/scripts/site.js` is progressive enhancement only: sticky-header state, the current nav section, the compact menu, and the header offset used by in-page links. The page must stay usable if the script does not run. Do not add a floating control that competes with the quote action.
- Keep asset paths relative so the folder can be published as the site root.

Preview from the repository root:

```bash
python -m http.server 8080 --directory site
```

Open http://localhost:8080. After a UI change, check the affected flow in a browser at desktop width and at about 390px.

## Page

`site/index.html` is one page. Keep this order and these anchors:

| Section | Anchor | Job |
|---|---|---|
| Hero | `#inicio` | Offer, audience, Bucaramanga, quote request |
| Proceso | `#proceso` | Preparamos, Congelamos, Tú sirves. `#proposito` is an alias |
| Productos | `#productos` | Catalogue status. Do not invent product cards |
| Calidad | `#calidad` | What is published today, and what is still pending |
| Cómo comprar | `#comprar` | Enquiry, quote, then agreement. `#ubicacion` is an alias |
| Nosotros | `#nosotros` | Who it is for. `#servimos` is an alias |
| Preguntas | `#preguntas` | Ordering questions that can be answered without a script |
| Contacto | `#contacto` | WhatsApp and email. A message is not a confirmed order |

## Copy

State the working model directly: San Carnes prepares the meat base, freezes it, and the business integrates it into service.

The approved public channels are WhatsApp +57 314 824 4496 and sancarnes156@gmail.com. Do not add other phone numbers or addresses beyond Bucaramanga / Santander.

Do not invent prices, product cards, certifications, shelf life, temperatures, delivery promises, or performance guarantees. Say when the catalogue or the quote terms are still unpublished. Do not turn social-media artwork or archive concepts into claims. Frame benefits as the intent of the model, not as measured results. A quote request is not a confirmed order.

## Brand

Preferred direction: Craft Halo (Concept B.2). Tokens in `site/styles/tokens.css` are still provisional.

- Burgundy `#8B1E2D` — primary, headers, theme color
- Gold `#F2B123` — halo and accents. Do not use gold for small text on cream or white
- Cream `#F9F1E3` — page background
- Dark brown `#4A2C20` — body text
- White and black — functional neutrals only

Headings use Georgia. Body text uses Segoe UI / Arial. Do not load Merriweather or Montserrat until a license is confirmed.

Use the cow-and-halo icon already in `site/assets/brand/`. The color SVG belongs on cream. The white icon belongs on burgundy. Do not import files from `Documentation/Branding/04_Archive/` or `Documentation/Branding/02_Social_Media/` into `site/`.

## Where to edit

- `site/index.html` — structure and Spanish copy
- `site/styles/tokens.css` — color and font tokens only
- `site/styles/site.css` — layout. Keep the skip link, visible focus, and `prefers-reduced-motion`
- `site/scripts/site.js` — header state, current section, compact menu, and anchor offset
- `site/assets/brand/` — production marks and favicons
- `Documentation/` — source brand and discovery notes. It is not part of the published site

Production publication still needs IT Director review, Specialist 003 branding approval, and General Director authorization.
