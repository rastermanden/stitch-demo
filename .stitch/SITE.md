# Site: Terra Ceramics
**Stitch Project ID:** `4808370907515980529`  
**Stack:** Vue 3 + Vite + Tailwind CSS + Pinia  
**Design System:** `.stitch/DESIGN.md`

---

## 1. Vision

Terra Ceramics is a personal ceramics shop — a curated, self-run digital storefront for handcrafted ceramics pieces. The experience mirrors a gallery visit: quiet, considered, each piece given room to breathe. Think Etsy with the aesthetic of a Copenhagen design boutique.

**Core principles:**
- Every screen should feel gallery-quality, not marketplace-generic
- Generous whitespace is non-negotiable
- The work is the hero — photography and typography do the heavy lifting

---

## 2. Stack

| Layer | Technology |
|-------|-----------|
| Framework | Vue 3 (Composition API) |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 (custom token config) |
| State management | Pinia |
| Routing | Vue Router 4 |
| Fonts | EB Garamond + Manrope (Google Fonts) |
| Icons | Material Symbols Outlined |

---

## 3. Design System Summary

See `.stitch/DESIGN.md` for full tokens. Shorthand:

| Token | Value |
|-------|-------|
| Background | `#FAF7F2` (Warm Parchment) |
| Primary | `#C4622D` (Deep Terracotta) |
| Secondary | `#E8A87C` (Sandy Warmth) |
| CTA | `#2D6B5E` (Forest Moss) |
| Headline Font | EB Garamond |
| Body Font | Manrope |
| Roundness | `rounded-none` buttons, `rounded-full` pills only |

---

## 4. Sitemap

| Page | Route | Status | Stitch Screen |
|------|-------|--------|---------------|
| Homepage | `/` | [x] done | `0a6e66dffdcf42aa98908a1cec324d53` |
| Shop / Collection | `/shop` | [x] done | `0d5df45e2bdb47e280dc66d52c5f0f91` |
| Product Detail | `/product/:id` | [x] done | `4f38495fc29d4b59994c239e01c3161b` |
| About / Studio | `/about` | [x] done | `15c5ae1893684228a03c27ae3d940559` |
| Cart | `/cart` | [x] done | Built from spec (Stitch timeout) |

---

## 5. Roadmap (build order)

1. [x] **Homepage** — Hero, featured products, brand story strip, newsletter footer
2. [x] **Shop Page** — Filterable product grid, category nav
3. [x] **Product Detail** — Image gallery, specs, Add to Cart
4. [x] **About Page** — Maker bio, studio process, photography
5. [x] **Cart Page** — Line items, quantity selector, checkout CTA

---

## 6. Creative Freedom

Ideas for additional screens (future iterations):

- **404 Page** — On-brand error page with a cracked ceramic metaphor
- **Process / Behind the Scenes** — Photo essay of the studio and firing process
- **Care Instructions** — How to care for handmade ceramics (builds trust)
- **Gift Wrapping** — Seasonal landing page for gifting
- **Stockists** — Map of physical retailers (future expansion)

---

## Build Complete — All 5 pages implemented ✅
