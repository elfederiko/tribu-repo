# Onboarding Redesign — Persona y Empresa

## Resumen

Rediseño del flujo de onboarding de Tribu para soportar dos tipos de usuario: Persona y Empresa. El onboarding es una experiencia pública (sin navbar ni AIChat) orientada a conversión. Cada paso captura valor incremental para que si el usuario abandona, tengamos datos para remarketing.

## Arquitectura de rutas

Enfoque: rutas separadas por tipo. Cada flujo es independiente.

```
/onboarding
  /email              → captura email (lead mínimo)
  /perfil             → elige Persona vs Empresa
  /persona
    /preguntas        → preguntas Sí/No una a una (7 preguntas)
    /riesgos          → pantalla de exposición en $
    /subida           → subir pólizas
    /home             → preview Home persona
  /empresa
    /industria        → elegir industria (8 opciones)
    /preguntas        → preguntas por categoría, una a una (3 categorías)
    /riesgos          → pantalla de exposición en $
    /datos            → datos empresa (nombre, RUT, empleados, flota)
    /subida           → subir pólizas
    /home             → preview Home empresa
```

## Layout

- Layout propio: `app/onboarding/layout.tsx`
- Sin Navbar, sin AIChat
- Logo de Tribu arriba a la izquierda (solo marca, sin navegación)
- Fondo limpio blanco
- Contenido centrado
- Progress bar sutil arriba
- Todos los colores desde `lib/theme.ts` y `globals.css` — cero colores hardcodeados

## Flujo compartido

### Email (`/onboarding/email`)
- Input de email, diseño limpio
- Este es el lead mínimo — se captura antes de todo

### Perfil (`/onboarding/perfil`)
- Elegir Persona vs Empresa
- Cards seleccionables con icono, título, descripción y tags de seguros relevantes
- Ya existe, se mantiene el diseño

## Flujo Persona

### Preguntas (`/onboarding/persona/preguntas`)

7 preguntas, una a una, formato Sí/No conversacional:

1. Tenés hijos?
2. Tenés auto o vehículo?
3. Tenés una propiedad?
4. Tenés seguro de salud complementario?
5. Tenés seguro de vida?
6. Tenés seguro de responsabilidad civil?
7. Viajás al exterior con frecuencia?

Cada pregunta con icono, texto principal, subtítulo descriptivo, botones "Sí tengo / No tengo", progress bar, botón volver.

Si tiene hijos, los riesgos de vida y salud pesan más en la pantalla de riesgos.

### Riesgos (`/onboarding/persona/riesgos`)

**Tono: emocional, protección personal/familiar.**

- Header: "Tenés $XXM en riesgo"
- Subtítulo: "Esto es lo que podrías tener que pagar de tu bolsillo si algo pasa"
- Lista de gaps ordenada por monto de exposición (mayor a menor)
- Cada tarjeta:
  - Icono + nombre del riesgo
  - Copy emocional contextual (ej: "Si te pasa algo, tu familia queda sin ingresos")
  - Si tiene hijos, copy lo menciona
  - CTA: "Protegete desde X UF/mes"
- Si no tiene gaps: estado positivo "Estás bien cubierto — subí tus pólizas para que las analicemos"
- Footer: botón "Siguiente", link "Saltar por ahora"

### Subida (`/onboarding/persona/subida`)

Basada en lo que respondió "Sí tengo". Una card por cada seguro que tiene:
- Icono + tipo de seguro
- Botón "Subir PDF"
- Botón secundario "Reenviar por mail"
- Estado visual al subir (check verde + nombre archivo)
- Mensaje: "Nuestra IA analiza tus pólizas en minutos"
- Footer: "Ver mi dashboard" + "Omitir por ahora"

### Home preview (`/onboarding/persona/home`)

Archivo nuevo, no el dashboard actual.

1. **Header:** "Hola, [nombre del email]" + badge "Plan Personal"
2. **Exposición total:** Número grande con total de riesgo
3. **Rings de protección:** 6 dimensiones (auto, hogar, salud, vida, RC, viaje). Verde si tiene, rojo si no. Hijos hace que vida/salud pesen más visualmente.
4. **Feed de acciones por impacto:** Cada tarjeta = riesgo sin cubrir con copy emocional + "Protegete desde X UF/mes"
5. **Seguros subidos:** Cards con estado "Analizando..." o analizadas
6. **CTA final:** "Creá tu cuenta" — pide contraseña (ya tiene email)

## Flujo Empresa

### Industria (`/onboarding/empresa/industria`)

Grid de 8 tarjetas seleccionables:

1. **Tecnología** — Software, SaaS, startups
2. **Gastronomía** — Restaurantes, bares, catering
3. **Construcción** — Obras, contratistas, inmobiliarias
4. **Comercio/Retail** — Tiendas, e-commerce, distribución
5. **Servicios Profesionales** — Consultoría, legal, contable
6. **Transporte/Logística** — Fletes, courier, almacenaje
7. **Salud/Clínicas** — Consultorios, centros médicos, farmacias
8. **Manufactura** — Fábricas, producción, procesamiento

### Preguntas (`/onboarding/empresa/preguntas`)

Una a una, formato conversacional Sí/No. Agrupadas en 3 categorías con separador visual entre ellas ("Ahora hablemos de tu equipo", "Veamos tus activos").

Las preguntas varían según industria seleccionada:

**Categoría 1 — Protección del negocio:**
- Responsabilidad Civil (todas)
- Incendio (todas)
- Cyber/Datos (Tech, Retail, Serv. Prof., Salud)
- RC Profesional (Tech, Serv. Prof., Salud)
- Garantía/Caución (Construcción, Transporte, Manufactura)

**Categoría 2 — Protección de empleados:**
- Vida Colectivo (todas)
- Salud Colectivo (todas)
- Accidentes Laborales (todas)

**Categoría 3 — Activos y operación:**
- Flota vehicular (todas)
- Maquinaria/Equipos (Gastronomía, Construcción, Salud, Manufactura)
- Mercadería/Stock (Gastronomía, Retail, Transporte, Manufactura)
- Transporte de carga (Retail, Transporte, Manufactura)

### Riesgos (`/onboarding/empresa/riesgos`)

**Tono: directo, cercano, PYME — hablarle al dueño.**

- Header: "Tu negocio tiene $XXXM de exposición"
- Subtítulo: "Lo que construiste puede estar en riesgo — esto es lo que no está cubierto"
- Lista de gaps ordenada por monto, agrupada por categoría
- Copy operacional: "Un incendio puede hacerte perder todo lo que armaste", "Sin RC, una demanda de un cliente sale de tu bolsillo", "Tus empleados no tienen cobertura — si pasa algo, respondés vos"
- CTA: "Cubrí tu negocio desde X UF/mes"
- Footer: botón "Siguiente", link "Saltar por ahora"

### Datos empresa (`/onboarding/empresa/datos`)

Se pide DESPUÉS de mostrar riesgos — el usuario ya vio el valor.

Una pantalla con diseño premium (no Google Forms):
- Nombre de la empresa
- RUT
- Rubro
- Cantidad de empleados (rangos: 1-5, 6-20, 21-50, 51-200, 200+)
- Tiene flota de vehículos? (Sí/No)
- Si sí: cuántos vehículos?

Inputs estilizados con el design system de Tribu.

### Subida (`/onboarding/empresa/subida`)

Igual que persona pero con seguros corporativos basados en respuestas.

### Home preview (`/onboarding/empresa/home`)

**Sin rings ni score. Tarjetas de riesgo agrupadas por categoría, orientadas a la acción.**

1. **Header:** "Tu negocio" + nombre empresa + badge industria
2. **Exposición total:** Número grande — "$XXXM de exposición". Subtítulo: "Lo que construiste puede estar en riesgo"
3. **Protección del negocio:** Tarjetas de riesgos no cubiertos con copy operacional + "Cubrí tu negocio desde X UF/mes". Cubiertos aparecen con check.
4. **Tu equipo ([N] empleados):** Tarjetas de vida colectivo, salud, accidentes. Copy: "Tus 12 empleados no tienen cobertura de vida". Costo por empleado/mes.
5. **Activos y operación:** Flota, maquinaria, stock. Copy específico.
6. **Seguros subidos:** Cards con estado de análisis.
7. **CTA final:** "Creá tu cuenta para tu negocio" — pide contraseña.

## Principios de diseño

- **Progresivo:** cada paso captura valor. Email → tipo → industria → respuestas → datos.
- **Conversacional:** una pregunta a la vez, no formularios.
- **Orientado a conversión:** el dashboard es una máquina de ventas, no un panel informativo.
- **Copy diferenciado:** persona = emocional/familiar. Empresa = operacional/PYME cercano.
- **Centralizado:** todos los colores en `lib/theme.ts` y `globals.css`.
- **Exposición arriba, solución en cada tarjeta:** el número gordo de riesgo ya está declarado como contexto. Cada tarjeta va directo a "Protegete/Cubrí desde X/mes".
