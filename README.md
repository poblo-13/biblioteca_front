# Lecturas para Todos

Aplicación web desarrollada para la **Evaluación Final Transversal (EFT), Semana 9, de Desarrollo Frontend II (PFY2202)**. Permite consultar los libros de una biblioteca, su disponibilidad, los usuarios registrados y el historial de préstamos.

La aplicación es una **SPA (Single Page Application)** creada con React. De acuerdo con el alcance del caso, **no requiere inicio de sesión y solo permite consultar información**: no incluye operaciones de creación, modificación ni eliminación de registros.

## Acceso al proyecto

- **Aplicación publicada:** https://poblo-13.github.io/biblioteca_front/
- **Repositorio público:** https://github.com/poblo-13/biblioteca_front

## Funcionalidades

### Inicio

- Presentación de la biblioteca y acceso a las secciones principales.

### Catálogo de libros

- Listado de libros con título, autor, ISBN, género y portada.
- Filtrado por género literario, con un máximo de **10 libros por género**.
- Visualización de copias totales, prestadas y disponibles.
- Identificación de los usuarios que mantienen copias actualmente prestadas.
- Portadas obtenidas desde Open Library, una portada local y una presentación alternativa si alguna imagen no está disponible.

### Usuarios

- Listado de usuarios registrados.
- Consulta de los libros solicitados en préstamo, con datos bibliográficos y fechas de préstamo y devolución.
- Identificación del estado de los préstamos.

### Préstamos

- Historial de préstamos asociado a usuarios y libros.
- Fechas de préstamo y devolución, junto con el estado de cada registro.
- Indicadores de préstamos totales, activos y devueltos.

## Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
|---|---|
| HTML, JavaScript y CSS | Estructura y lógica de la interfaz |
| React + Vite | Componentes y entorno de desarrollo |
| React Router | Navegación entre Inicio, Catálogo, Usuarios y Préstamos |
| Redux Toolkit + React Redux | Estado global del filtro de géneros |
| Tailwind CSS | Diseño y adaptación a distintas pantallas |
| REST | Consulta del catálogo y la disponibilidad de libros |
| GraphQL + Apollo Client | Consulta de usuarios y préstamos |
| Mock Service Worker (MSW) | Simulación de los servicios REST y GraphQL |
| Jest + React Testing Library | Pruebas unitarias y de componentes |
| Vitest | Pruebas de integración de servicios simulados |
| Cypress | Pruebas end-to-end (E2E) |
| Istanbul + @cypress/code-coverage | Medición de cobertura durante las pruebas E2E |
| Oxlint | Revisión estática del código |

## Datos simulados

El backend utiliza información de prueba:

- **24 libros** distribuidos en cuatro géneros: Novela, Fantasía, Ciencia e Historia.
- **6 usuarios** registrados.
- **7 préstamos**, de los cuales 5 están activos y 2 devueltos.

Al seleccionar «Todos», el catálogo presenta **23 libros**, porque la categoría Novela contiene 11 registros y se aplica el límite de 10 libros por género.

## Arquitectura del proyecto

```text
biblioteca_front/
├── .github/workflows/        # Publicación automática en GitHub Pages
├── cypress/
│   ├── e2e/                  # Pruebas E2E
│   └── support/              # Recolección de cobertura Cypress
├── public/
│   ├── portadas/             # Portada local
│   └── mockServiceWorker.js  # Service Worker de MSW
├── src/
│   ├── apollo/               # Cliente Apollo
│   ├── components/           # Componentes reutilizables
│   ├── graphql/              # Consultas GraphQL
│   ├── mocks/                # Datos, handlers y worker de MSW
│   ├── pages/                # Inicio, Catálogo, Usuarios y Préstamos
│   ├── services/             # Servicio REST
│   ├── store/                # Estado global con Redux
│   ├── utils/                # Funciones auxiliares
│   ├── App.jsx               # Definición de las rutas
│   └── main.jsx              # Proveedores e inicio de MSW
├── cypress.config.js
├── jest.config.cjs
├── vitest.config.js
├── vite.config.js
├── package.json
└── README.md
```

### Comunicación con el backend mock

- **REST:** el catálogo solicita los libros y sus datos de disponibilidad mediante `GET /api/libros`.
- **GraphQL:** Apollo Client consulta los usuarios y sus préstamos mediante la operación `ObtenerUsuarios`.
- **MSW:** intercepta ambas peticiones y responde con datos simulados. El worker se inicia antes de renderizar React, tanto en desarrollo como en la demostración publicada.

No es necesario configurar una base de datos ni un servidor backend externo.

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

### 3. Iniciar la aplicación

```bash
npm run dev
```

Abrir la dirección indicada por Vite, normalmente http://localhost:5173/.

### 4. Compilar y visualizar la versión de producción

```bash
npm run build
npm run preview
```

La vista previa se abre normalmente en http://localhost:4173/.

### 5. Ejecutar el análisis estático

```bash
npm run lint
```

## Pruebas automatizadas y cobertura

Los siguientes resultados corresponden a las ejecuciones realizadas durante el desarrollo. Los porcentajes pueden variar si se modifica el código o el alcance de instrumentación.

### Jest + React Testing Library

**31 pruebas aprobadas en 8 suites.** Se comprueban rutas, componentes, filtros por género, disponibilidad, usuarios, préstamos, estados de carga y error, y consultas GraphQL.

Para ejecutar las pruebas:

```bash
npx jest --runInBand
```

Para generar el informe de cobertura:

```bash
npx jest --coverage --runInBand
```

| Indicador | Cobertura obtenida |
|---|---:|
| Sentencias | **70,47 %** |
| Ramas | **83,00 %** |
| Funciones | **70,21 %** |
| Líneas | **72,00 %** |

La cobertura unitaria supera el mínimo del **70 %** establecido para la EFT.

### Vitest + MSW

**2 pruebas de integración aprobadas:** una comprueba la respuesta REST del catálogo y otra comprueba la respuesta GraphQL de usuarios y préstamos.

```bash
npx vitest run --config vitest.config.js
```

### Cypress E2E

**6 pruebas aprobadas**, que verifican:

1. Navegación desde Inicio hasta el Catálogo.
2. Filtrado por Fantasía y conservación del filtro al navegar.
3. Visualización de usuarios y libros prestados.
4. Historial e indicadores de préstamos.
5. Límite máximo de diez libros por género.
6. Navegación y filtrado desde un dispositivo móvil.

Para ejecutar Cypress sin medir cobertura, iniciar `npm run dev` en una terminal y, en otra, ejecutar:

```bash
npx cypress run
```

#### Medir la cobertura E2E con Istanbul (PowerShell / Windows)

**Terminal 1:** desde la carpeta del proyecto, iniciar Vite con instrumentación habilitada:

```powershell
$env:VITE_COVERAGE = 'true'
npm run dev
```

**Terminal 2:** ejecutar las pruebas y consultar el reporte:

```powershell
npx cypress run
npx nyc report --reporter=text-summary
```

Se obtuvieron los siguientes resultados:

| Indicador | Cobertura E2E obtenida |
|---|---:|
| Sentencias | **92,85 %** (78/84) |
| Ramas | **84,50 %** (60/71) |
| Funciones | **97,50 %** (39/40) |
| Líneas | **95,00 %** (76/80) |

La cobertura E2E supera el mínimo del **50 %** exigido para la EFT.

**Alcance de la medición:** Istanbul instrumenta el código de la aplicación definido en `vite.config.js` y excluye pruebas y archivos `src/mocks/`. Por ello, las coberturas de Jest y Cypress son mediciones independientes y no deben sumarse ni compararse como si utilizaran exactamente el mismo conjunto de archivos.

La instrumentación E2E solo se habilita cuando se establece `VITE_COVERAGE=true`; no forma parte de la compilación pública habitual.

## Diseño y accesibilidad

La interfaz utiliza una paleta en tonos crema, verde bosque, oliva y terracota, con Tailwind CSS para adaptarse a computadores y dispositivos móviles. Las portadas tienen texto alternativo y se presenta una alternativa visual cuando una imagen externa no está disponible.

## Publicación

El repositorio incluye un flujo de GitHub Actions que compila el proyecto con la ruta base `/biblioteca_front/` y publica la aplicación en GitHub Pages.

- **Sitio:** https://poblo-13.github.io/biblioteca_front/
- **Código fuente:** https://github.com/poblo-13/biblioteca_front

## Autor

**Pablo Pilar**  
Evaluación Final Transversal — Desarrollo Frontend II (PFY2202).
