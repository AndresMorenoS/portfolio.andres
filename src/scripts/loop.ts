/** Utilidades comunes para los canvas del sotobosque. */

export const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isSmallScreen = () => window.matchMedia('(max-width: 767px)').matches;

export const dpr = (max = 2) => Math.min(max, window.devicePixelRatio || 1);

/**
 * Bucle de animación que se pausa cuando el elemento sale de pantalla o la
 * pestaña se oculta. Con reduced-motion dibuja un solo cuadro quieto
 * (y vuelve a dibujar solo cuando se le pide con `redraw`).
 */
export function runLoop(observed: Element, frame: (dt: number) => void) {
  const reduce = prefersReduced();
  let raf = 0;
  let visible = true;
  let last = performance.now();

  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    frame(reduce ? 0 : dt);
    raf = !reduce && visible && !document.hidden ? requestAnimationFrame(tick) : 0;
  };
  const start = () => {
    if (raf || reduce) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  }).observe(observed);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : visible && start()));

  // Primer cuadro siempre, también con reduced-motion.
  frame(0);
  start();
  return { redraw: () => (reduce || !raf) && frame(0) };
}

/** Generador pseudoaleatorio determinista (el mismo de los bocetos). */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
