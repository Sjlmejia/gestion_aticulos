# Gestión de Artículos Avanzada

Aplicación demo para la prueba técnica con **React + Vite + Redux Toolkit + React Query + React Router**, siguiendo **Vertical Slice** e inspiración **Arquitectura Hexagonal**. Incluye **Jest** (unit/integration) y **Cypress** (E2E), ESLint (flat) + Prettier.

---

## 🚀 Quick Start

```bash
# 1) Clonar e instalar
npm install

# 2) Ejecutar en desarrollo
npm run dev
# App en: http://localhost:5173

# 3) Lint (ESLint flat)
npx eslint "src/**/*.{js,jsx}" "cypress/**/*.js"

# 4) Tests unit/integration (Jest)
npm test

# 5) Tests E2E (Cypress)
# abrir UI
npm run cy:open
# o en modo headless
npm run cy:run

# 6) Build
npm run build && npm run preview
```

> **Requisitos**: Node 18+, npm 9+ (o pnpm/yarn si lo prefieres).

---

## 📦 Stack principal

* **React 19** (Hooks)
* **Vite** (bundler rápido)
* **Redux Toolkit** (estado global de UI)
* **@tanstack/react-query** (estado del servidor: data remota, caché, revalidación)
* **React Router v6** (rutas anidadas)
* **Axios** (adaptador HTTP opcional)
* **Jest + Testing Library** (unit/integration)
* **Cypress** (E2E)
* **ESLint (flat) + Prettier**

---

## 📁 Estructura del proyecto (Vertical Slice + Hexagonal)

```
├─ cypress/
│  ├─ e2e/
│  │  ├─ create_article_success.cy.js
│  │  └─ edit_article_404.cy.js
│  └─ support/
│     ├─ commands.js
│     └─ e2e.js
├─ src/
│  ├─ app/
│  │  ├─ providers.jsx
│  │  └─ router.jsx
│  ├─ features/
│  │  └─ articles/
│  │     ├─ components/
│  │     │  ├─ ArticleCard.jsx
│  │     │  └─ ArticleForm.jsx
│  │     ├─ hooks/
│  │     │  ├─ useArticlesQuery.js
│  │     │  └─ useCategoriesQuery.js
│  │     ├─ pages/
│  │     │  ├─ ArticlesListPage.jsx
│  │     │  ├─ ArticleDetailPage.jsx
│  │     │  └─ CategoriesPage.jsx
│  │     ├─ redux/
│  │     │  ├─ favoritesSlice.js
│  │     │  └─ persist.js
│  │     └─ services/
│  │        ├─ articleApi.js
│  │        ├─ categoryApi.js
│  │        └─ mockDb.js
│  ├─ shared/
│  │  └─ api/http.js
│  ├─ main.jsx
│  └─ tests/
│     ├─ setupTests.js
│     └─ __tests__/ArticleForm.test.js
├─ eslint.config.js (Flat config – ESLint v9)
├─ jest.config.cjs
├─ babel.config.cjs
├─ vite.config.js
└─ package.json
```

### 🧭 Decisiones clave (Redux vs React Query)

* **Redux Toolkit**: estado **de UI y cliente** que no depende de servidor y debe persistir o compartirse en toda la app.

  * `favoritesSlice` → favoritos (IDs) y `ratings` → calificaciones por artículo.
  * Persistencia simple mediante `localStorage` (ver `persist.js`).
* **React Query**: **estado del servidor (remoto/mutable)**

  * Listar artículos con **paginación** y filtros (`listArticles`).
  * Detalle (`getArticle`).
  * Crear/editar con **mutations** (`createArticle`, `updateArticle`).
  * Categorías con subcategorías (`listCategories`).

> **Por qué**: React Query maneja caché, revalidación, deduplicación y estados de `loading/error` por request; Redux se usa para preferencias del usuario y UI (tema, sesión, favoritos) y para estados no remotos.

---

## 🧱 Arquitectura: Hexagonal (simplificada)

* **Dominio** (reglas y entidades puras): en este ejercicio, las reglas mínimas están embebidas en los servicios/components (por simplicidad). En proyectos reales se sugiere `features/<slice>/domain/*` con validaciones puras.
* **Aplicación** (casos de uso / orquestación): exponemos *hooks* de React Query (`useArticlesList`, `useArticleDetail`, `useCreateArticle`, `useUpdateArticle`), que coordinan queries/mutations y actualizan cachés.
* **Adaptadores/Infraestructura** (entradas/salidas): `articleApi.js`, `categoryApi.js`, `mockDb.js`, `http.js`. Encapsulan llamadas HTTP/persistencia (mock + localStorage) y simulan latencia/errores.
* **UI**: componentes por slice: `ArticleCard`, `ArticleForm`, páginas `ArticlesListPage`, `ArticleDetailPage`, etc.

**Separación de responsabilidades**

* La UI **no conoce** los detalles de persistencia: solo consume hooks.
* Los adaptadores **no** contienen lógica de presentación.
* Los casos de uso invalidan/actualizan cachés sin acoplarse a la UI.

---

## 🔌 Mock API & datos

* `mockDb.js` crea una “BD” en `localStorage` con ~20+ artículos y categorías (incluye subcategoría `tech/frontend`).
* `articleApi.js` implementa:

  * `listArticles({ page, pageSize, q, categoryId })` con **filtros y paginación**.
  * `getArticle(id)` con simulación de **404**.
  * `createArticle(data)` y `updateArticle(id, patch)` con **latencia** y probabilidades de fallo.
* `http.js` implementa utilidades `sleep` y `maybeFail()` para simular red.

> Esto permite probar **edge cases** (404/500) y estados de `loading/error` realistas.

---

## 🧪 Testing

### Unit/Integration – **Jest + Testing Library**

* Configuración en `jest.config.cjs` + `babel.config.cjs` + `src/tests/setupTests.js`.
* Scripts:

```json
{
  "scripts": {
    "test": "jest --watchAll"
  }
}
```

* Ejemplo incluido: `src/tests/__tests__/ArticleForm.test.js`

  * Valida **errores de validación** locales.
  * Valida **interacción de inputs**.

> Si tus tests interactúan con React Query, envuelve el componente con `QueryClientProvider` (
> ver ejemplo incluido).

### E2E – **Cypress**

* Soporte en `cypress/support/e2e.js` (+ Testing Library para Cypress).
* Comandos reutilizables en `cypress/support/commands.js`:

  * `cy.crearArticulo(titulo, contenido, categoria)`
  * `cy.resetDb()` (limpia `localStorage` de mocks)
* Tests E2E incluidos:

  * `create_article_success.cy.js` (flujo feliz de creación)
  * `edit_article_404.cy.js` (detalle inexistente → 404)

Scripts:

```json
{
  "scripts": {
    "cy:open": "cypress open",
    "cy:run": "cypress run"
  }
}
```

**Sugerencias**

* Configura `baseUrl` en `cypress.config.js` para poder usar `cy.visit('/')`.
* Añade `retries: 1` y viewport consistente para estabilidad.

---

## 🔒 Rutas y navegación

* `/` ó `/articles`: Listado con **búsqueda**, **filtro por categoría**, **paginación** y botón **Nuevo artículo**.
* `/articles/:id`: Detalle del artículo + **favorito** + **rating** + **form de edición** reutilizable.
* `/articles/categories`: Árbol básico de categorías → enlaces a filtros por categoría.

> Puedes extender con **rutas protegidas**, `loader`/`action` si adoptas Data Router, etc.

---

## ⭐ Favoritos y Calificación (persistencia)

* **Redux Toolkit**: slice `favoritesSlice` guarda:

  * `favorites: string[]` (IDs)
  * `ratings: { [id]: number }` (0..5)
* Persistencia en `localStorage` mediante `persist.js` (suscripción al store → guarda solo el slice de favoritos/ratings).

> Decisión: Se mantienen **en cliente** por simplicidad. En escenarios reales, podrían sincronizarse con un backend.

---

## 🧰 Scripts en `package.json`

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint \"src/**/*.{js,jsx}\" \"cypress/**/*.js\"",
    "test": "jest --watchAll",
    "cy:open": "cypress open",
    "cy:run": "cypress run"
  }
}
```

---
## 🛳️ Despliegue en Vercel

### Requisitos
- Cuenta en [Vercel](https://vercel.com) y `vercel` CLI:
  ```bash
  npm i -g vercel
  ```
  ---

## 🧹 Estilo y calidad

* **ESLint (flat)** ya configurado para:

  * Código app (React + Hooks + Refresh)
  * Overrides para **Jest** (globals: `describe`, `test`, etc.)
  * Overrides para **Cypress** (globals: `cy`, `Cypress`, `describe`, `it`, etc.)
* **Prettier** integrado vía `eslint-config-prettier` (no hay conflictos de formato).

---

## ♿ Accesibilidad y UX (lineamientos mínimos)

* Labels y placeholders claros.
* Estados de carga y error visibles.
* Controles de paginación con `disabled` cuando aplica.
* Botones y enlaces con texto descriptivo.

---

## 🧩 Roadmap sugerido (mejoras futuras)

* Extraer **dominio** a `features/articles/domain/*` con validaciones puras.
* Añadir **autenticación** y rutas protegidas.
* Guardar favoritos/ratings en backend (sincronización multi-dispositivo).
* Testing: añadir **mocks de red** con MSW para unit/integration.
* Estilos/UI: integrar Tailwind o una lib de componentes.
* i18n básico (es/en).

---

## 📄 Licencia

Uso libre para fines de prueba técnica y aprendizaje.
