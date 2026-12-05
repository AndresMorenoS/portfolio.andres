import { dpr, prefersReduced, runLoop } from './loop';

/**
 * Vena viva de la barra lateral (portada de startRail del mockup v2.1):
 * crece con el scroll, un pulso baja hasta el nodo activo y florece,
 * suben esporas y el cursor ilumina los tramos cercanos.
 */
export function startRail(aside: HTMLElement) {
  const cv = aside.querySelector('canvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  const reduce = prefersReduced();
  const cols = ['41,230,255', '185,140,255', '182,255,176'];
  let W = 0;
  let H = 0;
  let tendrils: { y: number; s: number; a: number; l: number; k: number }[] = [];
  let spores: { y: number; dx: number; vy: number; ph: number; c: number }[] = [];
  let pointer: { x: number; y: number } | null = null;
  let t = 0;
  let cycle = 0;
  let lastActive = -1;

  const resize = () => {
    const r = aside.getBoundingClientRect();
    const d = dpr(1.5);
    W = r.width;
    H = r.height;
    cv.width = W * d;
    cv.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    tendrils = [];
    for (let i = 0; i < 34; i++) {
      const s = Math.random() < 0.5 ? -1 : 1;
      tendrils.push({ y: Math.random() * H, s, a: s * (0.5 + Math.random() * 0.7), l: 6 + Math.random() * 12, k: Math.random() });
    }
    spores = [];
    for (let i = 0; i < 110; i++)
      spores.push({ y: Math.random() * H, dx: (Math.random() - 0.5) * 26, vy: 0.15 + Math.random() * 0.5, ph: Math.random() * 6.28, c: i % 3 });
  };
  resize();

  const links = [...aside.querySelectorAll<HTMLAnchorElement>('[data-node]')];

  const frame = (dt: number) => {
    if (!aside.offsetParent) return; // oculta en móvil
    const rr = aside.getBoundingClientRect();
    if (Math.abs(rr.height - H) > 1 || Math.abs(rr.width - W) > 1) resize();
    t += dt;
    const nodes = links.map((a) => {
      const r = (a.firstElementChild as HTMLElement).getBoundingClientRect();
      return { x: r.left - rr.left + r.width / 2, y: r.top - rr.top + r.height / 2 };
    });
    const vx = nodes.length ? nodes[0].x : 36;
    // La vena nace debajo del nombre, no lo atraviesa.
    const nameEl = aside.querySelector('.name');
    const top = nameEl ? nameEl.getBoundingClientRect().bottom - rr.top + 14 : 0;
    const se = document.scrollingElement || document.documentElement;
    const prog = Math.min(1, se.scrollTop / Math.max(1, se.scrollHeight - window.innerHeight));
    const active = Math.max(0, links.findIndex((a) => a.classList.contains('on')));
    if (active !== lastActive) {
      lastActive = active;
      cycle = 0;
    }
    const m = pointer || { x: -1e4, y: -1e4 };
    const near = (y: number) => Math.max(0, 1 - Math.hypot(vx - m.x, y - m.y) / 120);
    const xAt = (y: number) => {
      let damp = 1;
      for (const n of nodes) damp = Math.min(damp, Math.abs(y - n.y) / 34);
      return vx + Math.sin(y * 0.021 + 1.3) * 4 * Math.min(1, damp);
    };

    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';

    // La vena: el tramo crecido brilla, el resto queda tenue.
    const grown = H * (0.22 + 0.78 * prog);
    for (let y = top; y < H; y += 6) {
      const g = y < grown;
      const a = (g ? 0.42 : 0.1) + near(y) * 0.5;
      ctx.strokeStyle = `rgba(182,255,176,${a.toFixed(3)})`;
      ctx.lineWidth = g ? 1.3 : 1;
      ctx.beginPath();
      ctx.moveTo(xAt(y), y);
      ctx.lineTo(xAt(y + 6), y + 6);
      ctx.stroke();
    }
    // Zarcillos
    for (const d of tendrils) {
      if (d.y < top) continue;
      const g = d.y < grown;
      const a = (g ? 0.28 : 0.06) + near(d.y) * 0.55;
      const x0 = xAt(d.y);
      const x1 = x0 + Math.cos(d.a) * d.l * d.s;
      const y1 = d.y + Math.sin(Math.abs(d.a)) * d.l * 0.6;
      ctx.strokeStyle = `rgba(182,255,176,${a.toFixed(3)})`;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(x0, d.y);
      ctx.quadraticCurveTo((x0 + x1) / 2, d.y - 3, x1, y1);
      ctx.stroke();
      if (g && d.k > 0.6) {
        ctx.fillStyle = `rgba(${cols[d.k > 0.8 ? 0 : 1]},${(0.5 + near(d.y) * 0.5).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x1, y1, 1.3, 0, 6.283);
        ctx.fill();
      }
    }
    // Esporas que suben junto a la vena
    for (const p of spores) {
      if (dt) {
        p.y -= p.vy;
        if (p.y < top) p.y = H + 4;
      }
      if (p.y < top) continue;
      const x = xAt(p.y) + p.dx + Math.sin(t * 0.8 + p.ph) * 3;
      const a = 0.12 + near(p.y) * 0.85;
      ctx.fillStyle = `rgba(${cols[p.c]},${a.toFixed(3)})`;
      ctx.fillRect(x - 0.8, p.y - 0.8, 1.6, 1.6);
    }
    // Pulso que baja hasta el nodo activo y florece allí
    const target = nodes[active] || { x: vx, y: H * 0.3 };
    cycle += dt / 2.6;
    if (cycle > 1.6) cycle = 0;
    if (!reduce && cycle < 1) {
      const e = 1 - Math.pow(1 - cycle, 3);
      const py = top + e * (target.y - top);
      const grad = ctx.createLinearGradient(0, py - 70, 0, py);
      grad.addColorStop(0, 'rgba(41,230,255,0)');
      grad.addColorStop(1, 'rgba(41,230,255,.8)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(xAt(py - 70), Math.max(0, py - 70));
      ctx.lineTo(xAt(py), py);
      ctx.stroke();
      ctx.fillStyle = 'rgba(230,252,255,.95)';
      ctx.beginPath();
      ctx.arc(xAt(py), py, 2.2, 0, 6.283);
      ctx.fill();
    }
    const bloom = reduce ? 1 : cycle >= 1 ? Math.min(1, (cycle - 1) / 0.35) : 0;
    // Nodo activo: halo desplazado que respira y pétalos lentos
    ctx.strokeStyle = `rgba(246,248,250,${(0.35 + 0.15 * Math.sin(t * 1.6)).toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(target.x, target.y, 12, 0, 6.283);
    ctx.stroke();
    if (bloom > 0 && bloom < 1) {
      ctx.strokeStyle = `rgba(41,230,255,${(0.7 * (1 - bloom)).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(target.x, target.y, 12 + bloom * 22, 0, 6.283);
      ctx.stroke();
    }
    const petals = (n: number, x: number, y: number, r: number, rot: number, a: number, c: string) => {
      for (let i = 0; i < n; i++) {
        const ang = rot + (i * 6.283) / n;
        ctx.save();
        ctx.translate(x + Math.cos(ang) * r, y + Math.sin(ang) * r);
        ctx.rotate(ang);
        ctx.fillStyle = `rgba(${c},${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.55, 1.6, 0, 0, 6.283);
        ctx.fill();
        ctx.restore();
      }
    };
    petals(6, target.x, target.y, 17, t * 0.3, 0.45, cols[2]);
    // El nodo bajo el cursor se abre en pétalos de color espora
    nodes.forEach((n, i) => {
      const h = Math.max(0, 1 - Math.hypot(n.x - m.x, n.y - m.y) / 40);
      if (h > 0 && i !== active) petals(8, n.x, n.y, 10 + h * 10, -t * 0.4, 0.6 * h, cols[i % 2]);
    });
    ctx.globalCompositeOperation = 'source-over';
  };

  const loop = runLoop(aside, frame);
  aside.addEventListener('pointermove', (e) => {
    const r = aside.getBoundingClientRect();
    pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    loop.redraw();
  });
  aside.addEventListener('pointerleave', () => {
    pointer = null;
    loop.redraw();
  });
  window.addEventListener('scroll', () => loop.redraw(), { passive: true });
  window.addEventListener('nav:active', () => loop.redraw());
}
