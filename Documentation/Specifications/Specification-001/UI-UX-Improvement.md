# UI-UX-Improvement

**Project:** San Carnes corporate website  
**Document type:** Product, UX and technical implementation specification (SPEC)  
**Version:** 1.0 — proposed, pending approval  
**Audit date:** 2026-12-08  
**Production:** https://sancarnes-site.vercel.app/  
**Repository:** https://github.com/Harold2828/SanCarnes  
**Suggested repository location:** `Documentation/Specifications/UI-UX-Improvement.md`  
**Language:** English specification; Colombian Spanish (`es-CO`) customer-facing content.

## 1. Executive summary

Transform the existing informational landing page into a credible, accessible B2B lead-generation website for street-food vendors and small food businesses in Bucaramanga and its metropolitan area. Preserve the Craft Halo B.2 brand identity and lightweight static architecture. Make the offer concrete, demonstrate verifiable operational competence, reduce uncertainty and give qualified prospects an obvious, low-friction way to enquire about products, prices and supply.

The primary conversion is a qualified commercial enquiry, not a click, page view or completed online purchase. The website must never imply that an order is confirmed merely because a visitor opened a messaging application.

**Core principle:** Earn trust through evidence and fulfilment, rather than simulating credibility through visual persuasion. Evidence on e-commerce trust and perceived risk [E1], salesperson listening [E2], product information [E3] and deceptive design [E4] informs the recommendations. Its applicability to local B2B food vendors must be validated through customer research.

## 2. Scope, evidence and constraints

### 2.1 Reviewed material

- Public landing-page content at the production URL [S1].
- Repository default branch `main`: [`site/index.html`](https://github.com/Harold2828/SanCarnes/blob/main/site/index.html) (blob `09185b120795555b2c6d48e0ae052abf2d133ac0`), [`site/styles/site.css`](https://github.com/Harold2828/SanCarnes/blob/main/site/styles/site.css) (`619a1c482d2c6ab880ffea6bd66e235e9ce5729f`), [`site/styles/tokens.css`](https://github.com/Harold2828/SanCarnes/blob/main/site/styles/tokens.css) (`4dbf59a079fe1325a2d7d68dd188988a5c6238f7`), [`site/scripts/site.js`](https://github.com/Harold2828/SanCarnes/blob/main/site/scripts/site.js) (`a40aa5edb76aadd125c077e2e65a97924ec2e870`) and [`README.md`](https://github.com/Harold2828/SanCarnes/blob/main/README.md) [S2].
- User-supplied brand tokens, matching the repository token file.

**Limitations:** This is a content, source-code and heuristic audit, not a rendered-browser visual inspection. No desktop/mobile screenshots, live keyboard interaction, network trace, Lighthouse report, production response headers, actual image bytes, field analytics or customer interviews were obtained. Repository-to-deployment commit parity has not been independently established. Contrast ratios below are calculated for opaque solid colours; gradients, alpha blending and real focus states require browser verification. Do not treat potential risks as reproduced defects.

### 2.2 Constraints and non-goals

- Keep `site/` as the Vercel deployment root. No framework migration, build step, dependencies, e-commerce checkout, payment processing or database required for the initial release.
- Preserve approved logo, palette, heading/body font families, brand concept and existing useful semantic/accessibility foundations.
- No invented products, prices, inventory, customer quotes, performance improvements, regulatory approvals, shelf-life values, delivery commitments or food safety claims.
- Obtain authorization before publication: IT Director review, Specialist 003 branding approval and General Director authorization, as defined in the repository README. Food safety, product and commercial content additionally require approval from responsible business personnel.
- If business is not yet operational, use an explicitly labelled pre-launch enquiry/waitlist only if a real monitored channel exists. Do not represent future capabilities as current services. A public launch with no commercial contact is not acceptable for the conversion objective.
- No live site changes or repository commits are included in this audit.

### 2.3 Priority convention

P0 = commercial or release blocker; P1 = high-value improvement needed for the first commercial release; P2 = subsequent optimization. Priorities represent proposed sequencing, not measured revenue impact. Requirements marked **confirmed** are based on inspected content/source; **risk** requires runtime validation; **new** is an enhancement, not an existing bug.

## 3. Current-state findings

| ID | Priority | Status | Evidence and problem | Required correction |
|---|---|---|---|---|
| UX-01 | P0 | Confirmed | Hero links `#proceso` and `#servimos`; neither creates a lead. No visible contact channel in page or footer. | Introduce real commercial CTA, contact section and working enquiry pathway. |
| UX-02 | P0 | Confirmed | No concrete product listing, SKU, pack size, preparation state or pricing/enquiry by product. | Publish approved product cards and specification details; use explicit availability/quotation status. |
| UX-03 | P1 | Confirmed | H1 uses an abstract metaphor; process, about, purpose and audience repeat similar benefits. | Lead with concrete offer, audience, geographic scope and purchasing benefit; consolidate redundant sections. |
| UX-04 | P1 | Confirmed | `.hero-visual` contains the white brand icon (1254 × 1254 declared) rather than a product image. | Keep brand in header; feature authentic product photography once approved. Optimize image delivery and verify size. |
| UX-05 | P1 | Confirmed | No visible traceability, verified business contact, handling instructions or independent credibility evidence. | Publish approved operational facts, product safety instructions and real proof; never fabricate social proof. |
| UX-06 | P1 | Confirmed | Location describes target market but provides no actual ordering, delivery or collection conditions. | Publish verified coverage, order process, pricing basis, minimum order and relevant conditions. |
| UX-07 | P1 | Risk | Sticky header, wrapped navigation and fixed `scroll-padding-top` values (8.5rem / 5.75rem) can obscure anchors or consume mobile space; nav text drops to .72rem. | Use compact responsive navigation, adaptive offsets and accessible target sizing. Test at narrow widths and enlarged text. |
| UX-08 | P1 | Risk | Gold focus outline on cream; white back-to-top outline may be invisible on white/cream. Header/card borders may be too subtle for controls. | Implement context-aware visible focus and sufficient non-text contrast; validate rendered states. |
| UX-09 | P1 | Confirmed/risk | `.back-to-top` starts visually hidden with opacity/pointer-events only; JS subsequently sets `tabIndex` and `aria-hidden`. No-JS or failed script may leave a hidden keyboard stop. The full hero figure is `aria-hidden`. | Make the hidden state safe before JS; ensure informative imagery/captions are accessible when introduced. Avoid competing floating controls. |
| UX-10 | P1 | Risk | `syncChrome()` runs on scroll and reads section offsets; only scroll events refresh active navigation. | Validate performance and resize/orientation behaviour; use requestAnimationFrame batching or IntersectionObserver where beneficial. |
| UX-11 | P1 | Confirmed | No FAQ, ordering guidance or genuine conversion feedback. | Address objections and clearly explain what happens after enquiries. |
| UX-12 | P1 | New | No analytics instrumentation in inspected HTML/JS. Hosting analytics unknown. | Establish privacy-reviewed measurement and lead reconciliation, not intrusive tracking. |
| UX-13 | P2 | Confirmed | Meta description, title, viewport, theme colour and icons exist; no Open Graph, Twitter card, canonical or structured data in inspected HTML. | Add accurate sharing metadata and canonical once domain is chosen; use verified structured data only. |
| UX-14 | P2 | Confirmed | Hard-coded gradient/RGBA values and inconsistent component-specific heading styles; `.section-burgundy` uses dark brown. | Define semantic tokens and a component scale; rename misleading selectors or document intent. |
| UX-15 | P1 | Risk | Hero PNG actual transfer size unknown, blur/shadows and overlap effects may affect performance. | Profile before optimizing; serve responsive assets and test layout/performance on mobile. |

## 4. Target user experience and information architecture

### 4.1 Personas and jobs to be done (hypotheses)

| Persona | Job to be done | Uncertainty to resolve |
|---|---|---|
| Street-food vendor | Obtain predictable portions and reduce preparation steps while maintaining margins. | Product fit, cost per portion, preparation instructions, minimum order and delivery. |
| Small restaurant / food stall operator | Source reliable inputs that fit its preparation process and storage capacity. | Product consistency, handling, availability, payment terms, supply reliability. |
| First-time prospect / referral | Assess whether the supplier is legitimate and appropriate before contacting it. | Who operates the business, where it serves, actual products, how to contact a person. |

Validate these assumptions through interviews with at least five representative prospective customers in an initial formative round; include low-end mobile devices and different business sizes. The sample is for discovering problems, not estimating population-level conversion rates.

### 4.2 Proposed page hierarchy

1. Compact header: brand, Productos, Cómo comprar, Calidad, Nosotros, Contacto; prominent commercial CTA.
2. Hero: audience + specific product offer + intended benefit + location + primary commercial CTA + secondary catalogue CTA + authentic photography.
3. Concise value proposition: three meaningful benefits with factual support; do not repeat copy elsewhere.
4. Products: approved catalogue with purchase-relevant information and product-specific enquiries.
5. Quality and transparency: verifiable production practices, handling information, contact and documentation where approved.
6. How to order / delivery: actual steps, scope, minimums, timing, charges and terms.
7. About and audience: short human introduction and target business examples, merging current `#nosotros` and `#servimos` content where appropriate.
8. FAQ: objections, storage, preparation, order requirements and commercial terms.
9. Final commercial CTA and contact block; footer with business identity and relevant policy links.

Keep existing fragment URLs (`#proceso`, `#nosotros`, `#proposito`, `#servimos`, `#ubicacion`) functional through retained IDs or intentional anchor aliases; ensure aliases do not create duplicate IDs or hidden focus traps. Add `#productos`, `#calidad`, `#comprar`, `#preguntas`, `#contacto`. Group geographic details with delivery rather than maintaining a large standalone section unless substantive content warrants it.

## 5. Functional and design requirements

### FR-01 — Commercial enquiry (P0; UX-01)

- Use a single consistent primary action, proposed `Solicitar cotización`, in header, hero, product cards (contextual), and final contact block. Secondary `Ver productos` scrolls to catalogue.
- For the first release, prefer a verified business WhatsApp number with an accessible normal anchor and optional approved alternative email/phone link. If not ready, route to a real approved contact/waitlist mechanism instead. Do not publish placeholders, broken links, or unmonitored channels.
- Build WhatsApp URL from an approved international-format digits-only number and URL-encoded Spanish text. Product context may be included; never include private customer details in analytics or generated tracking URLs. Example message: `Hola, San Carnes. Tengo un negocio de alimentos en [municipio] y me gustaría conocer sus productos, precios y condiciones de entrega.` Bracketed placeholder is a sample, not mandatory user input.
- Label any external-app handoff transparently (e.g. `Solicitar cotización por WhatsApp`). Opening in the same tab is acceptable; if using a new tab, disclose where appropriate and use `rel="noopener noreferrer"`.
- Prefer one mobile action surface, not multiple overlapping fixed widgets. Test mobile safe-area insets and keyboard behaviour.

**Acceptance:** Every primary CTA opens the intended contact channel or clearly navigates to contact details. Product-specific links contain the correct approved product identifier/name. Links work with JS disabled. No false confirmation or payment request is displayed. No placeholder contact details reach production.

### FR-02 — Hero and messaging (P0; UX-03/04)

Suggested copy, subject to brand and operations approval:

> **Productos cárnicos preparados y congelados para tu negocio.**  
> Para puestos de comida y pequeños negocios de Bucaramanga y su área metropolitana. Simplifica la preparación de tu servicio con productos pensados para tu operación.  
> **Solicitar cotización** · Ver productos

If availability is not established, adjust wording to `Estamos desarrollando...` and use `Consultar disponibilidad` or an approved pre-launch CTA. Avoid claims such as guaranteed savings or increased sales without measured evidence. Replace the large logo-only image with an actual product photo (approved, representative of the pack/product, without misleading garnishing or portions). An illustrative use-case photo must be identified as such. If no suitable photos exist, retain the logo until authentic assets are available; never present generated images as actual inventory.

**Acceptance:** On a representative 390 × 844 CSS-pixel mobile viewport at default zoom, audience, offer and primary action are visible without scrolling, subject to testing; on 320px and increased text size content remains usable even if scrolling is necessary. H1 is unique and accurately describes the offer. Real photos have descriptive Spanish alt text; decorative visuals have empty alt text. Existing tagline remains available without dominating the hero.

### FR-03 — Product catalogue (P0; UX-02)

Use semantic cards and optional `<details>` or a product detail page if needed. Static HTML is the initial source of truth; only introduce JSON/build tooling when catalogue scale justifies it. Each approved product record should have:

| Field | Required behaviour |
|---|---|
| ID, name and category | Stable identifier and clear customer-facing name. |
| Actual product photo | Show packaging or contents; representative image labelled if necessary. |
| Product state | Distinguish raw, partially prepared and fully cooked; never use ambiguous ready-to-eat language. |
| Net weight / presentation | Actual pack size; portion count or yield only when measured/approved. |
| Ingredients and allergens | Verified content and appropriate instructions for accessing complete information. |
| Storage and handling | Product-specific, quality-approved temperatures, shelf life, thawing and preparation instructions; no generic safety claims. |
| Pricing | Approved COP price per pack and per kg where appropriate; disclose terms or clearly state quotation required. |
| Availability and minimum order | Verified stock/lead time and quantity conditions; no artificial scarcity. |
| Action | Product-specific `Solicitar cotización` or `Consultar disponibilidad`. |

Show categories only when real product count warrants them; avoid filtering/search complexity for a handful of products. A catalogue in development should explicitly say so rather than display invented cards. Review product-page best practices [E3].

**Acceptance:** Approved catalogue matches the operational product register; each card displays name, presentation, preparation state and a working action, with remaining details accessible. Price and unit basis are consistent (`Intl.NumberFormat('es-CO', {style:'currency', currency:'COP', maximumFractionDigits:0})` for whole-peso prices if JS is used). No fabricated SKU, cost or photo. Food handling content is signed off before release.

### FR-04 — Trust, quality and ethical persuasion (P1; UX-05/11)

- Demonstrate competence through approved photographs of actual products/packaging, documented processes and relevant product specifications. Demonstrate integrity by clear pricing and conditions; demonstrate customer orientation by a human contact, relevant FAQ and responsive service.
- Show business identity, service area and verified contact information; publish real commercial registration/certification identifiers only when applicable, authorized and verifiable. Do not add certification badges, star ratings, numbers of customers or partner logos without substantiation.
- Use testimonials only after permission and verification; preserve the speaker's meaning and clearly disclose incentives where applicable. Omit the section until real evidence exists.
- Explain what is genuinely standardized: approved portion weights, product specifications or process controls. Provide safe handling guidance consistent with the actual product. A quality reviewer must approve all food-related statements.
- Avoid countdown timers, fake urgency, inflated comparison prices, default marketing opt-ins and coercive messaging [E4].
- Integrate consultative sales: ask about municipality, type of food business, current preparation needs and approximate volume only when relevant; respond with a relevant offer rather than a generic upsell. Listening research supports this direction [E2].

**Acceptance:** Every credibility claim has an identified evidence owner and review date. No fabricated proof. Test participants can identify who supplies the product, how to enquire and where to find relevant product information.

### FR-05 — Ordering, delivery and FAQ (P1; UX-06/11)

Describe actual stages: enquiry → confirm product, quantity and quote → agree payment/delivery → fulfilment. Clearly separate quote from confirmed order. Display only verified delivery areas, fees, ordering deadlines, minimum order, payment options, lead time, and complaint/return handling (including food safety-related restrictions as approved). If details vary, explain exactly how they are confirmed. Include accessible native `<details><summary>` FAQ entries for how to order, product preparation state, storage/handling, delivery, minimum order, pricing and contact. Do not prescribe a single shelf life across products.

**Acceptance:** A visitor can identify how to obtain a quote and which conditions are known before committing. FAQs are operable via keyboard and without JS. No promises beyond approved operating capabilities.

### FR-06 — Design system and colour accessibility (P1; UX-08/14)

Retain the supplied CSS tokens unmodified in value. Apply semantic aliases so components depend on purpose rather than colour names:

```css
:root {
  --sc-color-surface: var(--sc-white);
  --sc-color-on-primary: var(--sc-cream);
  --sc-color-on-accent: var(--sc-dark-brown);
  --sc-color-action: var(--sc-burgundy);
  --sc-color-action-text: var(--sc-white);
  --sc-color-focus-inner: var(--sc-white);
  --sc-color-focus-outer: var(--sc-dark-brown);
  --sc-space-1: .25rem;
  --sc-space-2: .5rem;
  --sc-space-3: .75rem;
  --sc-space-4: 1rem;
  --sc-space-6: 1.5rem;
  --sc-space-8: 2rem;
  --sc-space-12: 3rem;
  --sc-space-16: 4rem;
  --sc-radius-card: .75rem;
  --sc-radius-control: .5rem;
  --sc-control-min-height: 2.75rem;
}
```

Calculated solid-colour contrast ratios (sRGB relative luminance, WCAG formula [E5]; rounded to two decimals):

| Pair (either foreground/background order) | Ratio | Normal-text AA (4.5:1) |
|---|---:|---|
| Dark brown / cream | 11.19 | Pass |
| Dark brown / white | 12.56 | Pass |
| White / burgundy | 9.05 | Pass |
| Cream / burgundy | 8.06 | Pass |
| Dark brown / gold | 6.63 | Pass |
| Burgundy / gold | 4.78 | Pass, small margin |
| Gold / cream | 1.69 | Fail |
| Gold / white | 1.89 | Fail |
| Dark brown / burgundy | 1.39 | Fail |
| White / cream | 1.12 | Fail |

Use white/cream on burgundy and dark brown on cream/white/gold. Avoid gold text or sole focus indication on light backgrounds. Gold borders may be decorative but cannot be the sole visual cue for a required control boundary on white/cream. Verify 4.5:1 for normal text, 3:1 for large text, and 3:1 for required non-text component/state contrast against adjacent colours. Do not assume a calculated solid-pair result covers gradients or opacity.

Recommended focus implementation, to be validated on all surfaces:

```css
:where(a, button, input, select, textarea, summary):focus-visible {
  outline: 2px solid var(--sc-color-focus-inner);
  outline-offset: 2px;
  box-shadow: 0 0 0 5px var(--sc-color-focus-outer);
}
@media (forced-colors: active) {
  :where(a, button, input, select, textarea, summary):focus-visible {
    outline: 2px solid Highlight;
    box-shadow: none;
  }
}
```

Remove conflicting component focus declarations, ensuring sticky/floating UI does not obscure focus. Use Georgia for headings and Segoe UI/Arial for body; prefer body 16–18px, navigation about 14–16px, readable line-height ~1.5–1.65, responsive heading sizes and text measure approximately 45–75 characters as design targets. Use generous whitespace and consistent section padding, not decorative repetition. Maintain strong action hierarchy: burgundy on light backgrounds, cream on burgundy, gold only for meaningful accent (dark text on gold). Links in body copy should be distinguishable independently of colour. Keep pill shapes where brand-appropriate; avoid excessive shadows, full-bleed dark sections or tiny uppercase copy for essential information.

**Acceptance:** All relevant colour states pass WCAG 2.2 AA contrast testing including hover, focus, selected, text on gradients, and error states. All controls share predictable states. No new unapproved brand colours/fonts. UI remains readable at 200% text zoom and reflows at 320 CSS px.

### FR-07 — Responsive navigation, semantics and progressive enhancement (P1; UX-07/09/10)

- At wide widths show navigation and action; at narrow widths use a compact accessible disclosure if wrapping becomes excessive. Menu button must have a Spanish accessible name, `aria-expanded` and `aria-controls`; close on selection and Escape; avoid focus traps. Default links visible without JS, enhanced collapsed state only when JS initialization succeeds. Do not use ARIA application menu roles for ordinary site navigation.
- Replace hard-coded sticky anchor offsets with a CSS custom property updated to actual header height (ResizeObserver if necessary), with sensible no-JS fallback. Keep headings and focused controls visible. Use `aria-current="location"` for current section links only; commercial external links excluded from section tracking.
- Retain `lang="es-CO"`, skip link, landmarks and heading hierarchy. Ensure skip target receives focus as appropriate; use real lists and buttons where possible. Remove `aria-hidden` from meaningful visual content. Hide decorative glyphs from assistive technology.
- Prefer removing the floating back-to-top if it competes with the contact action. If retained, render with `hidden` initially (and explicit `[hidden]{display:none}` scoped to that element), reveal only when initialized; do not hide it while focused without an appropriate focus strategy. No invisible tab stops. Keep keyboard focus order logical.
- Preserve reduced-motion behaviour and avoid scroll hijacking. Batch scroll work using requestAnimationFrame or IntersectionObserver if measured profiling warrants it. Handle resize, orientation, deep links and short pages. No dependency required.
- WCAG AA target size is at least 24×24 CSS px or permitted exceptions; adopt 44×44 CSS px as a more generous project target for important controls [E5]. Avoid hover-only content.

**Acceptance:** Keyboard and touch users can access all routes and CTAs. No horizontal overflow at 320, 360, 390, 768, 1024 and 1440 CSS px. Browser zoom at 200% and 400% (appropriate viewport/reflow test) does not hide content or actions. No focus obscured by sticky header/CTA. Reduced-motion and JS-disabled cases remain usable; no console errors. Screen reader announces names, state and hierarchy correctly.

### FR-08 — Performance and deployment (P1; UX-15)

- Keep vanilla HTML/CSS/JS and static hosting. Preserve relative paths; deploy only `site/`. Use deferred JS and avoid external libraries/trackers by default.
- Inspect existing assets. Keep SVG for suitable brand icons; serve optimized authentic product photography as WebP/AVIF with fallback where needed and `srcset`/`sizes`, explicit width/height or aspect ratio. Eager-load above-the-fold LCP candidate; consider `fetchpriority="high"` only for the measured likely LCP asset. Lazy-load below-the-fold images. Do not preload every image or lazy-load hero imagery.
- Proposed engineering budgets: initial HTML+CSS+JS compressed ≤100 KiB; hero image transfer ≤200 KiB where visual quality allows; initial critical transfer ≤400 KiB. Document exceptions with profiling. Review `backdrop-filter`, gradients and shadows if they cause measurable slowdown.
- Use HTTPS, appropriate caching/versioning, and inspect actual Vercel headers. Proposed restrictive CSP tailored to required origins, `X-Content-Type-Options: nosniff`, appropriate `Referrer-Policy` and frame-embedding restrictions; validate external contact navigation and any approved analytics integration. No secrets in client assets.
- Maintain the manifest/favicon and verify they resolve. Update README to acknowledge vanilla JS and instructions for local smoke tests.

**Acceptance:** Lighthouse mobile lab baseline and post-change report retained (3 runs, report median, comparable configuration); project target performance ≥90, accessibility ≥95 with manual tests also required. Field target at 75th percentile, mobile and desktop separately: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 [E6]. If insufficient field data, report unknown rather than passing INP based on Lighthouse; use lab TBT as diagnostic only. Zero broken local assets or unintended 4xx/5xx; HTTPS and security headers verified. No regression against baseline without documented justification.

### FR-09 — Search visibility and sharing (P2; UX-13)

- Use concise accurate title and meta description containing offer and service area, retaining `es-CO`. Suggested title: `San Carnes | Productos cárnicos congelados para negocios en Bucaramanga`.
- Add `og:title`, `og:description`, `og:type=website`, `og:url`, `og:image`, `og:locale=es_CO` and suitable sharing-card metadata. Use approved image and absolute public URL. Establish canonical after domain selection; use consistent absolute URLs and avoid duplicate indexing across previews/domains. Consider a custom domain for brand recognition; not a guarantee of trust or ranking.
- Configure robots/sitemap as appropriate to actual canonical site and prevent indexing preview environments. Add Organization or relevant LocalBusiness JSON-LD only if accurate, approved and applicable; never invent address, hours, ratings or product price/availability. No ranking or rich result guarantee.

**Acceptance:** Metadata matches real offer and canonical host, assets fetch successfully, sharing preview verified; no invented structured data or preview indexing where configuration permits. SEO checks do not replace accessibility.

### FR-10 — Measurement and privacy (P1; UX-12)

Define event schema before choosing a tool. Use a privacy-reviewed analytics solution only after approval; alternatively maintain manual aggregate counts and lead log. Do not load tracking solely to satisfy a checklist. Verify current applicable Colombian data protection obligations with the responsible reviewer before collecting personal data; if form is added later, implement purpose disclosure, required authorizations, retention/access controls, server-side validation, spam protection and error/success states. No personal data in event parameters, URLs or third-party analytics. Avoid unnecessary data collection.

| Event | Trigger | Allowed example parameters |
|---|---|---|
| `page_view` | Page displayed (per tool definition) | page path, campaign category if approved |
| `product_view` | Product details opened | approved product ID |
| `quote_click` | Actual CTA activation | placement, product ID if applicable, channel |
| `faq_open` | FAQ expanded | FAQ ID |
| `qualified_lead` | Sales log confirms genuine target-business enquiry | aggregate source category, outcome; kept in approved sales system |
| `first_order` / `repeat_order` | Sales records confirm order | aggregate outcome; no customer IDs in web analytics |

Establish baseline first. Primary KPI: qualified enquiries / eligible sessions (when attribution is reliable). Secondary: CTA click rate, lead-to-order rate, repeat purchase rate, response time, acquisition cost and contribution margin. Deduplicate where feasible; do not equate click with sent message or lead. Define qualification with sales staff. For small traffic volumes, use directional trends and interviews rather than unreliable A/B tests. Predefine hypothesis, denominator, practical effect, sample size, time window and decision rule before controlled experiments. No arbitrary uplift promises.

**Acceptance:** Test events are emitted once per defined action; no phone, email, name, raw message, or other unnecessary PII in payloads. Lead statuses can be reconciled with the approved sales record. Baseline and weekly reporting responsibilities documented; failure of analytics never breaks enquiry links.

### FR-11 — Optional value calculator (P2; deferred)

Implement only after real pack pricing, yield, portion sizes and customer costs are validated. For one package, sellable portions = floor(net edible mass / portion mass); revenue = portions × customer selling price; variable costs = pack price + portions × other per-portion variable cost; contribution = revenue − variable costs. Clearly exclude fixed costs, taxes and unsold stock unless modelled. Validate nonnegative inputs, positive portion weight and division-by-zero; show assumptions and distinguish estimates from guarantees. Never publish default values as San Carnes facts. Prefer simple calculator with keyboard-accessible inputs and live output only if customers find it useful.

## 6. Implementation map

| File | Change |
|---|---|
| `site/index.html` | Reorder sections, preserve existing fragment compatibility; add approved catalogue, quality, ordering/FAQ and contact; accessible CTA links and metadata. |
| `site/styles/tokens.css` | Preserve palette/fonts, add semantic aliases, spacing, radii and focus tokens. |
| `site/styles/site.css` | Responsive header/disclosure, hero and product layouts, consistent section rhythm, CTA and focus states, reflow and reduced-motion handling. |
| `site/scripts/site.js` | Progressive disclosure, safe active navigation/anchor offset, optional contact-context and approved measurement; keep JS small. |
| `site/assets/` | Actual approved photography; store optimized responsive derivatives outside brand originals. |
| `site/site.webmanifest` | Validate name, icons, scope and start URL; change only if required. |
| `site/vercel.json` or approved Vercel configuration | Security headers/cache policy and deployment verification; confirm correct placement for project root. |
| `README.md` | Explain architecture, asset/content approval, local execution and release checklist. |
| `Documentation/Specifications/UI-UX-Improvement.md` | Proposed location of this specification; exclude from deployed directory. |

Keep HTML content independent of JS. Avoid unnecessary abstractions and client-side rendering. Use small named JS functions and shared helpers only where repetition justifies them; no inline event handlers or secrets. Preserve existing code conventions. Commit changes in reviewable increments; deploy a Vercel preview before production authorization.

## 7. Verification matrix / definition of done

| Test | Procedure and expected result |
|---|---|
| T01 — Commercial journey | From homepage and each approved product, activate CTA on desktop and mobile; correct real destination/context; no false confirmation. |
| T02 — Content validation | Compare catalogue, claims, operating details and photos against approved business/product records. No placeholders. |
| T03 — Responsive layout | Test 320/360/390/768/1024/1440px, portrait/landscape, text zoom and reflow; no clipping, overlap or horizontal scrolling. |
| T04 — Navigation | Verify anchors including legacy fragments, sticky offsets, deep links, active state, menu open/close, Escape and resize. |
| T05 — Keyboard | Tab and Shift+Tab, skip link, focus visibility, menu, details and external CTAs; no hidden focus or obscured controls. |
| T06 — Assistive technology | NVDA/Firefox or equivalent desktop plus VoiceOver/Safari or TalkBack/Chrome on mobile; meaningful structure, names and states. |
| T07 — Contrast | Run automated checks plus manual inspection of gradients, alpha text, focus and hover; remediate WCAG AA violations. |
| T08 — Progressive enhancement | JS disabled or failed; essential content, links and contact remain available; no invisible controls. |
| T09 — Performance | Lighthouse comparable runs, mobile slow-network/device simulation, image size and layout-shift checks; record field availability and thresholds. |
| T10 — Deployment | Local `python -m http.server 8080 --directory site`, Vercel preview and authorized production smoke test; valid assets, metadata, HTTPS and headers. |
| T11 — Measurement | Verify event schema, duplicates, privacy, failure tolerance and manual attribution; no PII leakage. |
| T12 — Customer validation | Ask representative users to identify supplier offer, find a relevant product, obtain quote, locate delivery/handling conditions and explain confidence/concerns without coaching. Initial target: at least 4 of 5 complete key tasks unaided; investigate any failure; not a statistical guarantee. |
| T13 — Regression | Chrome, Firefox, Safari and Edge as available; iOS/Android devices, no uncaught console errors, preserved branding and useful legacy anchors. |

**Release gate:** P0 and P1 requirements complete or explicitly waived by responsible approvers with mitigation; no unresolved critical accessibility, safety, privacy or commercial pathway defects; product/contact/quality content verified; test evidence attached; existing repository approval workflow completed. P2 items may be deferred in a documented backlog.

## 8. Delivery sequence and dependencies

| Stage | Work | Exit condition |
|---|---|---|
| 0 — Business readiness | Confirm launch status, catalogue, photos, contact channel, prices/quote policy, coverage, order terms and evidence. | Approved minimum content; unavailable facts explicitly excluded. |
| 1 — Commercial foundation | FR-01/02/03 and page hierarchy. | Prospect can discover real offer and enquire. |
| 2 — Trust and experience | FR-04/05/06/07; performance baseline and fixes in FR-08. | Trust content validated; responsive/accessibility tests pass. |
| 3 — Measurement and launch | FR-10, test matrix, preview review, release authorization. | Conversion measurement or approved manual process active. |
| 4 — Iteration | FR-09, optional FR-11, interviews and measured improvements. | Backlog prioritized using observed evidence. |

No estimated development duration is assumed. Business owners must supply a real contact channel and approved product/operating facts; design must not conceal these dependencies. P0 content and contact may require a deliberately narrower pre-launch release if business readiness is incomplete.

## 9. Vocabulary

- **Friction** — an obstacle that makes an action harder.
- **Substantiation** — evidence supporting a claim.
- **Traceability** — ability to track a product or process through its history.
- **Progressive enhancement** — providing core functionality first and adding enhancements when supported.
- **Reflow** — rearrangement of content to fit a smaller viewport or enlarged text.
- **Qualified lead** — a genuine prospective customer meeting agreed business criteria.
- **Contribution margin** — revenue remaining after variable costs.

## 10. Evidence & sources

### Project evidence (primary audit material, not scientific research)

- [S1] [San Carnes production landing page](https://sancarnes-site.vercel.app/) — reviewed 2026-12-08 — public content and visible link inventory; extracted page, not rendered-browser testing.
- [S2] [San Carnes repository](https://github.com/Harold2828/SanCarnes) — reviewed 2026-12-08 — primary source for architecture, HTML, CSS, JS and deployment policy; file links and blob identifiers in §2.1. Production parity not proven.

### External evidence

- [E1] [Purchasing in the digital age: A meta-analytical perspective on trust, risk, security, and e-WOM in e-commerce](https://doi.org/10.1016/j.heliyon.2024.e29714) — **Level 1** — 2024 — trust and perceived risk in purchasing behaviour; primarily e-commerce rather than local B2B food supply.
- [E2] [Building customer relationships while achieving sales performance results: Is listening the holy grail of sales?](https://doi.org/10.1016/j.jbusres.2019.04.048) — **Level 1** — 2019 — salesperson listening meta-analysis; effects depend on commercial context.
- [E3] [Product Page UX 2026: 10 Pitfalls and Best Practices](https://baymard.com/research-articles/current-state-ecommerce-product-page-ux) — **Level 4** — 2026 — product information and e-commerce usability benchmarks; adapt to quotation-based B2B rather than checkout.
- [E4] [Dark Commercial Patterns](https://www.oecd.org/en/publications/dark-commercial-patterns_44f5e846-en.html) — **Level 3** — 2022 — consumer-protection guidance on deceptive interfaces; not a Colombian legal determination.
- [E5] [Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/) — **Level 3** — 2023, updated 2024 — normative contrast, reflow, keyboard, focus and target-size criteria; conformance requires testing the actual implementation.
- [E6] [Web Vitals](https://web.dev/articles/vitals) — **Level 3** — 2020 onward — Google technical performance definitions and thresholds; field measurements may be unavailable for new or low-traffic sites.

---
**Implementation instruction:** Use this document as a proposed acceptance contract. Resolve business-dependent facts before publication; implement the smallest maintainable changes that satisfy the requirements, document deviations, and supply test evidence. Do not replace the existing brand or introduce an application framework merely to implement a static commercial landing page.
