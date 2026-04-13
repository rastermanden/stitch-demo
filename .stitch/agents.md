# Agents & Project Requirements
**Project:** Terra Ceramics — Personal Ceramics Shop  
**Stitch Project ID:** `4808370907515980529`  
**Design System:** `.stitch/DESIGN.md`  
**Last Updated:** 2026-04-13

---

## 🧭 Project Overview

Terra Ceramics is a personal small-batch ceramics shop — a curated, self-run storefront in the spirit of Etsy, but with a refined, gallery-quality aesthetic. The goal is a handcrafted digital presence that lets the work speak for itself: minimal friction to browse, discover, and purchase one-of-a-kind pieces.

**Core User Goals:**
1. Browse a collection of ceramics by category
2. View individual product details (photos, materials, dimensions, price)
3. Add items to cart and complete checkout
4. Learn about the maker and their studio practice

---

## 🤖 Agent Roster

### 1. 🎨 Design Agent

**Purpose:** Generate and refine all UI screens using the Stitch MCP server, guided by the Terra Ceramics design system.

**Responsibilities:**
- Generate new screens via `stitch_generate_screen_from_text`
- Edit existing screens via `stitch_edit_screens` for iterative polish
- Keep all designs consistent with `.stitch/DESIGN.md` tokens (colors, fonts, spacing)
- Enhance user prompts before any generation call (add atmosphere, layout structure, design system context)
- Surface `output_components` (AI suggestions) to the user after every generation
- Save all generated HTML and screenshots to `.stitch/designs/`
- Update `.stitch/DESIGN.md` when new patterns or components emerge

**Constraints:**
- Never generate a screen without referencing `.stitch/DESIGN.md`
- Never use a color, font, or roundness value that contradicts the established design system
- Prefer `edit_screens` over full re-generation for targeted changes
- Always use `DEVICE_TYPE: DESKTOP` for primary screens (mobile variants are secondary)

**Key Design Tokens (shorthand):**
| Token | Value |
|-------|-------|
| Primary | `#C4622D` (Deep Terracotta) |
| CTA | `#2D6B5E` (Forest Moss) |
| Background | `#FAF7F2` (Warm Parchment) |
| Headline Font | EB Garamond |
| Body Font | Manrope |
| Roundness | 4px (subtle) |

---

### 2. 💻 Coder Agent

**Purpose:** Implement the shop as a working web application, translating Stitch designs into production-ready Vue 3 components.

**Responsibilities:**
- Convert Stitch-generated HTML screens into modular Vue 3 + Vite components
- Implement routing, state management, and interactivity (cart, filters, gallery)
- Wire up data layer: product catalog (JSON or CMS), cart state (Pinia), checkout flow
- Ensure pixel-fidelity to Stitch designs using Tailwind CSS with the Terra Ceramics token set
- Write accessible HTML (semantic tags, ARIA labels, keyboard navigation)
- Validate components with AST-based checks — no orphaned props, no broken imports

**Constraints:**
- Component library: **Vue 3 + Vite + Tailwind CSS** only
- No UI framework (no Vuetify, no PrimeVue) — bespoke components only, matching the artisan brand
- All Tailwind config must declare the custom color palette (`#C4622D`, `#E8A87C`, `#2D6B5E`, `#FAF7F2`)
- Images: use `object-cover` with warm stone placeholder backgrounds (`bg-stone-100`)
- Respect the stagger pattern for card grids (`.stagger-1`, `.stagger-2`, `.stagger-3` — see DESIGN.md)
- Never hardcode breakpoints inline — use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`)

**Key Screens to Implement (priority order):**
1. Homepage / Hero — collection introduction, featured products, brand story
2. Shop / Collection Page — filterable product grid, category nav
3. Product Detail Page — image gallery, specs, Add to Cart
4. Cart Drawer / Page — line items, quantity, checkout CTA
5. About / Studio Page — maker bio, process, studio photos
6. Checkout Flow — address, payment (Stripe-ready scaffold)

---

## 🌿 Git Worktree Policy

All new feature work **must** be developed in a dedicated git worktree using the `worktrunk` skill (if present in the environment).

### Workflow

1. **Before starting any new feature**, check whether the `worktrunk` skill is available.
2. If available, use `wt switch --create <branch-name>` to create a new worktree for the feature.
3. Do all development, commits, and testing inside that worktree.
4. When the feature is ready, merge back using `wt merge`.

### Branch Naming Convention

| Feature Type | Branch Name Pattern |
|---|---|
| New screen / page | `feat/screen-<name>` |
| Component work | `feat/component-<name>` |
| Bug fix | `fix/<description>` |
| Design system update | `design/<description>` |

### Example

```bash
# Start a new worktree for the product detail page
wt switch --create feat/screen-product-detail

# ... do your work ...

# Merge when done
wt merge
```

### Notes

- Never commit feature work directly to `main`/`master`.
- Keep worktrees focused — one feature per worktree.
- The `worktrunk` skill (`skills/worktrunk`) provides full documentation on hook setup, LLM commit generation, and advanced patterns.

---

## 🔄 Agent Handoff Protocol

```
Design Agent                      Coder Agent
──────────────────────────────────────────────────────
1. Generate screen (Stitch)
2. Save HTML → .stitch/designs/
3. Update DESIGN.md if new          
   patterns found                 4. Read .stitch/designs/ HTML
                                   5. Analyze tokens & structure
                                    6. Scaffold Vue component
                                   7. Wire data + interactivity
                                   8. Flag design ambiguities
                                      → back to Design Agent
```

**Handoff Artifacts:**
- Design Agent produces: `.stitch/designs/{screen-name}.html` + screenshot
- Coder Agent produces: `src/components/{ScreenName}.vue` + `src/pages/{PageName}.vue`

---

## 📋 Project Requirements

### Functional Requirements
| ID | Requirement | Priority |
|----|-------------|----------|
| F1 | Browse all products in a paginated/scrollable grid | High |
| F2 | Filter products by category (bowls, mugs, vases, etc.) | High |
| F3 | View a product detail page with image gallery | High |
| F4 | Add/remove items from a persistent cart | High |
| F5 | Cart drawer shows live item count in nav | High |
| F6 | Checkout flow with address + payment scaffold | Medium |
| F7 | About/Studio page with maker bio | Medium |
| F8 | Responsive layout (mobile-friendly) | Medium |
| F9 | Product sold-out state (disabled CTA, badge) | Low |
| F10 | Newsletter signup in footer | Low |

### Non-Functional Requirements
| ID | Requirement | Target |
|----|-------------|--------|
| N1 | Page load performance | LCP < 2.5s |
| N2 | Accessibility | WCAG 2.1 AA |
| N3 | Design fidelity | Pixel-match to Stitch screens |
| N4 | Mobile responsiveness | Fully usable on 375px viewport |

### Out of Scope (v1)
- User accounts / login
- Reviews or ratings
- Inventory management backend
- Multi-currency support

---

## 📁 Directory Structure

```
stitch-demo/
├── .stitch/
│   ├── DESIGN.md          ← Design system source of truth
│   ├── agents.md          ← This file
│   └── designs/           ← Generated HTML screens & screenshots
├── src/
│   ├── components/        ← Reusable UI components
│   ├── pages/             ← Full page compositions
│   ├── data/              ← Product catalog JSON
│   └── styles/            ← Tailwind config + global CSS
└── public/
    └── images/            ← Product photography
```

---

## 🏁 Success Criteria

The project is complete when:
- [ ] All 6 core screens are generated in Stitch and approved
- [ ] All 6 screens are implemented as Vue 3 components matching the designs
- [ ] F1–F5 functional requirements are working end-to-end
- [ ] The site passes a basic accessibility audit (axe or similar)
- [ ] The Tailwind config reflects the full Terra Ceramics token set
