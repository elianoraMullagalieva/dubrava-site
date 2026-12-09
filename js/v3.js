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
