// Iconos de habilidades, compartidos por el mapa (scripts/gen-understory.cjs) y la ruta (LearningPath.astro).
// Logos: Simple Icons (CC0). Excel, Power BI y los conceptos sin logo usan glifos propios de línea.
// Todos en caja de 24×24; `stroke: true` = glifo de trazo (fill none), si no, logo relleno.
import { siPython, siPandas, siNumpy, siGit, siOpenjdk, siClaude } from 'simple-icons';

const logo = (i) => ({ svg: `<path d="${i.path}"/>`, stroke: false });
const glyph = (svg) => ({ svg, stroke: true });

export const SKILL_ICONS = {
  python: logo(siPython),
  pandas: logo(siPandas),
  numpy: logo(siNumpy),
  sql: glyph('<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'),
  excel: glyph('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M9 4v16"/>'),
  estadistica: glyph('<path d="M2 19c3 0 5-1 6.5-6S10.5 5 12 5s2 3 3.5 8 3.5 6 6.5 6M2 21h20"/>'),
  git: logo(siGit),
  java: logo(siOpenjdk),
  powerbi: glyph('<path d="M6 20v-7M12 20V8M18 20V4" stroke-width="3"/>'),
  ml: glyph('<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/><path d="M6.6 7.4l3.8 3.2M6.6 16.6l3.8-3.2M14 12h3"/>'),
  redes: glyph('<circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="19" r="2.2"/><circle cx="19" cy="19" r="2.2"/><path d="M12 7.2V12M12 12l-5.4 5.4M12 12l5.4 5.4"/>'),
  llms: logo(siClaude),
};

/** SVG completo (24×24) de un icono, en `currentColor`. */
export function skillIconSvg(id, size = 24) {
  const i = SKILL_ICONS[id];
  if (!i) return '';
  const paint = i.stroke
    ? 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'
    : 'fill="currentColor"';
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" ${paint} aria-hidden="true">${i.svg}</svg>`;
}
