# Onboarding Design Polish Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.
> **CRITICAL:** Each task MUST use the `frontend-design:frontend-design` skill for implementation. Do NOT use generic agents.

**Goal:** Redesign all onboarding pages to production-grade visual quality — the current implementation is functional but visually generic and does not match the spec's intent.

**Architecture:** Rewrite each page in-place using the existing data layer (`lib/onboarding-data.ts`) and theme system (`lib/theme.ts`). No new files — just better design for existing ones.

**Tech Stack:** Next.js 16, React 19, Tailwind CSS 4, Lucide React, existing theme system.

**Spec:** `docs/superpowers/specs/2026-03-18-onboarding-redesign-design.md`

**Reference for quality bar:** `poc/app/(app)/page.tsx` — the existing dashboard sets the standard. Ring SVGs, feed cards, color usage, spacing, typography, animations. Every onboarding page must match or exceed this quality.

---

## What's wrong with current implementation

1. **Email page** — bare input, no personality, no brand presence
2. **Perfil page** — functional but the step indicator (1,2,3 dots) is from the old design, needs to match new flow
3. **Preguntas (persona + empresa)** — too empty, generic card, needs illustration/visual element per question category, better transitions
4. **Riesgos (persona + empresa)** — the calculating effect was added but the reveal and cards are still basic. Need dramatic presentation matching the "máquina de conversión" intent
5. **Subida (persona + empresa)** — acceptable but basic
6. **Empresa datos** — Google Forms energy. Needs premium form design
7. **Empresa home** — TERRIBLE. Flat list of generic cards. Missing: prominent exposure number, category sections with real visual hierarchy, the sales-oriented CTA copy, differentiation from persona home
8. **Persona home** — functional but could be more polished, rings work but feed cards are basic

## File Structure

### Files to rewrite (complete rewrite, not patches)

| File | Problem | Design direction |
|---|---|---|
| `poc/app/onboarding/email/page.tsx` | Bare | Split layout: left side brand/illustration, right side form. Or full-width centered with decorative background elements |
| `poc/app/onboarding/perfil/page.tsx` | Old step indicator | Remove step dots, clean up for new flow |
| `poc/app/onboarding/persona/preguntas/page.tsx` | Empty | Rich question cards with category-specific decorative elements, smooth transitions |
| `poc/app/onboarding/empresa/preguntas/page.tsx` | Empty | Same + category intro screens need visual punch |
| `poc/app/onboarding/persona/riesgos/page.tsx` | Basic reveal | Dramatic presentation, big number hero, cards that feel urgent |
| `poc/app/onboarding/empresa/riesgos/page.tsx` | Basic reveal | Same but PYME tone, grouped by category with visual hierarchy |
| `poc/app/onboarding/empresa/datos/page.tsx` | Google Forms | Premium form: subtle gradients, grouped sections, floating labels |
| `poc/app/onboarding/empresa/home/page.tsx` | TERRIBLE | Complete rewrite: exposure hero section, category blocks with visual weight, sales-oriented CTAs |
| `poc/app/onboarding/persona/home/page.tsx` | Basic | Polish: better ring presentation, richer feed cards, more intentional layout |

---

## Chunk 1: Core pages rewrite

### Task 1: Rewrite email + perfil pages

**Files:**
- Rewrite: `poc/app/onboarding/email/page.tsx`
- Rewrite: `poc/app/onboarding/perfil/page.tsx`

- [ ] **Step 1: Use frontend-design skill to rewrite email page**

Design brief for the frontend designer:
- Split or hero layout with brand presence
- Tribu branding visible (purple/teal palette from theme)
- Decorative background: subtle gradient or geometric shapes using theme colors
- The email input should feel premium: large, generous padding, beautiful focus states
- Subtle motion: fade-in on mount
- Must read/write state via encodeState/decodeState from @/lib/onboarding-data
- All colors from @/lib/theme

- [ ] **Step 2: Use frontend-design skill to rewrite perfil page**

Design brief:
- Remove old step dots (1,2,3) — they don't match the new flow
- The two cards (Persona/Empresa) should be visually rich: larger, with gradient hover effects, iconography
- Subtle decorative background matching email page
- Read state from ?s= param, encode type into state for next page
- Route persona to /onboarding/persona/preguntas, empresa to /onboarding/empresa/industria

- [ ] **Step 3: Verify and commit**

```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/onboarding/email
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/onboarding/perfil
git -C /Users/elfederiko/Carldish/tribu-repo add poc/app/onboarding/email/page.tsx poc/app/onboarding/perfil/page.tsx
git -C /Users/elfederiko/Carldish/tribu-repo commit -m "redesign: email and perfil pages — premium visual quality"
```

---

### Task 2: Rewrite preguntas pages (persona + empresa)

**Files:**
- Rewrite: `poc/app/onboarding/persona/preguntas/page.tsx`
- Rewrite: `poc/app/onboarding/empresa/preguntas/page.tsx`

- [ ] **Step 1: Use frontend-design skill to rewrite persona preguntas**

Design brief:
- Each question should feel like its own "scene" — not just text in a card
- Decorative background element that changes color/shape per question category
- Large icon with layered visual treatment (gradients, shadows, not just flat circle)
- Question text prominent, subtitle subtle
- Button labels must match: hijos="Sí/No", viaje="Sí, viajo/No viajo", others="Sí, tengo/No tengo"
- Smooth cross-fade transition between questions (not just instant swap)
- Progress bar with percentage, step label
- Back button
- Data: personaQuestions from @/lib/onboarding-data, state via ?s= param

- [ ] **Step 2: Use frontend-design skill to rewrite empresa preguntas**

Same design treatment plus:
- Category transition screens ("Ahora hablemos de tu equipo") should be visually distinct — full-screen moment with category icon and intro text
- Questions filtered by industry via getEmpresaQuestions(industryId)
- Progress across all questions (not per category)
- categoryLabels from @/lib/onboarding-data for transition screen text

- [ ] **Step 3: Verify and commit**

```bash
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/onboarding/persona/preguntas
curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/onboarding/empresa/preguntas
git -C /Users/elfederiko/Carldish/tribu-repo add poc/app/onboarding/persona/preguntas/page.tsx poc/app/onboarding/empresa/preguntas/page.tsx
git -C /Users/elfederiko/Carldish/tribu-repo commit -m "redesign: preguntas pages — rich visuals, smooth transitions, correct labels"
```

---

### Task 3: Rewrite riesgos pages (persona + empresa)

**Files:**
- Rewrite: `poc/app/onboarding/persona/riesgos/page.tsx`
- Rewrite: `poc/app/onboarding/empresa/riesgos/page.tsx`

- [ ] **Step 1: Use frontend-design skill to rewrite persona riesgos**

Design brief:
- Phase 1: "Calculating" animation (2.5s) — premium spinner/ring animation, "Analizando tus respuestas..." text, progress bar filling
- Phase 2: Dramatic reveal
  - Big number counts up from $0 to total (requestAnimationFrame, formatCurrency)
  - "en riesgo" text fades in
  - Subtitle: "Esto es lo que podrías tener que pagar de tu bolsillo si algo pasa"
  - The number should be in a hero section with subtle gradient background (risk-tinted)
  - Risk cards slide in staggered, each card visually rich:
    - Icon with colored background
    - Insurance type + emotional copy (use riskCopyWithKids when hasKids=true)
    - CTA pill: "Protegete desde X UF/mes"
    - Cards should feel urgent (subtle risk-colored left border or accent)
  - If all covered: celebration state with confetti-like animation or big check mark
- Footer: "Siguiente" (bg-cta), "Saltar por ahora" (text link)
- Data from personaQuestions, state via ?s=

- [ ] **Step 2: Use frontend-design skill to rewrite empresa riesgos**

Same structure but:
- Calculating text: "Analizando el riesgo de tu negocio..."
- PYME copy throughout
- Risk cards GROUPED BY CATEGORY with visual category headers
- "Tu negocio tiene $XXXM de exposición"
- "Lo que construiste puede estar en riesgo"
- CTA: "Cubrí tu negocio desde X UF/mes"

- [ ] **Step 3: Verify and commit**

```bash
git -C /Users/elfederiko/Carldish/tribu-repo add poc/app/onboarding/persona/riesgos/page.tsx poc/app/onboarding/empresa/riesgos/page.tsx
git -C /Users/elfederiko/Carldish/tribu-repo commit -m "redesign: riesgos pages — calculating effect, dramatic reveal, rich cards"
```

---

### Task 4: Rewrite empresa datos page

**Files:**
- Rewrite: `poc/app/onboarding/empresa/datos/page.tsx`

- [ ] **Step 1: Use frontend-design skill to rewrite datos**

Design brief:
- Title: "Contanos sobre tu negocio"
- Subtitle: "Con estos datos podemos preparar cotizaciones personalizadas"
- Premium form inside a rich card with subtle gradient border
- Fields grouped visually:
  - Group 1: Nombre + RUT (side by side on desktop)
  - Group 2: Rubro (pre-populated from industry name in state)
  - Group 3: Empleados as selectable chips (elegant, not basic pills)
  - Group 4: Flota toggle + conditional vehicle count with slide animation
- Each input: generous padding, rounded-xl, subtle icon on left, floating or top-aligned label
- Focus states: accent border + ring glow
- "Continuar" button at bottom
- Data: employeeRanges from @/lib/onboarding-data, state via ?s=

- [ ] **Step 2: Verify and commit**

```bash
git -C /Users/elfederiko/Carldish/tribu-repo add poc/app/onboarding/empresa/datos/page.tsx
git -C /Users/elfederiko/Carldish/tribu-repo commit -m "redesign: empresa datos page — premium form design"
```

---

### Task 5: Rewrite empresa home (CRITICAL — worst page)

**Files:**
- Rewrite: `poc/app/onboarding/empresa/home/page.tsx`

- [ ] **Step 1: Use frontend-design skill to completely rewrite empresa home**

Design brief — this is the most important page, it's a SALES DASHBOARD:

Reference the existing dashboard at `poc/app/(app)/page.tsx` for quality bar. This page must match or exceed that level.

Structure:
1. **Navbar** at top (import from @/components/navbar)
2. **Hero section**: Company name + industry badge + MASSIVE exposure number
   - The exposure number should dominate: text-5xl or text-6xl, bold, risk color
   - Subtle gradient background behind the hero (risk-tinted)
   - "Lo que construiste puede estar en riesgo" subtitle
3. **Category sections** with real visual weight:
   - "Protección del negocio" — section with accent-colored header bar
   - Cards for uncovered risks: icon, type, PYME copy, "Cubrí tu negocio desde X UF/mes"
   - Cards for covered items: green check, "Cubierto" badge
   - "Tu equipo (X empleados)" — section with different accent
   - Employee-related risks with copy mentioning employee range
   - "Activos y operación" — third section
4. **Visual differentiation from persona home**: NO rings, NO score gauge. This is category-grouped risk cards oriented to ACTION.
5. **Register CTA** at bottom: "Creá tu cuenta para tu negocio" with password input
6. **Animation**: staggered fade-in for sections (like existing dashboard does)

Must use: colors, alpha, gradients, shadows from @/lib/theme
Data: industries, getEmpresaQuestions, categoryLabels from @/lib/onboarding-data
State via ?s= param (answers, industryId, companyName, employeeRange, uploads)

- [ ] **Step 2: Verify and commit**

```bash
git -C /Users/elfederiko/Carldish/tribu-repo add poc/app/onboarding/empresa/home/page.tsx
git -C /Users/elfederiko/Carldish/tribu-repo commit -m "redesign: empresa home — sales dashboard with visual hierarchy and PYME copy"
```

---

### Task 6: Polish persona home

**Files:**
- Rewrite: `poc/app/onboarding/persona/home/page.tsx`

- [ ] **Step 1: Use frontend-design skill to polish persona home**

Design brief:
- Match quality of existing dashboard (`poc/app/(app)/page.tsx`)
- Navbar at top
- Header: "Hola, [username]" + "Plan Personal" badge
- Exposure number in hero section (same treatment as empresa but personal tone)
- Protection rings: keep the SVG ring pattern but make it more polished — better spacing, subtle shadows, smoother animations
- Action feed: richer cards matching the existing dashboard's feed style (icon, copy, CTA pill with shadow)
- Uploaded policies section
- Register CTA at bottom
- Staggered animations throughout

- [ ] **Step 2: Verify and commit**

```bash
git -C /Users/elfederiko/Carldish/tribu-repo add poc/app/onboarding/persona/home/page.tsx
git -C /Users/elfederiko/Carldish/tribu-repo commit -m "redesign: persona home — polished dashboard matching existing quality bar"
```

---

### Task 7: Polish subida pages

**Files:**
- Rewrite: `poc/app/onboarding/persona/subida/page.tsx`
- Rewrite: `poc/app/onboarding/empresa/subida/page.tsx`

- [ ] **Step 1: Use frontend-design skill to polish both subida pages**

Design brief:
- Same visual language as the rest of the redesigned onboarding
- Upload cards with better visual treatment: dashed borders, hover effects, smooth uploaded state transition
- AI message with Sparkles icon should feel premium

- [ ] **Step 2: Verify and commit**

```bash
git -C /Users/elfederiko/Carldish/tribu-repo add poc/app/onboarding/persona/subida/page.tsx poc/app/onboarding/empresa/subida/page.tsx
git -C /Users/elfederiko/Carldish/tribu-repo commit -m "redesign: subida pages — polished upload experience"
```
