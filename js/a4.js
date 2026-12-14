/* Поведение блоков по макету А4: горизонтальный скролл выгод и вкладки «цена из договора». */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- 02 · горизонтальный скролл: вертикальная прокрутка двигает трек влево ---------- */
  const hs = $('[data-hs]'), track = $('[data-hs-track]');
  if (!hs || !track) return; // в версии 2 блок 02 без горизонтального скролла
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

})();
