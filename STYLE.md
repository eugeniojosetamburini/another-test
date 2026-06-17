# Style Guide — Luxury Travel Concierge

A token-efficient visual system inspired by quiet luxury references: editorial warmth, architectural restraint, and conversion-ready clarity. Built for desktop booking experiences targeting HNW travelers (35–60).

**Design north star:** Soho House · Net-a-Porter · Aesop — not marketplace pink, not ornamental gold.

---

## 1. Design Principles

These rules govern every token and component decision.

| Principle | Application |
|-----------|-------------|
| **60-30-10** | Warm neutrals dominate (~60%), surfaces and imagery (~30%), accent and CTA (~10%) |
| **8pt grid** | All spacing uses the scale below — no arbitrary values |
| **Internal ≤ external** | Padding inside a card never exceeds gap between cards |
| **One hero per view** | One dominant focal element; everything else supports it |
| **Typography does the work** | Serif for emotion, sans for function — max 2 families |
| **No pure black/white** | Use charcoal and bone — `#1A1A1A` and `#F5F5F0` |
| **Recognition over recall** | Labels, prices, and CTAs always visible — never placeholder-only |
| **Momentum** | Primary action stays reachable (sticky widget, pill CTA) |

---

## 2. Color Tokens

### 2.1 Core Palette

```css
:root {
  /* Surfaces — warm, never clinical */
  --color-canvas:        #F2F0EB;   /* primary page background (bone) */
  --color-surface:       #F9F8F6;   /* elevated cards, modals */
  --color-surface-muted: #EBE8E2;   /* secondary panels, inputs */
  --color-surface-taupe: #D2C4B8;   /* editorial sections, hero bands */
  --color-surface-dark:  #1A1A1A;   /* inverted sections, footer */

  /* Text */
  --color-text-primary:   #1A1A1A;  /* headings, body on light */
  --color-text-secondary: #525252;  /* supporting copy, metadata */
  --color-text-tertiary:  #737373;  /* labels, captions, placeholders */
  --color-text-inverse:   #F5F5F0;  /* text on dark surfaces */
  --color-text-on-image:  #FFFFFF;  /* overlays on photography */

  /* Accent — use sparingly (~10%) */
  --color-accent:         #FF9D42;  /* warm amber — heat, highlight, focus ring alt */
  --color-accent-muted:   #E8A86B;  /* softer amber for hover states */

  /* Borders & dividers */
  --color-border:         rgba(26, 26, 26, 0.12);
  --color-border-strong:  rgba(26, 26, 26, 0.24);
  --color-border-inverse: rgba(245, 245, 240, 0.16);

  /* Semantic */
  --color-success:        #3D6B4F;
  --color-error:          #9B3D3D;
  --color-focus:          #1A1A1A;
}
```

### 2.2 Usage Rules

| Token | Use for | Avoid |
|-------|---------|-------|
| `--color-canvas` | Page background, breathing room | Large text blocks without contrast |
| `--color-surface` | Cards, booking widget, floating panels | Full-page backgrounds (too flat) |
| `--color-surface-dark` | Footer, trust strips, photo-backed sections | Entire page (heavy) |
| `--color-accent` | Selected date range, subtle highlights, icon accents | Primary buttons, large fills |
| `--color-text-primary` | All body and headings on light | Long passages on dark photos without overlay |

### 2.3 Photography Tone

Imagery supplies the only saturated color. Prefer:

- Warm natural light (golden hour, amber interior glow)
- Architectural framing — stone, wood, linen, water
- Shallow depth of field for hero shots
- B&W acceptable for gallery grids (Aloha / FORMA pattern)

---

## 3. Typography

### 3.1 Font Families

```css
:root {
  --font-display: "Cormorant Garamond", "Georgia", serif;
  --font-ui:      "Inter", "Helvetica Neue", sans-serif;
}
```

| Role | Family | Weight | Notes |
|------|--------|--------|-------|
| **Display** | `--font-display` | 400, 400 italic, 500 | Hero headlines, property name, section titles |
| **UI / Body** | `--font-ui` | 400, 500, 600 | Navigation, forms, buttons, body copy |
| **Labels** | `--font-ui` | 500 | Uppercase, tracked — see §3.3 |

**Italic emphasis:** Use display italic on one word per headline (*"Introducing a new class of stay"*) — never entire paragraphs.

### 3.2 Type Scale — Major Third (1.250)

Base: `16px`. Maximum 6 sizes in product UI.

```css
:root {
  --text-xs:   0.64rem;   /* 10px — legal, micro-labels */
  --text-sm:   0.8rem;    /* 13px — captions, helper text */
  --text-base: 1rem;      /* 16px — body */
  --text-lg:   1.25rem;   /* 20px — lead paragraphs */
  --text-xl:   1.563rem;  /* 25px — section headings */
  --text-2xl:  1.953rem;  /* 31px — page headings */
  --text-3xl:  2.441rem;  /* 39px — hero subheads */
  --text-4xl:  3.052rem;  /* 49px — hero display */
  --text-5xl:  3.815rem;  /* 61px — editorial hero only */
}
```

### 3.3 Line Height & Tracking

```css
:root {
  --leading-tight:   1.15;   /* display headings */
  --leading-snug:    1.35;   /* subheadings */
  --leading-normal:  1.55;   /* body */
  --leading-relaxed: 1.65;   /* long editorial copy */

  --tracking-tight:  -0.02em; /* display ≥ text-3xl */
  --tracking-normal:  0;
  --tracking-wide:    0.08em; /* UI labels, nav caps */
  --tracking-wider:   0.12em; /* eyebrow labels only */
}
```

### 3.4 Text Styles (Composable Utilities)

| Style | Size | Font | Transform | Tracking | Use |
|-------|------|------|-----------|----------|-----|
| **Display Hero** | `--text-4xl`–`5xl` | Display | none | `--tracking-tight` | Property name, hero |
| **Section Title** | `--text-2xl` | Display | none | `--tracking-tight` | Amenities, reviews |
| **Eyebrow** | `--text-xs` | UI | uppercase | `--tracking-wider` | "Amenities", "Location" |
| **Nav Link** | `--text-sm` | UI | uppercase | `--tracking-wide` | Header navigation |
| **Body** | `--text-base` | UI | none | `--tracking-normal` | Descriptions |
| **Meta** | `--text-sm` | UI | none | `--tracking-normal` | Dates, guest count, price detail |
| **Price** | `--text-xl` | Display or UI | none | `--tracking-tight` | Nightly rate, total |

---

## 4. Spacing

8pt grid. Section rhythm favors generosity — luxury uses space to signal importance.

```css
:root {
  --space-0:  0;
  --space-1:  4px;    /* icon gaps, label-to-input */
  --space-2:  8px;    /* tight internal */
  --space-3:  12px;
  --space-4:  16px;   /* default component padding */
  --space-5:  20px;
  --space-6:  24px;   /* card padding, form field gap */
  --space-7:  32px;   /* component external gap */
  --space-8:  40px;
  --space-9:  48px;   /* subsection break */
  --space-10: 64px;   /* section padding (vertical) */
  --space-11: 80px;   /* major section break */
  --space-12: 96px;   /* hero vertical padding */
  --space-13: 128px;  /* page-level division */
}
```

| Context | Token |
|---------|-------|
| Label → input | `--space-1` (4px) |
| Between form fields | `--space-6` (24px) |
| Card internal padding | `--space-6` (24px) |
| Gap between cards | `--space-7` (32px) |
| Section vertical padding | `--space-10`–`11` (64–80px) |
| Page max-width gutter | `--space-7` (32px) |

---

## 5. Layout

```css
:root {
  --container-sm:  640px;
  --container-md:  960px;
  --container-lg:  1200px;
  --container-xl:  1440px;

  --grid-columns:  12;
  --grid-gutter:   32px;
}
```

### Page Structure (Desktop Booking)

| Zone | Width | Pattern |
|------|-------|---------|
| **Content column** | ~58–65% | Gallery, details, reviews — left-aligned, scannable |
| **Booking widget** | ~35–42% (max 400px) | Sticky right rail |
| **Container** | `--container-lg` (1200px) | Centered with `--grid-gutter` |

**Anchor nav:** Sticky below header — Photos · Amenities · Reviews · Location (uppercase, `--text-sm`, `--tracking-wide`).

---

## 6. Border Radius

One family: soft, organic — never sharp SaaS corners.

```css
:root {
  --radius-sm:   8px;    /* inputs, small chips */
  --radius-md:   16px;   /* thumbnails, inset images */
  --radius-lg:   24px;   /* cards, widget container */
  --radius-xl:   32px;   /* hero cards, feature panels */
  --radius-full: 9999px; /* pill buttons, avatars */
}
```

**Nested rule:** Child radius ≤ parent radius minus padding.

---

## 7. Elevation & Effects

```css
:root {
  --shadow-xs:  0 1px 2px rgba(26, 26, 26, 0.04);
  --shadow-sm:  0 2px 8px rgba(26, 26, 26, 0.06);
  --shadow-md:  0 8px 24px rgba(26, 26, 26, 0.08);
  --shadow-lg:  0 16px 48px rgba(26, 26, 26, 0.10);

  --blur-overlay: 20px;  /* sticky nav, image text overlays */
  --overlay-dark: rgba(26, 26, 26, 0.45);
  --overlay-light: rgba(242, 240, 235, 0.85);
}
```

| Element | Shadow | Notes |
|---------|--------|-------|
| Booking widget | `--shadow-md` | Floats above content |
| Cards at rest | `--shadow-sm` | Lift on hover → `--shadow-md` |
| Modals | `--shadow-lg` | Overlay `--overlay-dark` |
| Sticky nav | none + `--overlay-light` blur | FORMA / Aloha pattern |

**Dark sections:** Depth via lighter surface steps, not shadows.

---

## 8. Components

### 8.1 Buttons

Shared height scale: **40px** (default), **48px** (primary booking CTA).

```css
:root {
  --btn-height:      40px;
  --btn-height-lg:   48px;
  --btn-padding-x:   24px;
  --btn-padding-x-lg: 32px;
}
```

| Variant | Background | Text | Border | Use |
|---------|------------|------|--------|-----|
| **Primary** | `--color-text-primary` | `--color-text-inverse` | none | Reserve / Book |
| **Primary inverse** | `--color-text-inverse` | `--color-text-primary` | none | CTA on dark sections |
| **Ghost** | transparent | `--color-text-primary` | 1px `--color-border-strong` | Secondary actions |
| **Ghost inverse** | transparent | `--color-text-inverse` | 1px `--color-border-inverse` | On photography |
| **Text** | transparent | `--color-text-secondary` | none | Tertiary, "Clear dates" |

- Shape: `--radius-full` (pill)
- One primary button per viewport section
- Label = outcome: **"Reserve stay"** not "Submit"
- Hover: opacity 0.88 or subtle `--shadow-sm` lift
- Focus: 2px outline `--color-focus`, offset 2px
- Min touch target: 44×44px (padding counts)

### 8.2 Booking Widget

The conversion anchor. Airbnb structure, this visual system.

```
┌─────────────────────────────────┐
│  CHECK-IN          CHECKOUT     │  ← meta labels, uppercase
│  Jun 12            Jun 23       │
├─────────────────────────────────┤
│  GUESTS                         │
│  2 guests                       │
├─────────────────────────────────┤
│  €2,400 / night                 │  ← display price
│  €26,400 total · 11 nights      │  ← meta breakdown
├─────────────────────────────────┤
│  [      Reserve stay       ]    │  ← primary, full width
│  You won't be charged yet       │  ← reassurance, text-sm tertiary
└─────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| Background | `--color-surface` |
| Radius | `--radius-lg` |
| Padding | `--space-6` |
| Shadow | `--shadow-md` |
| Position | `sticky; top: 96px` |
| Max width | 400px |

### 8.3 Form Inputs

| Property | Value |
|----------|-------|
| Height | `--btn-height` (40px) — matches buttons |
| Background | `--color-surface-muted` |
| Border | 1px `--color-border` |
| Radius | `--radius-sm` |
| Label | Visible, top-aligned, `--text-sm`, `--color-text-secondary` |
| Focus | border `--color-text-primary`, no glow |

### 8.4 Date Picker (Prototype Interaction)

| State | Style |
|-------|-------|
| Available | default text |
| Selected start/end | filled circle `--color-text-primary`, inverse text |
| In-range | `--color-surface-muted` background |
| Unavailable | `--color-text-tertiary`, strikethrough optional |
| Hover | subtle `--color-surface-taupe` |
| Accent highlight | `--color-accent` at ≤10% opacity for "special" dates only |

Feedback required: night count + total price update on selection (< 100ms perceived).

### 8.5 Navigation

| Property | Value |
|----------|-------|
| Height | 64px |
| Logo | Display serif, centered or left — wordmark only |
| Links | `--text-sm`, uppercase, `--tracking-wide` |
| Background | transparent → `--overlay-light` + blur on scroll |
| Border bottom | 1px `--color-border` on scroll |

### 8.6 Cards & Feature Panels

Inspired by Ancient Ritual / Features split layout:

| Property | Value |
|----------|-------|
| Layout | Text left (40%) · image right (60%) OR stacked on narrow |
| Radius | `--radius-xl` |
| Padding | `--space-10` (64px) internal |
| Eyebrow | `--text-xs` uppercase + thin divider line |
| Title | Display `--text-2xl`, centered or left per section |

### 8.7 Trust & Social Proof

| Element | Style |
|---------|-------|
| Rating | Display numeral + "Verified stay" label — no laurel wreaths |
| Review card | `--color-surface`, `--radius-md`, `--space-6` padding |
| Logo strip (if used) | Monochrome, `--color-text-tertiary`, grayscale 100% |
| Guarantee row | Icon + text under primary CTA, `--text-sm` |

### 8.8 Accordion (Amenities / FAQ)

FORMA pattern — one expanded item at a time.

| State | Style |
|-------|-------|
| Collapsed | `--text-lg` UI medium, bottom border `--color-border` |
| Expanded | + description `--text-base`, optional thumbnail `--radius-md` |
| Indicator | `+` / `−` or chevron, thin stroke, 20px |

---

## 9. Iconography

- Style: thin stroke, 1.5px weight, rounded caps
- Size: 20px inline, 24px standalone
- Color: `--color-text-secondary` default, `--color-text-primary` on hover
- Never decorative — every icon maps to a label (accessibility)

---

## 10. Motion

Motion communicates state — never decorates.

```css
:root {
  --duration-instant: 100ms;
  --duration-fast:    150ms;
  --duration-normal:  250ms;
  --duration-slow:    400ms;

  --ease-out:    cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in:     cubic-bezier(0.7, 0, 0.84, 0);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
}
```

| Interaction | Duration | Easing | Properties |
|-------------|----------|--------|------------|
| Button hover | `--duration-fast` | `--ease-out` | opacity, transform, shadow |
| Accordion expand | `--duration-normal` | `--ease-in-out` | height, opacity |
| Widget price update | `--duration-fast` | `--ease-out` | opacity |
| Modal open | `--duration-normal` | `--ease-out` | opacity, transform |
| Modal close | `--duration-fast` | `--ease-in` | opacity, transform |

**Always:** `prefers-reduced-motion: reduce` → set durations to 0.

**Never animate:** width, height, top, left — use transform and opacity only.

---

## 11. Dark Section Mode

Use for footer, project lists, or cinematic bands — not the full booking page.

```css
.section-dark {
  --color-text-primary:   var(--color-text-inverse);
  --color-text-secondary: rgba(245, 245, 240, 0.72);
  --color-border:         var(--color-border-inverse);
  background: var(--color-surface-dark);
}
```

Invert button variants: primary becomes white fill, charcoal text.

---

## 12. Accessibility (Non-Negotiable)

| Requirement | Standard |
|-------------|----------|
| Body text contrast | ≥ 4.5:1 on `--color-canvas` |
| Large text (≥ 25px) | ≥ 3:1 |
| Focus indicators | Visible on all interactives — never removed |
| Touch targets | ≥ 44×44px |
| Form labels | Visible, associated — no placeholder-only |
| Color meaning | Never color alone — pair with text/icon |
| Motion | Respect `prefers-reduced-motion` |
| Headings | Semantic hierarchy h1 → h4, one h1 per page |

---

## 13. Inspiration Mapping

How each reference informed this system:

| Reference | What we took | What we skipped |
|-----------|--------------|-----------------|
| **Ancient Ritual** | Warm taupe palette, serif italic emphasis, ghost pills, editorial sections | Sauna-specific amber glow as default accent |
| **FORMA Studio** | Dark/light section rhythm, pill CTAs, stat grids, accordion expertise | Architecture firm copy patterns |
| **Architectural app** | Large radii, soft shadows, frosted overlays, card hierarchy | Mobile-only layout density |
| **Aloha** | Split hero, oval/rounded imagery, serif wordmark + caps nav, floating card | Travel-blog content structure |
| **Features panel** | Eyebrow + divider + centered serif, split text/image card | Single-panel-only layouts |

**Conversion layer (not visual):** Booking widget structure, sticky CTA, and date-picker interaction follow proven listing-page UX — styled with these tokens, not marketplace chrome.

---

## 14. Token Quick Reference

Copy-paste root block for implementation:

```css
:root {
  /* Color */
  --color-canvas: #F2F0EB;
  --color-surface: #F9F8F6;
  --color-surface-muted: #EBE8E2;
  --color-surface-taupe: #D2C4B8;
  --color-surface-dark: #1A1A1A;
  --color-text-primary: #1A1A1A;
  --color-text-secondary: #525252;
  --color-text-tertiary: #737373;
  --color-text-inverse: #F5F5F0;
  --color-accent: #FF9D42;
  --color-border: rgba(26, 26, 26, 0.12);
  --color-focus: #1A1A1A;

  /* Type */
  --font-display: "Cormorant Garamond", "Georgia", serif;
  --font-ui: "Inter", "Helvetica Neue", sans-serif;
  --text-base: 1rem;
  --text-sm: 0.8rem;
  --text-xl: 1.563rem;
  --text-2xl: 1.953rem;
  --text-4xl: 3.052rem;

  /* Space */
  --space-4: 16px;
  --space-6: 24px;
  --space-7: 32px;
  --space-10: 64px;
  --space-11: 80px;

  /* Radius */
  --radius-sm: 8px;
  --radius-lg: 24px;
  --radius-xl: 32px;
  --radius-full: 9999px;

  /* Components */
  --btn-height: 40px;
  --btn-height-lg: 48px;
  --shadow-md: 0 8px 24px rgba(26, 26, 26, 0.08);
  --duration-fast: 150ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
}
```

---

## 15. Do / Don't

| Do | Don't |
|----|-------|
| Warm bone backgrounds | Pure white `#FFFFFF` pages |
| Charcoal text and CTAs | Pink/red marketplace buttons |
| Serif headlines + sans UI | Third font or script typefaces |
| Generous section padding | Dense feature grids |
| Pill buttons, one primary per section | Multiple competing CTAs |
| Editorial photography | Stock "luxury" with gold overlays |
| Visible labels on all inputs | Placeholder-only form fields |
| Sticky booking widget | Booking CTA buried below fold |
| Amber accent ≤10% | Gold gradients, ornamental borders |

---

*Version 1.0 — Luxury Travel Concierge · Desktop booking experience*
