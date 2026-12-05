import { dpr, isSmallScreen, prefersReduced, runLoop, seeded } from './loop';

type Shape = 'bars' | 'spikes' | 'scatter' | 'cohort';

/** Puntos normalizados (aprox. -0.8..0.8) del gráfico de cada proyecto. */
function shapePoints(kind: Shape, n: number, R: () => number): [number, number][] {
  const pts: [number, number][] = [];
  while (pts.length < n) {
    const u = R();
    const v = R();
    let x: number;
    let y: number;
    if (kind === 'bars') {
      // Viajes por hora: dos picos (mañana y tarde).
      const b = Math.floor(u * 11);
      const h = [0.3, 0.6, 0.95, 0.5, 0.35, 0.4, 0.55, 1, 0.7, 0.35, 0.2][b];
      x = (b / 10 - 0.5) * 1.6 + (R() - 0.5) * 0.075;
      y = 0.6 - v * h * 1.2;
    } else if (kind === 'spikes') {
      // Tráfico por ventana con dos picos anómalos.
      x = (u - 0.5) * 1.8;
      const base = 0.45 + Math.sin(u * 30) * 0.04;
      const sp = Math.abs(u - 0.32) < 0.02 || Math.abs(u - 0.71) < 0.02 ? -0.7 : 0;
      y = base + sp * v + (R() - 0.5) * 0.05;
    } else if (kind === 'scatter') {
      // Dos grupos que un modelo separa.
      const k = R() < 0.5;
      const ang = R() * 6.28;
      const r = Math.sqrt(R()) * 0.42;
      x = (k ? -0.35 : 0.35) + Math.cos(ang) * r;
      y = Math.sin(ang) * r * 0.8;
    } else {
      // Cohortes de clientes: triángulo de retención.
      const row = Math.floor(u * 7);
      const col = Math.floor(v * 7);
      if (col > 6 - row) continue;
      const ret = col === 0 ? 1 : 0.55 * Math.pow(0.78, col - 1);
      if (R() > ret) continue;
      x = -0.75 + col * 0.22 + R() * 0.18;
      y = -0.55 + row * 0.17 + R() * 0.13;
    }
    pts.push([x, y]);
  }
  return pts;
}

interface Flower {
  el: HTMLAnchorElement;
  fx: number;
  fy: number;
  rgb: string;
  bloom: number;
  pts: { tx: number; ty: number; ox: number; oy: number; ph: number }[];
}

/**
 * Campo de esporas por proximidad del cursor sobre la planta del hero,
 * y flores que florecen en el gráfico de su proyecto (boceto ilustrativo).
 */
export function startHero(root: HTMLElement) {
  const cv = root.querySelector('canvas');
  const tip = root.querySelector<HTMLElement>('[data-tip]');
  if (!cv || !tip) return;
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  const reduce = prefersReduced();
  const small = isSmallScreen();
  const R = seeded(11);
  const sporeCount = small ? 450 : 1400;
  const chartCount = small ? 420 : 900;
  const cols = ['41,230,255', '185,140,255', '182,255,176'];

  let W = 0;
  let H = 0;
  let spores: { x: number; y: number; vy: number; ph: number; c: string; r: number }[] = [];
  let pointer: { x: number; y: number } | null = null;
  let focused: Flower | null = null;
  let t = 0;

  const flowers: Flower[] = [...root.querySelectorAll<HTMLAnchorElement>('[data-flower]')].map((el) => ({
    el,
    fx: Number(el.dataset.x),
    fy: Number(el.dataset.y),
    rgb: el.dataset.rgb ?? cols[0],
    bloom: 0,
    pts: shapePoints(el.dataset.shape as Shape, chartCount, R).map(([tx, ty]) => ({
      tx,
      ty,
      ox: (R() - 0.5) * 0.06,
      oy: (R() - 0.5) * 0.06,
      ph: R() * 6.28,
    })),
  }));

  const resize = () => {
    const r = cv.getBoundingClientRect();
    const d = dpr();
    W = r.width;
    H = r.height;
    cv.width = W * d;
    cv.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    spores = [];
    for (let i = 0; i < sporeCount; i++)
      spores.push({ x: R() * W, y: R() * H, vy: -(0.1 + R() * 0.45), ph: R() * 6.28, c: cols[i % 3], r: 0.5 + R() * 1.5 });
  };
  resize();
  new ResizeObserver(() => {
    resize();
    loop.redraw();
  }).observe(cv);

  const frame = (dt: number) => {
    t += dt;
    ctx.clearRect(0, 0, W, H);
    const m = pointer || { x: -1e4, y: -1e4 };
    const step = dt * 60;
    // Mientras una flor florece, el resto del campo se apaga para que su gráfico se lea.
    const dim = 1 - 0.65 * Math.max(0, ...flowers.map((f) => f.bloom));
    for (const p of spores) {
      if (dt) {
        p.y += p.vy * step;
        p.x += Math.sin(t + p.ph) * 0.2;
        if (p.y < -4) {
          p.y = H + 4;
          p.x = Math.random() * W;
        }
      }
      const near = Math.max(0, 1 - Math.hypot(p.x - m.x, p.y - m.y) / 170);
      const r = p.r * (1 + near * 1.6);
      ctx.fillStyle = `rgba(${p.c},${((0.08 + near * 0.9) * dim).toFixed(3)})`;
      ctx.fillRect(p.x - r / 2, p.y - r / 2, r, r);
    }

    ctx.globalCompositeOperation = 'lighter';
    const reach = Math.max(70, W * 0.13);
    let shown: Flower | null = null;
    for (const f of flowers) {
      const x = f.fx * W;
      const y = f.fy * H;
      const target = focused === f || (!focused && Math.hypot(x - m.x, y - m.y) < reach) ? 1 : 0;
      f.bloom += (target - f.bloom) * (reduce ? 1 : Math.min(1, 0.06 * step || 0.06));
      if (target) shown = f;
      if (f.bloom < 0.01) continue;
      const k = f.bloom;
      const sz = W * (0.2 + k * 0.08);
      const grad = ctx.createRadialGradient(x, y, 0, x, y, 30 + k * 40);
      grad.addColorStop(0, `rgba(${f.rgb},${(0.35 * k).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, 30 + k * 40, 0, 6.283);
      ctx.fill();
      // Línea base del gráfico (barras y picos), para que se lea como gráfico y no como nube.
      const shape = f.el.dataset.shape;
      if (k > 0.3 && (shape === 'bars' || shape === 'spikes')) {
        const by = y + (shape === 'bars' ? 0.62 : 0.52) * sz;
        ctx.strokeStyle = `rgba(${f.rgb},${(0.55 * k).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x - 0.9 * sz, by);
        ctx.lineTo(x + 0.9 * sz, by);
        ctx.stroke();
      }
      ctx.fillStyle = `rgba(${f.rgb},${(0.12 + 0.75 * k).toFixed(3)})`;
      const pos = (q: Flower['pts'][number]) => {
        const jx = Math.sin(t * 1.5 + q.ph) * 0.01;
        return [x + ((q.tx + q.ox * 0.4 + jx) * k + q.ox * 6 * (1 - k)) * sz, y + ((q.ty + q.oy * 0.4) * k + q.oy * 6 * (1 - k)) * sz];
      };
      for (const q of f.pts) {
        const [px, py] = pos(q);
        ctx.fillRect(px, py, 1.6, 1.6);
      }
      // Núcleo blanco de floración en una parte de las partículas.
      ctx.fillStyle = `rgba(246,248,250,${(0.55 * k).toFixed(3)})`;
      for (let i = 0; i < f.pts.length; i += 5) {
        const [px, py] = pos(f.pts[i]);
        ctx.fillRect(px + 0.3, py + 0.3, 1, 1);
      }
    }
    ctx.globalCompositeOperation = 'source-over';

    if (shown && shown.bloom > 0.4) {
      const s = shown as Flower;
      tip.querySelector('[data-tip-title]')!.textContent = s.el.dataset.title ?? '';
      tip.querySelector('[data-tip-text]')!.textContent = s.el.dataset.meta ?? '';
      tip.dataset.show = '';
    } else delete tip.dataset.show;
  };

  const loop = runLoop(root, frame);
  root.addEventListener('pointermove', (e) => {
    const r = cv.getBoundingClientRect();
    pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    loop.redraw();
  });
  root.addEventListener('pointerleave', () => {
    pointer = null;
    loop.redraw();
  });
  for (const f of flowers) {
    f.el.addEventListener('focus', () => {
      focused = f;
      loop.redraw();
    });
    f.el.addEventListener('blur', () => {
      focused = null;
      loop.redraw();
    });
  }
}
