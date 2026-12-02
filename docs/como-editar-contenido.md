# Cómo editar el contenido del sitio

Todo el contenido vive en `src/content/` y los textos de interfaz en `src/i18n/ui.ts`. No hace falta tocar componentes para actualizar el sitio.

## Proyectos: `src/content/projects/{es,en}/e-0X.md`
Hay un archivo por idioma; mantén los dos iguales en estructura.

| Campo | Qué es |
|---|---|
| `code` | `E-01`… |
| `path` | Ruta pública (igual en ES y EN). La página queda en `/proyectos/<path>/` y `/en/projects/<path>/`. |
| `title`, `question`, `summary` | Título, pregunta del proyecto y frase corta para tarjetas. |
| `meta`, `tag` | Línea de metadatos completa (va **debajo** del título) y versión corta. |
| `color` | `cyan`, `amber`, `lilac` o `pink`. |
| `status` | `semilla` (va en "Lo que viene", sin página), `curso` o `terminado`. |
| `featured` | `true` para el proyecto destacado. |
| `stage` | Etapas **completadas** (0 a 5). La siguiente se muestra como la actual. |
| `stages` | Los 5 nombres de etapa. |
| `cover`, `coverAlt`, `figureCaption` | Imagen y textos. Mientras no haya datos reales, deben decir "boceto ilustrativo". |
| `repo`, `notebook` | Enlaces. Si faltan, se muestran como "pronto". |
| `why`, `data`, `method`, `findings`, `learned` | Secciones del caso de estudio. |

Con `status: terminado` desaparece la banda "Brote en crecimiento" y los hallazgos dejan de verse atenuados.

## Habilidades: `src/content/skills.json`
`state` es `arraigado` (la uso), `creciendo` (la estudio ahora) o `siguiente`. Si añades `proof` con un enlace a un repo o notebook, el nodo de la ruta enlaza a esa prueba.

El mapa de habilidades es un SVG generado (`src/assets/sotobosque/u-map.svg`). Para cambiarlo, edita la lista `nodes` en `scripts/gen-understory.cjs`, ejecuta `node scripts/gen-understory.cjs <carpeta>` y copia `u-map.svg`.

## Formación y cursos
- `src/content/education.json`: **sin años ni semestre**.
- `src/content/certifications.json`: `status` `en-curso` o `completado`. Solo los completados llevan `verifyUrl`. Ver `docs/certificaciones.md`.

## Textos de interfaz
`src/i18n/ui.ts`: hero, estado, contacto, adelantos de la vena, etc., en ES y EN.

## CV
Edita el contenido en `scripts/gen-cv.mjs` y regenera los PDF:
```
npm i --no-save puppeteer-core
node scripts/gen-cv.mjs
```

## Comprobar antes de subir
```
npm run build
npm run preview
```
