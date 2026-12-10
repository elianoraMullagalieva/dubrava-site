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
   плюс можно тянуть мышью/пальцем. Плюсики стоят там, где Blender посчитал ящик в каждом кадре.
   Нажали плюсик: кухня доворачивается к нужному ракурсу, играет подлёт камеры с открытием, появляется карточка. */
(() => {
  const sec = document.querySelector('section[data-k3d]');
  if (!sec) return;
  const cv = sec.querySelector('canvas'), ctx = cv.getContext('2d');
  const N = +sec.dataset.frames, base = sec.dataset.src, hotBase = sec.dataset.hot;
  const pad = i => String(i).padStart(3, '0');
  const load = src => { const im = new Image(); im.decoding = 'async'; im.src = src; return im; };
  const imgs = Array.from({ length: N }, (_, i) => load(`${base}${pad(i)}.webp`));
  const INFO = {
    cutlery: ['01', 'Приборы', 'Лоток из дуба на пять отсеков: у каждой вилки и ложки своё место'],
    pans:    ['02', 'Сковородки', 'Глубокий ящик под варочной панелью, выдерживает до 70 кг'],
    dishes:  ['03', 'Посуда', 'Тарелки стоят стопками между штырями и не гремят, когда ящик закрывается'],
    oven:    ['04', 'Духовка', 'На уровне глаз: не нужно наклоняться, чтобы достать противень'],
    micro:   ['05', 'Микроволновка', 'Над духовкой, в одной колонне, с подсветкой внутри'],
  };
  const marks = [...sec.querySelectorAll('.k3d__m')];
  const listBtns = [...sec.querySelectorAll('.k3d__list [data-open]')];
  const card = sec.querySelector('[data-k3d-card]');
  let meta = null, hot = {};
  fetch(`${hotBase}hot.json`).then(r => r.json()).then(m => { meta = m; placeMarks(fpos); }).catch(() => {});
  const preload = k => (meta && !hot[k]) ? (hot[k] = Array.from({ length: meta.n }, (_, i) => load(`${hotBase}${k}/h${pad(i)}.webp`))) : hot[k];
  new IntersectionObserver((es, ob) => { if (es[0].isIntersecting && meta) { Object.keys(INFO).forEach(preload); ob.disconnect(); } }, { rootMargin: '400px' }).observe(sec);

  let shown = null, drag = 0, startX = 0, startDrag = 0, fpos = 0, mode = 'orbit', openKey = null, pOpen = 0;
  const ok = im => im && im.complete && im.naturalWidth;
  function paint(im, key) {
    if (key === shown || !ok(im)) return;
    shown = key; ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(im, 0, 0, cv.width, cv.height);
  }
  function placeMarks(f) {
    if (!meta) return;
    const i0 = Math.max(0, Math.min(N - 1, Math.floor(f))), i1 = Math.min(N - 1, i0 + 1), t = f - i0;
    marks.forEach(m => {
      const P = meta.hot[m.dataset.open].pts, a = P[i0], b = P[i1];
      m.style.left = ((a[0] + (b[0] - a[0]) * t) * 100).toFixed(2) + '%';
      m.style.top = ((a[1] + (b[1] - a[1]) * t) * 100).toFixed(2) + '%';
      m.classList.toggle('is-hid', !(t < .5 ? a[2] : b[2]));
    });
  }
  function drawOrbit(f) { const i = Math.round(f); paint(imgs[i], 'o' + i); placeMarks(f); }
  function progress() {
    const r = sec.getBoundingClientRect(), total = r.height - innerHeight;
    return Math.max(0, Math.min(1, -r.top / total));
  }
  let raf = 0;
  function update() {
    raf = 0;
    const p = progress();
    sec.style.setProperty('--k3d-p', p.toFixed(3));
    if (mode === 'orbit') {
      sec.style.setProperty('--k3d-s', (1.08 - .08 * Math.min(1, p * 1.6)).toFixed(3));   // камера отъезжает в начале
      fpos = Math.max(0, Math.min(N - 1, p * (N - 1) + drag));
      drawOrbit(fpos);
    } else if (mode === 'open' && Math.abs(p - pOpen) > .03) close(true);                 // ушли прокруткой — закрываем
  }
  const req = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
  imgs.forEach(im => im.addEventListener('load', () => { if (mode === 'orbit') { shown = null; req(); } }));

  // доворот облёта к нужному кадру
  const tween = (a, b) => new Promise(res => {
    const d = Math.min(700, 180 + Math.abs(b - a) * 16), t0 = performance.now();
    const step = now => {
      const t = Math.min(1, (now - t0) / d), e = t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      fpos = a + (b - a) * e; drawOrbit(fpos); t < 1 ? requestAnimationFrame(step) : res();
    };
    requestAnimationFrame(step);
  });
  // проигрыш серии кадров; ждёт, если кадр ещё грузится
  const play = (list, k, from, to, fps) => new Promise(res => {
    let i = from, last = 0; const dir = to >= from ? 1 : -1;
    paint(list[i], k + i);
    const step = now => {
      if (now - last >= 1000 / fps && i !== to) {
        const ni = i + dir, im = list[ni];
        if (im.complete) { i = ni; last = now; paint(im, k + i); }
      }
      i === to ? res() : requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  function setPressed(k) { listBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.open === k))); }
  async function open(k) {
    if (!meta || !INFO[k]) return;
    if (mode === 'open') { if (k === openKey) return close(); await close(); }
    if (mode !== 'orbit') return;
    mode = 'busy'; sec.classList.add('is-busy'); setPressed(k);
    const list = preload(k), b = meta.hot[k].base;
    // пока кухня доворачивается, догружаем всю серию — подлёт играет без рывков
    const ready = Promise.race([Promise.all(list.map(im => im.decode().catch(() => {}))), new Promise(r => setTimeout(r, 6000))]);
    await tween(fpos, b);
    await ready;
    await play(list, k, 0, meta.n - 1, 30);
    const [n, h, t] = INFO[k];
    card.querySelector('[data-card-n]').textContent = n;
    card.querySelector('[data-card-h]').textContent = h;
    card.querySelector('[data-card-p]').textContent = t;
    card.hidden = false;
    openKey = k; pOpen = progress(); mode = 'open'; sec.classList.remove('is-busy'); sec.classList.add('is-open');
  }
  async function close(fast) {
    if (mode !== 'open') return;
    const k = openKey, b = meta.hot[k].base;
    mode = 'busy'; card.hidden = true; sec.classList.remove('is-open'); sec.classList.add('is-busy'); setPressed(null);
    await play(hot[k], k, meta.n - 1, 0, fast ? 90 : 48);
    drag = b - progress() * (N - 1);           // остаёмся на том же ракурсе, дальше крутится от него
    openKey = null; mode = 'orbit'; sec.classList.remove('is-busy'); shown = null; req();
  }
  sec.querySelectorAll('[data-open]').forEach(el => {
    el.addEventListener('click', () => open(el.dataset.open));
    el.addEventListener('pointerenter', () => preload(el.dataset.open));
  });
  sec.querySelector('[data-k3d-close]').addEventListener('click', () => close());
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  cv.addEventListener('pointerdown', e => { if (mode !== 'orbit') return; startX = e.clientX; startDrag = drag; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => {
    if (mode !== 'orbit' || !cv.hasPointerCapture(e.pointerId)) return;
    drag = startDrag + (e.clientX - startX) / cv.clientWidth * N * 1.2;
    const p = progress() * (N - 1); drag = Math.max(-p, Math.min(N - 1 - p, drag)); req();
  });
  req();
})();
