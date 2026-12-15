
# 📚 Lecturas para Todos

Aplicación web desarrollada para la gestión y consulta de información de una biblioteca, como parte de la Evaluación Final Transversal de la asignatura **Desarrollo Frontend II**.

El proyecto permite consultar un catálogo de libros, revisar su disponibilidad, explorar los usuarios registrados y visualizar el historial de préstamos.

## Objetivo del proyecto

Desarrollar una aplicación SPA (Single Page Application) utilizando React, que integre navegación entre páginas, gestión del estado global, consumo de servicios REST y GraphQL y pruebas automatizadas.

Para simular el backend se utiliza Mock Service Worker (MSW), permitiendo trabajar con datos de prueba sin depender de un servidor externo.

## Funcionalidades

### Inicio
- Presentación de la biblioteca.
- Acceso a las principales secciones de la aplicación.

### Catálogo de libros
- Visualización de títulos, autores, géneros, ISBN y portadas.
- Filtrado de libros por género.
- Límite máximo de diez libros por género.
- Consulta de copias totales, prestadas y disponibles.
- Identificación de usuarios con préstamos activos.
- Gestión visual de portadas no disponibles.

### Usuarios
- Visualización de los usuarios registrados.
- Consulta de los libros solicitados en préstamo.
- Información bibliográfica y fechas de devolución.
- Identificación de préstamos activos y devueltos.

### Préstamos
- Historial de préstamos de la biblioteca.
- Información del libro y usuario responsable.
- Fechas de préstamo y devolución.
- Indicadores de préstamos totales, activos y devueltos.

## Tecnologías utilizadas

| Tecnología | Utilización |
|---|---|
| React | Construcción de la interfaz |
| Vite | Entorno de desarrollo y compilación |
| JavaScript | Lógica de la aplicación |
| Tailwind CSS | Estilos y diseño responsive |
| React Router | Navegación entre páginas |
| Redux Toolkit | Gestión del estado global |
| Apollo Client | Consumo de GraphQL |
| GraphQL | Consulta de usuarios y préstamos |
| REST API | Consulta del catálogo de libros |
| MSW | Simulación de servicios REST y GraphQL |
| Jest | Pruebas unitarias |
| React Testing Library | Pruebas de componentes |
| Vitest | Pruebas de integración con MSW |
| Cypress | Pruebas End-to-End |
| Oxlint | Análisis estático del código |

## Datos de prueba

La aplicación utiliza información simulada para representar el funcionamiento de una biblioteca.

- 24 libros registrados en el catálogo.
- 4 géneros: Novela, Fantasía, Ciencia e Historia.
- 6 usuarios registrados.
- 7 préstamos: 5 activos y 2 devueltos.

La vista general del catálogo muestra 23 libros debido al límite de diez títulos por género.

Las portadas se solicitan mediante ISBN al servicio Open Library, cuando se encuentran disponibles.

## Estructura del proyecto

```text
biblioteca_front/
├── cypress/
│   └── e2e/
├── public/
│   └── mockServiceWorker.js
├── src/
│   ├── apollo/
│   ├── assets/
│   ├── components/
│   ├── graphql/
│   ├── mocks/
│   ├── pages/
│   ├── services/
│   ├── store/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── cypress.config.js
├── jest.config.cjs
├── vitest.config.js
├── vite.config.js
└── package.json
```

## Instalación y ejecución

### Requisitos

- Node.js compatible con Vite 8.
- npm.

El proyecto fue desarrollado y probado utilizando Node.js 24.

### 1. Clonar el repositorio

```bash
git clone https://github.com/poblo-13/biblioteca_front.git
```

### 2. Acceder al proyecto

```bash
cd biblioteca_front
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abrir en el navegador la dirección local indicada por Vite, normalmente:

http://localhost:5173/

## Compilación de producción

Para generar la versión optimizada:

```bash
npm run build
```

Para visualizar la compilación:

```bash
npm run preview
```

La vista previa se ejecuta normalmente en:

http://localhost:4173/

MSW se encuentra configurado para funcionar también en la compilación de producción de esta demostración académica.

## Pruebas automatizadas

El proyecto incorpora pruebas unitarias, de componentes, de integración y End-to-End.

### Jest + React Testing Library

Se desarrollaron **31 pruebas**, distribuidas en ocho suites.

Incluyen comprobaciones de:

- Navegación y rutas.
- Visualización de libros y portadas.
- Filtrado de géneros con Redux.
- Disponibilidad de ejemplares.
- Visualización de usuarios.
- Historial e indicadores de préstamos.
- Estados de carga y error.
- Estructura de las consultas GraphQL.

Ejecutar:

```bash
npx jest --runInBand
```

Para generar el reporte de cobertura:

```bash
npx jest --coverage --runInBand
```

### Cobertura obtenida con Jest

| Indicador | Cobertura |
|---|---:|
| Sentencias | 70,47 % |
| Ramas | 83,00 % |
| Funciones | 70,21 % |
| Líneas | 72,00 % |

Resultados correspondientes a la ejecución de las 31 pruebas unitarias y de componentes.

### Vitest + MSW

Se desarrollaron **2 pruebas de integración** para verificar:

- La respuesta REST del catálogo y su disponibilidad.
- La respuesta GraphQL de usuarios, préstamos y libros.

Ejecutar:

```bash
npx vitest run --config vitest.config.js
```

### Cypress E2E

Se desarrollaron **6 pruebas End-to-End** que comprueban:

1. Navegación desde Inicio hasta Catálogo.
2. Filtrado por Fantasía y persistencia del filtro.
3. Visualización de usuarios y sus libros prestados.
4. Historial e indicadores de préstamos.
5. Límite máximo de diez libros por género.
6. Navegación responsive desde un dispositivo móvil.

Con el servidor de desarrollo iniciado:

```bash
npx cypress run
```

También se verificó la versión compilada, utilizando el servidor de vista previa:

```bash
npx cypress run --config baseUrl=http://localhost:4173
```

Las seis pruebas E2E finalizaron correctamente tanto en desarrollo como en producción local.

**Nota:** las pruebas E2E aprobadas permiten verificar estos escenarios funcionales, pero no equivalen por sí solas a un porcentaje de cobertura de código.

## Diseño responsive

La aplicación utiliza Tailwind CSS para ofrecer una interfaz adaptable a computadores y dispositivos móviles.

Se emplea una identidad visual basada en tonos crema, verde bosque, oliva y terracota, buscando una experiencia de lectura clara y agradable.

## Backend simulado

Los servicios se implementan mediante Mock Service Worker (MSW).

- REST: consulta de libros y disponibilidad.
- GraphQL: consulta de usuarios y sus préstamos.

El backend utiliza datos simulados y está destinado a fines de demostración académica.

## Autor

**Pablo Pilar**

Proyecto académico — Desarrollo Frontend II.

Repositorio: https://github.com/poblo-13/biblioteca_front
