// Genera el CV ATS de 1 página en ES y EN: public/cv/andres-moreno-cv-{es,en}.pdf
// Texto real (seleccionable), una sola columna y sin tablas, para que los ATS lo lean bien.
// Todo el contenido sale de la nota "Perfil de Andrés": nada inventado, sin años ni semestre.
// Uso: npm i --no-save puppeteer-core && CHROME="ruta/a/chrome" node scripts/gen-cv.mjs
import puppeteer from 'puppeteer-core';
import { readFileSync } from 'node:fs';

const root = process.cwd();
const font = (pkg, file) => readFileSync(`${root}/node_modules/@fontsource/${pkg}/files/${file}`).toString('base64');
const fonts = `
@font-face{font-family:Josefin;font-weight:300;src:url(data:font/woff2;base64,${font('josefin-sans', 'josefin-sans-latin-300-normal.woff2')})}
@font-face{font-family:Sora;font-weight:300;src:url(data:font/woff2;base64,${font('sora', 'sora-latin-300-normal.woff2')})}
@font-face{font-family:Sora;font-weight:400;src:url(data:font/woff2;base64,${font('sora', 'sora-latin-400-normal.woff2')})}`;

const contact = [
  'Bogotá, Colombia',
  'afmoreno22@outlook.com',
  'linkedin.com/in/andres-felipe-moreno-dev',
  'github.com/AndresMorenoS',
  'andresmorenodev.netlify.app',
];

const cv = {
  es: {
    lang: 'es',
    role: 'Data Analyst Jr',
    sections: [
      ['Perfil', [
        'Estudiante de Ingeniería de Sistemas que busca prácticas o un primer rol junior como analista de datos. Analizo datos con Python, Pandas, SQL y Excel, y estoy aprendiendo machine learning. Mi base en redes me ayuda a entender datos que vienen de infraestructura, como tráfico de red y logs.',
      ]],
      ['Habilidades', [
        '<b>En uso:</b> Python (Pandas, NumPy), SQL (MySQL, SQLite), Excel intermedio/avanzado, estadística aplicada, Git y GitHub, Java y C++, redes.',
        '<b>Aprendiendo:</b> fundamentos de machine learning, Power BI, APIs de LLM (Claude, Gemini) y agentes de IA con Claude Code y MCP.',
      ]],
      ['Proyectos en curso', [
        '<b>Cómo se mueve Bogotá</b> (análisis · SQL, Python, Power BI). ¿En qué horas y localidades se concentran los viajes? Análisis exploratorio y dashboard con datos abiertos de Bogotá. Estado: definiendo los datos.',
        '<b>Anomalías en tráfico de red</b> (redes + machine learning · Python, Pandas, scikit-learn). ¿Se distingue un ataque del tráfico normal solo con estadísticas de los flujos? Dataset público UNSW-NB15. Estado: definiendo los datos.',
      ]],
      ['Formación', [
        '<b>Ingeniería de Sistemas</b> · UNIMINUTO · en curso',
        '<b>Bachiller Técnico en Sistemas</b> · Escuela Tecnológica Instituto Técnico Central (ETITC) · Java, C++, SQL y desarrollo web',
        '<b>Python for Everybody</b> · University of Michigan · en curso',
      ]],
      ['Idiomas', ['Español nativo · Inglés B2+ · Alemán A1']],
      ['Disponibilidad', ['Prácticas o primer rol junior.']],
    ],
  },
  en: {
    lang: 'en',
    role: 'Junior Data Analyst',
    sections: [
      ['Profile', [
        'Systems Engineering student looking for an internship or a first junior data analyst role. I analyse data with Python, Pandas, SQL and Excel, and I am learning machine learning. My networking background helps me understand data that comes from infrastructure, such as network traffic and logs.',
      ]],
      ['Skills', [
        '<b>In use:</b> Python (Pandas, NumPy), SQL (MySQL, SQLite), intermediate/advanced Excel, applied statistics, Git and GitHub, Java and C++, networking.',
        '<b>Learning:</b> machine learning fundamentals, Power BI, LLM APIs (Claude, Gemini) and AI agents with Claude Code and MCP.',
      ]],
      ['Projects in progress', [
        '<b>How Bogotá moves</b> (analysis · SQL, Python, Power BI). At what hours and in which districts do trips concentrate? Exploratory analysis and a dashboard with Bogotá open data. Status: defining the data.',
        '<b>Anomalies in network traffic</b> (networking + machine learning · Python, Pandas, scikit-learn). Can an attack be told apart from normal traffic using only flow statistics? Public UNSW-NB15 dataset. Status: defining the data.',
      ]],
      ['Education', [
        '<b>Systems Engineering</b> · UNIMINUTO · in progress',
        '<b>Technical High School Diploma in Computing</b> · Escuela Tecnológica Instituto Técnico Central (ETITC) · Java, C++, SQL and web development',
        '<b>Python for Everybody</b> · University of Michigan · in progress',
      ]],
      ['Languages', ['Spanish (native) · English B2+ · German A1']],
      ['Availability', ['Internship or first junior role.']],
    ],
  },
};

const html = (c) => `<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8"><title>Andrés Moreno · ${c.role}</title><style>${fonts}
@page{size:A4;margin:18mm 18mm 16mm}
body{margin:0;font:300 10.5pt/1.5 Sora,sans-serif;color:#1b1f26}
h1{margin:0;font:300 26pt/1 Josefin,sans-serif;letter-spacing:.02em;color:#0b0c0f}
.role{margin:6px 0 0;font:400 11.5pt Sora,sans-serif;color:#1f6b3a}
.contact{margin:8px 0 0;font-size:9.5pt;color:#3d4654}
h2{margin:16px 0 6px;padding-bottom:3px;border-bottom:1px solid #c9d1dc;font:400 10pt Sora,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#0b0c0f}
p{margin:0 0 5px}b{font-weight:400;color:#0b0c0f}
</style></head><body>
<h1>Andrés Moreno</h1><p class="role">${c.role} · SQL · Python · Excel</p>
<p class="contact">${contact.join(' · ')}</p>
${c.sections.map(([h, ps]) => `<h2>${h}</h2>${ps.map((p) => `<p>${p}</p>`).join('')}`).join('')}
</body></html>`;

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
});
const page = await browser.newPage();
for (const c of Object.values(cv)) {
  await page.setContent(html(c), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: `${root}/public/cv/andres-moreno-cv-${c.lang}.pdf`, format: 'A4', printBackground: true, preferCSSPageSize: true });
  if (process.env.PREVIEW) await page.screenshot({ path: `${process.env.PREVIEW}/cv-${c.lang}.png`, fullPage: true });
}
await browser.close();
console.log('cv ok');
