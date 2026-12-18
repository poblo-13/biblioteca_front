# Lecturas para Todos 📚

Aplicación web desarrollada para la **Evaluación Final Transversal (EFT), Semana 9, de Desarrollo Frontend II (PFY2202)**.

**Lecturas para Todos** permite consultar los libros de una biblioteca, la disponibilidad de sus ejemplares, los usuarios registrados y el historial de préstamos.

Se trata de una **SPA (Single Page Application)** desarrollada con React. Según el alcance del caso, el sistema **no requiere inicio de sesión** y está destinado exclusivamente a consultar información: no incorpora operaciones de creación, modificación ni eliminación de registros.

## Enlaces del proyecto

- **Aplicación publicada en GitHub Pages:** https://poblo-13.github.io/biblioteca_front/
- **Repositorio público:** https://github.com/poblo-13/biblioteca_front

## Funcionalidades

### Inicio

- Presentación de la biblioteca.
- Acceso a las secciones de Catálogo, Usuarios y Préstamos.

### Catálogo de libros

- Visualización de título, autor, ISBN, género y portada.
- Filtrado por género literario, con un **máximo de 10 libros por género**.
- Información sobre copias totales, prestadas y disponibles.
- Identificación de usuarios que mantienen préstamos activos de cada libro.
- Portadas obtenidas desde Open Library, alternativas específicas y una portada local, con presentación de respaldo cuando falla una imagen.

### Usuarios

- Listado de los usuarios registrados.
- Visualización de sus libros prestados, con título, autor e ISBN.
- Fechas de préstamo, devolución prevista y devolución real cuando corresponde.
- Identificación del estado de cada préstamo.

### Préstamos

- Historial de préstamos asociado a usuarios y libros.
- Información del usuario responsable, libro, fechas y estado.
- Indicadores de préstamos totales, activos y devueltos.

### Diseño responsivo

- Interfaz desarrollada con Tailwind CSS.
- Distribución adaptable a pantallas de escritorio y dispositivos móviles.
- Identidad visual basada en tonos crema, verde bosque, oliva y terracota.

## Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
|---|---|
| HTML, JavaScript y CSS | Estructura, lógica y presentación |
| React 19 | Interfaz basada en componentes |
| Vite 8 | Desarrollo y compilación |
| React Router 7 (`react-router`) | Navegación entre las cuatro páginas |
| Redux Toolkit + React Redux | Estado global del filtro por género |
| Tailwind CSS 4 | Estilos y diseño responsivo |
| REST | Consulta del catálogo y su disponibilidad |
| GraphQL + Apollo Client | Consulta de usuarios y préstamos |
| Mock Service Worker (MSW) | Backend simulado para REST y GraphQL |
| Jest + React Testing Library | Pruebas unitarias y de componentes |
| Vitest | Pruebas de integración con MSW |
| Cypress | Pruebas end-to-end (E2E) |
| Istanbul + `@cypress/code-coverage` | Medición de cobertura E2E |
| Oxlint | Análisis estático del código |
| GitHub Actions + GitHub Pages | Compilación y publicación |

## Datos simulados

La aplicación utiliza un backend mock con los siguientes registros:

- **24 libros** en cuatro géneros: Novela (11), Fantasía (5), Ciencia (4) e Historia (4).
- **6 usuarios** registrados.
- **7 préstamos**: 5 activos y 2 devueltos.

Al seleccionar **«Todos los géneros»**, se muestran **23 libros**, porque existen 11 novelas y el requisito limita su visualización a 10 títulos por género.

## Estructura del proyecto

```text
biblioteca_front/
├── .github/
│   └── workflows/           # Publicación en GitHub Pages
├── cypress/
│   ├── e2e/                 # Pruebas end-to-end
│   └── support/             # Soporte de cobertura Cypress
├── public/
│   ├── portadas/            # Portada local
│   └── mockServiceWorker.js # Service Worker de MSW
├── src/
│   ├── apollo/              # Cliente Apollo Client
│   ├── components/          # Navbar, PortadaLibro y componentes
│   ├── graphql/             # Consultas GraphQL
│   ├── mocks/               # Datos y handlers del backend simulado
│   ├── pages/               # Inicio, Catalogo, Usuarios y Prestamos
│   ├── services/            # Cliente del servicio REST
│   ├── store/               # Estado global Redux Toolkit
│   ├── utils/               # Cálculo de disponibilidad
│   ├── App.jsx              # Rutas de la aplicación
│   └── main.jsx             # Proveedores e inicio de MSW
├── babel.config.cjs
├── cypress.config.js
├── index.html
├── jest.config.cjs
├── package.json
├── package-lock.json
├── vite.config.js
├── vitest.config.js
└── README.md
```

## Arquitectura y comunicación con el backend

La aplicación separa las páginas, los componentes reutilizables, la lógica de estado y los servicios de datos.

- **React Router 7:** define las rutas `/`, `/catalogo`, `/usuarios` y `/prestamos`. La navegación utiliza `NavLink`.
- **Redux Toolkit:** guarda `generoSeleccionado` para mantener el filtro al navegar entre páginas durante la sesión de la aplicación.
- **REST:** `src/services/librosApi.js` consulta `GET /api/libros`. El handler de MSW responde con los libros, la disponibilidad calculada y los usuarios con préstamos activos.
- **GraphQL:** Apollo Client ejecuta `ObtenerUsuarios`, que obtiene los usuarios y los préstamos asociados con sus datos bibliográficos.
- **MSW:** intercepta las solicitudes REST y GraphQL. El service worker se inicializa en `src/main.jsx` **antes de renderizar React** y funciona en la demostración local y publicada.
- **Disponibilidad:** `src/utils/disponibilidad.js` contabiliza los préstamos activos de cada libro y calcula las copias disponibles a partir de sus copias totales.

No se requiere una base de datos ni instalar un servidor backend externo para utilizar la demostración.

## Instalación y ejecución local

**Requisitos:** Node.js 24 y npm. El proyecto fue desarrollado y probado con Node.js 24.

### 1. Clonar el repositorio

```bash
git clone https://github.com/poblo-13/biblioteca_front.git
cd biblioteca_front
```

### 2. Instalar dependencias

```bash
npm ci
```

### 3. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abrir la dirección indicada por Vite, normalmente **http://localhost:5173/**.

### 4. Compilar y previsualizar producción

```bash
npm run build
npm run preview
```

La previsualización suele estar disponible en **http://localhost:4173/**.

### 5. Ejecutar análisis estático

```bash
npm run lint
```

En la última verificación se obtuvo **0 errores y 0 advertencias** de Oxlint. La compilación de producción también fue exitosa.

## Pruebas automatizadas y coberturas finales

Se utilizaron herramientas separadas para pruebas de componentes, integración y flujos completos. Las cifras siguientes corresponden a las últimas ejecuciones realizadas tras la migración a **React Router 7**.

### Jest + React Testing Library

Se aprobaron **31 pruebas en 8 suites**. Se comprueban rutas, navegación, componentes, portadas, filtrado por género, disponibilidad, usuarios, préstamos y estados de carga y error.

Ejecutar las pruebas:

```bash
npx jest --runInBand
```

Generar la cobertura:

```bash
npx jest --coverage --runInBand
```

**Cobertura de Jest (31/31 pruebas aprobadas):**

| Indicador | Cobertura |
|---|---:|
| Sentencias | **88,37 %** |
| Ramas | **87,00 %** |
| Funciones | **91,66 %** |
| Líneas | **90,24 %** |

La cobertura de sentencias y líneas supera el **70 %** solicitado en la EFT.

**Alcance:** `jest.config.cjs` excluye de esta medición los archivos de prueba, `setupTests.js`, `main.jsx` y `src/mocks/**`. Los servicios simulados de MSW se comprueban de forma independiente mediante pruebas de integración con Vitest.

### Vitest + MSW

Se aprobaron **2 pruebas de integración**, que verifican:

1. La respuesta REST del catálogo con su disponibilidad.
2. La respuesta GraphQL de usuarios, préstamos y libros asociados.

```bash
npx vitest run --config vitest.config.js
```

**Resultado:** 2/2 pruebas aprobadas.

### Cypress E2E

Se aprobaron **6 pruebas end-to-end**, que comprueban:

1. Navegación desde Inicio hasta Catálogo.
2. Filtrado por Fantasía y conservación del filtro al navegar.
3. Visualización de usuarios y libros prestados.
4. Historial e indicadores de préstamos.
5. Límite de diez libros por género.
6. Navegación y filtrado desde una pantalla móvil.

Para ejecutar Cypress, mantener primero el servidor de Vite abierto en una terminal:

```bash
npm run dev
```

Y en una **segunda terminal**:

```bash
npx cypress run
```

**Resultado:** 6/6 pruebas aprobadas.

#### Generar cobertura E2E en Windows / PowerShell

Para instrumentar el código se utiliza `vite-plugin-istanbul`. La instrumentación se activa mediante `VITE_COVERAGE=true`.

**Terminal 1:** iniciar Vite con cobertura habilitada:

```powershell
$env:VITE_COVERAGE = 'true'
npm run dev
```

**Terminal 2:** ejecutar Cypress y generar el resumen:

```powershell
npx cypress run
npx nyc report --reporter=text-summary
```

**Cobertura de Cypress (6/6 pruebas aprobadas):**

| Indicador | Cobertura |
|---|---:|
| Sentencias | **94,38 % (84/89)** |
| Ramas | **84,00 % (63/75)** |
| Funciones | **100,00 % (40/40)** |
| Líneas | **96,38 % (80/83)** |

La cobertura E2E supera el **50 %** solicitado en la EFT.

**Alcance:** Istanbul instrumenta el código de aplicación configurado en `vite.config.js` y excluye los archivos de prueba, `src/mocks/**` y `src/setupTests.js`. Jest y Cypress reportan coberturas independientes con alcances de medición distintos; sus resultados no deben sumarse ni interpretarse como el mismo conjunto de archivos.

La instrumentación de cobertura no está habilitada en la compilación pública habitual.

## Publicación en GitHub Pages

El proyecto cuenta con un flujo de **GitHub Actions** que genera la compilación utilizando la ruta base `/biblioteca_front/` y publica el sitio en GitHub Pages. También se incluye la configuración necesaria para facilitar el acceso a las rutas de la aplicación publicada.

- **Aplicación:** https://poblo-13.github.io/biblioteca_front/
- **Repositorio:** https://github.com/poblo-13/biblioteca_front

## Autor

**Pablo Pilar**  
Evaluación Final Transversal — Desarrollo Frontend II (PFY2202), Semana 9.
