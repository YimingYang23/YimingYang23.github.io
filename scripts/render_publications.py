"""Refresh the static publication list; then run build_chinese.py."""
from pathlib import Path
import html
import json
import re
from bs4 import BeautifulSoup

root = Path(__file__).resolve().parents[1]
publications = json.loads((root / 'assets/publications.json').read_text(encoding='utf-8'))
bib = (root / 'files/CoPo-KDD2026.bib').read_text(encoding='utf-8')
escape = html.escape
link_icons = {'Code': 'github', 'Project page': 'globe'}
cards = []
for paper in publications:
    first_author = paper['authors'].split(',')[0].strip().rstrip('*').strip()
    selected = first_author == 'Yiming Yang' or 'Yiming Yang' in paper.get('equal_contribution', [])
    authors = escape(paper['authors']).replace('Yiming Yang', '<strong>Yiming Yang</strong>')
    for name in paper.get('equal_contribution', []):
        marked_name = '<strong>Yiming Yang</strong>' if name == 'Yiming Yang' else escape(name)
        authors = authors.replace(marked_name, marked_name + '<sup>*</sup>')
    author_note = '<p class="authors author-note">* Equal contribution</p>' if paper.get('equal_contribution') else ''
    if paper.get('corresponding'):
        for name in paper['corresponding']:
            authors = authors.replace(escape(name), escape(name) + '<sup>†</sup>')
        label = 'Co-corresponding authors' if len(paper['corresponding']) > 1 else 'Corresponding author'
        author_note += f'<p class="authors author-note">† {label}</p>'
    venue = f'<span class="venue">{escape(paper["venue"])}</span>' if paper.get('venue') else ''
    title = escape(paper['title'])
    illustration = f'<img src="{escape(paper["image"])}" alt="" loading="lazy" width="480" height="280">'
    if paper['links']:
        url = escape(paper['links'][0]['url'])
        title = f'<a href="{url}">{title}</a>'
        illustration = f'<a class="paper-image" href="{url}" tabindex="-1" aria-hidden="true">{illustration}</a>'
    else:
        illustration = f'<div class="paper-image">{illustration}</div>'
    links = ''.join(
        f'<a href="{escape(link["url"])}"><svg class="icon" aria-hidden="true"><use href="assets/icons.svg#{link_icons.get(link["label"], "book")}"></use></svg>{escape(link["label"])} <span aria-hidden="true">↗</span></a>'
        for link in paper['links']
    )
    if paper.get('demo'):
        links += (f'<a href="#demos" data-demo="{escape(paper["demo"])}">'
                  '<svg class="icon" aria-hidden="true"><use href="assets/icons.svg#camera"></use></svg>Watch demo</a>')
    citation = ''
    if paper['title'].startswith('Geometry-Guided Representations'):
        citation = (f'<details class="citation"><summary>BibTeX</summary><pre id="copo-bib">{escape(bib)}</pre>'
                    '<button type="button" id="copy-citation">Copy citation</button> '
                    '<a href="files/CoPo-KDD2026.bib" download>Download .bib</a></details>')
    cards.append(f'''<article class="paper" data-topic="{escape(paper['topic'])}" data-year="{paper['year']}" data-selected="{str(selected).lower()}">
      {illustration}
      <div class="paper-body"><div class="paper-meta">{venue}<span>{escape(paper['topic'])}</span></div>
      <h3>{title}</h3><p class="authors">{authors}</p>{author_note}{('<div class="paper-links">' + links + '</div>') if links else ''}{citation}</div></article>''')
path = root / 'index.html'
page = BeautifulSoup(path.read_text(encoding='utf-8'), 'html.parser')
container = page.select_one('.papers')
if container is None:
    raise RuntimeError('Publication container not found; index.html was not changed.')
container.clear()
container.append(BeautifulSoup('\n'.join(cards), 'html.parser'))
page.select_one('#result-count').string = f'{len(publications)} papers'
path.write_text(str(page), encoding='utf-8')
print(f'Rendered {len(publications)} publications.')
