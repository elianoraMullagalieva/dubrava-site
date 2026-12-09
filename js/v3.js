/* DUBRAVA v3 — блок 03 «кухня с точками»: камера подлетает к элементу,
   карточка рассказывает, что уже в смете. Мышь слегка поворачивает сцену (2.5D). */
(() => {
  const root = document.querySelector('[data-k3]');
  if (!root) return;

  const ITEMS = [
    { h: 'Фасады', p: 'Эмаль или шпон ореха. Цвет и фрезеровку утверждаем на образцах до подписания договора.' },
    { h: 'Фурнитура', p: 'Петли, ящики и подъёмники с доводчиками. Гарантия 5 лет — вместе с корпусом.' },
    { h: 'Подключение техники', p: 'Встраиваем и подключаем духовой шкаф, варочную панель, мойку и вытяжку.' },
    { h: 'Сборка', p: 'Собирают штатные сборщики фабрики, а не подрядчики. Срок сборки — в договоре.' },
    { h: 'Доставка', p: 'Привозим своей машиной и поднимаем на этаж. Всё это уже строка в смете.' }
  ];

  const scene = root.querySelector('[data-k3-scene]');
  const cam = root.querySelector('[data-k3-cam]');
  const dots = [...root.querySelectorAll('[data-k3-dot]')];
  const all = root.querySelector('[data-k3-all]');
  const one = root.querySelector('[data-k3-one]');
  const f = k => root.querySelector(`[data-k="${k}"]`);
  const ZOOM = 1.28;
  let cur = -1;

  function open(i) {
    cur = (i + ITEMS.length) % ITEMS.length;
    const d = dots[cur];
    cam.style.transformOrigin = `${d.style.left} ${d.style.top}`;
    cam.style.setProperty('--z', ZOOM);
    root.classList.add('is-zoom');
    dots.forEach((b, k) => b.classList.toggle('is-on', k === cur));
    one.classList.add('is-fading');
    setTimeout(() => {
      f('n').textContent = `0${cur + 1} / 0${ITEMS.length}`;
      f('h').textContent = ITEMS[cur].h;
      f('p').textContent = ITEMS[cur].p.replace(/ (в|и|с|на|до|а|не) /g, ' $1 ');
      all.hidden = true; one.hidden = false;
      one.classList.remove('is-fading');
    }, 180);
  }
  function close() {
    cur = -1;
    cam.style.setProperty('--z', 1);
    root.classList.remove('is-zoom');
    dots.forEach(b => b.classList.remove('is-on'));
    one.hidden = true; all.hidden = false;
  }

  dots.forEach((b, i) => b.addEventListener('click', () => (cur === i ? close() : open(i))));
  root.querySelectorAll('[data-k3-go]').forEach(b => b.addEventListener('click', () => open(Number(b.dataset.k3Go))));
  root.querySelector('[data-k3-back]').addEventListener('click', close);
  root.querySelector('[data-k3-prev]').addEventListener('click', () => open(cur - 1));
  root.querySelector('[data-k3-next]').addEventListener('click', () => open(cur + 1));
  addEventListener('keydown', e => { if (e.key === 'Escape' && cur > -1) close(); });

  /* 2.5D: лёгкий поворот сцены за курсором */
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (fine && !still) {
    let raf = 0;
    scene.addEventListener('pointermove', e => {
      const r = scene.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        scene.style.setProperty('--rx', (-y * 3).toFixed(2) + 'deg');
        scene.style.setProperty('--ry', (x * 4).toFixed(2) + 'deg');
      });
    });
    scene.addEventListener('pointerleave', () => { scene.style.setProperty('--rx', '0deg'); scene.style.setProperty('--ry', '0deg'); });
  }
})();

/* Меню-капсула: цвет текста по тому, что под шапкой (фото → белый, бумага → тёмный) */
(() => {
  const hdr = document.querySelector('.site-header'), cap = hdr && hdr.querySelector('.hdr');
  if (!cap) return;
  const DARK = '.hero-b4__photo, .hero-c__frame, .hero-d__photo, .hero-a__photo, .panel__photo, .k3__scene, .kc__img, .kat__own-img, img, video, canvas, [data-tone="dark"]';
  function toneAt(x, y) {
    for (const el of document.elementsFromPoint(x, y)) {
      if (hdr.contains(el)) continue;
      if (el.closest('[data-tone="light"]')) return 'light';
      if (el.matches(DARK) || el.closest(DARK)) return 'dark';
      const bg = getComputedStyle(el).backgroundColor, m = bg.match(/[\d.]+/g);
      if (m && (m.length < 4 || Number(m[3]) > .5)) return 'light';
    }
    return 'light';
  }
  let raf = 0;
  /* тёмная зона, только если почти весь участок под текстом тёмный: на краю фото текст остаётся тёмным, а стекло плотнее */
  function zone(x0, x1, r) {
    let dark = 0, n = 0;
    for (const fx of [0, .5, 1]) for (const fy of [.2, .5, .8]) { n++; if (toneAt(x0 + (x1 - x0) * fx, r.top + r.height * fy) === 'dark') dark++; }
    return dark / n;
  }
  function update() {
    raf = 0;
    const r = cap.getBoundingClientRect();
    const l = zone(r.left + 16, r.left + 200, r), rr = zone(r.right - 330, r.right - 70, r);
    const ink = getComputedStyle(document.body).getPropertyValue('--ink').trim() || '#1d1a16';
    document.body.style.setProperty('--hl', l > .85 ? '#fff' : ink);
    document.body.style.setProperty('--hr', rr > .85 ? '#fff' : ink);
    const mixed = (l > .15 && l <= .85) || (rr > .15 && rr <= .85);
    cap.style.setProperty('--glass-a', mixed ? '.62' : (l > .85 && rr > .85) ? '.12' : '.42');
  }
  const req = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); addEventListener('load', req);
  update();
})();

/* 3D-кухня: кадры облёта из Blender. Прокрутка через закреплённый экран = поворот,
   плюс можно тянуть мышью/пальцем. Кадры грузятся заранее, рисуются в canvas. */
(() => {
  const sec = document.querySelector('[data-k3d]');
  if (!sec) return;
  const cv = sec.querySelector('canvas'), ctx = cv.getContext('2d');
  const N = +sec.dataset.frames, base = sec.dataset.src;
  const imgs = Array.from({ length: N }, (_, i) => { const im = new Image(); im.decoding = 'async'; im.src = `${base}${String(i).padStart(3, '0')}.webp`; return im; });
  let cur = -1, drag = 0, startX = 0, startDrag = 0;
  function draw(i) {
    i = Math.max(0, Math.min(N - 1, Math.round(i)));
    if (i === cur || !imgs[i].complete || !imgs[i].naturalWidth) return;
    cur = i; ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(imgs[i], 0, 0, cv.width, cv.height);
  }
  function progress() {
    const r = sec.getBoundingClientRect(), total = r.height - innerHeight;
    return Math.max(0, Math.min(1, -r.top / total));
  }
  let raf = 0;
  function update() {
    raf = 0;
    const p = progress();
    sec.style.setProperty('--k3d-p', p.toFixed(3));
    sec.style.setProperty('--k3d-s', (1.08 - .08 * Math.min(1, p * 1.6)).toFixed(3));   // камера отъезжает в начале
    draw(p * (N - 1) + drag);
  }
  const req = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
  imgs[0].onload = () => { cur = -1; req(); };
  imgs.forEach(im => im.addEventListener('load', req));
  cv.addEventListener('pointerdown', e => { startX = e.clientX; startDrag = drag; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => {
    if (!cv.hasPointerCapture(e.pointerId)) return;
    drag = startDrag + (e.clientX - startX) / cv.clientWidth * N * 1.2;
    const p = progress() * (N - 1); drag = Math.max(-p, Math.min(N - 1 - p, drag)); cur = -1; req();
  });
  req();
})();
