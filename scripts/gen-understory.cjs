// Generadores de SVG estáticos del mundo "Sotobosque". Uso: node scripts/gen-understory.cjs <carpeta_salida>
// Semilla fija (21): la salida es determinista. E-04 (caso SQL de negocio) usa su propia semilla para no alterar el resto.
const fs = require('fs'); const out = process.argv[2] || '.';
let seed = 21; const R = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const G = () => { let u = R() || 1e-6, v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283 * v); };
const f = n => n.toFixed(1);
const CY = '#29E6FF', LI = '#B98CFF', RG = '#B6FFB0', PK = '#FF8AC8', AM = '#FFC46E';
function roots(x, y, a, len, d, acc) { if (d <= 0 || len < 4) return; const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len; acc.push([x, y, x2, y2, d]); const n = d > 6 ? 2 : (R() < .55 ? 2 : 1); for (let i = 0; i < n; i++) roots(x2, y2, a + (R() - .5) * 1.25, len * (.7 + R() * .14), d - 1, acc); }
function rootSvg(acc, color, maxd, op = 1) { return acc.map(([a, b, c, d, k]) => `<line x1="${f(a)}" y1="${f(b)}" x2="${f(c)}" y2="${f(d)}" stroke="${color}" stroke-width="${(0.3 + k * 0.28).toFixed(2)}" opacity="${(op * (0.18 + 0.6 * k / maxd)).toFixed(2)}" stroke-linecap="round"/>`).join(''); }
function spores(n, W, H, cols, yBias = 0) { let s = ''; for (let i = 0; i < n; i++) { const x = R() * W, y = Math.pow(R(), 1 + yBias) * H; const r = .4 + R() * 1.4; s += `<circle cx="${f(x)}" cy="${f(y)}" r="${r.toFixed(2)}" fill="${cols[i % cols.length]}" opacity="${(.15 + R() * .7).toFixed(2)}"/>`; } return s; }
// 1) HERO: plant with 4 caps (projects) on root network
(function hero() {
  const W = 760, H = 760, bx = 380, by = 560; let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Planta bioluminiscente: cuatro flores, una por proyecto, sobre una red de raíces" style="display:block;width:100%;height:auto">`;
  s += `<defs><radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${RG}" stop-opacity=".35"/><stop offset="1" stop-color="${RG}" stop-opacity="0"/></radialGradient></defs>`;
  s += `<ellipse cx="${bx}" cy="${by + 10}" rx="300" ry="70" fill="url(#glow)"/>`;
  const acc = []; for (let i = 0; i < 9; i++) roots(bx + (R() - .5) * 40, by, (i / 8) * Math.PI * .9 + Math.PI * .05 + (R() - .5) * .2, 70 + R() * 40, 8, acc);
  s += rootSvg(acc, RG, 8);
  for (const [, , x, y] of acc.filter(r => r[4] <= 2 && R() < .35)) s += `<circle cx="${f(x)}" cy="${f(y)}" r="${(1 + R() * 1.6).toFixed(2)}" fill="${R() < .5 ? CY : LI}" opacity=".9"/>`;
  s += spores(1400, W, H * .8, [CY, LI, CY, '#E6F0FF'], 0.4);
  const caps = [
    { c: CY, x: 250, y: 205, r: 78, label: 'E-01' }, { c: AM, x: 470, y: 150, r: 92, label: 'E-02' },
    { c: LI, x: 560, y: 300, r: 66, label: 'E-03' }, { c: PK, x: 300, y: 340, r: 52, label: 'E-04' }];
  for (const k of caps) {
    s += `<path d="M${bx} ${by} C ${bx} ${by - 120}, ${k.x + (bx - k.x) * .2} ${k.y + 140}, ${k.x} ${k.y + k.r * .22}" stroke="${k.c}" stroke-width="2.2" fill="none" opacity=".85"/>`;
    // cap: half-ellipse with gill lines
    s += `<path d="M${k.x - k.r} ${k.y} Q ${k.x} ${k.y - k.r * .95} ${k.x + k.r} ${k.y} Q ${k.x} ${k.y + k.r * .28} ${k.x - k.r} ${k.y} Z" fill="${k.c}" fill-opacity=".10" stroke="${k.c}" stroke-width="1.6"/>`;
    for (let g = 0; g <= 22; g++) { const t = g / 22, gx = k.x - k.r + t * 2 * k.r, gy = k.y - Math.sin(t * Math.PI) * k.r * .47; s += `<line x1="${k.x}" y1="${f(k.y + k.r * .14)}" x2="${f(gx)}" y2="${f(gy)}" stroke="${k.c}" stroke-width=".7" opacity=".55"/>`; }
    for (let p = 0; p < 60; p++) s += `<circle cx="${f(k.x + G() * k.r * .7)}" cy="${f(k.y - k.r * .6 - Math.abs(G()) * k.r * .9)}" r="${(.6 + R() * 1.6).toFixed(2)}" fill="${k.c}" opacity="${(.3 + R() * .7).toFixed(2)}"/>`;
    s += `<text x="${f(k.x + 9)}" y="${f(k.y + k.r * .5)}" text-anchor="start" font-family="Sora, sans-serif" font-size="12" letter-spacing="3" fill="${k.c}">${k.label}</text>`;
  }
  s += '</svg>'; fs.writeFileSync(out + '/u-hero.svg', s);
})();
// 2) project thumbnails: particle charts on root texture
function thumb(name, color, kind, write = true) {
  const W = 560, H = 300; let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Boceto ilustrativo del gráfico del proyecto" style="display:block;width:100%;height:auto">`;
  const acc = []; roots(W * .5, H + 5, -Math.PI / 2, 60, 7, acc); roots(W * .15, H + 5, -Math.PI / 2.4, 50, 6, acc); roots(W * .85, H + 5, -Math.PI / 1.7, 50, 6, acc);
  s += rootSvg(acc, RG, 7, .45); s += spores(260, W, H, ['#E6F0FF'], 0);
  for (let i = 0; i < 1100; i++) {
    const u = R(), v = R(); let x, y;
    if (kind === 'bars') { const b = Math.floor(u * 12), h = [.25, .3, .75, 1, .6, .4, .45, .5, .6, .95, .7, .3][b]; x = 40 + b * 41 + R() * 26; y = 260 - v * h * 210; }
    else if (kind === 'spikes') { x = 30 + u * 500; const sp = Math.exp(-((u - .32) ** 2) / .0005) + Math.exp(-((u - .74) ** 2) / .0005); y = 200 - Math.sin(u * 38) * 10 - sp * 150 * v + G() * 5; }
    else if (kind === 'scatter') { const a = R() < .5; x = (a ? 200 : 360) + G() * 60; y = (a ? 130 : 170) + G() * 45; }
    else if (kind === 'cohort') { let row, col; do { row = Math.floor(R() * 8); col = Math.floor(R() * 8); } while (col > 7 - row); const ret = col === 0 ? 1 : 0.55 * Math.pow(0.78, col - 1) * (1 - row * 0.03); if (R() > ret) { i--; continue; } x = 120 + col * 46 + R() * 38; y = 26 + row * 31 + R() * 25; }
    else { const k = Math.floor(R() * 9), ang = k / 9 * 6.283, t = R(); x = 280 + Math.cos(ang) * 120 * t + G() * 3; y = 150 + Math.sin(ang) * 100 * t + G() * 3; }
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${(.6 + R() * 1.3).toFixed(2)}" fill="${color}" opacity="${(.35 + R() * .6).toFixed(2)}"/>`;
  }
  if (kind === 'spikes') s += `<circle cx="190" cy="52" r="16" fill="none" stroke="${PK}" stroke-width="1.5"/><circle cx="400" cy="50" r="16" fill="none" stroke="${PK}" stroke-width="1.5"/>`;
  s += '</svg>'; if (write) fs.writeFileSync(out + '/u-' + name + '.svg', s);
}
thumb('e01', CY, 'bars'); thumb('e02', AM, 'spikes'); thumb('e03', LI, 'scatter'); thumb('e04', PK, 'graph', false); // consume la secuencia original (mantiene idénticos mapa y vena)
{ const saved = seed; seed = 404; thumb('e04', PK, 'cohort'); seed = saved; }
const { SKILL_ICONS: SI } = require('../src/lib/skill-icons.mjs');
const ICONS = { Python: SI.python, Pandas: SI.pandas, NumPy: SI.numpy, SQL: SI.sql, Excel: SI.excel, 'Estadística': SI.estadistica, 'Git · GitHub': SI.git, 'Java · C++': SI.java, 'Power BI': SI.powerbi, 'Machine learning': SI.ml, Redes: SI.redes, 'LLMs y agentes': SI.llms };
// 3) growth map: skills network as roots with nodes
(function map() {
  const W = 1200, H = 440; let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Mapa de habilidades como red de raíces: nodos llenos son habilidades en uso, nodos huecos son habilidades en aprendizaje" style="display:block;width:100%;height:auto">`;
  const acc = []; for (let i = 0; i < 6; i++) roots(R() * W, H + 10, -Math.PI / 2 + (R() - .5) * .9, 80, 8, acc); for (let i = 0; i < 4; i++) roots(-10, R() * H, (R() - .5) * .8, 80, 7, acc);
  s += rootSvg(acc, RG, 8, .8); s += spores(900, W, H, [CY, LI, '#E6F0FF'], 0);
  const nodes = [['Python', 1, 150, 120, CY], ['Pandas', 1, 290, 215, CY], ['NumPy', 1, 170, 330, CY], ['SQL', 1, 420, 110, CY], ['Excel', 1, 540, 235, CY],
    ['Estadística', 1, 380, 345, CY], ['Git · GitHub', 1, 650, 120, '#C9D3E6'], ['Java · C++', 1, 620, 360, '#C9D3E6'], ['Power BI', 0, 790, 255, LI], ['Machine learning', 0, 900, 140, LI], ['Redes', 1, 1020, 330, AM], ['LLMs y agentes', 0, 1090, 90, PK]];
  for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) { const a = nodes[i], b = nodes[j]; if (Math.hypot(a[2] - b[2], a[3] - b[3]) < 220) s += `<line x1="${a[2]}" y1="${a[3]}" x2="${b[2]}" y2="${b[3]}" stroke="${a[4]}" stroke-width="1" opacity=".45" ${a[1] && b[1] ? '' : 'stroke-dasharray="3 5"'}/>`; }
  // Nodos-estrella: destello + logo (Simple Icons, CC0) o glifo propio, en la tinta del nodo.
  nodes.forEach(([n, solid, x, y, c], i) => {
    const icon = ICONS[n];
    s += `<circle cx="${x}" cy="${y}" r="22" fill="${c}" opacity=".10"/>`;
    s += `<g class="star" style="--d:${(-i * 0.9).toFixed(1)}s"><path d="M${x - 34} ${y}H${x + 34}M${x} ${y - 34}V${y + 34}" stroke="${c}" stroke-width=".8" opacity=".55"/><path d="M${x - 13} ${y - 13}L${x + 13} ${y + 13}M${x - 13} ${y + 13}L${x + 13} ${y - 13}" stroke="${c}" stroke-width=".6" opacity=".35"/></g>`;
    s += `<circle cx="${x}" cy="${y}" r="15" fill="#0B0C0F" opacity=".7"/>`;
    if (!solid) s += `<circle cx="${x}" cy="${y}" r="18" fill="none" stroke="${c}" stroke-width="1.4" stroke-dasharray="2 3"/>`;
    const paint = icon.stroke ? `fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"` : `fill="${c}"`;
    s += `<g class="ico"><g transform="translate(${x - 11} ${y - 11}) scale(${(22 / 24).toFixed(4)})" ${paint} opacity="${solid ? 1 : 0.6}">${icon.svg}</g></g>`;
    s += `<text x="${x + 24}" y="${y + 5}" font-family="Sora, sans-serif" font-size="15" fill="#E6EDF7">${n}</text>`;
  });
  s += '</svg>'; fs.writeFileSync(out + '/u-map.svg', s);
})();
// 4) vertical vein for the side nav
(function vein() {
  const H = 900; let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 ${H}" width="60" height="${H}" aria-hidden="true" style="position:absolute;left:0;top:0;height:100%;width:60px">`;
  let d = 'M30 0'; for (let y = 40; y <= H; y += 40) d += ` Q ${f(30 + (R() - .5) * 14)} ${y - 20} 30 ${y}`;
  s += `<path d="${d}" stroke="${RG}" stroke-width="1" fill="none" opacity=".45"/>`;
  for (let i = 0; i < 26; i++) { const y = R() * H, x = 30; const acc = []; roots(x, y, (R() < .5 ? 0 : Math.PI) + (R() - .5), 8, 3, acc); s += rootSvg(acc, RG, 3, .5); }
  s += '</svg>'; fs.writeFileSync(out + '/u-vein.svg', s);
})();
console.log('ok');
