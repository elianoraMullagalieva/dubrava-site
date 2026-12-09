/* Сравнение шрифтов: у каждого блока свой переключатель. Клавиши ← → листают шрифт блока, который сейчас на экране. */
(() => {
  const sws = [...document.querySelectorAll('[data-fsw]')];
  function apply(sw, btn) {
    const f = btn.dataset.ff;
    document.querySelectorAll(`[data-ff-scope="${sw.dataset.fsw}"]`).forEach(el => { el.style.fontFamily = `"${f}", system-ui, sans-serif`; });
    sw.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    dispatchEvent(new Event('resize'));
  }
  sws.forEach(sw => sw.querySelectorAll('button').forEach(b => b.addEventListener('click', () => apply(sw, b))));
  addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const sw = sws.find(s => { const r = s.closest('section').getBoundingClientRect(); return r.top < innerHeight / 2 && r.bottom > innerHeight / 2; });
    if (!sw) return;
    const bs = [...sw.querySelectorAll('button')], i = bs.findIndex(b => b.getAttribute('aria-pressed') === 'true');
    apply(sw, bs[(i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length]);
  });
})();
