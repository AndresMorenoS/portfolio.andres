// Renderiza public/og.png (1200×630) con Chrome headless y las fuentes del sitio.
// Uso: npm i --no-save puppeteer-core && CHROME="ruta/a/chrome" node scripts/gen-og.mjs
import puppeteer from 'puppeteer-core';
import { readFileSync } from 'node:fs';
const root = process.cwd();
const b64 = (p) => readFileSync(p).toString('base64');
const josefin = b64(`${root}/node_modules/@fontsource/josefin-sans/files/josefin-sans-latin-100-normal.woff2`);
const josefin3 = b64(`${root}/node_modules/@fontsource/josefin-sans/files/josefin-sans-latin-300-normal.woff2`);
const sora = b64(`${root}/node_modules/@fontsource/sora/files/sora-latin-400-normal.woff2`);
const plant = b64(`${root}/src/assets/sotobosque/u-hero.svg`);
const html = `<!doctype html><html><head><style>
@font-face{font-family:J;font-weight:100;src:url(data:font/woff2;base64,${josefin})}
@font-face{font-family:J;font-weight:300;src:url(data:font/woff2;base64,${josefin3})}
@font-face{font-family:S;font-weight:400;src:url(data:font/woff2;base64,${sora})}
body{margin:0;width:1200px;height:630px;overflow:hidden;background:radial-gradient(800px 560px at 74% 30%,#0E2A2E 0%,#0B0C0F 64%);color:#F6F8FA;font-family:S}
.t{position:absolute;left:72px;top:150px;width:600px}
h1{margin:0;font:100 88px/.95 J;letter-spacing:-.02em}h1 em{font-style:normal;font-weight:300;color:#7EF0FF}
p{margin:34px 0 0;font:400 22px S;letter-spacing:.08em;color:#E6EDF7}
.n{position:absolute;left:72px;top:64px;font:300 30px J;letter-spacing:.04em}.r{color:#B6FFB0;font:400 16px S;letter-spacing:0;margin-left:14px}
img{position:absolute;right:20px;top:-10px;width:620px}
</style></head><body><img src="data:image/svg+xml;base64,${plant}"><div class="n">Andrés Moreno<span class="r">Data Analyst Jr</span></div>
<div class="t"><h1>Datos que se <em>iluminan</em> cuando les preguntas.</h1><p>SQL · Python · Excel · Bogotá</p></div></body></html>`;
const browser = await puppeteer.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: `${root}/public/og.png` });
await browser.close();
console.log('og ok');
