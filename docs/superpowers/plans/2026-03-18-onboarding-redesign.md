# Onboarding Redesign Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build dual onboarding flows (Persona/Empresa) with progressive data capture, industry-specific questions, risk exposure screens, and differentiated home previews.

**Architecture:** Next.js 16 app router with separate route segments per flow. Shared onboarding layout strips Navbar/AIChat. All onboarding data lives in a new `lib/onboarding-data.ts` file. State flows via URL search params between pages (POC — no backend, no context/store).

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, Lucide React icons, existing theme system (`lib/theme.ts` + `globals.css`).

**Spec:** `docs/superpowers/specs/2026-03-18-onboarding-redesign-design.md`

---

## File Structure

### New files

| File | Responsibility |
|---|---|
| `poc/lib/onboarding-data.ts` | All onboarding mock data: persona questions, empresa industries, industry→question mapping, risk amounts, UF prices, copy for persona/empresa |
| `poc/app/onboarding/layout.tsx` | Clean layout — logo only, no navbar/AIChat. Progress bar is NOT in the layout — each page renders its own progress bar with its own data. |
| `poc/app/onboarding/email/page.tsx` | Email capture — first step, lead minimum |
| `poc/app/onboarding/persona/preguntas/page.tsx` | 7 personal questions, one at a time, Sí/No |
| `poc/app/onboarding/persona/riesgos/page.tsx` | Risk exposure screen — emotional/family tone |
| `poc/app/onboarding/persona/subida/page.tsx` | Upload policies based on "Sí" answers |
| `poc/app/onboarding/persona/home/page.tsx` | Home preview — rings, feed, CTA register |
| `poc/app/onboarding/empresa/industria/page.tsx` | Industry selection — 8 cards |
| `poc/app/onboarding/empresa/preguntas/page.tsx` | Industry-specific questions by category, one at a time |
| `poc/app/onboarding/empresa/riesgos/page.tsx` | Risk exposure screen — PYME/operational tone |
| `poc/app/onboarding/empresa/datos/page.tsx` | Company data form — premium design |
| `poc/app/onboarding/empresa/subida/page.tsx` | Upload corporate policies |
| `poc/app/onboarding/empresa/home/page.tsx` | Home preview — risk cards by category, no rings |

### Modified files

| File | Change |
|---|---|
| `poc/app/onboarding/perfil/page.tsx` | Update links to route to `/onboarding/persona/preguntas` or `/onboarding/empresa/industria` based on selection. Pass type via search params. |
| `poc/app/layout.tsx` | No changes needed — onboarding layout.tsx overrides it for `/onboarding/*` routes. |
| `poc/lib/theme.ts` | Add any missing semantic tokens needed by onboarding (e.g., `onboarding` bg, input focus colors). |

### Files to delete

| File | Reason |
|---|---|
| `poc/app/onboarding/preguntas/page.tsx` | Replaced by `/persona/preguntas` and `/empresa/preguntas` |
| `poc/app/onboarding/subida/page.tsx` | Replaced by `/persona/subida` and `/empresa/subida` |

---

## State Management

POC approach: pass state between pages via URL search params (encoded JSON). No backend, no React context, no localStorage.

- `/onboarding/email` → passes `?email=user@example.com` forward
- `/onboarding/perfil` → passes `?email=...&type=persona` or `?email=...&type=empresa`
- Each subsequent page reads params from the previous step and appends its own data

Helper function in `lib/onboarding-data.ts`:
```typescript
export function encodeOnboardingState(state: Record<string, unknown>): string {
  return btoa(JSON.stringify(state));
}
export function decodeOnboardingState(encoded: string): Record<string, unknown> {
  return JSON.parse(atob(encoded));
}
```

Each page reads `?s=<encoded>` and writes the updated state back into the next link's `?s=<encoded>`.

---

## Chunk 1: Foundation — Data, Layout, Email, Perfil Update

### Task 1: Create onboarding data file

**Files:**
- Create: `poc/lib/onboarding-data.ts`

- [ ] **Step 1: Create the onboarding data file with all types and data**

```typescript
// poc/lib/onboarding-data.ts

// ── State encoding ──
export function encodeState(state: Record<string, unknown>): string {
  return encodeURIComponent(btoa(JSON.stringify(state)));
}
export function decodeState(encoded: string): Record<string, unknown> {
  try {
    return JSON.parse(atob(decodeURIComponent(encoded)));
  } catch {
    return {};
  }
}

// ── Persona questions ──
export interface PersonaQuestion {
  id: string;
  question: string;
  subtitle: string;
  icon: string;
  /** If "no", this is the risk exposure in CLP */
  riskAmount: number;
  /** Risk description for persona (emotional/family) */
  riskCopy: string;
  /** Risk copy when user has kids */
  riskCopyWithKids?: string;
  /** Insurance type label */
  insuranceType: string;
  /** Suggested UF/month price */
  ufPrice: number;
}

export const personaQuestions: PersonaQuestion[] = [
  {
    id: "hijos",
    question: "¿Tenés hijos?",
    subtitle: "Esto nos ayuda a personalizar tu análisis de riesgo",
    icon: "baby",
    riskAmount: 0,
    riskCopy: "",
    insuranceType: "",
    ufPrice: 0,
  },
  {
    id: "auto",
    question: "¿Tenés auto o vehículo?",
    subtitle: "Incluye auto, moto, camioneta u otro vehículo",
    icon: "car",
    riskAmount: 18000000,
    riskCopy: "Un accidente sin seguro puede costarte años de ahorro",
    riskCopyWithKids: "Un accidente sin seguro puede costarte años de ahorro — con hijos, no te podés dar ese lujo",
    insuranceType: "Seguro Automotriz",
    ufPrice: 1.2,
  },
  {
    id: "propiedad",
    question: "¿Tenés una propiedad?",
    subtitle: "Incluye propiedad propia con o sin hipoteca",
    icon: "home",
    riskAmount: 85000000,
    riskCopy: "Un incendio o terremoto podría dejarte sin tu hogar",
    riskCopyWithKids: "Un incendio o terremoto podría dejar a tu familia en la calle",
    insuranceType: "Seguro de Hogar",
    ufPrice: 0.8,
  },
  {
    id: "salud",
    question: "¿Tenés seguro de salud complementario?",
    subtitle: "Adicional a tu plan de salud obligatorio",
    icon: "stethoscope",
    riskAmount: 15000000,
    riskCopy: "Una urgencia médica podría costarte millones de tu bolsillo",
    riskCopyWithKids: "Una urgencia médica de tus hijos podría costarte millones",
    insuranceType: "Seguro de Salud",
    ufPrice: 1.1,
  },
  {
    id: "vida",
    question: "¿Tenés seguro de vida?",
    subtitle: "Cobertura por fallecimiento o invalidez",
    icon: "heart-pulse",
    riskAmount: 120000000,
    riskCopy: "Si te pasa algo, ¿quién cubre tus deudas y gastos?",
    riskCopyWithKids: "Si te pasa algo, tu familia queda sin ingresos — tus hijos dependen de vos",
    insuranceType: "Seguro de Vida",
    ufPrice: 0.7,
  },
  {
    id: "rc",
    question: "¿Tenés seguro de responsabilidad civil?",
    subtitle: "Protección ante demandas de terceros",
    icon: "shield-alert",
    riskAmount: 8500000,
    riskCopy: "Una demanda de un tercero sale directo de tu bolsillo",
    insuranceType: "Seguro de Resp. Civil",
    ufPrice: 0.5,
  },
  {
    id: "viaje",
    question: "¿Viajás al exterior con frecuencia?",
    subtitle: "Para cobertura médica y equipaje en el exterior",
    icon: "plane",
    riskAmount: 3200000,
    riskCopy: "Un imprevisto en el exterior puede arruinarte el viaje y el bolsillo",
    insuranceType: "Seguro de Viaje",
    ufPrice: 0.2,
  },
];

// ── Empresa industries ──
export interface Industry {
  id: string;
  name: string;
  subtitle: string;
  icon: string;
}

export const industries: Industry[] = [
  { id: "tech", name: "Tecnología", subtitle: "Software, SaaS, startups", icon: "monitor" },
  { id: "gastro", name: "Gastronomía", subtitle: "Restaurantes, bares, catering", icon: "utensils" },
  { id: "construccion", name: "Construcción", subtitle: "Obras, contratistas, inmobiliarias", icon: "hard-hat" },
  { id: "retail", name: "Comercio / Retail", subtitle: "Tiendas, e-commerce, distribución", icon: "store" },
  { id: "servicios", name: "Servicios Profesionales", subtitle: "Consultoría, legal, contable", icon: "briefcase" },
  { id: "transporte", name: "Transporte / Logística", subtitle: "Fletes, courier, almacenaje", icon: "truck" },
  { id: "salud", name: "Salud / Clínicas", subtitle: "Consultorios, centros médicos, farmacias", icon: "heart-pulse" },
  { id: "manufactura", name: "Manufactura", subtitle: "Fábricas, producción, procesamiento", icon: "factory" },
];

// ── Empresa questions by category ──
export type EmpresaCategory = "negocio" | "empleados" | "activos";

export interface EmpresaQuestion {
  id: string;
  question: string;
  subtitle: string;
  icon: string;
  category: EmpresaCategory;
  /** Which industries see this question */
  industries: string[];
  riskAmount: number;
  /** Risk copy — PYME/operational tone */
  riskCopy: string;
  insuranceType: string;
  ufPrice: number;
}

export const categoryLabels: Record<EmpresaCategory, { title: string; intro: string }> = {
  negocio: {
    title: "Protección del negocio",
    intro: "Hablemos de cómo proteger lo que construiste",
  },
  empleados: {
    title: "Protección de tu equipo",
    intro: "Ahora hablemos de tu equipo",
  },
  activos: {
    title: "Activos y operación",
    intro: "Veamos tus activos y operación",
  },
};

const ALL = ["tech", "gastro", "construccion", "retail", "servicios", "transporte", "salud", "manufactura"];

export const empresaQuestions: EmpresaQuestion[] = [
  // ── Categoría 1: Protección del negocio ──
  {
    id: "rc",
    question: "¿Tenés seguro de responsabilidad civil?",
    subtitle: "Protección ante demandas de clientes o terceros",
    icon: "shield-alert",
    category: "negocio",
    industries: ALL,
    riskAmount: 25000000,
    riskCopy: "Sin RC, una demanda de un cliente sale de tu bolsillo",
    insuranceType: "RC Empresarial",
    ufPrice: 3.5,
  },
  {
    id: "incendio",
    question: "¿Tenés seguro de incendio?",
    subtitle: "Cobertura para tu local, oficina o instalaciones",
    icon: "flame",
    category: "negocio",
    industries: ALL,
    riskAmount: 120000000,
    riskCopy: "Un incendio puede hacerte perder todo lo que armaste",
    insuranceType: "Seguro de Incendio",
    ufPrice: 2.8,
  },
  {
    id: "cyber",
    question: "¿Tenés seguro de cyber o protección de datos?",
    subtitle: "Cobertura ante hackeos, filtraciones y ransomware",
    icon: "shield",
    category: "negocio",
    industries: ["tech", "retail", "servicios", "salud"],
    riskAmount: 35000000,
    riskCopy: "Una filtración de datos puede costarte multas millonarias y perder clientes",
    insuranceType: "Seguro Cyber",
    ufPrice: 4.2,
  },
  {
    id: "rc-profesional",
    question: "¿Tenés seguro de RC profesional?",
    subtitle: "Errores y omisiones en tu servicio profesional",
    icon: "briefcase",
    category: "negocio",
    industries: ["tech", "servicios", "salud"],
    riskAmount: 18000000,
    riskCopy: "Un error profesional puede terminar en demanda — respondés con tu patrimonio",
    insuranceType: "RC Profesional",
    ufPrice: 2.5,
  },
  {
    id: "caucion",
    question: "¿Tenés seguro de garantía o caución?",
    subtitle: "Garantías para licitaciones y contratos",
    icon: "file-check",
    category: "negocio",
    industries: ["construccion", "transporte", "manufactura"],
    riskAmount: 30000000,
    riskCopy: "Sin caución no podés licitar — y si incumplís un contrato, respondés vos",
    insuranceType: "Seguro de Caución",
    ufPrice: 1.8,
  },

  // ── Categoría 2: Protección de empleados ──
  {
    id: "vida-colectivo",
    question: "¿Tenés seguro de vida colectivo para tu equipo?",
    subtitle: "Cobertura de vida para tus empleados",
    icon: "heart-pulse",
    category: "empleados",
    industries: ALL,
    riskAmount: 50000000,
    riskCopy: "Tus empleados no tienen cobertura de vida — si pasa algo, respondés vos",
    insuranceType: "Vida Colectivo",
    ufPrice: 0.3, // per employee
  },
  {
    id: "salud-colectivo",
    question: "¿Tenés seguro de salud colectivo?",
    subtitle: "Cobertura médica complementaria para tu equipo",
    icon: "stethoscope",
    category: "empleados",
    industries: ALL,
    riskAmount: 25000000,
    riskCopy: "Sin salud colectivo, tus empleados van a buscar trabajo donde sí lo tengan",
    insuranceType: "Salud Colectivo",
    ufPrice: 0.8, // per employee
  },
  {
    id: "accidentes-laborales",
    question: "¿Tenés seguro de accidentes laborales adicional?",
    subtitle: "Cobertura adicional a la mutual obligatoria",
    icon: "hard-hat",
    category: "empleados",
    industries: ALL,
    riskAmount: 15000000,
    riskCopy: "La mutual cubre lo mínimo — un accidente grave puede costarte mucho más",
    insuranceType: "Accidentes Laborales",
    ufPrice: 0.2, // per employee
  },

  // ── Categoría 3: Activos y operación ──
  {
    id: "flota",
    question: "¿Tenés seguro de flota vehicular?",
    subtitle: "Cobertura para los vehículos de tu empresa",
    icon: "car",
    category: "activos",
    industries: ALL,
    riskAmount: 45000000,
    riskCopy: "Un accidente con un vehículo de la empresa puede salir carísimo",
    insuranceType: "Seguro de Flota",
    ufPrice: 1.5, // per vehicle
  },
  {
    id: "maquinaria",
    question: "¿Tenés seguro de maquinaria o equipos?",
    subtitle: "Cobertura para equipos, maquinaria y herramientas",
    icon: "wrench",
    category: "activos",
    industries: ["gastro", "construccion", "salud", "manufactura"],
    riskAmount: 60000000,
    riskCopy: "Si se te rompe una máquina clave, tu operación se frena",
    insuranceType: "Seguro de Maquinaria",
    ufPrice: 2.0,
  },
  {
    id: "mercaderia",
    question: "¿Tenés seguro de mercadería o stock?",
    subtitle: "Cobertura para inventario, insumos y productos",
    icon: "package",
    category: "activos",
    industries: ["gastro", "retail", "transporte", "manufactura"],
    riskAmount: 40000000,
    riskCopy: "Un robo o incendio puede hacerte perder todo tu stock",
    insuranceType: "Seguro de Mercadería",
    ufPrice: 1.2,
  },
  {
    id: "transporte-carga",
    question: "¿Tenés seguro de transporte de carga?",
    subtitle: "Cobertura para mercadería en tránsito",
    icon: "truck",
    category: "activos",
    industries: ["retail", "transporte", "manufactura"],
    riskAmount: 20000000,
    riskCopy: "Si se pierde un envío, lo pagás vos",
    insuranceType: "Transporte de Carga",
    ufPrice: 0.9,
  },
];

/** Get questions for a specific industry */
export function getEmpresaQuestions(industryId: string): EmpresaQuestion[] {
  return empresaQuestions.filter((q) => q.industries.includes(industryId));
}

/** Get questions for a specific industry grouped by category */
export function getEmpresaQuestionsByCategory(industryId: string) {
  const qs = getEmpresaQuestions(industryId);
  return {
    negocio: qs.filter((q) => q.category === "negocio"),
    empleados: qs.filter((q) => q.category === "empleados"),
    activos: qs.filter((q) => q.category === "activos"),
  };
}

// ── Employee ranges ──
export const employeeRanges = [
  { id: "1-5", label: "1 a 5" },
  { id: "6-20", label: "6 a 20" },
  { id: "21-50", label: "21 a 50" },
  { id: "51-200", label: "51 a 200" },
  { id: "200+", label: "Más de 200" },
];
```

- [ ] **Step 2: Verify file compiles**

Run: `cd /Users/elfederiko/Carldish/tribu-repo/poc && npx tsc --noEmit lib/onboarding-data.ts 2>&1 | head -20`
Expected: No errors

- [ ] **Step 3: Commit**

```bash
git add poc/lib/onboarding-data.ts
git commit -m "feat: add onboarding data — persona questions, empresa industries, industry-question mapping"
```

---

### Task 2: Create onboarding layout

**Files:**
- Create: `poc/app/onboarding/layout.tsx`

- [ ] **Step 1: Create the onboarding layout**

This layout overrides the root layout's Navbar and AIChat for all `/onboarding/*` routes. It includes:
- Tribu logo (top-left, just brand, no nav links)
- Clean white background
- Centered content area
- Uses colors from `lib/theme.ts` exclusively

```typescript
// Key elements:
// - import Shield from lucide-react, Link from next/link
// - import colors, gradients, shadows from @/lib/theme
// - No <Navbar />, no <AIChat />
// - Logo links to /onboarding/email (not /)
// - children rendered in a centered flex container
```

- [ ] **Step 2: Verify layout renders**

Run: `cd /Users/elfederiko/Carldish/tribu-repo/poc && npm run dev` — navigate to `/onboarding/perfil`
Expected: Page renders without navbar or AI chat, logo visible top-left

- [ ] **Step 3: Commit**

```bash
git add poc/app/onboarding/layout.tsx
git commit -m "feat: add onboarding layout — clean, no navbar, logo only"
```

---

### Task 3: Create email capture page

**Files:**
- Create: `poc/app/onboarding/email/page.tsx`

- [ ] **Step 1: Create the email page**

Single email input, styled with the Tribu design system. Large heading "Empezá con tu email", subtitle explaining it's to save their analysis. Input with accent focus ring. Button "Continuar" → navigates to `/onboarding/perfil?s=<encoded state with email>`.

- [ ] **Step 2: Verify page renders and navigates**

Run dev server, navigate to `/onboarding/email`
Expected: Email input renders, typing and clicking Continuar navigates to `/onboarding/perfil`

- [ ] **Step 3: Commit**

```bash
git add poc/app/onboarding/email/page.tsx
git commit -m "feat: add email capture page — first step of onboarding"
```

---

### Task 4: Update perfil page

**Files:**
- Modify: `poc/app/onboarding/perfil/page.tsx`

- [ ] **Step 1: Update perfil to read email from state and route correctly**

Changes:
- Read `?s=` param to get email
- When "Persona" selected → link to `/onboarding/persona/preguntas?s=<state with email+type=persona>`
- When "Empresa" selected → link to `/onboarding/empresa/industria?s=<state with email+type=empresa>`
- Remove the old hardcoded link to `/onboarding/preguntas`

- [ ] **Step 2: Verify routing works**

Navigate through email → perfil → select persona → should go to `/onboarding/persona/preguntas`
Navigate through email → perfil → select empresa → should go to `/onboarding/empresa/industria`

- [ ] **Step 3: Commit**

```bash
git add poc/app/onboarding/perfil/page.tsx
git commit -m "feat: update perfil page — route to persona or empresa flows"
```

---

### Task 5: Delete old onboarding pages

**Files:**
- Delete: `poc/app/onboarding/preguntas/page.tsx`
- Delete: `poc/app/onboarding/subida/page.tsx`

- [ ] **Step 1: Delete old files**

```bash
rm poc/app/onboarding/preguntas/page.tsx
rm poc/app/onboarding/subida/page.tsx
```

- [ ] **Step 2: Commit**

```bash
git add -u
git commit -m "chore: remove old onboarding pages — replaced by persona/empresa flows"
```

---

## Chunk 2: Persona Flow

### Task 6: Persona preguntas page

**Files:**
- Create: `poc/app/onboarding/persona/preguntas/page.tsx`

- [ ] **Step 1: Create persona questions page**

Same one-at-a-time format as the original but using `personaQuestions` from `lib/onboarding-data.ts`. Key differences from original:
- Reads state from `?s=` param
- 7 questions instead of 6 (adds "hijos" first)
- First question ("hijos") uses "Sí / No" buttons instead of "Sí tengo / No tengo" (spec deviation — "Sí tengo hijos" doesn't make sense grammatically)
- All other questions use "Sí tengo / No tengo"
- Progress bar rendered by this page (not the layout) — shows `currentIndex / totalQuestions` as percentage
- Back button: clicking "Pregunta anterior" decrements `currentIndex` (same page, no router navigation needed)
- On finish → encodes all answers into state → navigates to `/onboarding/persona/riesgos?s=<state>`
- Icon mapping must include `baby` for hijos question

- [ ] **Step 2: Verify questions flow**

Navigate through email → perfil → persona → should see 7 questions one at a time, progress bar advancing

- [ ] **Step 3: Commit**

```bash
git add poc/app/onboarding/persona/preguntas/page.tsx
git commit -m "feat: add persona questions page — 7 questions with hijos"
```

---

### Task 7: Persona riesgos page

**Files:**
- Create: `poc/app/onboarding/persona/riesgos/page.tsx`

- [ ] **Step 1: Create persona risks page**

Reads answers from `?s=` param. For each question where answer is "no" (except hijos):
- Shows risk card with: icon, insurance type, risk copy (uses `riskCopyWithKids` if hijos=true), amount
- CTA on each card: "Protegete desde X UF/mes"

Header: big number with total exposure "$XXM en riesgo"
Subtitle: "Esto es lo que podrías tener que pagar de tu bolsillo si algo pasa"
Cards sorted by riskAmount descending.

If no gaps → positive state: "Estás bien cubierto — subí tus pólizas para que las analicemos"

Footer: "Siguiente" button → `/onboarding/persona/subida?s=<state>`, "Saltar por ahora" → `/onboarding/persona/home?s=<state>`

- [ ] **Step 2: Verify risk screen**

Complete persona questions with some "No" answers → should see risk cards with amounts and emotional copy

- [ ] **Step 3: Commit**

```bash
git add poc/app/onboarding/persona/riesgos/page.tsx
git commit -m "feat: add persona risks page — exposure amounts with emotional copy"
```

---

### Task 8: Persona subida page

**Files:**
- Create: `poc/app/onboarding/persona/subida/page.tsx`

- [ ] **Step 1: Create persona upload page**

Reads answers from `?s=` param. Shows upload card for each question answered "Sí" (except hijos). Each card:
- Icon + insurance type from `personaQuestions`
- "Subir PDF" button (simulates upload on click)
- "Reenviar por mail" secondary button
- Check state when uploaded

Footer: "Ver mi dashboard" → `/onboarding/persona/home?s=<state>`, "Omitir por ahora" → same.

Message: "Nuestra IA analiza tus pólizas en minutos — vamos a encontrar gaps y mejores precios"

- [ ] **Step 2: Verify upload page**

Complete flow with some "Sí" answers → should see upload cards for those insurances

- [ ] **Step 3: Commit**

```bash
git add poc/app/onboarding/persona/subida/page.tsx
git commit -m "feat: add persona upload page — dynamic cards based on answers"
```

---

### Task 9: Persona home preview

**Files:**
- Create: `poc/app/onboarding/persona/home/page.tsx`

- [ ] **Step 1: Create persona home preview**

New dashboard, NOT the existing `app/page.tsx`. Reads all state from `?s=`.

Sections:
1. **Header:** "Hola, [email username]" + badge "Plan Personal"
2. **Exposure total:** Big number of total risk from "No" answers
3. **Protection rings:** 6 dimensions (auto, hogar, salud, vida, RC, viaje) — green ring if answered "Sí", red if "No". Reuse ring SVG pattern from existing dashboard. If hijos=true, vida and salud rings are visually larger/emphasized.
4. **Action feed:** Each uncovered risk as a card with emotional copy + "Protegete desde X UF/mes". Sorted by exposure amount.
5. **Uploaded policies:** If they uploaded any, show cards with "Analizando..." spinner state.
6. **CTA:** "Creá tu cuenta" — password input + "Registrarme" button (POC: just visual, no backend)

Uses colors exclusively from `lib/theme.ts`.

- [ ] **Step 2: Verify home preview**

Complete full persona flow → should see personalized dashboard with rings, risk cards, and register CTA

- [ ] **Step 3: Commit**

```bash
git add poc/app/onboarding/persona/home/page.tsx
git commit -m "feat: add persona home preview — rings, risk feed, register CTA"
```

---

## Chunk 3: Empresa Flow

### Task 10: Empresa industria page

**Files:**
- Create: `poc/app/onboarding/empresa/industria/page.tsx`

- [ ] **Step 1: Create industry selection page**

Grid of 8 cards from `industries` in `lib/onboarding-data.ts`. Same visual style as perfil cards (selectable, border highlight, icon + name + subtitle). One selection allowed.

"Continuar" button → `/onboarding/empresa/preguntas?s=<state with industry>`

Icon mapping needs: monitor, utensils, hard-hat, store, briefcase, truck, heart-pulse, factory from lucide-react.

- [ ] **Step 2: Verify industry page**

Navigate to empresa flow → should see 8 industry cards, selecting one highlights it

- [ ] **Step 3: Commit**

```bash
git add poc/app/onboarding/empresa/industria/page.tsx
git commit -m "feat: add empresa industry selection — 8 industries with icons"
```

---

### Task 11: Empresa preguntas page

**Files:**
- Create: `poc/app/onboarding/empresa/preguntas/page.tsx`

- [ ] **Step 1: Create empresa questions page**

Reads industry from `?s=` param. Uses `getEmpresaQuestions(industryId)` to get filtered questions. One at a time, Sí/No ("Sí tengo / No tengo") format.

Key difference: **category transitions**. When moving from one category to the next, show a transition screen with `categoryLabels[category].intro` (e.g., "Ahora hablemos de tu equipo") with a "Continuar" button before showing the first question of the next category.

Progress bar rendered by this page (not the layout) — shows progress across ALL questions (not per category).
Back button: clicking "Pregunta anterior" decrements `currentIndex` within the page. If at the first question of a category, going back returns to the previous category's last question.

On finish → `/onboarding/empresa/riesgos?s=<state with all answers>`

- [ ] **Step 2: Verify questions with category transitions**

Select "Tecnología" → should see negocio questions, then transition to empleados, then activos. Questions should match the industry mapping.

- [ ] **Step 3: Commit**

```bash
git add poc/app/onboarding/empresa/preguntas/page.tsx
git commit -m "feat: add empresa questions — industry-filtered, category transitions"
```

---

### Task 12: Empresa riesgos page

**Files:**
- Create: `poc/app/onboarding/empresa/riesgos/page.tsx`

- [ ] **Step 1: Create empresa risks page**

Same structure as persona risks but with PYME/operational tone:
- Header: "Tu negocio tiene $XXXM de exposición"
- Subtitle: "Lo que construiste puede estar en riesgo — esto es lo que no está cubierto"
- Risk cards grouped by category (negocio, empleados, activos) with category headers
- Copy from `riskCopy` field (operational tone)
- CTA: "Cubrí tu negocio desde X UF/mes"
- Sorted by riskAmount within each category

Footer: "Siguiente" → `/onboarding/empresa/datos?s=<state>`, "Saltar por ahora" → `/onboarding/empresa/home?s=<state>`

- [ ] **Step 2: Verify empresa risks**

Complete empresa questions with "No" answers → should see risk cards grouped by category with PYME copy

- [ ] **Step 3: Commit**

```bash
git add poc/app/onboarding/empresa/riesgos/page.tsx
git commit -m "feat: add empresa risks page — PYME tone, grouped by category"
```

---

### Task 13: Empresa datos page

**Files:**
- Create: `poc/app/onboarding/empresa/datos/page.tsx`

- [ ] **Step 1: Create empresa data form**

Premium-styled form (NOT Google Forms). Comes AFTER risks — user already saw the value.

Fields:
- Nombre de la empresa (text input)
- RUT (text input)
- Rubro (text input, pre-populated from the industry selected in `/empresa/industria` — user can edit)
- Cantidad de empleados (selectable chips from `employeeRanges`) — note: displays as range (e.g., "6 a 20"), not exact number
- ¿Tiene flota de vehículos? (Sí/No toggle)
- Cuántos vehículos? (number input, shown conditionally with smooth animation)

Design: large inputs with floating labels, accent focus rings, generous spacing, rounded corners. Each input group with subtle icon. The whole form feels like a premium experience, not a bureaucratic data collection.

Footer: "Continuar" → `/onboarding/empresa/subida?s=<state with company data>`

- [ ] **Step 2: Verify form design and conditional logic**

Navigate to datos → should see premium form, fleet toggle should show/hide vehicle count smoothly

- [ ] **Step 3: Commit**

```bash
git add poc/app/onboarding/empresa/datos/page.tsx
git commit -m "feat: add empresa data page — premium form design"
```

---

### Task 14: Empresa subida page

**Files:**
- Create: `poc/app/onboarding/empresa/subida/page.tsx`

- [ ] **Step 1: Create empresa upload page**

Same pattern as persona upload but with corporate insurance types from `empresaQuestions`. Shows upload card for each question answered "Sí".

Footer: "Ver el dashboard de tu negocio" → `/onboarding/empresa/home?s=<state>`

- [ ] **Step 2: Verify upload page shows corporate insurances**

Complete empresa flow with "Sí" answers → should see corporate insurance upload cards

- [ ] **Step 3: Commit**

```bash
git add poc/app/onboarding/empresa/subida/page.tsx
git commit -m "feat: add empresa upload page — corporate insurance types"
```

---

### Task 15: Empresa home preview

**Files:**
- Create: `poc/app/onboarding/empresa/home/page.tsx`

- [ ] **Step 1: Create empresa home preview**

Completely different from persona home. **No rings, no score.** Risk cards grouped by category, oriented to action.

Sections:
1. **Header:** "Tu negocio" + company name (from datos) + badge with industry name
2. **Exposure total:** Big number "$XXXM de exposición". Subtitle: "Lo que construiste puede estar en riesgo"
3. **Protección del negocio:** Cards for RC, incendio, cyber, etc. Uncovered: risk copy + "Cubrí tu negocio desde X UF/mes". Covered: check + insurance type + "Subido"
4. **Tu equipo ([N range] empleados):** Cards for vida colectivo, salud, accidentes. Copy mentions employee range (e.g., "Tus 6 a 20 empleados no tienen cobertura de vida"). Price shown per employee/mes.
5. **Activos y operación:** Fleet, maquinaria, stock, transporte. Copy specific to declared assets.
6. **Uploaded policies:** Cards with "Analizando..." state.
7. **CTA:** "Creá tu cuenta para tu negocio" — password input + "Registrarme"

All colors from `lib/theme.ts`.

- [ ] **Step 2: Verify empresa home**

Complete full empresa flow → should see category-grouped risk dashboard with company data

- [ ] **Step 3: Commit**

```bash
git add poc/app/onboarding/empresa/home/page.tsx
git commit -m "feat: add empresa home preview — risk cards by category, PYME focused"
```

---

## Chunk 4: Polish and Integration

### Task 16: Update theme if needed

**Files:**
- Modify: `poc/lib/theme.ts`

- [ ] **Step 1: Review all onboarding pages for hardcoded colors**

Grep all new files for hex values or rgba that aren't from theme.ts. Add any missing tokens to theme.

- [ ] **Step 2: Commit if changes needed**

```bash
git add poc/lib/theme.ts
git commit -m "feat: add onboarding-specific theme tokens"
```

---

### Task 17: Full flow smoke test

- [ ] **Step 1: Test persona flow end to end**

Run dev server. Navigate:
`/onboarding/email` → enter email → `/onboarding/perfil` → select Persona → 7 questions → risk screen → upload → home preview

Verify: all pages render, state carries through, risk amounts display, copy is emotional/personal, home shows rings.

- [ ] **Step 2: Test empresa flow end to end**

Navigate:
`/onboarding/email` → enter email → `/onboarding/perfil` → select Empresa → select industry → questions with category transitions → risk screen → datos form → upload → home preview

Verify: industry filters questions correctly, category transitions work, risk copy is PYME-toned, home shows category-grouped cards, company name appears.

- [ ] **Step 3: Test skip paths**

Verify "Saltar por ahora" and "Omitir por ahora" links work at each step.

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: complete onboarding redesign — persona and empresa flows"
```
