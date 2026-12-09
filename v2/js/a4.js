/* Поведение блоков по макету А4: горизонтальный скролл выгод и вкладки «цена из договора». */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- 02 · горизонтальный скролл: вертикальная прокрутка двигает трек влево ---------- */
  const hs = $('[data-hs]'), track = $('[data-hs-track]');
  const segs = $$('.prog__seg i'), num = $('[data-hs-num]');
  const desk = matchMedia('(min-width: 1024px)');
  let len = 0;
  function measure() {
    if (!desk.matches) { hs.style.removeProperty('--hs-len'); track.style.transform = ''; return; }
    const last = track.lastElementChild.getBoundingClientRect();
    const first = track.getBoundingClientRect();
    // трек едет, пока последняя панель не встанет к правому полю
    len = Math.max(0, (last.right - first.left) + parseFloat(getComputedStyle(track).paddingLeft) - innerWidth);
    hs.style.setProperty('--hs-len', len + 'px');
    onScroll();
  }
  function onScroll() {
    if (!desk.matches) return;
    const top = hs.getBoundingClientRect().top;
    const p = Math.min(1, Math.max(0, -top / (len || 1)));
    track.style.transform = `translate3d(${-p * len}px,0,0)`;
    const i = Math.min(segs.length - 1, Math.round(p * (segs.length - 1)));
    segs.forEach((s, k) => s.classList.toggle('is-on', k === i));
    num.textContent = String(i + 1).padStart(2, '0');
  }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', measure);
  addEventListener('load', measure);
  desk.addEventListener('change', measure);
  measure();

  /* ---------- 03 · вкладки: меняем текст, фото и метки ---------- */
  const TABS = [
    { h: 'Цена в договоре — 0 ₽<br>доплат после замера',
      p1: 'Смета построчно: фасады, фурнитура, доставка, сборка и подключение техники — ничего не добавится после замера.',
      p2: 'Дизайн-замерщик считает по своим замерам и смете — пересчёта после замера не бывает.',
      b: 'Получить смету кухни', pill: 'смета построчно · цена в договоре',
      m1: 'столешница · в смете', m2: 'подсветка · в смете', m3: 'фасады · в смете',
      img1: '../img/a4/terra-ostrov.png', img2: '../img/a4/terra-yashchik.png', img3: '../img/a4/terra-yashchik.png',
      mn: '0 ₽', mt: 'доплат после замера', pg: '01 / 03' },
    { h: 'Готова за 14 дней —<br>срок в договоре',
      p1: 'Свой цех с ЧПУ: раскрой, кромку и сборку модулей делаем сами, без подрядчиков.',
      p2: 'Срок записываем в договор — за просрочку платим 0,5% в день.',
      b: 'Узнать срок для своей кухни', pill: 'свой цех · ЧПУ · Подмосковье',
      m1: 'раскрой · на ЧПУ', m2: 'кромка · 2 мм', m3: 'сборка · 1 день',
      img1: '../img/a4/panel1-oliva.png', img2: '../img/a4/offer1.png', img3: '../img/a4/offer1.png',
      mn: '14 дней', mt: 'производство на фабрике', pg: '02 / 03' },
    { h: 'Гарантия 5 лет —<br>на корпус и фурнитуру',
      p1: 'Корпуса и фасады — 5 лет, сборка — 2 года. Гарантия записана в договоре.',
      p2: 'Через 3 месяца бесплатно подтягиваем петли и фасады.',
      b: 'Рассчитать кухню', pill: 'гарантия в договоре · 5 лет',
      m1: 'фасады · 5 лет', m2: 'петли · Blum', m3: 'корпус · 5 лет',
      img1: '../img/a4/panel3-bordo.png', img2: '../img/a4/passport-2.png', img3: '../img/a4/offer3.png',
      mn: '5 лет', mt: 'гарантия на корпус и фурнитуру', pg: '03 / 03' }
  ];
  const sec = $('#no-extra');
  const tabs = $$('[data-tab]', sec);
  const fields = $$('[data-t]', sec);
  function show(i) {
    const t = TABS[i];
    tabs.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
    fields.forEach(el => el.classList.add('is-fading'));
    setTimeout(() => {
      fields.forEach(el => {
        const key = el.dataset.t, v = t[key];
        if (el.tagName === 'IMG') el.src = v; else el.innerHTML = v;
        el.classList.remove('is-fading');
      });
    }, 250);
  }
  fields.forEach(el => { el.style.transition = 'opacity .25s'; });
  tabs.forEach(b => b.addEventListener('click', () => show(Number(b.dataset.tab))));
})();
