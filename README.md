# Andrés Moreno · Portafolio

Portafolio de Andrés Moreno, **Data Analyst Jr** con trayectoria hacia machine learning. Bogotá, Colombia.

Sitio: https://andresmorenodev.netlify.app

El diseño es un **sotobosque de datos bioluminiscente**: los datos se encienden donde va la atención. Las flores del hero florecen en el gráfico de su proyecto cuando acercas el cursor, y la barra lateral es una vena que crece con el scroll. Todos los gráficos son bocetos ilustrativos hasta que cada proyecto tenga resultados reales.

## Stack
- [Astro](https://astro.build) 7, sitio estático, i18n nativo (español en `/`, inglés en `/en`).
- Tailwind CSS v4 (`@tailwindcss/vite`) con tokens propios en `src/styles/global.css`.
- Canvas 2D sin frameworks (`src/scripts/`), con pausa fuera de pantalla y `prefers-reduced-motion`.
- Content Collections para proyectos, habilidades y formación.
- Netlify (formulario con Netlify Forms).

## Desarrollo
```
npm install
npm run dev       # http://localhost:4321
npm run build
npm run preview
```

## Estructura
```
src/
├─ content/          # proyectos (ES/EN), habilidades, formación, cursos
├─ i18n/ui.ts        # textos de interfaz ES/EN
├─ components/       # vena, hero, proyectos, ruta, mapa, contacto, caso de estudio…
├─ scripts/          # canvas: vena, esporas y floración
├─ pages/            # / , /en , /proyectos/[slug] , /en/projects/[slug]
└─ styles/global.css
scripts/             # generadores de SVG, imagen OG, iconos y CV
docs/                # guías de proyectos, certificaciones y edición de contenido
```

Para actualizar contenido, ver [docs/como-editar-contenido.md](docs/como-editar-contenido.md).

## Licencia
Código bajo licencia [MIT](LICENSE). Las fotos y los textos personales no están incluidos en la licencia.
Iconos de herramientas: [Simple Icons](https://simpleicons.org) (CC0). Las marcas pertenecen a sus dueños y solo indican con qué herramientas trabajo.
