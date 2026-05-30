# Stitch Prompt — Grit Personal Website Prototype

> Use this prompt to generate a **wireframe / high-fidelity prototype** for a personal portfolio website.  
> **Do not include any photos, avatars, or image placeholders for people.** Use abstract organic shapes, icons, and text blocks instead.

---

## Project Overview

Design a single-page personal website for **Grit (冯梓健 / Feng Zijian)** — a developer / AI agent builder. The site should feel warm, handcrafted, and grounded in nature, following the **Organic / Natural** design system below.

**Tech context (for layout thinking):** React SPA with tab-based content switching on the homepage and anchor-style navigation.

---

## Page Structure

### 1. Global Navigation (Fixed, Top-Right)

- **Position:** Fixed to the top-right corner of the viewport.
- **Style:** Floating pill-shaped nav bar with glassmorphism (`bg-white/70`, `backdrop-blur-md`, soft timber border, `rounded-full`).
- **Menu items (left to right or stacked on mobile):**
  - Home
  - About Me
  - Portfolio
  - Contact Me
- **Behavior:** Clicking a nav item scrolls or jumps to the corresponding section / tab state.
- **Mobile:** Collapse into a hamburger menu with an organic rounded dropdown panel (`rounded-[2rem]`).

---

### 2. Hero Section (Home)

Centered layout with generous whitespace.

| Element | Content |
|---------|---------|
| **Slogan (H1)** | `Grit outlasts talent` |
| **Name (H2 / subtitle)** | `冯梓健 · Grit` (Feng Zijian · Grit) |
| **Tab Switcher** | Three pill-shaped tabs below the name: **About Me** · **Contact Me** · **Portfolio** |

**Tab behavior:** Clicking a tab switches the content area below without a full page reload. Active tab uses Moss Green fill; inactive tabs use ghost / outline style.

**Background:** Off-white rice paper (`#FDFCF8`) with subtle grain texture overlay and 1–2 soft blurred blob shapes (moss green and terracotta tints) for ambient depth.

---

### 3. Dynamic Content Area (Tab Panels)

Only one panel visible at a time. Use **fade-in / fade-out** transitions between panels (300–500 ms, ease).

#### Panel A — About Me

Structured as stacked or two-column cards with asymmetric organic border radii.

| Section | Placeholder Content |
|---------|---------------------|
| **Self-Introduction** | Short paragraph placeholder (2–3 lines) |
| **My Strengths** | 3–4 bullet items or small icon + text chips (e.g., AI Agents, Full-Stack, Problem Solving) |
| **Education** | Card: "Graduated School" + degree / year placeholder |
| **Professional Experience** | Timeline or stacked cards with role title, company, and date range placeholders |

#### Panel B — Contact Me

- **No avatar or profile photo.** Replace with an abstract organic blob shape or a circular icon container (moss green, Lucide user icon).
- **Contact methods:**
  - WeChat — label + ID placeholder
  - Email — label + address placeholder
- Layout: centered card with soft shadow, pill-shaped contact rows.

#### Panel C — Portfolio

Three project cards in a responsive grid (`1 col mobile → 2–3 col desktop`).

| # | Project Title | Description Placeholder |
|---|---------------|-------------------------|
| 1 | Intelligent Customer Service Agent | Brief one-line description |
| 2 | Trip Planning Agent | Brief one-line description |
| 3 | Quantitative Trading Agent | Brief one-line description |

Each card: organic asymmetric radius, moss-tinted shadow, hover lift (`-translate-y-1`). **No project screenshots** — use abstract blob or icon placeholder only.

---

### 4. Footer

Minimal footer with copyright line and optional social icon row (Lucide icons: GitHub, LinkedIn, Email). Organic styling consistent with nav.

---

## Interaction & Motion

| Interaction | Spec |
|-------------|------|
| **Tab switch** | Fade out current panel → fade in new panel |
| **Page / section load** | Optional **Dot Wave** loading animation (3–5 dots, gentle wave motion, moss green color) |
| **Button hover** | `scale-105`, shadow deepens |
| **Card hover** | Lift + shadow deepen, optional subtle rotate (`rotate-1`) |
| **Nav link hover** | Soft moss green underline or background fill |
| **All transitions** | 300–700 ms, ease — no harsh snaps |

---

## Design System: Organic / Natural

Apply this system consistently across all screens.

### Philosophy

- **Wabi-sabi:** warmth, softness, imperfection, tactile feel.
- **No straight 90° corners** — use organic blob radii and rounded shapes.
- **Generous whitespace** — space is a design element.
- **Asymmetry** — varied card radii, offset elements, staggered grids.

### Color Tokens (Light Mode Only)

| Token | Hex | Usage |
|-------|-----|-------|
| `background` | `#FDFCF8` | Page background (Rice Paper) |
| `foreground` | `#2C2C24` | Primary text (Deep Loam) |
| `primary` | `#5D7052` | Moss Green — buttons, active states, icons |
| `primary-foreground` | `#F3F4F1` | Text on primary |
| `secondary` | `#C18C5D` | Terracotta — accents, outline buttons |
| `secondary-foreground` | `#FFFFFF` | Text on secondary |
| `accent` | `#E6DCCD` | Sand — section tints |
| `accent-foreground` | `#4A4A40` | Bark text |
| `muted` | `#F0EBE5` | Stone — alternate section bg |
| `muted-foreground` | `#78786C` | Dried Grass — secondary text |
| `border` | `#DED8CF` | Raw Timber — borders |
| `destructive` | `#A85448` | Burnt Sienna — errors only |

### Typography

| Role | Font | Weight | Notes |
|------|------|--------|-------|
| **Headings** | Fraunces (Google Font) | 600–800 | Hero slogan, section titles |
| **Body** | Nunito or Quicksand | 400–600 | Paragraphs, labels, nav |
| **Scale** | 1.25 ratio | — | Hero: `text-5xl md:text-7xl`; sections: `text-4xl md:text-5xl` |

### Shapes & Radius

- Standard: `rounded-2xl` (16px) / `rounded-3xl` (24px)
- Organic blobs: `border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%`
- Buttons & nav: `rounded-full` (pill)
- Cards: `rounded-[2rem]` with asymmetric corner variations (`rounded-tl-[4rem]`, etc.)

### Shadows

- `shadow-soft`: `0 4px 20px -2px rgba(93, 112, 82, 0.15)` (moss tinted)
- `shadow-float`: `0 10px 40px -10px rgba(193, 140, 93, 0.2)` (clay tinted)
- Never pure black shadows.

### Texture (Critical)

- Global grain / noise overlay at **3–4% opacity**, `mix-blend-mode: multiply`, on body or main container.
- Creates paper-like, tactile quality.

### Component Styles

**Buttons**
- Pill shape, h-12 default
- Primary: Moss Green bg, Pale Mist text, soft moss shadow
- Outline: 2px Terracotta border, transparent bg
- Ghost: Moss Green text, hover fills `moss/10`
- Hover: `scale-105`; Active: `scale-95`

**Cards / Containers**
- Background: `#FEFEFA` on page bg
- Border: `#DED8CF` at 50% opacity
- Asymmetric organic radii, moss-tinted shadow
- Hover: lift + deeper shadow

**Inputs** (if contact form shown)
- Pill-shaped, timber border, `bg-white/50`
- Focus: soft moss green ring glow

**Navigation**
- Sticky floating pill, top-right
- Glassmorphism, timber border, `rounded-full`

**Icons**
- Lucide React style, 2px stroke
- Default color: Moss Green
- Icon containers: `h-14 w-14 rounded-2xl bg-[#5D7052]/10`, hover fills solid moss

### Layout & Spacing

- Container: `max-w-7xl` hero, `max-w-5xl` focused content, `max-w-4xl` text-heavy
- Section padding: `py-32`, horizontal `px-4 sm:px-6 lg:px-8`
- Grid gaps: `gap-8` to `gap-16`
- Portfolio grid: `md:grid-cols-2 lg:grid-cols-3`

### Bold / Non-Generic Elements

- Large blurred blob backgrounds in hero and section transitions
- Asymmetric card radii cycling through 4–6 patterns
- Alternating section backgrounds: off-white, stone tint, sand tint
- Curved dashed SVG connectors if timeline is used in Experience section
- Dual texture: global grain + section-specific noise overlays

---

## Responsive Strategy

- **Mobile-first:** single column, stacked hero, hamburger nav
- **sm (640px):** increased horizontal padding
- **md (768px):** 2-column grids, desktop nav inline
- **lg (1024px):** 3-column portfolio grid, larger hero typography
- All touch targets ≥ 44px (buttons h-12 = 48px)

---

## Accessibility

- Text contrast: AAA for body (`#2C2C24` on `#FDFCF8`), AA for moss accents
- Focus rings: `ring-2 ring-[#5D7052] ring-offset-2`
- Semantic landmarks: `<nav>`, `<main>`, `<footer>`, proper heading hierarchy (H1 → H2 → H3)
- Keyboard-accessible tabs and nav links

---

## Deliverables Expected from Stitch

1. **Desktop prototype** (1440px) — full homepage with all three tab states shown as separate frames OR one interactive prototype with tab switching.
2. **Mobile prototype** (390px) — hero + one tab panel + collapsed nav.
3. **Component inventory:** Nav pill, Tab switcher, About cards, Portfolio cards, Contact card, Dot Wave loader, Footer.
4. **No photographic content** — no avatars, headshots, or stock photos. Use organic shapes, icons, and typography only.

---

## Summary Prompt (Copy-Paste Ready)

```
Design a personal portfolio website prototype for "Grit (冯梓健 / Feng Zijian)" using the Organic / Natural design system.

Structure:
- Fixed top-right floating pill navigation: Home, About Me, Portfolio, Contact Me
- Hero: centered slogan "Grit outlasts talent", name "冯梓健 · Grit", three pill tabs (About Me, Contact Me, Portfolio)
- Tab panels switch content with fade transitions:
  • About Me: self-intro, strengths, education, professional experience
  • Contact Me: WeChat + Email (NO avatar — use abstract blob/icon instead)
  • Portfolio: 3 project cards — Intelligent Customer Service Agent, Trip Planning Agent, Quantitative Trading Agent
- Dot Wave loading animation, minimal footer with social icons

Style: Organic / Natural — wabi-sabi, warm earth tones (Moss Green #5D7052, Terracotta #C18C5D, Rice Paper #FDFCF8), Fraunces headings, Nunito body, organic blob shapes, grain texture overlay, soft colored shadows, asymmetric card radii, generous whitespace. No photos or avatars anywhere. Pill buttons, glassmorphism nav, hover lift on cards.

Deliver desktop (1440px) and mobile (390px) frames.
```
