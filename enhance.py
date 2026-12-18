"""Static enhancements for the portfolio. Run through build.py."""
import json
import re
from pathlib import Path
from html import escape

ROOT = Path(__file__).parent

def enhance(projects, shell, tr, pair, write, base):
    notes = json.loads((ROOT / "notes/entries.json").read_text(encoding="utf-8"))
    by_id = {p["id"]: p for p in projects}
    def label(pl, en):
        return tr(pair(pl, en))
    def decorate(html, prefix):
        brand = '<img src="'+prefix+'assets/icons/mark.svg" width="32" height="32" alt=""><span class="wordmark">J3KUB1</span>'
        html = html.replace('KUBA<span>.</span></a>', brand+'</a>')
        html = html.replace('class="brand"','class="brand" aria-label="J3KUB1 home"')
        nav = '<a href="'+prefix+'notes/index.html">'+label("Dziennik","Technical Notes")+'</a>'
        html = html.replace('</div>\n<div class="controls">',nav+'</div>\n<div class="controls">',1)
        icon = '<svg width="18" height="18" aria-hidden="true"><use href="'+prefix+'assets/icons/sprite.svg#command"></use></svg>'
        control = '<button id="command-open" type="button" aria-label="Command palette">'+icon+'<kbd>Ctrl K</kbd></button>'
        html = html.replace('<div class="controls">','<div class="controls">'+control,1)
        meta = '<meta property="og:image" content="'+base+'assets/og/portfolio.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="J3KUB1 portfolio"><meta name="twitter:image" content="'+base+'assets/og/portfolio.png">'
        html = html.replace('name="twitter:card" content="summary"','name="twitter:card" content="summary_large_image"')
        html = html.replace('</head>','<link rel="stylesheet" href="'+prefix+'assets/css/identity.css"><script src="'+prefix+'assets/js/explorer.js" defer></script>'+meta+'</head>',1)
        return html
    def note_cards():
        cards = []
        for n in notes:
            title = label(*n["title"])
            problem = label(*n["problem"])
            cards.append('<article class="note-card" data-note-category="'+n["category"]+'"><p class="eyebrow">'+n["date"]+' / '+n["category"]+'</p><h3><a href="'+n["id"]+'/index.html">'+title+'</a></h3><p>'+problem+'</p></article>')
        return '<div class="note-grid">'+''.join(cards)+'</div>'
    for path, prefix in [("index.html","")]+[("projects/"+p["id"]+"/index.html","../../") for p in projects]:
        html = (ROOT/path).read_text(encoding="utf-8")
        if not prefix:
            teaser = '<section class="section wrap" id="notes"><div class="section-title"><span class="eyebrow">JOURNAL</span><h2>'+label("Notatki techniczne","Technical Notes")+'</h2></div><p>'+label("Krótkie notatki o rozwiązaniach opisanych w projektach.","Short notes on decisions documented in the projects.")+'</p><a class="btn" href="notes/index.html">'+label("Otwórz dziennik →","Open journal →")+'</a></section>'
            html = html.replace('</main>',teaser+'</main>',1)
        else:
            project_id = path.split("/")[1]
            panels = re.findall(r'<section class="panel">.*?</section>',html,re.S)
            if len(panels) >= 9:
                def paragraph(panel):
                    found = re.search(r'<p>.*?</p>',panel,re.S)
                    return found.group(0) if found else ''
                decision = '<section class="panel"><span class="eyebrow">CASE STUDY</span><h2>'+label("Decyzje techniczne","Technical decisions")+'</h2>'+paragraph(panels[4])+'</section>'
                lesson = '<section class="panel"><span class="eyebrow">CASE STUDY</span><h2>'+label("Wnioski projektowe","Lessons learned")+'</h2>'+paragraph(panels[8])+'</section>'
                html = html.replace('</div><div class="actions">',decision+lesson+'</div><div class="actions">',1)
                figure = '<figure class="architecture-flow"><a data-zoom href="../../assets/images/architecture/'+project_id+'.svg"><img src="../../assets/images/architecture/'+project_id+'.svg" width="600" height="130" loading="lazy" alt="'+escape(by_id[project_id]["name"])+' — architecture flow"></a><figcaption>'+label("Schemat koncepcyjny architektury","Conceptual architecture flow")+'</figcaption></figure>'
                html = html.replace('<div class="detail-grid">',figure+'<div class="detail-grid">',1)
        write(path,decorate(html,prefix))
    home = '<div class="wrap journal"><p class="eyebrow">JOURNAL</p><h1>'+label("Notatki techniczne","Technical Notes")+'</h1><p class="lead">'+label("Notatki o problemach i rozwiązaniach udokumentowanych w projektach.","Notes on problems and solutions documented in the projects.")+'</p><label class="note-filter">'+label("Kategoria","Category")+' <select id="note-category"><option value="all" data-pl="Wszystkie" data-en="All">All</option>'+''.join('<option value="'+c+'">'+c+'</option>' for c in sorted({n["category"] for n in notes}))+'</select></label>'+note_cards()+'</div>'
    write("notes/index.html",decorate(shell("Technical Notes | J3KUB1","Technical notes drawn from portfolio project documentation.","notes/",home,"../"),"../"))
    for n in notes:
        title = n["title"][1]
        body = '<article class="wrap journal-entry"><a class="text-link" href="../index.html">'+label("← Dziennik","← Journal")+'</a><p class="eyebrow"><time datetime="'+n["date"]+'">'+n["date"]+'</time> / '+n["category"]+'</p><h1>'+label(*n["title"])+'</h1><section><h2>'+label("Problem","Problem")+'</h2><p>'+label(*n["problem"])+'</p></section><section><h2>'+label("Rozwiązanie","Solution")+'</h2><p>'+label(*n["solution"])+'</p></section><a class="btn" href="../../projects/'+n["project"]+'/index.html">'+escape(by_id[n["project"]]["name"])+' →</a></article>'
        write("notes/"+n["id"]+"/index.html",decorate(shell(title+" | J3KUB1",n["problem"][1],"notes/"+n["id"]+"/",body,"../../"),"../../"))
    error = '<div class="wrap journal"><p class="eyebrow">404</p><h1>'+label("Nie znaleziono strony","Page not found")+'</h1><p class="lead">'+label("Sprawdź adres lub wróć do portfolio.","Check the address or return to the portfolio.")+'</p><div class="actions"><a class="primary" href="/portfolio/index.html">'+label("Wróć do portfolio","Back to portfolio")+'</a></div></div>'
    write("404.html",decorate(shell("Page not found | J3KUB1","Page not found.","404.html",error,"/portfolio/"),"/portfolio/").replace('</head>','<meta name="robots" content="noindex"></head>'))
    urls = ["notes/"]+["notes/"+n["id"]+"/" for n in notes]
    sitemap = (ROOT/"sitemap.xml").read_text(encoding="utf-8")
    sitemap = sitemap.replace('</urlset>',''.join('  <url><loc>'+base+u+'</loc></url>\n' for u in urls)+'</urlset>')
    write("sitemap.xml",sitemap)
