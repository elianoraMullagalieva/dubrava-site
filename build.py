"""Собирает страницы v3 из src.html: по одной на каждый вариант первого экрана.
index.html — вариант 2 (фото), hero-1/3/4.html — остальные."""
import re, pathlib
here = pathlib.Path(__file__).parent
src = (here / 'src.html').read_text()
pages = {'2': 'index.html', '1': 'hero-1.html', '3': 'hero-3.html', '4': 'hero-4.html'}
for keep, name in pages.items():
    s = src
    for v in '1234':
        pat = re.compile(rf'<!--hero:{v}-->\n?(.*?)<!--/hero:{v}-->\n?', re.S)
        s = pat.sub((lambda m: m.group(1)) if v == keep else '', s)
    s = s.replace('{{HERO}}', keep)
    (here / name).write_text(s)
    print(name, len(s))
