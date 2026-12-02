/**
 * Scroll-spy compartido por la vena de escritorio y la vena horizontal móvil:
 * la sección activa es la última cuyo borde superior pasó el 35 % de la ventana.
 * Pone `.on` y `aria-current` en los enlaces y avisa con el evento `nav:active`.
 */
export function startNav() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-node]')];
  const ids = [...new Set(links.map((a) => a.hash.slice(1)))];
  const sections = ids.map((id) => document.getElementById(id)).filter((s): s is HTMLElement => !!s);
  let current = '';
  let ticking = false;

  const update = () => {
    ticking = false;
    let active = sections[0]?.id ?? '';
    for (const s of sections) if (s.getBoundingClientRect().top <= window.innerHeight * 0.35) active = s.id;
    // Al llegar al final de la página, se activa la última sección.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = sections.at(-1)?.id ?? active;
    if (active === current) return;
    current = active;
    for (const a of links) {
      const on = a.hash.slice(1) === active;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }
    window.dispatchEvent(new CustomEvent('nav:active', { detail: active }));
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  window.addEventListener('resize', update);
  update();
}

/** Menú móvil: una raíz que se despliega. */
export function startMenu() {
  const btn = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const panel = document.getElementById('menu-movil');
  if (!btn || !panel) return;
  const labelOpen = btn.dataset.labelOpen ?? '';
  const labelClose = btn.dataset.labelClose ?? '';
  const set = (open: boolean) => {
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? labelClose : labelOpen);
    panel.toggleAttribute('data-open', open);
    panel.inert = !open;
  };
  set(false);
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  panel.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) set(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      set(false);
      btn.focus();
    }
  });
}
