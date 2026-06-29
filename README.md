# Engal Kural — எங்கள் குரல்

> **The Digital Home of the Sri Lankan Tamil Refugee Community.**

A premium, story-first landing page for **Engal Kural** — a Tamil-first digital community platform
empowering Sri Lankan Tamil refugees living in Tamil Nadu.

> Our Voice. Our Community. Our Future.

---

## ✨ Tech Stack

| Layer        | Choice                            |
| ------------ | --------------------------------- |
| Framework    | **React 18** + **Vite 5**         |
| Styling      | **Tailwind CSS 3** (custom theme) |
| Animations   | **Framer Motion 11**              |
| Icons        | **Lucide React**                  |
| Fonts        | **Poppins** + **Noto Sans Tamil**  |

---

## 📖 Story-first Section Order

The page reads as a journey — emotion before functionality, community before features.

| # | Section         | What it does                                              |
| - | --------------- | --------------------------------------------------------- |
| 1 | **Navbar**      | Transparent → glass blur on scroll · language & dark mode |
| 2 | **Hero**        | *"Every Voice Matters"* — Tamil + English, dual CTAs       |
| 3 | **Why**         | Emotional storytelling — why Engal Kural exists           |
| 4 | **Community**   | Four personas — students, professionals, families, leaders |
| 5 | **Pillars**     | The four pillars: Voice · Opportunities · Community · Impact |
| 6 | **Stories**     | Real community journeys (Coming Soon)                     |
| 7 | **Participate** | Five action cards — Share / Inspire / Suggest / Ask / Volunteer |
| 8 | **Stats**       | Animated counters — every number is a person              |
| 9 | **Survey**      | Large CTA → opens community Google Form                   |
| 10| **Vision**      | Future timeline — Today → AI Support → Collective Advocacy |
| 11| **Footer**      | Logo · mission · quick links · socials · newsletter       |

---

## 📁 Project Structure

```
engal-kural/
├── index.html              ← SEO meta + font preconnect
├── public/
│   └── favicon.svg         ← Custom brand favicon
├── src/
│   ├── main.jsx            ← Boot loader + React entry
│   ├── App.jsx             ← Top-level layout + theme state
│   ├── index.css           ← Tailwind + custom keyframes & components
│   ├── data/
│   │   └── content.js      ← Story-first copy + i18n (EN / TA)
│   ├── hooks/
│   │   └── useCountUp.js   ← IntersectionObserver-driven number counter
│   └── components/
│       ├── common/         ← GradientBlobs · HeroIllustration · SectionHeading · FloatingParticles · ErrorBoundary
│       ├── Navbar/         ← Sticky, glass-on-scroll, dark + lang toggles
│       ├── Hero/           ← Full-viewport hero with community SVG art
│       ├── Why/            ← Emotional storytelling — why we exist
│       ├── Community/      ← Four-persona cards
│       ├── Pillars/        ← Four pillars with bullets
│       ├── Stories/        ← Community quote cards (Coming Soon)
│       ├── Participate/    ← Five action cards
│       ├── Stats/          ← Animated counters
│       ├── Survey/         ← Big CTA → Google Form
│       ├── Vision/         ← Future timeline
│       └── Footer/         ← Brand · newsletter · socials · links
├── tailwind.config.js      ← Brand colors, custom shadows & keyframes
├── postcss.config.js
├── vite.config.js          ← Manual chunking for perf
└── package.json
```

---

## 🎨 Brand Palette

| Token        | Hex        | Role                  |
| ------------ | ---------- | --------------------- |
| `primary`    | `#0F4C81`  | Trust (deep blue)     |
| `secondary`  | `#F4B400`  | Hope (warm gold)      |
| `accent`     | `#22C55E`  | Growth (green)        |
| `bg`         | `#FAFAFA`  | Background            |

All values are wired into `tailwind.config.js`, so you can use them as
`bg-primary`, `text-secondary`, `ring-accent/20`, etc.

---

## 🚀 Getting Started

```bash
# 1. Install
npm install

# 2. Run dev server (http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the build (http://localhost:4173)
npm run preview
```

---

## 🌍 Internationalisation

A minimal `en` ⇄ `ta` language toggle lives in the navbar. Strings are kept
in `src/data/content.js` for easy translation.

---

## ♿ Accessibility

- Semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`)
- ARIA labels on icon-only buttons
- Visible focus ring (`focus-visible` outlines in brand gold)
- `prefers-reduced-motion` respected
- Colour contrast ≥ 4.5:1 across text
- Smooth scroll & keyboard navigation throughout
- `ErrorBoundary` per section — a single bug never blanks the page
- Boot loader painted before JS executes — never a white flash

---

## ⚡ Performance

- Lazy chunking of `react` & `framer-motion` via Vite manual chunks
- IntersectionObserver-driven animations (no continuous RAF)
- `whileInView` ensures off-screen sections don't pay any animation cost
- No image assets — all illustrations are inline SVG
- Scroll listeners use `{ passive: true }`
- App bundle: **~16 KB gzipped** · framer-motion: ~40 KB gzip · react: ~43 KB gzip

---

## 📬 Survey

The primary CTA opens the community survey in a new tab:

> https://forms.gle/Wyq3anQqnDqrwCCdA

---

© 2026 Engal Kural — Built with care for our community.