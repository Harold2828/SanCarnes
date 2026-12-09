# San Carnes

Corporate site for San Carnes, a Colombian startup in Bucaramanga. San Carnes prepares standardized meat products, freezes them, and supplies that base to street-food vendors and small food businesses. The business integrates the base into its own service.

The public page is one static document in Colombian Spanish (`es-CO`). Source code and technical documentation are in English.

## Run it locally

No install, build, or package manager. From the repository root:

```bash
python -m http.server 8080 --directory site
```

Open [http://localhost:8080](http://localhost:8080).

## What the page contains

| Section | Anchor | Content |
|---|---|---|
| Hero | `#inicio` | The offer, the audience, and a quote request |
| Proceso | `#proceso` | Prepare, freeze, then the business serves. `#proposito` lands here |
| Productos | `#productos` | Catalogue not published yet |
| Calidad | `#calidad` | What the page can say today |
| Cómo comprar | `#comprar` | Enquiry, quote, then agreement. `#ubicacion` lands here |
| Nosotros | `#nosotros` | Who it is for. `#servimos` lands here |
| Preguntas | `#preguntas` | Questions that can be answered from published facts |
| Contacto | `#contacto` | WhatsApp and email |

The header links to Productos, Cómo comprar, Calidad, Nosotros, and Contacto, and marks the section in view. On a narrow window the links collapse into a Menú button after `site/scripts/site.js` runs. Without that script the links stay visible. Opening WhatsApp or sending email does not confirm an order.

Published contact: WhatsApp +57 314 824 4496 and sancarnes156@gmail.com. The product catalogue, prices, pack sizes, handling instructions, minimum order, delivery fees, and lead times are not published yet. The page says so instead of inventing them. There are no certifications or service guarantees.

## Repository

```text
site/                          published site
  index.html                   page, copy, and metadata
  styles/tokens.css            Craft Halo colors and font stacks
  styles/site.css              layout, from a narrow phone upward
  scripts/site.js              header state, current section, compact menu
  vercel.json                  security headers for the static host
  site.webmanifest             name, icons, theme color; no service worker
  assets/brand/                cow-and-halo icon, white icon, favicons
Documentation/                 not published
  Branding/                    Craft Halo source kit and older concepts
  Technical-Discovery/         discovery and implementation notes
AGENTS.md                      working rules for code changes
```

Publish the contents of `site/` only. Keep relative asset paths and serve `index.html` as the default document. Do not publish the repository root or `Documentation/`.

`site/vercel.json` sends a Content-Security-Policy with no third-party scripts, plus `nosniff`, a strict referrer policy, and frame-embedding restrictions. WhatsApp and email are normal links, so they do not need a script or a form service.

## Specification 001

The commercial page follows `Documentation/Specifications/Specification-001/UI-UX-Improvement.md`, with these limits until the business approves the missing facts:

- Quote requests go to the approved WhatsApp number. Email is the alternative. There is no order confirmation on the page.
- The catalogue, photography of products, prices, handling, and delivery terms stay marked as pending.
- The hero uses the white cow-and-halo SVG on burgundy. The large PNG remains in `site/assets/brand/` and is not the image the page loads.
- No analytics script is loaded. Count qualified enquiries from the WhatsApp and email record until a privacy review approves a tool.
- Legacy addresses `#proceso`, `#proposito`, `#nosotros`, `#servimos`, and `#ubicacion` still scroll to a section.

Local check after a visual change: open http://localhost:8080 at desktop width and at about 390px. Confirm the quote link, the product note, the menu, and a legacy anchor such as `#servimos`. Repeat with JavaScript disabled and confirm the navigation and contact links remain on the page.

## Brand

The preferred identity is Craft Halo (Concept B.2).

| Token | Hex | Use |
|---|---|---|
| Burgundy | `#8B1E2D` | Primary color and theme color |
| Gold | `#F2B123` | Halo and accents, not small text on cream or white |
| Cream | `#F9F1E3` | Page background |
| Dark brown | `#4A2C20` | Body text |

Headings use Georgia. Body text uses Segoe UI and Arial. Merriweather and Montserrat are the proposed brand fonts, and they are not loaded because their licenses are not confirmed.

The header uses `site/assets/brand/san-carnes-icon.svg` on the cream bar. The hero uses the white icon on burgundy. Archived concepts in `Documentation/Branding/04_Archive/` and the Facebook artwork are references, not site assets.

Tokens are still provisional. Details are in `Documentation/Branding/03_Colour_and_Design_Tokens/USAGE.md`.

## Publication

Host `site/` on static HTTPS. Set security headers at the host, including a Content-Security-Policy that fits a page with no third-party scripts.

Production publication needs IT Director review, Specialist 003 branding approval, and General Director authorization.

Agents changing this repository should follow `AGENTS.md`.
