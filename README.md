# Next.js SSG & ISR — Pokédex + Rick and Morty

Proyecto desarrollado en el curso **Desarrollo de Aplicaciones Web Avanzado** (TECSUP, 5° ciclo).  
Demuestra las tres estrategias de renderizado de Next.js App Router usando dos APIs públicas.

---

## Stack tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| Next.js | 16.2.6 | Framework principal (App Router) |
| React | 19.2.4 | UI |
| TypeScript | ^5 | Tipado estático |
| Tailwind CSS | ^4 | Estilos |
| react-icons | ^5.6.0 | Íconos |

---

## Estrategias de renderizado implementadas

### SSG — Static Site Generation
La página se genera **una sola vez en build time**. El HTML queda estático en el servidor y se sirve inmediatamente a todos los usuarios sin re-procesar.

> Se usa cuando los datos no cambian frecuentemente y la velocidad de entrega es prioritaria.

### ISR — Incremental Static Regeneration
Igual que SSG, pero con un tiempo de revalidación. Pasado ese tiempo, la próxima visita dispara una re-generación **en segundo plano** sin bloquear al usuario.

> Se usa cuando los datos cambian ocasionalmente y se necesita un balance entre frescura y rendimiento.

### CSR — Client-Side Rendering
El componente se marca con `'use client'`. Los datos se obtienen **en el navegador del usuario** mediante `fetch` + `useEffect`.

> Se usa para búsquedas interactivas y datos que cambian en tiempo real según input del usuario.

---

## Rutas y estrategia aplicada

```
/                          → Home (navegación a los dos módulos)
│
├── /pokemon               → ISR  · Lista de 151 Pokémon (revalida cada 24 h)
└── /pokemon/[name]        → ISR + SSG · Detalle pre-generado + revalida cada 24 h
│
├── /rickandmorty          → SSG  · Lista de personajes (force-cache, estático permanente)
├── /rickandmorty/[id]     → ISR + SSG · Detalle pre-generado + revalida cada 10 días
└── /rickandmorty/search   → CSR  · Búsqueda en tiempo real con filtros
```

---

## Módulo 1 — Pokédex (Laboratorio)

**API:** [PokéAPI](https://pokeapi.co/)

### Páginas

| Ruta | Estrategia | Detalle técnico |
|---|---|---|
| `/pokemon` | ISR | `next: { revalidate: 86400 }` — regenera cada 24 horas |
| `/pokemon/[name]` | ISR + SSG | `generateStaticParams` pre-genera los 151 Pokémon; `next: { revalidate: 86400 }` |

### Funcionalidades
- Grid de los primeros 151 Pokémon con imagen, nombre y número
- Página de detalle con tipos (con colores), estadísticas con barras de progreso, habilidades, peso y altura
- `generateMetadata` dinámico por Pokémon
- `error.tsx` y `not-found.tsx` personalizados
- Lazy loading de imágenes (`priority={false}`)

---

## Módulo 2 — Rick and Morty (Tarea)

**API:** [Rick and Morty API](https://rickandmortyapi.com/documentation/#character)

### Endpoints utilizados

```
GET https://rickandmortyapi.com/api/character           → todos los personajes (paginado)
GET https://rickandmortyapi.com/api/character/{id}      → personaje por ID
GET https://rickandmortyapi.com/api/character?name=rick → búsqueda por nombre
```

### Páginas

| Ruta | Estrategia | Detalle técnico |
|---|---|---|
| `/rickandmorty` | SSG | `cache: "force-cache"` — estático permanente hasta el próximo build |
| `/rickandmorty/[id]` | ISR + SSG | `generateStaticParams` pre-genera los primeros 20 en build; `dynamicParams = true` + `next: { revalidate: 864000 }` genera el resto bajo demanda (10 días) |
| `/rickandmorty/search` | CSR | `'use client'` + `useState` + `useEffect` |

### Funcionalidades
- Lista de personajes con punto de estado con glow neón (Alive / Dead / Unknown)
- **Detalle completo** — todos los campos del response mapeados:
  - `id`, `name`, `status`, `species`, `type`, `gender`
  - `origin.name`, `location.name`
  - `image` (foto con aro neón portal)
  - `episode[]` (pills con número de cada episodio + contador)
  - `created` (fecha formateada)
  - `url` (enlace directo a la API)
- **Búsqueda CSR** con 4 filtros simultáneos: `name`, `status`, `type`, `gender`
- `generateStaticParams` recorre todas las páginas de la API (800+ personajes)
- `error.tsx` y `not-found.tsx` con temática del show
- Diseño oscuro estilo sci-fi con gradiente portal verde neón

### Justificación de estrategias

| Página | Estrategia | Por qué |
|---|---|---|
| Lista `/rickandmorty` | SSG (`force-cache`) | La lista de personajes no cambia entre episodios; servirla estática es lo más eficiente. No necesita revalidación periódica. |
| Detalle `/rickandmorty/[id]` | ISR (10 días) | Los datos de cada personaje son estables pero podrían actualizarse con nuevas temporadas. Se pre-generan los primeros 20 en build time; los 800+ restantes se crean en la primera visita gracias a `dynamicParams = true`, evitando rate-limit de la API en Vercel. |
| Búsqueda `/rickandmorty/search` | CSR | La búsqueda depende del input del usuario en tiempo real; no se puede pre-generar ni cachear en el servidor. Requiere `useState`/`useEffect` en el cliente. |

---

## Instalación y uso

```bash
# 1. Clonar el repositorio
git clone <url-del-repo>
cd next-ssg-isr-app

# 2. Instalar dependencias
npm install

# 3. Iniciar en desarrollo
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000)

### Scripts disponibles

```bash
npm run dev    # Servidor de desarrollo con Turbopack
npm run build  # Build de producción (genera páginas estáticas)
npm run start  # Servidor de producción (requiere build previo)
npm run lint   # Análisis estático con ESLint
```

### Verificar el output del build

```bash
npm run build
```

El output mostrará las páginas generadas con su estrategia:

```
○  /                          → estática
●  /pokemon                   → ISR (revalidate: 86400s)
●  /pokemon/[name]            → ISR (revalidate: 86400s) × 151 páginas
○  /rickandmorty              → estática (SSG)
●  /rickandmorty/[id]         → ISR (revalidate: 864000s) × 800+ páginas
○  /rickandmorty/search       → cliente (CSR)
```

---

## Estructura del proyecto

```
src/
├── app/
│   ├── page.tsx                     # Home con navegación
│   ├── layout.tsx                   # Root layout (fuente Geist)
│   ├── globals.css                  # Estilos globales (Tailwind)
│   │
│   ├── pokemon/
│   │   ├── layout.tsx               # Layout con nav púrpura
│   │   ├── page.tsx                 # Lista ISR
│   │   ├── error.tsx                # Error boundary
│   │   ├── not-found.tsx            # 404 Pokémon
│   │   └── [name]/
│   │       └── page.tsx             # Detalle ISR + generateStaticParams
│   │
│   └── rickandmorty/
│       ├── layout.tsx               # Layout con nav neón oscuro
│       ├── page.tsx                 # Lista SSG
│       ├── error.tsx                # Error boundary
│       ├── not-found.tsx            # 404 Rick and Morty
│       ├── [id]/
│       │   └── page.tsx             # Detalle ISR + generateStaticParams
│       └── search/
│           └── page.tsx             # Búsqueda CSR
│
└── types/
    ├── pokemon.ts                   # Interfaces PokéAPI
    └── rickandmorty.ts              # Interfaces Rick and Morty API
```

---

## Configuración de imágenes externas

`next.config.ts` permite cargar imágenes desde dominios externos:

```ts
images: {
  remotePatterns: [
    { protocol: 'https', hostname: 'raw.githubusercontent.com' },  // sprites Pokémon
    { protocol: 'https', hostname: 'rickandmortyapi.com' },        // fotos personajes
  ],
},
```

---

## Despliegue en Vercel

1. Subir el repositorio a GitHub
2. Importar el proyecto en [vercel.com](https://vercel.com)
3. Vercel detecta Next.js automáticamente — hacer clic en **Deploy**

> Durante el deploy, `npm run build` corre en los servidores de Vercel y pre-genera todas las páginas estáticas con SSG/ISR.

---

## Autor

**Juan Aguirre** — TECSUP, Desarrollo de Aplicaciones Web Avanzado, Semana 10
