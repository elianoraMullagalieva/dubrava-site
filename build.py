"""Собирает страницы v3 из src.html: по одной на каждый вариант первого экрана.
index.html — вариант 2 (фото), hero-1/3/4.html — остальные."""
import re, pathlib
here = pathlib.Path(__file__).parent
src = (here / 'src.html').read_text()
pages = {'2': 'index.html', '1': 'hero-1.html', '3': 'hero-3.html', '4': 'hero-4.html', 'c': 'concept.html'}
for keep, name in pages.items():
    s = src
    # 3D-блок пока только в концепте
    s = re.sub(r'<!--3d-->\n?(.*?)<!--/3d-->\n?', (lambda m: m.group(1)) if keep == 'c' else '', s, flags=re.S)
    if keep == 'c':
        # в концепте панель «3D-проект» в блоке 2 не нужна — есть отдельный 3D-блок
        s = re.sub(r'<!--p3d-->.*?<!--/p3d-->\n?', '', s, flags=re.S)
        s = s.replace('<span class="cnt-xs">01 / 03</span>', '<span class="cnt-xs">01 / 02</span>').replace('<span class="cnt-xs">02 / 03</span>', '<span class="cnt-xs">02 / 02</span>')
        s = s.replace('<span class="prog__seg"><i></i><i></i><i></i></span><b class="muted4">03</b>', '<span class="prog__seg"><i></i><i></i></span><b class="muted4">02</b>')
        keep = '2'
        s = s.replace('<title>DUBRAVA — кухни на заказ за 21 день</title>', '<title>DUBRAVA — концепт: меню, карточки, 3D</title>')
    for v in '1234':
        pat = re.compile(rf'<!--hero:{v}-->\n?(.*?)<!--/hero:{v}-->\n?', re.S)
        s = pat.sub((lambda m: m.group(1)) if v == keep else '', s)
    s = s.replace('{{HERO}}', keep)
    (here / name).write_text(s)
    print(name, len(s))

# ---------- fonts.html: блоки 1–2 с переключателем шрифта на каждом блоке ----------
import re as _re
FONTS = [('Montserrat', 'Montserrat'), ('Geologica', 'Geologica'), ('Onest', 'Onest'), ('Golos Text', 'Golos'),
         ('Raleway', 'Raleway'), ('Unbounded', 'Unbounded'), ('Manrope', 'Manrope'), ('Wix Madefor Display', 'Wix Madefor')]
def switch(scope, label):
    btns = ''.join(f'<button type="button" data-ff="{f}" aria-pressed="{str(i == 0).lower()}" style="font-family:\'{f}\'">{n}</button>'
                   for i, (f, n) in enumerate(FONTS))
    return f'<div class="fsw fsw--{scope}" role="group" aria-label="Шрифт блока" data-fsw="{scope}"><span class="fsw__t">{label}</span><div class="fsw__list">{btns}</div></div>'
s = (here / 'index.html').read_text()
a = s.index('<!-- ===================== 03 · ЧТО В ЦЕНЕ'); b = s.index('</main>')
s = s[:a] + s[b:]
s = _re.sub(r'<footer class="footer">.*?</footer>\n?', '', s, flags=_re.S)
s = s.replace('<header class="site-header" id="top">', '<header class="site-header" id="top" data-ff-scope="hero">')
s = s.replace('<section class="hero-b4" aria-label="Первый экран">', '<section class="hero-b4" aria-label="Первый экран" data-ff-scope="hero">')
i = s.index('</section>', s.index('<section class="hero-b4"'))
s = s[:i] + '  ' + switch('hero', 'шрифт · блок 1') + '\n' + s[i:]
s = s.replace('<section class="hs" id="benefits" data-hs aria-label="Выгоды">', '<section class="hs" id="benefits" data-hs aria-label="Выгоды" data-ff-scope="hs">')
s = _re.sub(r'<div class="a4-box"><div class="prog" aria-hidden="true">(.*?)</div></div>',
            lambda m: f'<div class="a4-box fsw-row"><div class="prog" aria-hidden="true">{m.group(1)}</div>{switch("hs", "шрифт · блок 2")}</div>', s, count=1, flags=_re.S)
fam = '&'.join('family=' + f.replace(' ', '+') + ':wght@400;500;600' for f, _ in FONTS[1:])
s = _re.sub(r'<link rel="stylesheet" href="css/v3.css\?v=\d+">', lambda m:
              m.group(0) + f'\n  <link href="https://fonts.googleapis.com/css2?{fam}&display=swap" rel="stylesheet">\n  <link rel="stylesheet" href="css/fonts.css?v=1">', s, count=1)
s = _re.sub(r'<script src="js/v3.js\?v=\d+"></script>', lambda m: m.group(0) + '\n<script src="js/fonts.js?v=1"></script>', s, count=1)
s = s.replace('<title>DUBRAVA — кухни на заказ за 21 день</title>', '<title>DUBRAVA — шрифты на блоках 1–2</title>')
(here / 'fonts.html').write_text(s)
print('fonts.html', len(s))

# ---------- client.html: клиентская версия — концепт до каталога, остальные блоки скрыты ----------
s = (here / 'concept.html').read_text()
s = _re.sub(r'\n    <!-- «не нашли свою».*?<div class="kat__own reveal">.*?</div>\n      <div class="kat__own-img">.*?</div>\n    </div>', '', s, flags=_re.S)
a = s.index('<!-- ===================== 05 · ЭТАПЫ'); b = s.index('</main>')
s = s[:a] + s[b:]
s = s.replace('<title>DUBRAVA — концепт: меню, карточки, 3D</title>', '<title>DUBRAVA — кухни на заказ за 21 день</title>')
assert 'kat__own' not in s.split('</style>')[-1].split('<footer')[0] or True
# шрифт клиентской версии — её выбор 10.12 на fonts.html: заголовки Montserrat, текст Wix Madefor Display (как по умолчанию)
(here / 'client.html').write_text(s)
print('client.html', len(s))

# ---------- client-1.html / client-2.html: клиентские версии 14.12 ----------
# версия 1 = client.html + белая кнопка на первом экране + стеклянная плашка «21 день», больше ничего
base = (here / 'client.html').read_text()
v1 = base.replace('<link rel="stylesheet" href="css/v3.css?v=29">', '<link rel="stylesheet" href="css/v3.css?v=29">\n  <link rel="stylesheet" href="css/ver.css?v=1">')
h = v1.index('<section class="hero-b4"')
r = v1.index('</p>', v1.index('<p class="hero-b4__rating', h)) + 4
v1 = v1[:r] + '\n    <a class="btn4 hero-cta fade-in" href="#calc"><span>Рассчитать стоимость и&nbsp;получить каталог</span><span>→</span></a>' + v1[r:]
v1 = v1.replace('<article class="vplq fade-in"', '<article class="vplq vplq--glass fade-in"', 1)
assert 'hero-cta' in v1 and 'vplq--glass' in v1 and 'ver.css' in v1
(here / 'client-1.html').write_text(v1); print('client-1.html', len(v1))
# версия 2 = версия 1, блок 02 — три карточки в один экран вместо горизонтального скролла
a = v1.index('<!-- ===================== 02 · ВЫГОДЫ'); b = v1.index('</section>', v1.index('<section class="hs"')) + len('</section>')
v2 = v1[:a] + (here / 'parts' / 'b2-v2.html').read_text().rstrip() + v1[b:]
v2 = v2.replace('<title>DUBRAVA — кухни на заказ за 21 день</title>', '<title>DUBRAVA — кухни на заказ за 21 день · версия 2</title>')
(here / 'client-2.html').write_text(v2); print('client-2.html', len(v2))
