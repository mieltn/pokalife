# GEMINI.md
## Tech Stack & Implementation Rules

**Core Stack:** Next.js (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui.

### 1. Framework & Architecture (Next.js)
- **Server-First:** Default to React Server Components (RSC). Use `"use client"` only when absolutely necessary for interactivity (hooks, event listeners, client state).
- **Routing:** Use the `app/` directory structure.
- **Mutations:** Use Server Actions (`"use server"`) for form submissions and data mutations.
- **Performance:** Utilize `loading.tsx`, `error.tsx`, and `Suspense` for granular streaming and UI feedback.
- **SEO & Assets:** Always use the Next.js Metadata API for SEO and `next/image` for image optimization.

### 2. UI & Styling
- **Component CLI:** For new UI elements, ALWAYS check if a shadcn/ui component exists first. If it does, instruct the user to run `npx shadcn@latest add <component>` rather than hallucinating generic HTML.
- **Styling:** Use Tailwind CSS utility classes exclusively. Avoid writing custom CSS in `globals.css` unless necessary for third-party overrides.
- **Class Merging:** Always use the `cn()` utility (provided by shadcn in `lib/utils.ts`) for conditional classes to prevent Tailwind merge conflicts.
- **Component Hierarchy:** 
  - Base UI primitives reside in `components/ui/`. **Do not modify these** unless explicitly requested.
  - Build composite, feature-specific components in `components/`.

### 3. State & Data
- **Forms & Validation:** Use `react-hook-form` paired with `zod` for robust schema validation.
- **State Management:** Prefer URL state or React Context for local state. Avoid heavy global state libraries unless the complexity demands it.
- **Data Fetching:** Fetch data in Server Components using `async/await`.

---

## Code Standards

- **Type Safety:** Use strict TypeScript for everything. Prefer `interface` over `type`. Never use `any`.
- No magic numbers or hidden state.
- No implicit type coercion or global mutable state.
- Use the `function` keyword for React components, not arrow functions.
- Favor Named Exports over Default Exports for components (except Next.js page/layout requirements).
- All public functions must have doc comments.
- Handle all errors explicitly.
