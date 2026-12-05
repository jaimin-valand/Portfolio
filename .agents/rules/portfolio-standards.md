---
trigger: always_on
description: Strict Next.js App Router, TypeScript, Tailwind CSS, and Apple-inspired Bento UI engineering standards for Jaimin Valand's portfolio.
---

# Portfolio Engineering & Design Rules

## 1. Core Stack & Library Constraints
- **Framework:** Use Next.js App Router (`src/app/`), React 19+, and strict TypeScript (`"strict": true`). Never use the legacy `pages/` router.
- **Styling:** Use Tailwind CSS utility classes exclusively. Do not create separate `.css` or `.module.css` files unless defining global `@theme` tokens or keyframe animations in `globals.css`.
- **Icons & Motion:** Use `lucide-react` for all icons and `framer-motion` for layout transitions and spring physics.
- **Package Discipline:** Do not install new npm packages unless explicitly authorized by the user. Prefer native Web APIs, React state, and clean SVG/CSS diagrams over heavy charting or 3D libraries.

## 2. Apple-Inspired Visual & Design System
- **Color Palette (Strict Tokens):**
  - Page Canvas Background: `#F8F9FA` (Porcelain Gray)
  - Elevated Bento Card Surface: `#FFFFFF` (Pure White)
  - Highlight / Conversion Surface: `#F5F3EE` (Warm Cream)
  - Primary Ink / Headings: `#111827` (Slate 900)
  - Secondary Body Text: `#4B5563` (Gray 600)
  - Hairline Card Borders: `1px solid #E5E7EB` (Gray 200)
  - Primary Accent / Interactive Focus: `#2563EB` (Crisp Cobalt Blue)
- **Layout & Alignment:**
  - Constrain primary content inside a centered `max-w-[1120px]` container with `px-4 sm:px-6` horizontal padding.
  - Use a 12-column responsive Bento grid (`grid-cols-1 md:grid-cols-12 gap-6`) for project showcases.
  - Standardize card geometry to `rounded-2xl` (`16px`), `p-6 sm:p-8` internal padding, and subtle hover elevation (`transition-all duration-200 hover:border-gray-300 hover:shadow-sm`).
- **Typography & Hierarchy:**
  - Use clean sans-serif typography (`Inter` or system Apple stack `-apple-system, BlinkMacSystemFont`) with `tabular-nums` on all metrics, percentages, and latencies.
  - Use monospace (`JetBrains Mono` or `Geist Mono`) strictly for code snippets, CLI commands, `Cmd+K` shortcuts, and architecture tags.

## 3. Portfolio Content & 3-Pillar Domain Rules
- Represent Jaimin Valand's three core pillars accurately without generic placeholder text ("Lorem ipsum" is strictly banned):
  1. **Data & Business Analytics:** UK pharmaceutical/healthcare prescribing & demand analytics (Python, SQL, Power BI).
  2. **AI Engineering & Automation:** Multi-provider Shared AI Gateway (Gemini, OpenAI, Anthropic, Local Ollama, Local Whisper), security/metering controls, and n8n/Python pipelines.
  3. **Commercial Web & Product Builds:** Client web applications including hospitality QR table ordering/booking platforms and automated driving tuition platforms with Google Sheets/Apps Script webhooks and AI chat/voice workflows.
- Never use broken external image URLs. Render crisp, bespoke inline SVG architectural diagrams, interactive UI mockups, and live component sandboxes inside Bento cards.

## 4. Next.js & TypeScript Coding Standards
- **Server vs. Client Components:** Default to React Server Components (`app/**/page.tsx`, `layout.tsx`). Add `"use client"` only to leaf interactive components (e.g., `CmdKPalette`, `PillarFilter`, `GatewaySimulator`, `CaseStudyDrawer`).
- **Type Safety:** Explicitly type all props, project data schemas, and filter states in `src/types/portfolio.ts`. Never use `any` or `@ts-ignore`.
- **Component Organization:**
  - `src/components/layout/` — Sticky glassmorphic navbar, footer, container wrappers.
  - `src/components/bento/` — Bento grid cards, interactive AI Gateway router, Pharma metric toggles.
  - `src/components/interactive/` — Global `Cmd+K` command palette, Executive/Architect view toggle, slide-over Case Study drawer.
  - `src/data/projects.ts` — Single source of truth for all project metadata, metrics, and case study breakdowns.

## 5. Accessibility, Performance & Motion
- Respect `prefers-reduced-motion` on all Framer Motion animations.
- Ensure every interactive button, filter tab, modal, and `Cmd+K` dialog supports full keyboard navigation (`Escape` to close, arrow keys to navigate, visible focus rings `focus-visible:ring-2 focus-visible:ring-blue-600`).
- Keep client bundle size lean so Lighthouse Performance and Accessibility scores remain above 95.

## 6. Agent Execution & Safety Guardrails
- **Plan Before Large Edits:** For multi-file structural changes, outline the affected files and component hierarchy before modifying code.
- **Verify Builds:** After creating or modifying TypeScript/TSX files, run `npm run build` (or `npx tsc --noEmit`) and verify zero TypeScript or ESLint errors before marking a task complete.
- **Filesystem Safety:** Never modify files outside the workspace directory, never commit `.env` secrets, and never delete existing project data files without explicit confirmation.
