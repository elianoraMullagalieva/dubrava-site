/* DUBRAVA — поведение страницы. Без библиотек. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Данные: этапы ---------- */
  const STAGES = [
    { tab: 'Этап 1', title: 'Замер и 3D-проект', days: '1 день', picto: 'p-zamer',
      head: 'Кухня встанет без зазоров: размеры снимаем лазером',
      text: 'Дизайнер приезжает с образцами, снимает размеры лазерным дальномером и на месте показывает 3D-проект в вашей кухне.',
      ticks: ['Учитываем кривизну стен, выводы воды и розетки — модули не придётся подпиливать', '40 образцов фасадов и 25 столешниц: выбираете вживую при своём освещении', 'План розеток и выводов для электрика — в подарок к проекту'],
      result: '3D-проект и чертёж с размерами — по ним считаем смету',
      who: ['М', 'Марина Соколова · главный дизайнер'], msg: 'Приеду с образцами фасадов и столешниц — 3D-проект покажу прямо у вас на кухне.',
      cta: 'Вызвать дизайнера на замер' },
    { tab: 'Этап 2', title: 'Смета и договор', days: '1 день', picto: 'p-dogovor',
      head: 'Цена не вырастет: у каждого модуля своя строка в смете',
      text: 'Смета перечисляет модули, фасады, петли и сборку с ценой каждой строки — эта сумма переходит в договор и не меняется.',
      ticks: ['Смета построчно: модули, фасады, фурнитура, столешница, доставка и сборка', 'Цена в договоре фиксирована, пока вы сами не меняете проект', 'Предоплата 50%, остаток — после сборки и подписания акта'],
      result: 'договор с фиксированной ценой и датой сборки',
      who: ['М', 'Марина Соколова · главный дизайнер'], msg: 'Пришлю смету построчно — эта сумма перейдёт в договор и не изменится.',
      cta: 'Получить пример сметы' },
    { tab: 'Этап 3', title: 'Производство на фабрике', days: '14 дней', picto: 'p-14',
      head: 'Фасады без сколов: каждый проверяем до упаковки',
      text: 'Раскрой, кромку и сборку модулей делаем в своём цехе — начальник цеха проверяет каждый фасад по чек-листу.',
      ticks: ['Кромка 2 мм на станке с предфрезеровкой — без сколов и щелей на торцах', 'Фото готовых модулей присылаем в Telegram до отгрузки', 'ОТК по чек-листу из 32 пунктов — подпись мастера на каждом заказе'],
      result: 'фото готовых модулей — согласуем день доставки',
      who: ['И', 'Игорь Петров · начальник цеха'], msg: 'Модули готовы — фото пришлём в Telegram ещё до отгрузки.',
      cta: 'Рассчитать кухню' },
    { tab: 'Этап 4', title: 'Доставка и сборка', days: '1 день', picto: 'p-ostrov',
      head: 'Сборка за 1 день — и чистая кухня после бригады',
      text: 'Бригада привозит модули, собирает кухню, подключает мойку и технику и вывозит упаковку — вы принимаете работу по акту.',
      ticks: ['Доставка и подъём на этаж уже в смете — без доплат на месте', 'Модули выставляем по лазерному уровню, фасады регулируем по зазору 2 мм', 'Упаковку и мусор вывозим в день сборки'],
      result: 'акт приёмки: остаток оплачиваете только после проверки',
      who: ['И', 'Игорь Петров · начальник цеха'], msg: 'Соберём за день, подключим мойку и технику, мусор увезём.',
      cta: 'Рассчитать кухню' },
    { tab: 'Результат', title: 'Готовая кухня', days: 'итого 17 дней', picto: 'p-garantiya',
      head: 'Кухня по проекту и по цене из договора — с гарантией 5 лет',
      text: 'Передаём паспорт кухни с перечнем материалов и фурнитуры и гарантийный талон на корпуса, фасады и сборку.',
      ticks: ['5 лет гарантии на корпуса и фасады, 2 года — на сборку', 'Через 3 месяца бесплатно подтягиваем петли и фасады', 'Паспорт кухни: материалы, фурнитура и схема модулей'],
      result: 'готовая кухня и паспорт с гарантией',
      who: ['М', 'Марина Соколова · главный дизайнер'], msg: 'Через 3 месяца заедем и бесплатно подтянем петли и фасады.',
      cta: 'Рассчитать кухню по моим размерам' }
  ];

  /* ---------- Данные: кейсы ---------- */
  const CASES = [
    { tab: 'Кухня с островом, Химки', who: 'семья с двумя детьми · новостройка · Химки',
      title: 'Остров на кухне 11 м² — проход 90 см и ни рубля сверх договора',
      metrics: [['11 м²', 'площадь'], ['16 дней', 'срок'], ['412 000 ₽', 'цена']],
      photos: [['../img/bordo-dver-utro.png', 'Монтаж закончили на 16-й день'], ['../img/bordo-utro-shtora.png', 'Кухня сдана'], ['../img/bordo-sverhu.png', 'Столешница из камня']],
      quote: 'Больше всего боялась доплат. Всё, что поменяли, мы выбрали сами и видели цену до того, как согласились', author: ['О', 'Ольга, хозяйка кухни'],
      tsr: [['Задача', 'Хозяйка мечтала об острове, но на 11 метрах боялась, что пройти будет негде, а смета вырастет по ходу'], ['Решение', 'Узкий остров 60 см с ящиками и варочной панелью, фасады без ручек, проект в 3D с размерами проходов до подписания договора'], ['Результат', 'Остров встал, проход 90 см с каждой стороны, итог совпал с договором до рубля']],
      barsTitle: 'Срок от замера до монтажа', bars: [['В салонах', 45, '45 дн'], ['У нас', 16, '16 дн']], barMax: 45,
      note: 'Июнь–июль 2026, по договору и акту приёмки' },
    { tab: 'Угловая кухня, Москва', who: 'пара пенсионеров · хрущёвка · Москва',
      title: 'Угловая кухня 6 м² в хрущёвке — места для хранения на 40% больше',
      metrics: [['6 м²', 'площадь'], ['18 дней', 'срок'], ['286 000 ₽', 'цена']],
      photos: [['../img/terra-polubokom.png', 'Шкафы до потолка'], ['../img/terra-yashchik.png', 'Выдвижные ящики вместо полок'], ['../img/terra-ostrov.png', 'Свободная столешница']],
      quote: 'Думала, на нашей кухне ничего не придумаешь. Теперь всё по местам, и муж наконец перестал искать сковородку', author: ['Г', 'Галина Ивановна, хозяйка кухни'],
      tsr: [['Задача', 'На шести метрах не помещалась посуда, а хозяйке тяжело наклоняться к нижним полкам'], ['Решение', 'Шкафы до потолка, карусель в угловом модуле, выдвижные ящики вместо полок и сушка над мойкой'], ['Результат', 'Всё поместилось в шкафы, на столешнице свободно, до нижних ящиков не надо тянуться']],
      barsTitle: 'Объём хранения', bars: [['Старая кухня', 1.2, '1,2 м³'], ['Новая', 1.7, '1,7 м³']], barMax: 1.7,
      note: 'Август 2026, замер до и после монтажа' }
  ];

  /* ---------- Типограф: неразрывные пробелы после предлогов и союзов ---------- */
  const SHORT = /(^|[\s («„"])(в|и|с|к|о|у|а|на|за|по|до|от|из|без|для|не|но|под|при|или|что|как|же|ли|бы)\s+/gi;
  function typograph(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement && !n.parentElement.closest('script,style,svg') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
    });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      let t = n.nodeValue;
      if (!t.trim()) return;
      t = t.replace(SHORT, (m, a, b) => a + b + ' ').replace(SHORT, (m, a, b) => a + b + ' ');
      t = t.replace(/ —/g, ' —').replace(/(\d) (₽|%|м|дн|дней|день|лет|года|мес)/g, '$1 $2').replace(/(\d) (\d{3})/g, '$1 $2');
      n.nodeValue = t;
    });
  }

  /* ---------- Вариант первого экрана ---------- */
  function setHero(v) {
    document.body.dataset.hero = v;
    $$('[data-hero-variant]').forEach(s => { s.hidden = s.dataset.heroVariant !== v; });
    $$('[data-set-hero]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setHero === v)));
    history.replaceState(null, '', v === 'b' ? '#hero-b' : location.pathname);
  }
  $$('[data-set-hero]').forEach(b => b.addEventListener('click', () => setHero(b.dataset.setHero)));
  setHero(location.hash === '#hero-b' ? 'b' : 'a');

  /* ---------- Статус по московскому времени: красный квадратик, если не работаем ---------- */
  function updateStatus() {
    const h = Number(new Intl.DateTimeFormat('ru-RU', { hour: 'numeric', hour12: false, timeZone: 'Europe/Moscow' }).format(new Date()));
    const open = h >= 9 && h < 21;
    const sq = $('[data-status-sq]'), txt = $('[data-status-text]');
    if (!sq) return;
    sq.className = 'sq ' + (open ? 'sq--live' : 'sq--red');
    txt.textContent = open ? 'сейчас работаем' : 'сейчас не работаем';
  }
  updateStatus(); setInterval(updateStatus, 60000);

  /* ---------- Шапка после прокрутки ---------- */
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 60);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Счётчики ---------- */
  function countUp(el) {
    const to = Number(el.dataset.count); if (reduce) { el.textContent = to; return; }
    const t0 = performance.now(), dur = 1400;
    const tick = t => { const p = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    el.textContent = '0'; requestAnimationFrame(tick);
  }

  /* ---------- Появление при прокрутке ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target; el.classList.add('is-in'); io.unobserve(el);
      $$('[data-count]', el).forEach(countUp);
      if (el.matches('[data-typing]')) setTimeout(() => el.classList.add('is-typed'), reduce ? 0 : 1400);
      $$('.bar__fill', el).forEach(f => { f.style.width = f.dataset.w; });
    });
  }, { threshold: .18, rootMargin: '0px 0px -6% 0px' });
  const observe = root => $$('.reveal, .mech, [data-timeline]', root).forEach(el => io.observe(el));

  /* ---------- Фильтры каталога (визуально) ---------- */
  $$('.filters button').forEach(b => b.addEventListener('click', () => {
    $$('.filters button').forEach(x => { x.className = 'pill pill--paper'; x.setAttribute('aria-pressed', 'false'); });
    b.className = 'pill pill--dark'; b.setAttribute('aria-pressed', 'true');
  }));

  /* ---------- Этапы ---------- */
  const tlSteps = $('.tl-steps'), stageBox = $('[data-stage]');
  STAGES.forEach((s, i) => {
    const b = document.createElement('button');
    b.className = 'tl-step'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(i === 0));
    b.innerHTML = `<span class="label">${s.tab} · ${s.days}</span><b>${s.title}</b>`;
    b.addEventListener('click', () => showStage(i));
    tlSteps.appendChild(b);
  });
  function showStage(i) {
    const s = STAGES[i];
    $$('.tl-step', tlSteps).forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
    stageBox.innerHTML = `
      <div class="stage stage-anim">
        <div class="stage__main">
          <svg class="picto" viewBox="0 0 48 48" aria-hidden="true"><use href="#${s.picto}"/></svg>
          <span class="pill pill--paper" style="justify-self:start"><i class="sq"></i>${s.tab} · ${s.days}</span>
          <h3>${s.head}</h3>
          <p class="muted" style="max-width:52ch">${s.text}</p>
          <ul class="ticks">${s.ticks.map(t => `<li><i class="sq"></i><span>${t}</span></li>`).join('')}</ul>
        </div>
        <div class="stage__side">
          <div class="sms">
            <span class="avatar avatar--letter">${s.who[0]}</span>
            <div class="sms__col"><span class="sms__name">${s.who[1]}</span><p class="bubble">${s.msg}<span class="bubble__time">ведёт этап</span></p></div>
          </div>
          <div class="result-box">
            <span class="label muted">Итог этапа</span>
            <p class="lead">${s.result}</p>
          </div>
          <a class="btn btn--dark" href="#calc" style="justify-self:start">${s.cta} <svg><use href="#i-arrow"/></svg></a>
          ${i < STAGES.length - 1 ? `<button class="link" style="justify-self:start" data-next>Дальше: ${STAGES[i + 1].tab} · ${STAGES[i + 1].title} <svg><use href="#i-arrow"/></svg></button>` : ''}
        </div>
      </div>`;
    const nx = $('[data-next]', stageBox); if (nx) nx.addEventListener('click', () => showStage(i + 1));
    typograph(stageBox);
  }
  showStage(0);

  /* ---------- Кейсы ---------- */
  const caseTabs = $('[data-case-tabs]'), caseBox = $('[data-case]');
  CASES.forEach((c, i) => {
    const b = document.createElement('button');
    b.className = i === 0 ? 'pill pill--dark' : 'pill pill--paper'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(i === 0));
    b.innerHTML = `<i class="sq"></i>${c.tab}`;
    b.addEventListener('click', () => showCase(i));
    caseTabs.appendChild(b);
  });
  const more = document.createElement('a'); more.className = 'pill pill--paper'; more.href = '#cases'; more.innerHTML = 'ещё 4 кейса ↗'; caseTabs.appendChild(more);

  function showCase(i) {
    const c = CASES[i];
    $$('button', caseTabs).forEach((b, k) => { b.className = k === i ? 'pill pill--dark' : 'pill pill--paper'; b.setAttribute('aria-selected', String(k === i)); });
    caseBox.innerHTML = `
      <div class="case stage-anim">
        <div class="gallery">
          <div class="gallery__main"><img src="${c.photos[0][0]}" alt="${c.photos[0][1]}" data-main><span class="pill pill--photo" data-cap><i class="sq"></i>${c.photos[0][1]}</span></div>
          <div class="gallery__thumbs">${c.photos.map((p, k) => `<button aria-pressed="${k === 0}" data-k="${k}" aria-label="${p[1]}"><img src="${p[0]}" alt="" loading="lazy"></button>`).join('')}</div>
        </div>
        <div class="case__info">
          <span class="pill pill--paper" style="justify-self:start"><i class="sq"></i>${c.who}</span>
          <h3>${c.title}</h3>
          <div class="metrics">${c.metrics.map(m => `<div class="metric"><span class="num">${m[0]}</span><span class="label muted">${m[1]}</span></div>`).join('')}</div>
          <blockquote class="quote" style="margin:0"><p>${c.quote}</p>
            <div class="quote__who"><span class="avatar avatar--letter">${c.author[0]}</span><span class="label muted">${c.author[1]}</span></div></blockquote>
          <dl class="tsr" style="margin:0">${c.tsr.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>
          <div class="bars reveal">
            <span class="label muted">${c.barsTitle}</span>
            ${c.bars.map((b, k) => `<div class="bar ${k === c.bars.length - 1 ? 'bar--us' : ''}"><span>${b[0]}</span><span class="bar__track"><span class="bar__fill" data-w="${(b[1] / c.barMax * 100).toFixed(1)}%"></span></span><b style="font-weight:500">${b[2]}</b></div>`).join('')}
            <span class="label muted">${c.note}</span>
          </div>
          <div class="case-actions">
            <a class="btn btn--dark" href="#calc">Рассчитать похожую кухню <svg><use href="#i-arrow"/></svg></a>
            <button class="link" data-next-case>Следующий кейс <svg><use href="#i-arrow"/></svg></button>
          </div>
        </div>
      </div>`;
    const main = $('[data-main]', caseBox), cap = $('[data-cap]', caseBox);
    $$('.gallery__thumbs button', caseBox).forEach(b => b.addEventListener('click', () => {
      const p = c.photos[Number(b.dataset.k)];
      main.style.opacity = 0;
      setTimeout(() => { main.src = p[0]; main.alt = p[1]; cap.innerHTML = `<i class="sq"></i>${p[1]}`; main.style.opacity = 1; }, 220);
      $$('.gallery__thumbs button', caseBox).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    }));
    $('[data-next-case]', caseBox).addEventListener('click', () => showCase((i + 1) % CASES.length));
    typograph(caseBox); observe(caseBox);
  }
  showCase(0);

  /* ---------- Форма ---------- */
  const form = $('[data-form]');
  form.addEventListener('submit', e => { e.preventDefault(); form.classList.add('is-sent'); });

  typograph(document.body);
  observe(document);
})();
