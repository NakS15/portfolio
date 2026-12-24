# Nakul Bukkawar · Backend & Full-Stack Engineer Portfolio

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)

<p align="center">
  <strong>A typographic, single-page portfolio: employer work first, side projects second, and an Ask endpoint that labels where each answer came from.</strong>
</p>

<p align="center">
  Built by <strong><a href="https://github.com/NakS15">Nakul Bukkawar</a></strong>, backend and full-stack engineer.
</p>

</div>

---

## ✦ Overview

This is my personal portfolio: a single-page Next.js site designed to read
like an engineering dossier. It leads with numbers from production work,
tells each employer's work once (grouped by product or client), and uses
dark and light ink/paper themes with one signal colour. Motion is reserved
for feedback and for revealing real information.

---

## ✦ What's on the Page

### 1. Hero and proof strip
- Name, current role, availability and notice date up front, plus a
  résumé download.
- A short fact sheet for current and previous roles, languages and certs.
- Four production numbers, each tagged with the company and client.

### 2. Experience and story
- One row per employer, with the work grouped by product (BMW) or client
  (IBM). All resume-sourced numbers are visible without clicking.
- A short first-person write-up of the FASTAG migration and how it led to
  architecture work at Bestseller India and BMW, with a small timeline.

### 3. Projects, stack and credentials
- Side projects as accessible expandable rows with highlights, links and an
  optional screenshot (TrellisLLM).
- A plain stack table, certifications and education.

### 4. Ask about my work
- A server-side assistant (`src/app/api/ask/route.ts`) answers from a
  written brief in `src/lib/bio.ts` via OpenRouter or the Anthropic API.
- Each answer is labelled as a model answer, prewritten fallback, or out of
  scope. Origin checks, rate limiting and a topic gate protect the endpoint.

### 5. Contact
- Large email link with copy-to-clipboard, the résumé PDF, profiles, and
  live Nagpur time for remote teams.

---

## ✦ Interaction Details

- **Theme wipe**: dark by default, with a light theme; the toggle reveals the
  next theme in a circle from the button via the View Transitions API, and
  the choice is remembered.
- **Interactive headline**: hovering, focusing or tapping "payments", "import
  forecasting" or "compliance data" shows the system behind it and lights up
  the matching hero metrics.
- **Toasts and collapse**: copying the email shows a toast with a drawn
  checkmark, and clearing the Ask transcript collapses each entry.

Metrics, section labels and the TrellisLLM screenshot are deliberately static:
numbers that roll or text that scrambles can be read or screenshotted
mid-animation, which is the wrong trade for facts a recruiter is checking.

All motion collapses to instant changes under `prefers-reduced-motion`.

---

## ✦ Tech Stack

| Domain | Technology | Description |
|---|---|---|
| **Framework** | [Next.js 14](https://nextjs.org/) (App Router) | Static page plus a server-only `/api/ask` route |
| **Language** | TypeScript | End-to-end type safety |
| **Styling** | Tailwind CSS 3 | Paper, ink, rule and signal colour tokens |
| **Type** | IBM Plex Sans + IBM Plex Mono | Loaded with `next/font` |
| **Motion** | [Framer Motion](https://www.framer.com/motion/) | Subtle reveals and expandable project rows |
| **AI** | Anthropic SDK + OpenRouter | Q&A over a hand-written bio, with a deterministic fallback |
| **Rate limiting** | Upstash Redis (optional) | Distributed limiter with an in-memory fallback |
| **Icons** | [Phosphor Icons](https://phosphoricons.com/) | Small set of functional icons |

---

## ✦ What's Covered

Employer work (in `experience`):

- **BMW TechWorks India**: MATCHA Compliance Data Platform and the CO2MOS
  Importer Platform (Importer Prognose Tool).
- **IBM**: Bestseller India's Fabric.ai data platform, HDFC Bank FASTAG
  migration (2M+ daily transactions), AT&T's Common Test Platform, and
  Horizon BCBS healthcare APIs.

Side projects (in `projects`):

- **RAG knowledge engine**: Retrieval-augmented generation over PostgreSQL +
  pgvector, grounded on the Anthropic API.
- **MCP tool server**: A Model Context Protocol server exposing a custom
  tool to an LLM client.
- **TrellisLLM**: A multi-provider LLM gateway (Groq, Gemini, OpenRouter)
  with tier routing, prompt-injection guardrails, and Redis + pgvector
  caching (in progress).
- **Kissan DocCheck**: A crop-insurance document checker that extracts
  fields with a local vision LLM and runs deterministic checks after human
  verification (demo uses fictional data).
- **Saree marketplace MVP**: Full-stack multi-vendor marketplace with
  separate customer/vendor/admin roles and Razorpay checkout (React,
  Node.js, MongoDB).

---

## ✦ Project Structure

```bash
portfolio/
├── src/
│   ├── app/
│   │   ├── page.tsx            # Single-page layout, section composition
│   │   ├── layout.tsx          # Root layout, fonts, metadata, JSON-LD
│   │   └── api/ask/route.ts    # Server-only AI endpoint
│   ├── components/              # One component per section/effect
│   └── lib/
│       ├── site.config.ts      # Single source of truth for all content
│       ├── bio.ts              # AI grounding context + fallback answers
│       └── rateLimit.ts        # Upstash-backed / in-memory rate limiter
├── public/                      # Resumes, logos, static assets
└── tailwind.config.ts            # Paper, ink, rule and signal tokens
```

---

## ✦ Getting Started Locally

### Prerequisites
- Node.js 18+

```bash
# Clone the repository
git clone https://github.com/NakS15/portfolio.git
cd portfolio

# Install dependencies
npm install

# Run the dev server
npm run dev
```

Then open `http://localhost:3000`.

### Production build

```bash
npm run build
npm start
```

---

## ✦ Make It Yours (One File)

Almost everything personal lives in **`src/lib/site.config.ts`**: name,
role, headline, proof numbers, stack, experience, projects, education,
certifications, and
social links all live there. The AI grounding text lives in
**`src/lib/bio.ts`**.

---

## ✦ Environment Variables

The "Ask about my work" demo calls a **server** route; your API key never touches
the browser. Copy `.env.example` to `.env.local` to enable real AI answers
(optional; without a key, the demo runs on curated fallback answers so it
never looks broken):

```bash
ANTHROPIC_API_KEY=
AI_MODEL=claude-3-5-haiku-latest

# Optional: distributed rate limiting via Upstash Redis
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

OpenRouter (`OPENROUTER_API_KEY` / `OPENROUTER_MODEL`) is also supported and
is tried first if set.

---

## ✦ Deployment

- **Vercel** (recommended): import the repo at
  [vercel.com/new](https://vercel.com/new); the Next.js framework preset is
  auto-detected.
- Add environment variables under Project → Settings → Environment
  Variables, then deploy.
- Works on any Node host that supports Next.js
  (`npm run build && npm start`).

---

## ✦ Connect & Socials

- **Portfolio**: [nakulbukkawar-portfolio.vercel.app](https://nakulbukkawar-portfolio.vercel.app/)
- **GitHub**: [@NakS15](https://github.com/NakS15)
- **LinkedIn**: [in/nakul-bukkawar](https://www.linkedin.com/in/nakul-bukkawar-115a89204/)
- **Credly**: [AWS, GCP & Azure badges](https://www.credly.com/users/nakul-bukkawar)
- **Email**: [nakulbukkawar07@gmail.com](mailto:nakulbukkawar07@gmail.com)

---

## ✦ Notes

- **Sharing & SEO**: a generated Open Graph image (`src/app/opengraph-image.tsx`),
  `robots.txt`, `sitemap.xml`, JSON-LD person data, and a styled 404 page.
- **Old résumé links**: `/Nakul-Bukkawar-GenAI.pdf` and
  `/Nakul-Bukkawar-FullStack.pdf` permanently redirect to the current résumé.
- **Navigation**: the nav highlights the section in view, shows reading
  progress, and adds a scrollable section row on mobile.
- **Accessibility & motion**: project rows use real buttons with
  `aria-expanded`, the page has a skip link, and motion collapses under
  `prefers-reduced-motion`.
- **Private work**: employer and client projects are marked as private
  codebases instead of linking to repositories that cannot be shared.
- **Theme tokens** live in `tailwind.config.ts`: `paper`, `ink`, `rule`, and
  the sparingly used `signal` colour.
