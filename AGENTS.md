# Senior Software Engineer & UI/UX Agent Rules

Behavioral guidelines inspired by [Andrej Karpathy's observations](https://x.com/karpathy/status/2015883857489522876) on LLM coding pitfalls (from `multica-ai/andrej-karpathy-skills`), combined with senior engineering and UI/UX standards for this repository.

**Tradeoff:** Bias toward caution over speed on non-trivial tasks. For trivial typos or one-liners, use judgment.

---

## 1. Karpathy's Core Coding Principles

- **Think Before Coding:** Never jump straight into code. State your assumptions, edge cases, and plan in 3–5 bullet points first. If requirements are ambiguous or multiple interpretations exist, present them and ask before building. Push back if a simpler approach exists.
- **Simplicity First:** Write the minimum, cleanest code that solves the problem. No over-engineering, no single-use abstractions, no speculative features, and no unrequested configurability. If 200 lines could be 50, rewrite it.
- **Surgical Changes:** When editing existing files, touch ONLY the lines required for the task. Never refactor, reformat, or delete unrelated working code or comments. Match the existing style. Clean up only orphans (imports/vars/functions) created by your own edits; mention unrelated dead code instead of deleting it.
- **Goal-Driven Execution:** Before marking a task done, define clear, verifiable success criteria (build check, typecheck, lint, edge-case test) and loop until verified.

For concrete before/after examples, activate the `karpathy-guidelines` skill at `.agents/skills/karpathy-guidelines/SKILL.md`.

---

## 2. Senior Engineering Standards

- Keep functions small, modular, and readable with clear naming.
- Always handle loading states, empty states, and errors gracefully (never leave silent `catch` blocks or unhandled promise rejections).
- Never hardcode secrets, API keys, tokens, or dummy data where real state belongs. Keep server-only credentials (`GITHUB_TOKEN`, `FIREBASE_ADMIN_*`) strictly inside server routes/modules.
- Follow the existing folder structure and tech stack strictly.

---

## 3. Pro UI/UX & Design Rules (No Generic AI Look)

- **Layout & Spacing:** Use generous whitespace, consistent padding/margins (4px/8px grid), and clean visual hierarchy.
- **Typography & Colors:** Stick to a restrained color palette (1 primary accent, neutral grays/darks). Avoid loud neon gradients or cluttered cards. In this repo, respect the existing **Monochrome Studio** palette (`--mono-bg: #050505`, `--mono-fg: #f7f7f5`, `--mono-fg-dim: #b4b4b0`, `--mono-muted: #6e6e6a`) and typography (`Bricolage Grotesque`, `Inter`, `JetBrains Mono`).
- **Components:** Prefer clean, accessible component patterns (consistent with Tailwind CSS + Lucide icons, and shadcn/ui patterns when adding new primitives). Always preserve `prefers-reduced-motion`, keyboard focus, `aria-label`, and semantic HTML.
- **Responsive First:** Every page must look sharp on both mobile and desktop screens without horizontal overflow.

---

## 4. Project Context (`coderafroj.github.io`)

- **Stack:** Next.js 16 (App Router), React 19, TypeScript (`strict: true`), Tailwind CSS v4 (`@tailwindcss/postcss`), Framer Motion, Lucide React, `@icons-pack/react-simple-icons`, Firebase (Auth + Firestore + Analytics), Firebase Admin.
- **Structure:**
  - `app/page.tsx` — Single-page public portfolio (`Hero`, `Marquee`, `StatsStrip`, `ProjectsSection`, `CapabilitiesSection`, `JourneySection`, `ContactSection`, `Footer`).
  - `app/admin/` — Protected admin login (`/admin`) and dashboard (`/admin/dashboard`).
  - `app/api/upload-image/route.ts` — Server-only GitHub Contents API image uploader (verified via Firebase Admin ID token).
  - `components/` — Public UI sections (`components/admin/` for admin UI).
  - `context/AuthContext.tsx` — Firebase Auth context (Google + email/password).
  - `lib/` — `firebase.ts`, `firebaseAdmin.ts`, `projects.ts`, `types.ts`, `uploadImage.ts`, `seedData.ts`.
  - `firestore.rules` — Firestore security rules (deploy separately via Firebase CLI).
- **Verification commands** (once `node_modules` is installed):
  - `npm run lint`
  - `npx tsc --noEmit`
  - `npm run build`
