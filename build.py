"""Generate static GitHub Pages project pages and the home page."""
from pathlib import Path
import json
from html import escape

ROOT = Path(__file__).parent
BASE = "https://j3kub1.github.io/portfolio/"
GH = "https://github.com/J3KUB1"

def pair(pl, en):
    return {"pl": pl, "en": en}

def project(id, name, category, status, description, problem, features, tech, architecture, challenge, future, contribution, public=None):
    return dict(id=id, name=name, category=category, status=status, description=description,
                problem=problem, features=features, tech=tech, architecture=architecture,
                challenge=challenge, future=future, contribution=contribution, public=public)

projects = [
    project("drivevault", "DriveVault", ["Software"], pair("W rozwoju", "In development"),
      pair("Aplikacja Windows do tworzenia kopii zapasowych i odzyskiwania danych.", "Windows backup and recovery application."),
      pair("Kopie muszą być możliwe do odzyskania, a ich stan powinien być widoczny przed awarią.", "Backups need to be recoverable, with their state visible before a failure."),
      [pair("Kopie przyrostowe, manifesty i weryfikacja SHA-256", "Incremental backups, manifests and SHA-256 verification"),
       pair("Przywracanie plików i porównywanie snapshotów", "File recovery and snapshot comparison"),
       pair("Harmonogram, profile i przegląd retencji", "Scheduling, profiles and retention review"),
       pair("Dashboard, historia i tryb usługi Windows", "Dashboard, history and Windows service mode")],
      ["Python", "Tkinter", "SQLite", "Windows"],
      pair("Interfejs i usługa korzystają z silnika kopii, magazynu danych oraz manifestów. Weryfikacja sprawdza integralność przy odzyskiwaniu.", "The interface and service use a backup engine, storage and manifests. Recovery checks data integrity."),
      pair("Starsze manifesty wymagają zgodności z nowymi mechanizmami integralności.", "Older manifests need compatibility with newer integrity checks."),
      pair("Walidacja instalatora, GUI i usługi na Windows pozostaje do wykonania.", "Installer, GUI and service validation on Windows remains outstanding."),
      pair("Projekt własny. Zakres opisany na podstawie dokumentacji projektu.", "Personal project. Scope is based on project documentation.")),
    project("sentinel-soc", "SENTINEL SOC", ["Cybersecurity", "Networking"], pair("Prototyp lokalny", "Local prototype"),
      pair("Lokalna platforma analizy zdarzeń bezpieczeństwa i monitorowania hostów.", "Local security event analysis and endpoint monitoring platform."),
      pair("Zdarzenia z wielu hostów wymagają wspólnego miejsca do analizy i przeglądu.", "Events from multiple hosts need a shared place for review and analysis."),
      [pair("Agenci Windows i Linux oraz rejestr hostów", "Windows and Linux agents and endpoint registry"),
       pair("Agent Groups i Collection Policies stosowane przy uwierzytelnionym zgłoszeniu", "Agent Groups and Collection Policies applied at authenticated check-in"),
       pair("Dashboard, reguły detekcji i obsługa incydentów", "Dashboard, detection rules and incident tracking"),
       pair("Inwentaryzacja, kontrola integralności i odczytowe kontrole konfiguracji", "Inventory, file integrity and read-only configuration checks")],
      ["Python", "FastAPI", "SQLite", "HTTPS"],
      pair("Agenci zbierają ograniczoną telemetrię i przesyłają ją przez HTTPS do lokalnego serwera. Panel administracyjny działa na loopback; dane są przechowywane w SQLite.", "Agents send bounded telemetry over HTTPS to a local server. Administration is loopback-only and data is stored in SQLite."),
      pair("Powtarzane kolekcje wymagają deduplikacji zdarzeń za pomocą fingerprintów SHA-256.", "Repeated collection requires event deduplication using SHA-256 fingerprints."),
      pair("Dalsza walidacja działania agentów w różnych środowiskach i przy różnych uprawnieniach.", "Further validation across environments and permission levels."),
      pair("Projekt własny, rozwijany jako lokalna platforma badawcza.", "Personal project developed as a local platform.")),
    project("logiclab", "LogicLab", ["Software"], pair("W rozwoju", "In development"),
      pair("Interaktywny edytor i symulator układów logicznych.", "Interactive digital logic circuit editor and simulator."),
      pair("Projektowanie układów wymaga czytelnego połączenia edycji z obserwacją sygnałów.", "Circuit design benefits from combining editing with signal inspection."),
      [pair("Edytor obwodów i bramki logiczne", "Circuit editor and logic gates"),
       pair("Symulacja sygnałów, przerzutniki i liczniki", "Signal simulation, flip-flops and counters"),
       pair("Tabele prawdy i algebra Boole’a", "Truth tables and Boolean algebra"),
       pair("Import i eksport projektów", "Project import and export")],
      ["Desktop", "Digital logic"],
      pair("Obszar edycji łączy elementy i połączenia z mechanizmem symulacji oraz narzędziami analizy.", "The editor connects components and wires to simulation and analysis tools."),
      pair("Zależności między sygnałami wymagają spójnej aktualizacji stanu obwodu.", "Signal dependencies require consistent circuit state updates."),
      pair("Rozwój narzędzi edukacyjnych i weryfikacja kolejnych układów.", "Extend learning tools and validate more circuits."),
      pair("Projekt własny.", "Personal project.")),
    project("collectr", "COLLECTR", ["Software"], pair("Koncepcja", "Concept"),
      pair("Koncepcja platformy do projektowania i kolekcjonowania fizycznych kart.", "A platform concept for designing and collecting physical cards."),
      pair("Fizyczne karty potrzebują sposobu identyfikacji i powiązania z kolekcją.", "Physical cards need a way to identify them and connect them to collections."),
      [pair("Projektowanie kart i przygotowanie do druku", "Card design and print preparation"),
       pair("Unikalne kody i kolekcje użytkowników", "Unique codes and user collections"),
       pair("Narzędzia dla twórców", "Creator tools")],
      ["Product design"],
      pair("Koncepcja łączy projekt karty, kod identyfikacyjny i kolekcję cyfrową.", "The concept connects card design, an identifier and a digital collection."),
      pair("Projekt zakłada powiązanie fizycznego egzemplarza z jego cyfrowym wpisem.", "The concept links a physical item to its digital record."),
      pair("Do potwierdzenia pozostają zakres implementacji i materiały demonstracyjne.", "Implementation scope and demonstration materials remain to be confirmed."),
      pair("Koncepcja projektu własnego.", "Personal project concept.")),
    project("energyroom-3d", "EnergyRoom 3D", ["3D & Visualization", "Game Development"], pair("Projekt zespołowy", "Team project"),
      pair("Edukacyjna wizualizacja zużycia energii w środowisku 3D.", "Educational visualization of energy consumption in 3D."),
      pair("Zużycie energii, koszt i emisje są łatwiejsze do omówienia w kontekście wizualnym.", "A visual context helps explain energy consumption, cost and emissions."),
      [pair("Interaktywna wizualizacja 3D", "Interactive 3D visualization"),
       pair("Prezentacja kosztów i szacowanych emisji CO₂", "Cost and estimated CO₂ emissions display")],
      ["3D", "Visualization"],
      pair("Wizualizacja łączy parametry zużycia z prezentacją wyników analizy.", "The visualization connects consumption parameters with analysis results."),
      pair("Prezentacja danych powinna pozostać zrozumiała dla odbiorcy edukacyjnego.", "Data presentation needs to remain accessible to learners."),
      pair("Dalsze scenariusze edukacyjne wymagają ustalenia w zespole.", "Further educational scenarios require team input."),
      pair("Projekt zespołowy. Indywidualny zakres wkładu wymaga uzupełnienia.", "Team project. Individual contribution remains to be specified."), "energyroom3d"),
    project("admin-toolbox", "Admin Toolbox", ["Software", "Networking"], pair("Projekt własny", "Personal project"),
      pair("Zestaw narzędzi administracyjnych Windows w PowerShell i Windows Forms.", "Windows administration toolkit using PowerShell and Windows Forms."),
      pair("Diagnostyka systemu wymaga dostępu do wielu narzędzi i informacji.", "System diagnostics require access to several tools and sources of information."),
      [pair("Dashboard i raport HTML", "Dashboard and HTML report"),
       pair("Przegląd procesów, usług i połączeń", "Process, service and connection inspection"),
       pair("Diagnostyka sieci oraz audyt ustawień zabezpieczeń", "Network diagnostics and security settings audit"),
       pair("Profile poleceń i zdalne zapytania CIM", "Command profiles and remote CIM queries")],
      ["PowerShell", "Windows Forms", "Windows"],
      pair("Interfejs Windows Forms uruchamia narzędzia PowerShell i zapisuje lokalne ustawienia oraz logi.", "The Windows Forms interface invokes PowerShell tools and stores local settings and logs."),
      pair("Operacje wymagające uprawnień administratora potrzebują potwierdzenia użytkownika.", "Privileged operations require user confirmation."),
      pair("Dalsze sprawdzanie działania narzędzi w różnych konfiguracjach Windows.", "Further verification across Windows configurations."),
      pair("Projekt własny.", "Personal project."), "admin-toolbox")
]

def esc(s):
    return escape(str(s), quote=True)

def tr(value):
    if isinstance(value, str):
        return esc(value)
    return '<span data-pl="' + esc(value["pl"]) + '" data-en="' + esc(value["en"]) + '">' + esc(value["en"]) + '</span>'

def link(url, label, cls=""):
    return f'<a class="{cls}" href="{esc(url)}">{label}</a>'

def shell(title, description, path, body, prefix=""):
    url = BASE + path
    schema = {"@context":"https://schema.org","@type":"WebPage","name":title,"description":description,
              "url":url,"author":{"@type":"Person","name":"Jakub Kaleta","sameAs":[GH,"https://www.linkedin.com/in/jakub-kaleta-542169421/"]}}
    return f'''<!doctype html>
<html lang="en" data-theme="dark"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title><meta name="description" content="{esc(description)}">
<link rel="canonical" href="{url}"><meta property="og:type" content="website">
<meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(description)}">
<meta property="og:url" content="{url}"><meta property="og:site_name" content="Kuba Portfolio">
<meta name="twitter:card" content="summary"><meta name="theme-color" content="#080f0d">
<script type="application/ld+json">{json.dumps(schema, ensure_ascii=False)}</script>
<link rel="icon" href="{prefix}assets/icons/mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="{prefix}assets/css/site.css">
<link rel="stylesheet" href="{prefix}assets/css/motion.css">
<link rel="stylesheet" href="{prefix}assets/css/portfolio-theme.css">
<script src="{prefix}assets/js/motion.js" defer></script>
<script src="{prefix}assets/js/site.js" defer></script></head><body>
<a class="skip" href="#main">{tr(pair("Przejdź do treści","Skip to content"))}</a>
<header class="header"><nav class="wrap nav" aria-label="Navigation">
{link(prefix+"index.html", 'KUBA<span>.</span>', 'brand')}
<div class="navlinks" id="navlinks">
{link(prefix+"index.html#projects",tr(pair("Projekty","Projects")))}
{link(prefix+"index.html#stack",tr(pair("Technologie","Tech stack")))}
{link(prefix+"index.html#experience",tr(pair("Doświadczenie","Experience")))}
{link(prefix+"index.html#credentials",tr(pair("Certyfikaty","Credentials")))}
{link(prefix+"index.html#contact",tr(pair("Kontakt","Contact")))}</div>
<div class="controls"><button id="theme" type="button" aria-label="Toggle theme">☼</button>
<button id="language" type="button" aria-label="Switch language">PL</button>
<button id="menu" type="button" aria-controls="navlinks" aria-expanded="false">☰</button></div></nav></header>
<main id="main">{body}</main>
<footer class="wrap footer"><span>© <span id="year">2026</span> Kuba Kaleta</span>
{link(prefix+"index.html#main",tr(pair("Na górę ↑","Back to top ↑")))}</footer></body></html>'''

def section(id, number, title, content):
    return f'<section class="section wrap" id="{id}"><div class="section-title"><span class="eyebrow">{number} / PORTFOLIO</span><h2>{tr(title)}</h2></div>{content}</section>'

def tags(items):
    return '<div class="tags">' + ''.join('<span>'+esc(x)+'</span>' for x in items) + '</div>'

def illustration(p, prefix=""):
    return f'<figure class="project-figure"><a href="{prefix}assets/images/illustrations/{p["id"]}.svg" data-zoom><img src="{prefix}assets/images/illustrations/{p["id"]}.svg" width="480" height="210" alt="{esc(p["name"])} — schematic illustration"></a><figcaption>{tr(pair("Ilustracja schematyczna","Schematic illustration"))}</figcaption></figure>'

def visual(p):
    path = ROOT / "assets/images/projects" / p["id"] / "cover.webp"
    if path.exists():
        return f'<div class="visual"><img loading="lazy" src="{{PREFIX}}assets/images/projects/{p["id"]}/cover.webp" width="480" height="210" alt="{esc(p["name"])}"></div>'
    return f'<div class="visual"><img loading="lazy" src="assets/images/illustrations/{p["id"]}.svg" width="480" height="210" alt=""></div>'

def card(p, i):
    return f'''<article class="card" data-category="{esc('|'.join(p['category']))}" data-name="{esc(p['name'])}">
<a class="card-link" href="projects/{p['id']}/index.html">{visual(p).replace('{PREFIX}', '')}
<div class="card-body"><div class="card-meta"><span>0{i+1} / PROJECT</span>{tr(p['status'])}</div>
<h3>{esc(p['name'])} <span>↗</span></h3><p>{tr(p['description'])}</p></div></a>
<div class="card-tags">{tags(p['tech'])}</div></article>'''

def home():
    hero = f'''<section class="hero wrap"><div class="hero-copy"><div class="eyebrow"><i class="dot"></i> JAKUB KALETA / PORTFOLIO</div>
<h1>Jakub<br><span class="hero-name">Kaleta.</span></h1>
<p class="lead">{tr(pair("Programista zainteresowany aplikacjami, game developmentem i systemami. Buduję projekty, które łączą praktykę z nauką.","Developer interested in software, game development and systems. I build projects that connect hands-on work with learning."))}</p>
<div class="actions">{link("#projects",tr(pair("Projekty ↘","Projects ↘")),"primary")}{link(GH,"GitHub ↗","btn")}{link("assets/cv/jakub-kaleta.pdf",tr(pair("Pobierz CV ↓","Download CV ↓")),"btn")}</div></div>
<figure class="hero-figure"><img class="hero-dark" src="assets/images/illustrations/system.svg" width="570" height="380" alt=""><img class="hero-light" src="assets/images/illustrations/system-light.svg" width="570" height="380" alt=""><figcaption><span>FIG. 00</span> {tr(pair("Ilustracja chromowana","Chrome illustration"))}</figcaption></figure></section>'''
    filters = ["All","Software","Game Development","Networking","Cybersecurity","3D & Visualization"]
    controls = f'''<div class="filters"><label>{tr(pair("Szukaj projektów","Search projects"))}<input id="search" type="search" placeholder="DriveVault…"></label>
<label>{tr(pair("Kategoria","Category"))}<select id="category">''' + ''.join(f'<option value="{esc(x)}"'+(' data-pl="Wszystkie" data-en="All"' if x=="All" else '')+f'>{esc(x)}</option>' for x in filters) + f'''</select></label>
<label>{tr(pair("Sortowanie","Sort"))}<select id="sort"><option value="featured" data-pl="Wybrane" data-en="Featured">Featured</option><option value="az">A–Z</option><option value="za">Z–A</option></select></label></div>'''
    work = section("projects","01",pair("Wybrane projekty","Selected projects"),controls+'<div class="grid" id="grid">'+''.join(card(p,i) for i,p in enumerate(projects))+'</div><p id="empty" hidden>'+tr(pair("Brak pasujących projektów.","No matching projects."))+'</p>')
    groups = [
      (pair("Języki programowania","Programming Languages"),["Python","PowerShell","JavaScript"]),
      (pair("Frontend","Frontend Development"),["HTML","CSS","JavaScript"]),
      (pair("Backend","Backend Development"),["FastAPI","SQLite"]),
      (pair("Game development","Game Development"),[pair("Prototypowanie 3D · eksploruję","3D prototyping · exploring")]),
      (pair("Sieci","Networking"),[pair("TCP/IP · nauka Cisco","TCP/IP · Cisco learning")]),
      (pair("Administracja systemami","Systems Administration"),["Windows","Linux","PowerShell"]),
      (pair("Cyberbezpieczeństwo","Cybersecurity"),["SHA-256",pair("Analiza zdarzeń","Event analysis")]),
      (pair("Narzędzia","Development Tools"),["Git","GitHub"])]
    stack = section("stack","02",pair("Tech Stack","Tech Stack"),'<p class="muted">'+tr(pair("Technologie używane w projektach i podczas nauki.","Technologies used in projects and learning."))+'</p><div class="stack-grid">'+''.join('<article class="panel"><h3>'+tr(n)+'</h3>'+tags(v for v in [])+'<div class="stack-items">'+''.join('<span>'+tr(x)+'</span>' for x in items)+'</div></article>' for n,items in groups)+'</div>')
    experience = section("experience","03",pair("Experience & Development","Experience & Development"),'<div class="timeline">'+''.join('<article class="panel"><h3>'+tr(a)+'</h3><p>'+tr(b)+'</p></article>' for a,b in [
      (pair("Aplikacje desktopowe","Desktop applications"),pair("Rozwój narzędzi do kopii zapasowych i administracji Windows.","Developing backup and Windows administration tools.")),
      (pair("Systemy i sieci","Systems and networking"),pair("Praktyka z diagnostyką systemów, sieciami oraz analizą zdarzeń.","Hands-on practice with system diagnostics, networking and event analysis.")),
      (pair("Praca zespołowa","Team work"),pair("Udział w edukacyjnym projekcie EnergyRoom 3D.","Participation in the educational EnergyRoom 3D team project."))])+'</div>')
    credentials = section("credentials","04",pair("Certyfikaty","Credentials"),'<div class="stack-grid">'+''.join('<article class="panel"><span class="eyebrow">CISCO NETWORKING ACADEMY</span><h3>'+name+'</h3>'+link("https://www.credly.com/badges/"+badge,tr(pair("Zweryfikuj odznakę ↗","Verify badge ↗")),"text-link")+'</article>' for name,badge in [("IT Essentials","d7e1aac0-04b5-4d6e-9eee-63626abd23ff"),("CCNA: Introduction to Networks","5dd0f33a-e2a5-4896-8c30-713cc642666a")])+'</div><div class="actions">'+link("https://www.credly.com/users/jakub-kaleta.8cdd2fd9","Credly ↗","btn")+link("https://learn.microsoft.com/pl-pl/users/jakubkaleta-9810/","Microsoft Learn ↗","btn")+'</div>')
    cv = section("cv","05",pair("Curriculum vitae","Curriculum vitae"),'<div class="panel"><p>'+tr(pair("Umiejętności, wybrane projekty i certyfikaty w jednym dokumencie.","Skills, selected projects and credentials in one document."))+'</p><div class="actions">'+link("assets/cv/jakub-kaleta.pdf",tr(pair("Pobierz PDF ↓","Download PDF ↓")),"primary")+link("https://www.linkedin.com/in/jakub-kaleta-542169421/","LinkedIn ↗","btn")+'</div></div>')
    contact = section("contact","06",pair("Kontakt","Contact"),'<div class="actions">'+link(GH,"GitHub ↗","btn")+link("https://www.linkedin.com/in/jakub-kaleta-542169421/","LinkedIn ↗","btn")+link("https://www.instagram.com/j3kub1/","Instagram ↗","btn")+'</div><div class="panel"><h3>GitHub</h3><p id="activity">'+tr(pair("Publiczne repozytoria i aktywność na profilu GitHub.","Public repositories and activity on GitHub."))+'</p>'+link(GH+"?tab=activity",tr(pair("Zobacz aktywność ↗","View activity ↗")),"text-link")+' <span id="repos"></span></div>')
    return shell("Jakub Kaleta | Software Portfolio","Software development portfolio of Jakub Kaleta. Selected projects, technical skills and credentials.","",hero+work+stack+experience+credentials+cv+contact)

def detail(p, i):
    pre = "../../"
    sections = [
      (pair("Przegląd projektu","Project Overview"),p["description"]),
      (pair("Problem i rozwiązanie","Problem & Solution"),p["problem"]),
      (pair("Funkcje","Features"),None),
      (pair("Technologie","Technologies"),None),
      (pair("Architektura","Architecture"),p["architecture"]),
      (pair("Galeria","Screenshots & Gallery"),None),
      (pair("Mój wkład","My Contribution"),p["contribution"]),
      (pair("Status rozwoju","Development Status"),p["status"]),
      (pair("Wyzwania i rozwiązania","Challenges & Solutions"),p["challenge"]),
      (pair("Dalszy rozwój","Future Development"),p["future"])]
    body = '<div class="wrap detail"><div class="detail-heading">'+link(pre+"index.html#projects",tr(pair("← Wróć do portfolio","← Back to portfolio")),"text-link")+f'<p class="eyebrow">PROJECT / 0{i+1}</p><h1>{esc(p["name"])}</h1><p class="lead">{tr(p["description"])}</p>'
    if p["public"]:
        body += link(GH+"/"+p["public"],"GitHub ↗","btn")
    body += '</div>' + illustration(p, pre) + '<div class="detail-grid">'
    for n,(title,copy) in enumerate(sections):
        body += f'<section class="panel"><span class="eyebrow">{n+1:02}</span><h2>{tr(title)}</h2>'
        if copy:
            body += '<p>'+tr(copy)+'</p>'
        elif n==2:
            body += '<ul>'+''.join('<li>'+tr(x)+'</li>' for x in p["features"])+'</ul>'
        elif n==3:
            body += tags(p["tech"])
        elif n==5:
            folder=ROOT/"assets/images/projects"/p["id"]
            images=sorted(x for x in folder.glob("*") if x.suffix.lower() in [".webp",".png",".jpg",".jpeg"])
            for img in images:
                body += f'<a href="{pre}{img.relative_to(ROOT).as_posix()}"><img class="gallery-img" loading="lazy" src="{pre}{img.relative_to(ROOT).as_posix()}" alt="{esc(p["name"])}"></a>'
            for vid in sorted(folder.glob("*.mp4")):
                body += f'<video controls preload="none" src="{pre}{vid.relative_to(ROOT).as_posix()}"></video>'
            if not images:
                body += '<p>'+tr(pair("Materiały z aplikacji nie zostały jeszcze dodane.","Application screenshots have not been added yet."))+'</p>'
        body += '</section>'
    body += '</div><div class="actions">'+link(pre+f'projects/{projects[(i+1)%len(projects)]["id"]}/index.html',tr(pair("Następny projekt →","Next project →")),"btn")+'<button id="copy" type="button">Copy link</button><span id="copy-status" role="status"></span></div></div>'
    return shell(p["name"]+" | Jakub Kaleta",p["description"]["en"],"projects/"+p["id"]+"/",body,pre)

def write(path, content):
    path=ROOT/path
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_text(content,encoding="utf-8")

if __name__=="__main__":
    write("index.html",home())
    for i,p in enumerate(projects):
        write("projects/"+p["id"]+"/index.html",detail(p,i))
    urls=[""]+["projects/"+p["id"]+"/" for p in projects]
    write("sitemap.xml",'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'  <url><loc>{BASE}{u}</loc></url>\n' for u in urls)+'</urlset>\n')
    write("robots.txt","User-agent: *\nAllow: /\n\nSitemap: "+BASE+"sitemap.xml\n")

    from enhance import enhance
    enhance(projects, shell, tr, pair, write, BASE)
