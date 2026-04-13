# Design System: Terra Ceramics
**Project ID:** 4808370907515980529

---

## 1. Visual Theme & Atmosphere

Terra Ceramics is an artisan ceramics brand whose digital presence mirrors the physicality of the studio. Every design decision reinforces the tactile, handcrafted nature of the work: warm earthy tones evoke fired clay; generous whitespace gives each piece room to breathe; dramatic serif headlines echo the confidence of a maker who knows their craft.

**Mood keywords:** Artisan · Earthy · Warm · Intentional · Minimal-luxe · Handcrafted · Studio-fresh  
**Aesthetic philosophy:** The design is NOT rustic or folksy — it is *refined artisan*. Clean grids, disciplined typography, and controlled asymmetry (staggered card offsets, offset geometric accents) give it a gallery-quality sensibility. The grain texture overlay adds tactile depth without visual noise.

**Atmosphere mechanics observed in HTML:**
- `grain-texture` CSS class applied as a `multiply` blend mode overlay at `opacity-20` over the hero gradient — creates a screen-printed, analog feel
- Directional offset box shadows (`15px 15px 30px rgba(196,98,45,0.15)`) echo the single-light-source of a studio environment
- Card stagger via `.stagger-1` (mt-0), `.stagger-2` (mt-16 / 4rem), `.stagger-3` (mt-8 / 2rem) — deliberate rhythm, not uniformity
- Geometric accent square: `32×32px` moss green `bg-[#2D6B5E]/20` at `-bottom-8 -left-8`, behind the hero image — creates depth without ornamentation

---

## 2. Color Palette & Roles

| Role | Name | Hex | Tailwind Equiv | Usage |
|------|------|-----|----------------|-------|
| Primary / Brand | Deep Terracotta | `#C4622D` | `text-orange-700` approx | Logo, active nav links, price text, section headings, border accents, CTA hover states |
| Secondary / Warmth | Sandy Warmth | `#E8A87C` | `text-orange-300` approx | Badge background, hero gradient end, logo in dark mode, warm highlights |
| Tertiary / CTA | Forest Moss | `#2D6B5E` | `text-emerald-800` approx | Primary action buttons (Add to Cart, Shop Collection), product badges, social links, newsletter CTA |
| CTA Hover (Moss Dark) | Deep Moss | `#1f4a41` / `#23564b` | — | Hover state on all moss-green buttons (both values observed; `#23564b` on product page, `#1f4a41` on hero) |
| Background | Warm Parchment | `#FAF7F2` | `bg-stone-50` approx | Page background, nav background, footer, card surfaces |
| Text Primary | Charcoal Stone | `#1c1917` | `text-stone-950` | Body copy on product page (set in `body { color: #1c1917 }`) |
| Text Dark | Deep Stone | `#292524` approx | `text-stone-800` | Section headings, card titles (`text-stone-900` class = `#1c1917`, `text-stone-800` = `#292524`) |
| Text Secondary | Warm Gray | `stone-600` | `#57534e` | Descriptive copy, nav links (inactive), card subtext |
| Text Muted | Pale Stone | `stone-500` | `#78716c` | Footer links, captions, metadata |
| Text Ultra-Muted | Faint Stone | `stone-400` | `#a8a29e` | Table labels (`text-[10px]` uppercase), breadcrumb dividers, fine print |
| Border / Divider | Soft Stone | `stone-200` | `#e7e5e4` | Nav border (product page), footer border-t, table row dividers |
| Border Warm | Terracotta Ghost | `rgba(196,98,45,0.10)` | — | Nav bottom border on hero page (`border-[#C4622D]/10`) |
| Border Footer | Terracotta Subtle | `rgba(196,98,45,0.20)` | — | Footer top border on hero page (`border-[#C4622D]/20`) |
| Image Placeholder | Pale Stone | `stone-100` | `#f5f5f4` | Image loading backgrounds, gallery thumbnails |
| Hero Gradient Start | Deep Terracotta | `#C4622D` | — | Hero `bg-gradient-to-br` from value |
| Hero Gradient End | Sandy Warmth | `#E8A87C` | — | Hero `bg-gradient-to-br` to value |
| Overlay on Hero Image | Terracotta Warm | `rgba(196,98,45,0.4)` | — | Hero image drop shadow: `shadow-[20px_20px_60px_rgba(196,98,45,0.4)]` |

### Dark Mode Overrides (defined but minimal in these pages)
- Background: `stone-950`
- Nav/Footer bg: `stone-950`
- Logo: `#E8A87C` (sandy warmth replaces terracotta)
- Nav links: `stone-400`
- Social/CTA: `emerald-500`

---

## 3. Typography Rules

### Headline Font: EB Garamond
Loaded weights: `400, 500, 600, 700` (hero) + `400 italic, 700` (product)  
Class: `font-headline` → `font-family: "Eb Garamond", serif`

**Character:** Large, dramatic, wide letter-spacing. Used for all product names, section titles, hero H1, and notably for *italic pull-quotes* on the product page. This font does the heavy lifting of brand personality.

**Rules:**
- Always paired with `tracking-widest` (0.1em) or `tracking-wider` (0.05em) — never tight-tracked
- Hero H1 uses `leading-tight` — dramatic stacking of short lines
- Italic variant used for atmospheric quotes: `font-headline italic`
- Logo rendered in `font-headline uppercase tracking-[0.2em]` at `text-2xl` / `font-bold`
- Section headers always `uppercase`

### Body Font: Manrope
Loaded weights: `300, 400, 500, 600, 700, 800`  
Classes: `font-body` and `font-label` → both `font-family: "Manrope", sans-serif`  
Applied on `<body>` element via `font-body antialiased`

**Character:** Airy, geometric sans-serif. Used for all UI chrome, buttons, prices, nav, table data, and descriptive paragraphs.

**Rules:**
- Body paragraphs always `leading-[1.8]` — this is a hard rule, not optional
- `antialiased` on `<body>` — always
- Button text: `font-bold uppercase tracking-widest` (Manrope at `font-bold`)
- Nav links: `tracking-widest uppercase text-sm font-semibold` (active) or plain `tracking-widest` (inactive)
- Breadcrumbs: `text-xs uppercase tracking-widest`
- Table metadata labels: `text-[10px] font-semibold uppercase tracking-wide text-stone-400`
- Fine print / copyright: `text-[10px] uppercase tracking-widest text-stone-400`

### Typography Scale (extracted from HTML)

| Level | Element | Size | Weight | Line Height | Letter Spacing | Font | Usage |
|-------|---------|------|--------|-------------|----------------|------|-------|
| Display / Hero H1 | `h1` | `text-6xl` (3.75rem) / `text-8xl` (6rem) md | Bold (`font-headline`) | `leading-tight` (1.25) | `tracking-widest` (0.1em) | EB Garamond | Hero headline |
| Product Title | `h1` | `text-5xl` (3rem) / `text-6xl` (3.75rem) md | 400 default (`font-headline`) | `leading-tight` | `tracking-wider` (0.05em) | EB Garamond | Product page H1 |
| Section Heading | `h2` | `text-5xl` (3rem) | 400 (`font-headline`) | default | `tracking-widest` | EB Garamond | "Curated Essentials" |
| Sub-section / Related | `h2`/`h3` | `text-3xl` (1.875rem) / `text-2xl` (1.5rem) | 400 | default | `tracking-widest` | EB Garamond | "About This Piece", "You May Also Like" |
| Card Title | `h3`/`h4` | `text-3xl` (hero cards) / `text-xl` (related cards) | 400 | default | `tracking-wide` | EB Garamond | Product card names |
| Quote / Pull | `p.italic` | `text-2xl` (1.5rem) | 400 italic | `leading-relaxed` (1.625) | default | EB Garamond italic | Artist quote |
| Price | `span`/`div` | `text-3xl` (1.875rem) / `text-xl` | `font-bold` | default | default | Manrope | Price display |
| Body Copy | `p` | `text-xl` (1.25rem) / `text-lg` (1.125rem) | `font-light` (300) or 400 | `leading-[1.8]` | default | Manrope | Descriptive paragraphs |
| Nav Links | `a` | `text-sm` (0.875rem) | `font-semibold` (active) | default | `tracking-widest` | Manrope | Navigation |
| Button Label | `button` | default (0.875rem) | `font-bold` | default | `tracking-widest` | Manrope | All CTAs |
| Badge / Tag | `span` | `text-sm` / `text-[10px]` | `font-bold` / `font-semibold` | default | `tracking-[0.2em]` / `tracking-wider` | Manrope | "One of a Kind", "New Spring Collection →" |
| Table Label | `td` | `text-[10px]` | `font-semibold` | default | `tracking-wide` | Manrope | Spec table keys |
| Footer Fine Print | `div` | `text-[10px]` | 400 | default | `tracking-widest` | Manrope | Copyright |
| Breadcrumb | `nav a` | `text-xs` (0.75rem) | 400 | default | `tracking-widest` | Manrope | Breadcrumb trail |

---

## 4. Component Stylings

### Buttons

#### Primary CTA — Forest Moss (Add to Cart / Shop Collection)
```
bg-[#2D6B5E] text-white
py-5 px-8 (or py-4 for card variant)
w-full (in cards/product) 
font-bold uppercase tracking-widest
rounded-none (explicitly no radius — sharp edges, artisan edge)
hover:bg-[#23564b] (or hover:bg-[#1f4a41])
transition-all active:scale-[0.98] (or active:scale-95)
```
**Critical:** `rounded-none` — the sharp square edge is intentional and brand-defining. Do not add border-radius to primary buttons.

#### Secondary / Outline — Terracotta Border
```
border border-terracotta (border-[#C4622D])
text-terracotta (text-[#C4622D])
py-5 px-8
font-bold uppercase tracking-widest
rounded-none
hover:bg-terracotta hover:text-white
transition-all
```
Used for: "Save to Wishlist", secondary actions

#### Ghost / Hero — White Border
```
border-2 border-white text-white
px-10 py-5 rounded-none
font-bold tracking-widest uppercase
hover:bg-white/10 transition-all active:scale-95
```
Used on: Hero section overlay, on colored backgrounds only

#### Text Link / Underline
```
text-[#C4622D] font-bold tracking-widest uppercase
border-b-2 border-[#C4622D] pb-1
hover:opacity-70 transition-opacity
```
Used for: "View All Pieces", "Shop" active nav link

#### Badge / Pill
```
inline-block bg-[#E8A87C] text-[#C4622D] (warm variant — hero)
OR bg-[#2D6B5E] text-white (moss variant — product badge)
px-6 py-2 (hero) / px-3 py-1 (product)
rounded-full font-semibold tracking-wider text-sm
```

### Navigation

#### Hero Page Nav
```html
<nav class="fixed top-0 w-full z-50 
            bg-[#FAF7F2]/80 backdrop-blur-md 
            border-b border-[#C4622D]/10">
  <!-- Inner: px-8 py-6 max-w-screen-2xl mx-auto flex justify-between items-center -->
```
- **Sticky:** `fixed top-0 z-50`
- **Background:** `#FAF7F2` at 80% opacity with `backdrop-blur-md` — frosted parchment effect
- **Border:** `border-[#C4622D]/10` — whisper-thin terracotta line
- **Logo:** `text-2xl font-bold tracking-[0.2em] text-[#C4622D] uppercase font-headline` — "Terra" only
- **Active link:** `text-[#C4622D] border-b-2 border-[#C4622D] pb-1 font-semibold tracking-widest uppercase text-sm`
- **Inactive link:** `text-stone-600 hover:text-[#C4622D] transition-colors tracking-widest uppercase text-sm`
- **Icons:** Material Symbols Outlined, `text-stone-600`, `hover:opacity-80 active:scale-95`
- **Padding:** `px-8 py-6` (generous vertical padding — nav feels airy)
- **Max-width:** `max-w-screen-2xl mx-auto`

#### Product Page Nav
```html
<header class="fixed top-0 w-full z-50 
               bg-[#FAF7F2] border-b border-stone-200 shadow-sm">
  <!-- Inner: px-8 py-4 max-w-screen-2xl mx-auto -->
```
- Same structure but **solid background** (no blur), `border-stone-200`, `shadow-sm`
- Logo shows full "Terra Ceramics" text, `tracking-tighter` (tighter than hero page)
- Active link style uses `text-orange-800 border-b-2 border-orange-800` (Tailwind orange-800 ≈ `#C4622D`)
- Icons: `text-orange-700` + person icon added alongside bag
- **Padding:** `px-8 py-4` (slightly tighter than hero)

**Rule:** Nav padding adjusts by context — `py-6` for immersive pages, `py-4` for content pages.

### Cards (Product Cards — Featured Grid)

#### Hero Page Cards (large format)
```
group (for hover state propagation)
Image container:
  relative mb-8
  shadow-[15px_15px_30px_rgba(196,98,45,0.15)]
  overflow-hidden bg-stone-100
  transition-transform duration-500
  group-hover:-translate-y-2  ← lift on hover
Image:
  w-full h-[500px] object-cover
  transition-transform duration-700
  group-hover:scale-110  ← zoom-in effect
Overlay (subtle):
  absolute inset-0
  bg-black/0 group-hover:bg-black/5
  transition-colors duration-500
Title row: flex justify-between items-start mb-4
  h3: font-headline text-3xl text-stone-900 tracking-wide
  Price: font-body text-xl text-[#C4622D] font-semibold
Button: w-full bg-[#2D6B5E] text-white py-4 ...
```
**Shadow:** `15px_15px_30px` — offset directional, warm terracotta tint. No centered glow.  
**Roundness:** `overflow-hidden` but no `rounded-*` on card container — **sharp corners**.

#### Product Page Related Cards (compact format)
```
group
Image container:
  aspect-[3/4] bg-stone-100 overflow-hidden
  shadow-[12px_12px_0px_0px_rgba(196,98,45,0.1)]
  group-hover:shadow-[16px_16px_0px_0px_rgba(196,98,45,0.15)]
  transition-all mb-6
Image:
  w-full h-full object-cover
  group-hover:scale-105 transition-transform duration-700
h4: font-headline text-xl text-stone-900 tracking-wide
Price: text-terracotta font-bold mt-1
```
**Shadow variant:** `0px_0px_0px` spread — the offset shadow creates a **hard drop shadow** / sticker effect. This is the more editorial variant.

### Hero Section

```html
<section class="relative min-h-screen flex items-center overflow-hidden
                bg-gradient-to-br from-[#C4622D] to-[#E8A87C]">
  <!-- Grain overlay -->
  <div class="absolute inset-0 grain-texture opacity-20 pointer-events-none"></div>
  <!-- Grid: grid-cols-12, col-span-7 content / col-span-5 image -->
  <!-- Content padding: pt-24 pb-12 px-8 -->
```

**Layout:** 12-column grid, content spans 7 cols, image spans 5 cols  
**Image treatment:**
- Contained in `w-full h-[614px] md:h-[870px]`
- Sharp container (no border-radius)
- Shadow: `shadow-[20px_20px_60px_rgba(196,98,45,0.4)]` — punchy warm shadow
- Geometric accent: `w-32 h-32 bg-[#2D6B5E]/20 backdrop-blur-sm` at `-bottom-8 -left-8 -z-10`

**Headline treatment:**
- `font-headline text-6xl md:text-8xl text-white leading-tight tracking-widest`
- Line breaks are **intentional**: "Handcrafted.<br/>Fired.<br/>Yours." — each line is a statement
- Subtext: `text-xl text-white/90 max-w-lg leading-[1.8]`

**Grain texture CSS:**
```css
.grain-texture {
  background-image: url(/* hosted image */);
  mix-blend-mode: multiply;
}
```

### Product Detail Page

```html
<main class="pt-32 pb-20 px-8 max-w-7xl mx-auto">
  <!-- 12-col grid: gallery lg:col-span-7 / details lg:col-span-5 sticky top-32 -->
```

**Gallery:** `aspect-[4/5]` main image + `grid-cols-4 gap-4` thumbnails  
**Thumbnails:** `aspect-square hover:ring-2 ring-terracotta transition-all`  
**Sticky sidebar:** `sticky top-32` — stays in view while scrolling gallery  
**Spec table:** `border-t border-stone-200` container, rows separated by `border-b border-stone-100`  
**Quantity selector:** `flex items-center border border-stone-300 w-fit` — inline border box, no background  
**Shipping note:** `flex items-center justify-center space-x-2 text-stone-500 text-xs italic` with Material icon

### Containers & Sections

| Context | Max-width | Padding | Notes |
|---------|-----------|---------|-------|
| Global (Hero page) | `max-w-screen-2xl` | `px-8` | Full-bleed sections, inner content constrained |
| Global (Product page) | `max-w-7xl` | `px-8` | Slightly narrower for editorial density |
| Nav inner | `max-w-screen-2xl` / `max-w-7xl` | `px-8` | Matches page container |
| Hero content | `max-w-screen-2xl mx-auto` | `px-8 pt-24 pb-12` | Accounts for fixed nav height |
| Featured section | `max-w-screen-2xl mx-auto` | `py-32 px-8` | Very generous vertical rhythm |
| Product main | `max-w-7xl mx-auto` | `pt-32 pb-20 px-8` | `pt-32` clears fixed nav |
| Story section | `max-w-3xl mx-auto` | `mt-32` | Centered, narrow — editorial constraint |
| Footer (Hero) | `max-w-screen-2xl mx-auto` | `px-8 py-12` | Simple single-row footer |
| Footer (Product) | `max-w-7xl mx-auto` | `px-8 py-16` | 3-col grid footer |

---

## 5. Layout Principles

### Grid System
- **12-column grid** used for hero and product splits: `grid grid-cols-12`
- Standard **3-column product grid**: `grid grid-cols-1 md:grid-cols-3 gap-16` (hero) / `gap-12` (product)
- Footer (product page): `grid grid-cols-1 md:grid-cols-3 gap-12`
- Responsive collapse: all grids to `grid-cols-1` on mobile

### Whitespace Strategy
**Generous vertical rhythm** — this is not a compact UI:
- Section vertical padding: `py-32` (8rem top + bottom) for major sections
- Between section heading and grid: `mb-24` (6rem)
- Card image to card info gap: `mb-8` (2rem) 
- Between CTA buttons: `gap-6` (1.5rem)
- Nav gaps: `gap-10` (2.5rem) between nav items, `gap-6` between icon buttons

**Stagger pattern** (hero product grid — creates visual rhythm, not uniformity):
```css
.stagger-1 { margin-top: 0 }
.stagger-2 { margin-top: 4rem }   /* mt-16 */
.stagger-3 { margin-top: 2rem }   /* mt-8 */
```

### Breakpoints (Tailwind defaults)
- `md:` — 768px — primary layout breakpoint (nav reveal, grid switch, hero 2-col)
- `lg:` — 1024px — product page gallery/details split

### Flexbox Patterns
- Nav: `flex justify-between items-center`
- Section header row: `flex flex-col md:flex-row justify-between items-end`
- Button group: `flex flex-wrap gap-6`
- Footer (hero): `flex flex-col md:flex-row justify-between items-center`

### Border Radius Strategy
The Tailwind config overrides standard radii with compressed values:
```js
borderRadius: {
  "DEFAULT": "0.125rem",  // 2px — essentially sharp
  "lg":      "0.25rem",   // 4px — ROUND_FOUR
  "xl":      "0.5rem",    // 8px
  "full":    "0.75rem",   // 12px (only for pills/badges)
}
```
- **Buttons:** `rounded-none` — explicitly zero radius. Sharp, industrial feel.
- **Cards/Images:** `overflow-hidden` with no `rounded-*` — sharp.
- **Badges/Pills:** `rounded-full` (maps to 12px here, not truly circular)
- **Quantity selector:** no radius — just border

---

## 6. Imagery & Visual Texture

### Photography Style
- **Subject:** Single ceramic piece, dramatic close-up or 3/4 view
- **Lighting:** Single-source, warm, raking light that emphasizes texture and glaze surface
- **Background:** Minimal — white/neutral studio, rustic wood, linen, or warm stone surface
- **Feel:** Gallery quality. Each photo as precious as a fine-art print.
- **Aspect ratios used:**
  - Hero image: free-form tall (`h-[870px]`)
  - Featured product cards: `h-[500px]` fixed height
  - Product gallery main: `aspect-[4/5]` (portrait)
  - Related product cards: `aspect-[3/4]` (portrait, slightly wider)
  - Gallery thumbnails: `aspect-square`

### Overlay & Texture Treatments
1. **Grain texture overlay** (hero): `mix-blend-mode: multiply` at `opacity-20` — applied over the full hero gradient. Creates an analog, screen-printed quality.
2. **Hover image overlay**: `bg-black/0 → group-hover:bg-black/5` — very subtle darkening on card hover to signal interactivity without obscuring.
3. **Hero gradient**: `bg-gradient-to-br from-[#C4622D] to-[#E8A87C]` — warm, directional gradient as the hero background (image sits on top of it).
4. **Geometric accent block**: `w-32 h-32 bg-[#2D6B5E]/20 backdrop-blur-sm` — floating decorative square, slightly offset from image corner.
5. **Section divider line**: `w-24 h-1 bg-[#C4622D]` — thin horizontal terracotta rule beneath section headings.
6. **Artist quote divider**: `w-12 h-px bg-terracotta mx-auto` — hairline horizontal rule.

### Box Shadow System
| Context | Value | Effect |
|---------|-------|--------|
| Hero image | `shadow-[20px_20px_60px_rgba(196,98,45,0.4)]` | Punchy warm shadow, strong presence |
| Featured cards | `shadow-[15px_15px_30px_rgba(196,98,45,0.15)]` | Soft directional warm tint |
| Related cards (default) | `shadow-[12px_12px_0px_0px_rgba(196,98,45,0.1)]` | Hard offset drop shadow, editorial |
| Related cards (hover) | `shadow-[16px_16px_0px_0px_rgba(196,98,45,0.15)]` | Grows on hover, implies lift |
| Product main image | `shadow-2xl` | Standard deep shadow |
| Nav (product page) | `shadow-sm` | Subtle elevation from page |

**Shadow philosophy:** All shadows are **offset toward bottom-right** (not centered glow) and are **warm-tinted** with terracotta. This anchors objects to a physical, studio-lit space.

---

## 7. Prompt Templates

### Adding a New Page
```
Design a [PAGE NAME] page for Terra Ceramics, a refined artisan ceramics brand.

Design system:
- Background: #FAF7F2 (warm parchment)
- Primary: #C4622D (deep terracotta) — headings, prices, active states, accents
- Secondary: #E8A87C (sandy warmth) — badges, warm highlights, gradients
- CTA / Action: #2D6B5E (forest moss) — all primary buttons, sharp-cornered (rounded-none)
- Text: #1c1917 (charcoal) on white, stone-600 (#57534e) for secondary
- Borders: stone-200 (#e7e5e4) standard, rgba(196,98,45,0.10) for warm dividers
- Headlines: EB Garamond, tracking-widest, uppercase for section titles, leading-tight for large display
- Body: Manrope, leading-[1.8], antialiased, font-light for descriptive copy
- Nav: fixed, bg-[#FAF7F2]/80 backdrop-blur-md, border-b border-[#C4622D]/10, px-8 py-6, max-w-screen-2xl
- Buttons: rounded-none, font-bold uppercase tracking-widest
- Cards: sharp corners, shadow-[15px_15px_30px_rgba(196,98,45,0.15)], hover:-translate-y-2 + scale-110 image
- Sections: py-32 vertical padding, px-8 horizontal, max-w-screen-2xl or max-w-7xl
- Grain texture overlay on hero at mix-blend-mode multiply, opacity-20

Visual atmosphere: earthy, artisan, minimal-luxe, gallery-quality. No rounded cards. Generous whitespace. Stagger grid cards at different margin-top offsets for rhythm. Directional warm shadows, never centered glows. EB Garamond for all titles with wide letter spacing.
```

### Adding a Product Card Component
```
Create a product card for Terra Ceramics using:
- Sharp container, no border-radius, overflow-hidden
- Image: h-[500px] or aspect-[3/4], object-cover
- Shadow: shadow-[15px_15px_30px_rgba(196,98,45,0.15)]
- Hover: group-hover:-translate-y-2 on container, group-hover:scale-110 on image (duration-700)
- Subtle dark overlay: bg-black/0 → group-hover:bg-black/5
- Title: font-headline text-3xl text-stone-900 tracking-wide (EB Garamond)
- Price: font-body text-xl text-[#C4622D] font-semibold (Manrope)
- Button: w-full bg-[#2D6B5E] text-white py-4 rounded-none font-bold uppercase tracking-widest hover:bg-[#1f4a41]
- Background: #FAF7F2 body, stone-100 image placeholder
```

### Adding a Hero Section
```
Create a full-screen hero section for Terra Ceramics:
- bg-gradient-to-br from-[#C4622D] to-[#E8A87C] with grain texture overlay (mix-blend-mode: multiply, opacity-20)
- 12-column grid: 7 cols content left, 5 cols image right
- H1: font-headline text-8xl text-white leading-tight tracking-widest — short dramatic stacked lines
- Subtext: font-body text-xl text-white/90 leading-[1.8] max-w-lg
- Primary CTA: bg-[#2D6B5E] rounded-none font-bold uppercase tracking-widest px-10 py-5
- Secondary CTA: border-2 border-white text-white rounded-none px-10 py-5 hover:bg-white/10
- Image: sharp container, shadow-[20px_20px_60px_rgba(196,98,45,0.4)]
- Geometric accent: w-32 h-32 bg-[#2D6B5E]/20 backdrop-blur-sm positioned -bottom-8 -left-8 -z-10
```

### Adding a Footer
```
Create a footer for Terra Ceramics:
- bg-[#FAF7F2], border-t border-[#C4622D]/20 (or border-stone-200 for content pages)
- 3-column grid for content pages: brand/newsletter col, links col, social col
- Or 1-row flex for minimal pages: logo left, links center, copyright right
- Brand name: font-headline text-lg font-bold text-[#C4622D] uppercase tracking-widest
- Links: text-stone-500 hover:text-[#2D6B5E] transition-colors text-sm tracking-wide
- Newsletter input: border-none bg-transparent focus:ring-0, border-b border-stone-400 underline style
- Newsletter CTA: "Join" — text-emerald-800 font-bold uppercase text-xs tracking-widest
- Copyright: text-[10px] uppercase tracking-widest text-stone-400
- py-12 (simple) or py-16 (full footer), px-8
```
