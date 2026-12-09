# Portfolio Design Context — Manushi Oza

> **How to use this document:** Share this file with any AI design or coding tool to brainstorm redesign concepts, layout improvements, visual directions, micro-interactions, and component upgrades for this portfolio.

---

## 1. Project Overview & Goal

This is the personal developer portfolio of **Manushi Oza**, a Full-Stack Developer with **3 years of experience** specializing in modern web applications, scalable backend systems, and AI-powered search.

- **Primary Goal:** Stand out to recruiters, hiring managers, and collaborators looking for a strong full-stack engineer with experience in **React/Next.js, Go, Node.js, SQL, REST APIs, semantic search, and AI-integrated products**.
- **Target Audience:** Tech recruiters, engineering managers, startup founders, and freelance/collaboration leads.
- **Desired Impression:** Sharp, modern, credible, technically strong, and approachable — moving beyond a generic developer template into a memorable personal brand.

---

## 2. Owner Profile & Positioning

- **Name:** Manushi Oza
- **Title:** Full-Stack Developer
- **Current Role:** Full Stack Developer at **200OK Solutions** (April 2025 – Present)
- **Previous Role:** Full Stack Developer (Trainee) at **200OK Solutions** (November 2023 – March 2025)
- **Education:** B.E. in Computer Engineering, **LJ University** (CGPA: **9.05**)
- **Key Differentiators:**
  - Bridges modern frontend (**React, Next.js, TypeScript**) with high-performance backend services (**Go, Gin, Node.js, MySQL, Redis**).
  - Hands-on production work in **semantic search, vector embeddings, RSS/product-feed ingestion pipelines, and AI-assisted features**.
  - Led a sub-team on a semantic search-driven e-commerce platform and boosted site performance by 30%.
- **Links:**
  - Email: `manushi2003@gmail.com`
  - GitHub: `https://github.com/manushi1224`
  - LinkedIn: `https://www.linkedin.com/in/manushi-oza-704594231/`

---

## 3. Tech Stack & Implementation Constraints

- **Framework:** Next.js `14.1.4` (App Router) + React `18` + TypeScript `5`
- **Styling & Icons:** Tailwind CSS `3.3.0` (`tailwind.config.ts` + `app/globals.css`) + `lucide-react`
- **Fonts:** Google Fonts loaded via `next/font/google`
- **Architecture:** Single-page scrolling layout (`app/page.tsx`) with sticky navigation and smooth anchor scrolling.
- **Animation:** Currently CSS-only transitions (`transition-colors`, `transition-transform`, `animate-bounce`). Open to lightweight motion libraries (e.g., Framer Motion) or pure CSS/Tailwind animations.
- **Hosting:** Vercel-ready static/SSR Next.js app.

---

## 4. Current Design System

### Color Palette (Light Mode Only)
| Token | Hex | Current Usage |
| :--- | :--- | :--- |
| Background (Primary) | `#ffffff` | Page base, alternating sections, cards |
| Background (Alt) | `#fafafa` (`gray-50`) | Alternating section bands (Projects, Experience) |
| Foreground / Headings | `#000000` | Headings, brand wordmark, secondary CTA border |
| Body Text | `#404040` / `#525252` | Paragraphs, descriptions |
| Muted Text / Borders | `#737373` / `#e8e8e8` | Metadata, dates, card borders, dividers |
| **Accent Primary** | `#ff6b35` | Warm orange-red — CTAs, name highlight, hover borders, bullets |
| **Accent Secondary** | `#004e89` | Deep ocean blue — button hover state, section accents |
| **Accent Highlight** | `#f7931e` | Bold gold — professional work divider, backend bar |
| **Accent Success** | `#06a77d` | Teal — database category bar |
| **Accent Error** | `#d62828` | Defined in tokens, currently unused |

### Typography
- **Display / Headings (`font-display`):** `Outfit` (weights 400, 500, 600, 700), tight tracking (`-0.02em`), fluid sizing via `clamp()`.
- **Body (`font-sans`):** `DM Sans` (weights 400, 500, 700), `line-height: 1.6–1.7`.
- **Mono / Labels (`font-mono`):** `Space Mono` (weights 400, 700) — used for eyebrows, dates, small uppercase labels.

### Visual Language
- Minimal, bright, high-contrast black-on-white aesthetic with warm orange (`#ff6b35`) pops.
- Generous vertical section spacing (`py-16 md:py-24 lg:py-32`), `max-w-7xl` container.
- Rounded cards (`rounded-lg` to `rounded-2xl`) with thin `1px` `gray-200` borders that shift to `#ff6b35` + drop shadow on hover.

---

## 5. Current Page Structure & Content Inventory

The site flows top-to-bottom across 6 main sections plus a sticky header:

1. **Sticky NavBar (`NavBar.tsx`)**
   - Brand wordmark: `Manushi` (black) `Oza` (orange).
   - Desktop links: `About`, `Work`, `Stack`, `Experience`, and orange `Contact` button.
   - Mobile hamburger toggle menu (auto-closes on link click).

2. **Hero Section (`HeroSection.tsx`)**
   - Full-viewport (`min-h-screen`), asymmetric 2-column desktop layout.
   - **Left:** Mono label (`Full-Stack Developer`), oversized split-line `h1` (`Manushi` / `Oza`), 2-line value proposition, 2 CTAs (`View My Work →` filled orange, `Get in Touch` outlined black), horizontal social icon row (GitHub, LinkedIn, Email).
   - **Right (desktop only):** Custom illustration (`hero-illustration.png` — developer with laptop, plants, and coffee).
   - **Bottom center:** Bouncing "Scroll to explore" indicator.

3. **About Section (`#about` — `AboutSection.tsx`)**
   - 2-column grid: square rounded portrait photo (`manushi-image.png`) on the left, 3 narrative paragraphs + `See my featured work →` link on the right.

4. **Projects / Work Section (`#work` — `Projects.tsx`)**
   - Organized into a **3-tier hierarchy**:
     - **Featured Projects (2 large 2-col cards):** Image with hover zoom + "Open Live Demo" overlay, title, description, pill tags, checkmark highlights, primary "Live Demo" CTA button, and separate outlined black GitHub icon link.
       1. *Blog Breeze* — Next.js, GraphQL, Headless CMS, JWT (`blogbreeze-graphql.vercel.app`, repo: `manushi1224/graphql-blogapp`)
       2. *GreenThumb* — Go, React, REST APIs, MySQL, Semantic Search (`green-thumb-seven.vercel.app`, repo: `manushi1224/green-thumb`)
     - **Selected Professional Work (2 medium text-only cards):** "Professional Project" badge, title, description, tags, arrow highlights (no screenshots).
       1. *Personalized E-commerce Platform* — Go, React, REST APIs, MySQL, Semantic Search, AI
       2. *News Aggregation & Management Platform* — Go, Gin, React, TypeScript, MySQL, GORM, JWT
     - **Other Projects (3 compact 3-col cards):** Thumbnail (or branded placeholder), optional "Professional" badge, short description, 3 tags, optional GitHub link.
       1. *Chatify — Real-Time Chat Application* — MERN, Socket.io, Peer.js, MongoDB
       2. *Employee Management System* — Full-Stack, CRUD Operations, Database Design
       3. *Guest Booking & Activity Management System* — Full-Stack, Real-Time, Database Design (branded "Hospitality & Itinerary" placeholder visual)

5. **Tech Stack Section (`#skills` — `TechStack.tsx`)**
   - 6 categories in a 3-column grid, each with a colored vertical accent bar and text-only pill badges:
     - **Frontend:** React.js, Next.js, TypeScript, Tailwind CSS, Bootstrap
     - **Backend:** Node.js, Go, Express.js, GraphQL, REST APIs, Gin
     - **Database:** MySQL, MongoDB, GORM, Redis
     - **Languages:** JavaScript, TypeScript, Go, Python, Java, HTML/CSS
     - **Tools & DevOps:** Docker, Git, CI/CD, Vercel, Goose Migrations
     - **AI & Search:** Semantic Search, Vector Embeddings, AI APIs, RAG
   - Bottom "Focus areas" note highlighting semantic search, vector embeddings, and scalable backends.

6. **Experience Section (`#experience` — `Experience.tsx`)**
   - Vertical timeline (desktop line + orange dot markers) with 2 cards at **200OK Solutions**:
     - *Full Stack Developer* (April 2025 – Present): 4 achievement bullets + 6 skill pills.
     - *Full Stack Developer (Trainee)* (November 2023 – March 2025): 4 achievement bullets + 6 skill pills.
   - Footer note stating openness to AI-integrated products, semantic search, and scalable backend roles.

7. **Contact Section & Footer (`#contact` — `ContactSection.tsx`)**
   - 2-column layout:
     - **Left:** "Let's Work Together", email (`manushi2003@gmail.com`) with `Mail` icon badge, GitHub (filled dark) & LinkedIn (outlined black) buttons.
     - **Right (desktop only):** Blurred orange/blue ambient orbs behind a floating "Ready to Collaborate?" card (`MailOpen` icon badge + "Send Email" CTA).
   - Minimal copyright footer (`© 2026 Manushi Oza`).

---

## 6. Existing Visual Assets

Available in `app/assets/`:
- `hero-illustration.png` — Custom developer illustration (laptop, plants, coffee).
- `manushi-image.png` — Personal portrait photo.
- `blogbreeze.png`, `green-thumb.png`, `chatify.png`, `ems.png` — Project screenshots currently in use.
- `bookthetic.png`, `canva.png` — Additional project/tool assets currently unused.
- `app/components/ui/TechStack.tsx` & `TechStackColor.tsx` — Full library of monochrome and color SVG tech icons (currently unused in the active `TechStack.tsx`).

---

## 7. Current Design Pain Points & Opportunities

Use these observations as starting points for design improvements:

1. **Generic Card Repetition:** Alternating white/`gray-50` bands with identical thin-bordered white cards feels safe and clean, but lacks a signature visual hook or editorial flair.
2. **Hero on Mobile/Tablet:** The hero illustration is hidden below `lg`, making smaller screens feel sparse and text-heavy.
3. **Professional Work Visual Gap:** The "Selected Professional Work" cards have no visual elements (architecture diagrams, UI mockups, metric callouts, or interactive previews), making them feel visually flat compared to Featured Projects.
4. **Tech Stack Monotony:** Six identical pill groups are scannable but visually monotonous. Could benefit from a bento grid, visual hierarchy (core vs. familiar), iconography (SVG icons already exist), or an interactive architecture/capability map.
5. **Navigation & Wayfinding:** No active-section scroll indicator on the sticky navbar.
6. **Low Interactivity / Motion:** No scroll reveals, subtle parallax, copy-to-clipboard email interaction, project detail modals/case studies, or dark/light mode option.

---

## 8. What Kind of Design Ideas I'm Looking For

When responding to this context, please help me explore:
- **2–3 distinct visual/aesthetic directions** (e.g., Editorial Minimalist, Bento/Product-Engineered, Dark Technical/AI-Forward, or Warm Tactile) with updated color palettes and typography pairings.
- **High-impact layout redesigns** for the Hero, Projects (especially making non-public *Professional Work* visually compelling without NDA screenshots), and Tech Stack sections.
- **Signature micro-interactions and interactive components** (e.g., interactive semantic-search/AI nod, architecture diagrams, case-study drawers, copy-email toast, subtle scroll animations).
- **Mobile-first improvements** so the experience feels intentional on smaller screens, not just stripped down.
- **Concrete Tailwind CSS / Next.js implementation suggestions** that stay fast, accessible, and maintainable.
