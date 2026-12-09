# UI-UX-Improvement

**Project:** San Carnes — corporate website  
**Version:** 2.0 — visual-only revision; supersedes v1.0 in full  
**Status:** Proposed, pending approval  
**Date:** 2026-12-08  
**Website:** https://sancarnes-site.vercel.app/  
**Repository:** https://github.com/Harold2828/SanCarnes  
**Suggested path:** `Documentation/Specifications/UI-UX-Improvement.md`

## 1. Objective

Improve the website's visual polish, perceived professionalism, brand consistency, visual hierarchy, readability, responsive composition and visible interaction states. The result should look like a distinctive, credible food-sector corporate website rather than a generic template, while preserving its existing identity and informational purpose.

Design should communicate care, precision and consistency through typography, alignment, balanced spacing and restrained decoration. These are visual design objectives, not promises of increased sales or experimentally established effects on customer trust.

## 2. Strict scope

### In scope

- CSS colour application, surface treatment, gradients, typography, spacing, alignment, responsive layout, borders, shadows, corner radii and visual hierarchy.
- Visual refinement of the existing header, navigation, hero, brand icon, process, about, purpose, audience, location, back-to-top control and footer.
- Visible hover, active and keyboard focus styles; readable contrast; reduced-motion styling.
- CSS token organization and minimal presentation-only HTML class changes if necessary.

### Out of scope — mandatory

- No product catalogue, prices, quotation requests, new calls to action, contact channels, WhatsApp links, checkout, ordering, delivery information, forms, calculators, testimonials, FAQ, new sections, commercial copy or other content additions.
- No changes to any existing text, language, logo artwork, section order, navigation labels, anchors, destinations, links or business claims.
- No new interaction behaviour, JavaScript logic, analytics, SEO, backend, framework, dependencies, deployment configuration or business process changes.
- No new photography or icon packs required. Retain approved existing brand assets. Do not replace or recolour the logo artwork without separate approval.
- Do not modify the website or repository as part of this specification delivery.

## 3. Baseline and reviewed evidence

Source snapshot from the earlier audit (December 8, 2026):

- [`site/index.html`](https://github.com/Harold2828/SanCarnes/blob/main/site/index.html) — blob `09185b120795555b2c6d48e0ae052abf2d133ac0`.
- [`site/styles/site.css`](https://github.com/Harold2828/SanCarnes/blob/main/site/styles/site.css) — blob `619a1c482d2c6ab880ffea6bd66e235e9ce5729f`.
- [`site/styles/tokens.css`](https://github.com/Harold2828/SanCarnes/blob/main/site/styles/tokens.css) — blob `4dbf59a079fe1325a2d7d68dd188988a5c6238f7`.
- [`site/scripts/site.js`](https://github.com/Harold2828/SanCarnes/blob/main/site/scripts/site.js) — existing active-navigation and back-to-top behaviour; preserve unchanged.

This is a source-based visual specification, not a completed rendered-browser audit. Existing CSS values are verified in the reviewed snapshot; their exact rendered effects, clipping, spacing and contrast with transparency require browser inspection. Confirm the current source and production version before implementation. Preserve the existing semantic HTML, responsive foundations, skip link, heading structure and brand assets.

## 4. Visual direction and design system

### 4.1 Brand palette — immutable base tokens

```css
:root {
  --sc-burgundy: #8B1E2D;
  --sc-gold: #F2B123;
  --sc-cream: #F9F1E3;
  --sc-dark-brown: #4A2C20;
  --sc-white: #FFFFFF;
  --sc-black: #000000;
  --sc-color-text: var(--sc-dark-brown);
  --sc-color-background: var(--sc-cream);
  --sc-color-primary: var(--sc-burgundy);
  --sc-color-accent: var(--sc-gold);
  --sc-font-heading: Georgia, "Times New Roman", serif;
  --sc-font-body: "Segoe UI", Arial, sans-serif;
}
```

| Token | Visual role |
|---|---|
| Burgundy | Primary brand surface, headings and emphasis on light backgrounds |
| Gold | Restrained highlights, decorative rules and selected accents on dark backgrounds |
| Cream | Main warm background and light text on dark backgrounds |
| Dark brown | Primary text and secondary dark surfaces |
| White | Cards, open content surfaces and dark-background contrast |
| Black | Supporting contrast only where necessary |

Do not introduce unrelated colours, heavy gradients, neon effects, excessive gold or indiscriminate shadows. Burgundy should remain the dominant brand colour; cream and white should provide visual breathing room.

### 4.2 Additional presentation tokens

Extend `tokens.css` without replacing the base tokens. The following values are proposed starting points, not fixed pixel-perfect requirements. Adjust after reviewing desktop and mobile screenshots.

```css
:root {
  --sc-surface-card: var(--sc-white);
  --sc-surface-dark: var(--sc-dark-brown);
  --sc-text-on-dark: var(--sc-cream);
  --sc-text-muted: #4A2C20;
  --sc-border-subtle: rgba(74, 44, 32, .14);
  --sc-radius-sm: .5rem;
  --sc-radius-md: .875rem;
  --sc-radius-lg: 1.25rem;
  --sc-shadow-soft: 0 8px 24px rgba(74, 44, 32, .08);
  --sc-space-1: .25rem;
  --sc-space-2: .5rem;
  --sc-space-3: .75rem;
  --sc-space-4: 1rem;
  --sc-space-6: 1.5rem;
  --sc-space-8: 2rem;
  --sc-space-12: 3rem;
  --sc-section-space: clamp(3rem, 6vw, 5.5rem);
  --sc-container-max: 72.5rem;
}
```

Use tokens consistently. Component-specific values are acceptable when they serve a documented visual purpose. Avoid duplicate magic numbers and arbitrary variants. Do not change the original hexadecimal brand colours.

### 4.3 Typography

Retain Georgia for headings and Segoe UI/Arial for body text. Use a coherent scale:

| Element | Proposed styling |
|---|---|
| H1 | `clamp(2.25rem, 5vw, 4rem)`; line-height 1.12–1.18 |
| H2 | `clamp(1.75rem, 3.5vw, 2.8rem)`; line-height 1.15–1.25 |
| H3 | `clamp(1.2rem, 2vw, 1.45rem)`; line-height 1.25–1.35 |
| Body | `1rem–1.125rem`; line-height 1.55–1.7 |
| Navigation | Prefer `0.875rem–1rem`; avoid current .72rem mobile text |
| Eyebrows / captions | Prefer `0.75rem–0.875rem`; moderate tracking and adequate contrast |

Use moderate negative heading tracking rather than the existing strong -0.045em H1 value if it crowds letters. Do not force excessively narrow headings (current `14ch` and `18ch` limits); allow natural wrapping appropriate to each column. Aim for comfortable paragraph measures, roughly 45–75 characters on wider screens, without forcing widths on mobile. Keep the same wording and heading levels.

### 4.4 Spacing, surfaces and visual hierarchy

- Align major sections to a common container and grid; retain the existing approximate 1160px maximum width.
- Use responsive gutters (approximately 16px mobile, 24px tablet, 32px desktop).
- Normalize section paddings using the spacing scale and keep consistent distances between headings, paragraphs and cards.
- Establish hierarchy through size, weight, contrast and grouping rather than multiple competing accent treatments.
- Use modest radii and soft shadows; keep an editorial, handcrafted character. Cards in the same family should share a consistent treatment.
- Keep decorative rules subordinate to content. Avoid double borders, oversized gaps and heavy shadows.

## 5. Prioritized visual requirements

P1 = high visual/accessibility priority; P2 = secondary polish. These priorities are design recommendations, not measured defects or conversion estimates.

| ID | Priority | Existing source observation | Required visual correction | Acceptance criterion |
|---|---|---|---|---|
| VIS-01 | P1 | Header navigation wraps; mobile font falls to .72rem; header is sticky. | Refine header spacing, brand alignment, readable navigation and responsive wrapping. Use subtle active-state styling. | All current links visible and readable at narrow widths; no clipped labels or header overlap. |
| VIS-02 | P1 | Hero uses a large headline, tight tracking, narrow max-width and two-column layout with logo icon. | Balance copy and logo, improve heading measure and whitespace, reduce excessive decorative weight. | Existing copy and icon form a coherent composition at desktop and mobile; no stretched asset or clipping. |
| VIS-03 | P1 | Hero primary button and gold secondary text link use different prominence. | Refine existing button contrast, alignment, padding, radii and hover/focus treatment; preserve relative hierarchy. | Both existing actions retain labels and hrefs; states are visually distinct and readable. |
| VIS-04 | P1 | Gold focus ring on cream and white focus ring on light surfaces can lack contrast. | Apply contextual, high-contrast focus rings across existing interactive elements. | Keyboard focus remains visible on light and dark surfaces and is not obscured. |
| VIS-05 | P1 | Several text styles use opacity, small uppercase labels and tight leading. | Normalize text contrast, typographic scale, line spacing and letter spacing. | Normal text meets 4.5:1, qualifying large text 3:1; no truncated text at zoom. |
| VIS-06 | P1 | Negative process-band margin, gold border and substantial shadow create an overlapping panel. | Retain the visual transition if it remains balanced; soften elevation, tune overlap and align grid. | No text or card collisions across target viewports; consistent step spacing. |
| VIS-07 | P2 | About section uses split layout and three fact rows with gold top rules. | Improve shared column alignment and fact typography; use restrained separators. | All existing facts remain in place and readable; consistent alignment and spacing. |
| VIS-08 | P1 | Purpose section has dark-brown background, translucent cards and gold accent lines; class name says burgundy. | Preserve actual dark-brown surface, refine card consistency and lighten text contrast where needed. | Three existing cards use consistent padding, alignment and contrast. |
| VIS-09 | P2 | Audience cards use prominent numbered markers and large internal gaps. | Reduce decorative prominence, balance card padding and align bottom benefit text on desktop. | Both cards look related, remain readable and stack naturally on mobile. |
| VIS-10 | P2 | Location area has large padding, split alignment and a gold location badge. | Refine composition and badge proportions; maintain burgundy background and existing wording. | Badge and headings remain readable; no overflow or unnecessary dead space. |
| VIS-11 | P2 | Footer uses reduced-opacity small text. | Improve text legibility, horizontal alignment and responsive spacing while retaining dark-brown background. | Existing footer content visible and readable on all screen sizes. |
| VIS-12 | P1 | Fixed back-to-top control uses gold background and white focus ring. | Refine size, placement and contrast; keep its existing class-driven visibility. | No obstruction of text or existing links; focus and hover clearly visible. |
| VIS-13 | P1 | Fixed scroll-padding values and wrapped sticky header may be mismatched at some widths. | Refine CSS offsets and header composition after measuring actual rendered heights. | Existing anchors and focused elements remain visible, including at enlarged text sizes. |
| VIS-14 | P2 | Multiple hard-coded sizes, gradients, shadows and alpha values. | Centralize repeated styles using semantic presentation tokens. | Base brand tokens unchanged; styles more consistent and maintainable. |

## 6. Section-level implementation guidance

### Header and hero

Keep the existing logo lockup and all five navigation links. Use a compact desktop header with a clear baseline; on narrow screens use a readable wrapping layout, not a new hamburger control. Keep navigation link targets generously padded (44 CSS px preferred where space permits; WCAG 2.2 AA target-size criterion generally requires 24 CSS px or an applicable exception). Keep the active pill or a restrained equivalent; preserve existing JS behaviour.

Retain burgundy as the hero background. Simplify the current gradient into a subtle tonal treatment derived from the existing palette, or use solid burgundy. Keep the white brand asset on the dark surface; preserve its aspect ratio and use balanced optical sizing instead of stretching it. Reduce excessive empty space and align the icon with the copy. On mobile, prioritize the existing headline, supporting paragraph and buttons; keep the logo visually subordinate to the content. Preserve the existing image, captions, and links.

### Process, about and purpose

Use the existing three-step sequence and numbers. Align titles and paragraphs consistently; use three columns where space allows and natural stacking on narrow screens. Retain the cream-to-white visual transition and use a soft shadow or subtle border rather than exaggerated elevation. About section: align its heading with the explanatory column, and make fact separators consistent. Purpose section: use dark brown as a deliberate contrasting surface, with consistent card backgrounds and gold accent rules. Use cream text with sufficient contrast.

### Audience, location and footer

Maintain both existing audience cards. Equal-height cards are suitable on desktop when content fits naturally; do not use fixed heights that clip text. On mobile stack them with consistent spacing. Keep the location block burgundy, and the gold badge with dark-brown text. Reduce overly large whitespace where appropriate. Maintain a dark-brown footer, with cream text and restrained gold brand emphasis. Do not add content or controls.

## 7. Contrast and visible states

The following ratios were independently calculated using the WCAG relative-luminance formula for the exact supplied solid colours. Alpha blending and gradients must be tested in rendered context.

| Foreground | Background | Ratio | AA normal text |
|---|---|---:|---|
| Dark brown | Cream | 11.19:1 | Pass |
| White | Burgundy | 9.05:1 | Pass |
| Burgundy | Cream | 8.06:1 | Pass |
| Dark brown | Gold | 6.63:1 | Pass |
| Gold | Burgundy | 4.78:1 | Pass (verify gradients) |
| White | Dark brown | 12.56:1 | Pass |
| Gold | White | 1.89:1 | Fail |
| Gold | Cream | 1.69:1 | Fail |

Do not use gold text on white/cream. Decorative gold accents can remain where not relied upon to communicate information. Prefer solid contrast-safe text instead of relying on low-opacity small text. Relevant WCAG criteria: 1.4.3 (contrast), 1.4.11 (non-text contrast), 2.4.7 (focus visible), 2.4.11 (focus not obscured, minimum), and 2.5.8 (target size, minimum).

Example implementation (adapt selectors to the current stylesheet, verify against actual backgrounds):

```css
:where(a, button):focus-visible {
  outline: 3px solid var(--sc-burgundy);
  outline-offset: 3px;
}
.hero :where(a, button):focus-visible,
.section-burgundy :where(a, button):focus-visible,
.location-section :where(a, button):focus-visible,
.site-footer :where(a, button):focus-visible {
  outline-color: var(--sc-cream);
}
.back-to-top:focus-visible {
  outline: 2px solid var(--sc-dark-brown);
  outline-offset: 3px;
  box-shadow: 0 0 0 7px var(--sc-white);
}
.back-to-top:not(.is-visible) { visibility: hidden; }
.back-to-top.is-visible { visibility: visible; }
```

Replace existing conflicting component-specific focus declarations rather than appending competing rules. Preserve existing reduced-motion handling; avoid new decorative animations. Ensure hover styles are supplementary, not the only way to identify links or focus.

## 8. Responsive visual QA and acceptance criteria

Before editing, capture baseline desktop/mobile screenshots. After editing, compare screenshots of the same sections and viewports, including 320, 375, 390, 768, 1024 and 1440 CSS px widths. Include real mobile Safari and Chrome where available; test desktop Chromium and Firefox.

- [ ] All six base colour values and both font families remain unchanged.
- [ ] Logo artwork, copy, section order, existing CTA labels, anchors and link destinations remain unchanged.
- [ ] No new sections, product data, functionality, scripts, external dependencies or business content.
- [ ] Header is legible and does not obscure anchor targets; existing navigation still works.
- [ ] No unintended horizontal scrolling, overlapping content, clipped letters, distorted images or fixed-height clipping at the listed viewports.
- [ ] Text remains usable at 200% zoom and at 320 CSS px reflow width; no loss of content when WCAG text spacing overrides are applied.
- [ ] All normal and large text meet applicable AA contrast thresholds; verify gradients, opacity, hover and active states.
- [ ] Visible keyboard focus on every existing link/control; verify no focus obscuration by sticky header or back-to-top button.
- [ ] Related cards use consistent typography, borders, radii and spacing; visual hierarchy remains clear.
- [ ] Reduced-motion preference remains respected.
- [ ] Existing JavaScript, anchors and interactions exhibit no regressions.
- [ ] Stakeholder approves before/after screenshots against Craft Halo B.2 identity.

Use browser developer tools and accessibility contrast checking tools to verify these criteria. Automated tests alone cannot establish visual quality or complete accessibility compliance.

## 9. Implementation sequence and deliverables

1. Capture baseline screenshots and confirm source/deployment parity.
2. Extend presentation tokens in `site/styles/tokens.css`.
3. Normalize typography, responsive containers, spacing and component surfaces in `site/styles/site.css`.
4. Refine header, hero and process first; then about, purpose, audience, location, footer and floating control.
5. Validate responsive layout, contrast, visual states and no behavioural changes.
6. Provide before/after screenshots, concise CSS change summary and QA checklist for review. Follow existing project approval requirements before deployment.

Expected files: `site/styles/tokens.css`, `site/styles/site.css`. `site/index.html` may change only if a presentation class is unavoidable; retain all existing content and semantic structure. No changes to `site/scripts/site.js` or unrelated files. Do not introduce a CSS framework.

## 10. References

- **[Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)** — Level 3 (W3C official standard) — 2023, updated recommendation 2024 — contrast, reflow, focus, target size and text spacing requirements.
- **[10 Usability Heuristics for User Interface Design](https://www.nngroup.com/articles/ten-usability-heuristics/)** — Level 4 (professional guidance) — 1994, subsequently updated — consistency, visual simplicity and recognition. General guidance, not evidence of a specific revenue uplift for San Carnes.
- Project source references listed in section 3 establish the inspected baseline; they are not independent scientific evidence.

**Definition of done:** The same San Carnes website, with the same content and functionality, presented through a more coherent, accessible and professionally polished visual system.
