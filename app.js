
const projects=[
{id:"collectr",name:"COLLECTR",type:"W trakcie rozwoju",enType:"In development",desc:"Projekt platformy do tworzenia i kolekcjonowania fizycznych kart. Zakłada narzędzia do przygotowania kart do druku, unikalne kody oraz cyfrową kolekcję użytkownika.",enDesc:"A platform concept for creating and collecting physical cards, with print preparation, unique codes and a digital collection for each user.",tags:["WEB","PRODUCT DESIGN"],goal:"Połączenie fizycznych kart z prostym systemem ich identyfikacji i kolekcjonowania.",enGoal:"Connecting physical cards with a straightforward identification and collection system.",features:["Projektowanie i przygotowanie kart do druku","Unikalne kody przypisane do kart","Kolekcje użytkowników","Funkcje dla twórców"],enFeatures:["Card design and print preparation","Unique codes assigned to cards","User collections","Creator features"],repo:"collectr"},
{id:"energyroom-3d",name:"EnergyRoom 3D",type:"Projekt własny",enType:"Personal project",desc:"Interaktywny projekt edukacyjny poświęcony energii. Łączy wizualizację 3D z analizą zużycia, kosztów w PLN i szacowanej emisji CO₂.",enDesc:"An interactive educational project about energy. It combines 3D visualization with analysis of consumption, costs in PLN and estimated CO₂ emissions.",tags:["3D","ENERGY","SIMULATION"],goal:"Pokazanie zależności między zużyciem energii, kosztami i wpływem na środowisko w przystępnej formie.",enGoal:"Explaining the relationship between energy use, cost and environmental impact in an accessible way.",features:["Wizualizacja zużycia energii","Koszty wyrażone w PLN/kWh","Szacowanie emisji CO₂","Wskazówki dotyczące efektywności energetycznej"],enFeatures:["Energy consumption visualization","Costs expressed in PLN/kWh","Estimated CO₂ emissions","Energy efficiency insights"],repo:"energyroom3d"},
{id:"logiclab",name:"LogicLab",type:"Projekt własny",enType:"Personal project",desc:"Edytor i symulator układów logicznych. Umożliwia budowanie obwodów z bramek, łączenie sygnałów, uruchamianie symulacji i analizowanie układów cyfrowych.",enDesc:"A digital logic circuit editor and simulator. Build circuits from logic gates, connect signals, run simulations and explore digital systems.",tags:["PYTHON","JAVASCRIPT","SVG"],goal:"Stworzenie interaktywnego narzędzia do projektowania, testowania i poznawania układów cyfrowych.",enGoal:"Building an interactive tool for designing, testing and learning about digital circuits.",features:["Edytor obwodów z bramkami logicznymi","Symulacja sygnałów i przebiegów zegarowych","Przerzutniki D i SR oraz liczniki","Tabele prawdy i narzędzia algebry Boole’a","Import i eksport projektów oraz własne układy IC"],enFeatures:["Circuit editor with logic gates","Signal and clock-cycle simulation","D and SR flip-flops and counters","Truth tables and Boolean algebra tools","Project import/export and custom ICs"],repo:""}
];
const dict={pl:{skip:"Przejdź do treści",navProjects:"Projekty",navAreas:"Obszary",navAbout:"O mnie",navContact:"Kontakt",label:"PORTFOLIO / 2026",title:"Cześć, jestem<br><span>Kuba.</span>",intro:"Tworzę oprogramowanie i rozwijam projekty technologiczne. Najbardziej interesuje mnie praktyczna strona pracy: od pomysłu i projektu, po działające rozwiązanie.",work:"Zobacz projekty ↘",focus:"Na czym teraz pracuję",focusText:"Rozwijam własne aplikacje, poznaję nowe technologie i doskonalę warsztat programistyczny.",projects:"Wybrane projekty",projectsText:"Kilka rzeczy, które zaprojektowałem lub rozwijam. Każdy projekt rozwiązuje inny problem i pozwala mi sprawdzić nowe podejście.",areasTitle:"Obszary, które rozwijam",areasText:"Technologie, z którymi pracuję lub których uczę się w ramach własnych projektów i praktyki.",s1:"Aplikacje, logika, integracje i praca z API.",s2:"Projektowanie mechanik, prototypowanie i 3D.",s3:"Sieci komputerowe, routing, switching i diagnostyka.",s4:"Linux, Windows, serwery i wirtualizacja.",skillMapTitle:"Mapa obszarów",skillMapText:"Wybierz obszar, aby zobaczyć, czym się w nim zajmuję.",navCertifications:"Certyfikaty",certTitle:"Certyfikaty i osiągnięcia",certIntro:"Ukończone kursy Cisco Networking Academy oraz publiczne profile potwierdzające postępy w nauce.",itEssentialsDesc:"Podstawy budowy, konfiguracji i diagnostyki komputerów, systemów operacyjnych oraz bezpieczeństwa IT.",ccnaDesc:"Konfiguracja urządzeń sieciowych, adresacja IPv4 i IPv6, model OSI, routing oraz podstawowe zabezpieczenia sieci.",courseCompletion:"Ukończenie kursu",verifyBadge:"Zweryfikuj odznakę ↗",activityTitle:"Ostatnia aktywność",activityText:"Publiczna aktywność z GitHub. Daty i godziny w strefie Europe/Warsaw.",activityLoading:"Ładowanie aktywności…",aboutTitle:"Technologia najlepiej uczy w praktyce.",about1:"Interesuje mnie tworzenie rzeczy, które da się uruchomić, przetestować i realnie wykorzystać. Dlatego uczę się przez budowanie własnych projektów, eksperymentowanie i poprawianie rozwiązań na podstawie efektów.",about2:"Zwracam uwagę na użyteczność, czytelność interfejsu i porządek w kodzie. Nie zakładam, że pierwsza wersja jest najlepsza. Wolę iteracyjnie dopracowywać produkt i rozumieć decyzje stojące za jego działaniem.",repoText:"Lista publicznych repozytoriów pobierana bezpośrednio z mojego profilu.",loading:"Ładowanie repozytoriów…",contactTitle:"Masz ciekawy temat?",contactText:"Znajdziesz mnie również w innych miejscach.",contactButton:"Przejdź do profilu ↗",top:"NA GÓRĘ ↑",back:"← Wróć do portfolio",project:"PROJEKT",goal:"Cel projektu",features:"Funkcje",tech:"Technologie i obszary",repository:"Otwórz repozytorium ↗"},en:{skip:"Skip to content",navProjects:"Projects",navAreas:"Areas",navAbout:"About",navContact:"Contact",label:"PORTFOLIO / 2026",title:"Hello, I'm<br><span>Kuba.</span>",intro:"I build software and develop technology projects. I'm most interested in the practical side of the work: taking an idea from an initial concept to a working solution.",work:"Explore projects ↘",focus:"Current focus",focusText:"Building personal applications, exploring new technologies and improving my development skills.",projects:"Selected projects",projectsText:"A selection of things I have designed or am developing. Each project explores a different problem and approach.",areasTitle:"Areas I'm exploring",areasText:"Technologies I work with or learn through personal projects and hands-on practice.",s1:"Applications, logic, integrations and APIs.",s2:"Gameplay systems, prototyping and 3D.",s3:"Computer networks, routing, switching and troubleshooting.",s4:"Linux, Windows, servers and virtualization.",skillMapTitle:"Areas map",skillMapText:"Select an area to see what I work on.",navCertifications:"Credentials",certTitle:"Certificates & credentials",certIntro:"Completed Cisco Networking Academy courses and public profiles documenting ongoing learning.",itEssentialsDesc:"Computer hardware, configuration and troubleshooting, operating systems, and IT security fundamentals.",ccnaDesc:"Network device configuration, IPv4 and IPv6 addressing, the OSI model, routing, and basic network security.",courseCompletion:"Course completion",verifyBadge:"Verify badge ↗",activityTitle:"Recent activity",activityText:"Public GitHub activity. Timestamps use the Europe/Warsaw time zone.",activityLoading:"Loading activity…",aboutTitle:"The best way to learn technology is to build.",about1:"I'm interested in making things that can be run, tested and used. I learn by building personal projects, experimenting and improving solutions based on the results.",about2:"I pay attention to usability, interface clarity and clean code. I don't expect the first version to be the best. I prefer to refine a product iteratively and understand the decisions behind it.",repoText:"Public repositories loaded directly from my profile.",loading:"Loading repositories…",contactTitle:"Have something interesting in mind?",contactText:"You can also find me across these platforms.",contactButton:"Visit my profile ↗",top:"BACK TO TOP ↑",back:"← Back to portfolio",project:"PROJECT",goal:"Project goal",features:"Features",tech:"Technologies and areas",repository:"Open repository ↗"}};
let lang=localStorage.getItem("portfolio-language")||"en";const $=id=>document.getElementById(id),t=k=>dict[lang][k]||k;
function applyTheme(){const theme=localStorage.getItem("portfolio-theme")||"dark";document.documentElement.dataset.theme=theme;const light=theme==="light";$("themeToggle").textContent=light?"☾":"☼";$("themeToggle").setAttribute("aria-label",light?"Włącz ciemny motyw":"Włącz jasny motyw");$("themeToggle").title=light?"Włącz ciemny motyw":"Włącz jasny motyw";document.querySelector('meta[name="theme-color"]').content=light?"#f4f5f8":"#090b10"}
function applyLanguage(){document.documentElement.lang=lang;document.querySelectorAll("[data-t]").forEach(el=>{if(dict[lang][el.dataset.t])el.innerHTML=t(el.dataset.t)});$("lang").textContent=lang==="pl"?"EN":"PL";$("lang").setAttribute("aria-label",lang==="pl"?"Zmień język na angielski":"Switch language to Polish");$("menu").setAttribute("aria-label",lang==="pl"?"Otwórz menu":"Open menu")}
function renderProjects(){$("projectGrid").innerHTML=projects.map((p,i)=>'<a class="project" href="?project='+p.id+'"><div class="projecthead"><span class="projectno">0'+(i+1)+' / PROJECT</span><span class="projecttype">'+(lang==="pl"?p.type:p.enType)+'</span></div><h3>'+p.name+'</h3><p>'+(lang==="pl"?p.desc:p.enDesc)+'</p><div class="projectfoot"><div class="tags">'+p.tags.map(x=>'<span class="tag">'+x+'</span>').join("")+'</div><span class="arrow">↗</span></div></a>').join("");document.querySelectorAll(".project").forEach(card=>card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect();card.style.setProperty("--mx",(e.clientX-r.left)+"px");card.style.setProperty("--my",(e.clientY-r.top)+"px")}))}
function renderDetail(id){
const p=projects.find(x=>x.id===id);if(!p){location.replace("./");return}
document.title=p.name+" | Kuba | Portfolio";document.querySelector('meta[name="description"]').content=(lang==="pl"?p.desc:p.enDesc);
const features=lang==="pl"?p.features:p.enFeatures;
const preview=p.id==="collectr"?'<div class="collectr-art"><div class="mini-card"><b>COLLECTR / 001</b><span>01</span><small>LIMITED EDITION</small></div><div class="mini-card"><b>COLLECTR / 002</b><span>02</span><small>COLLECTOR SERIES</small></div><div class="mini-card"><b>COLLECTR / 003</b><span>03</span><small>RARE OBJECT</small></div></div>':p.id==="energyroom-3d"?'<div class="energy-art"><i style="--h:35%"></i><i style="--h:58%"></i><i style="--h:46%"></i><i style="--h:82%"></i><i style="--h:68%"></i><i style="--h:96%"></i><i style="--h:74%"></i></div>':'<div class="logic-art"><svg class="logic-svg" viewBox="0 0 340 150" fill="none" aria-hidden="true"><path d="M20 40H105M20 110H105M190 75H310" stroke="currentColor" stroke-opacity=".5" stroke-width="2"/><rect x="105" y="22" width="85" height="106" rx="9" stroke="#8da2ee" stroke-width="1.5"/><path d="M125 48H160M125 75H160M125 102H160" stroke="#8da2ee" stroke-width="2" stroke-linecap="round"/><circle cx="20" cy="40" r="4" fill="#9dcbb8"/><circle cx="20" cy="110" r="4" fill="#9dcbb8"/><circle cx="310" cy="75" r="4" fill="#9dcbb8"/><text x="147" y="14" text-anchor="middle" fill="currentColor" font-size="9" opacity=".65">LOGIC GATE</text><text x="147" y="143" text-anchor="middle" fill="currentColor" font-size="8" opacity=".55">SIMULATION</text></svg></div>';
$("home").classList.add("hidden");$("detail").classList.remove("hidden");
$("detail").innerHTML='<section class="wrap detail"><a class="back" href="./">'+t("back")+'</a><div class="detail-hero"><div class="detail-copy"><div class="detail-kicker">'+t("project")+' / '+p.id.toUpperCase()+'</div><h1>'+p.name+'</h1><p class="detaillead">'+(lang==="pl"?p.desc:p.enDesc)+'</p><div class="detail-tags">'+p.tags.map(x=>'<span class="tag">'+x+'</span>').join("")+'</div><div class="detail-actions">'+(p.repo?'<a class="button solid" href="https://github.com/J3KUB1/'+p.repo+'" target="_blank" rel="noopener noreferrer">'+t("repository")+'</a>':'<span class="button">'+(lang==="pl"?"Projekt własny":"Personal project")+'</span>')+'</div></div><div class="project-visual"><div class="visual-frame"><div class="visual-top"><i></i><i></i><i></i></div><div class="visual-title">'+p.name.toUpperCase()+' / PREVIEW</div>'+preview+'</div></div></div><div class="detail-content"><article class="detail-panel"><div class="eyebrow">01 / OVERVIEW</div><h2>'+t("goal")+'</h2><p>'+(lang==="pl"?p.goal:p.enGoal)+'</p><ul class="feature-list">'+features.map(x=>'<li>'+x+'</li>').join("")+'</ul></article><aside class="detail-side"><section class="detail-panel"><h3>'+t("tech")+'</h3><div class="tags">'+p.tags.map(x=>'<span class="tag">'+x+'</span>').join("")+'</div></section><section class="detail-panel"><h3>'+(lang==="pl"?"Informacje":"Details")+'</h3><div class="detail-stat"><span>'+(lang==="pl"?"Status":"Status")+'</span><strong>'+(lang==="pl"?p.type:p.enType)+'</strong></div><div class="detail-stat"><span>'+(lang==="pl"?"Kategoria":"Category")+'</span><strong>'+(p.id==="collectr"?"Web":p.id==="energyroom-3d"?"3D / Energy":"Software")+'</strong></div></section></aside></div><section class="detail-extra"><div class="detail-extra-head"><div class="eyebrow">02 / PROJECT BREAKDOWN</div><h2>'+ (lang==="pl"?"Jak działa projekt":"How the project works") +'</h2><p>'+ (lang==="pl"?"Najważniejsze elementy rozwiązania i sposób, w jaki łączą się w całość.":"The key parts of the solution and how they fit together.") +'</p></div><div class="detail-flow">'+(p.id==="collectr"?'<article class="flow-card"><span>01</span><h3>'+ (lang==="pl"?"Tworzenie":"Creation") +'</h3><p>'+ (lang==="pl"?"Przygotowanie projektu fizycznej karty i materiałów do druku.":"Preparing a physical card design and print-ready materials.") +'</p></article><article class="flow-card"><span>02</span><h3>'+ (lang==="pl"?"Identyfikacja":"Identification") +'</h3><p>'+ (lang==="pl"?"Przypisanie unikalnego kodu, który pozwala rozpoznać kartę.":"Assigning a unique code that identifies the card.") +'</p></article><article class="flow-card"><span>03</span><h3>'+ (lang==="pl"?"Kolekcja":"Collection") +'</h3><p>'+ (lang==="pl"?"Powiązanie fizycznego egzemplarza z cyfrową kolekcją użytkownika.":"Connecting the physical item with a user’s digital collection.") +'</p></article>':p.id==="energyroom-3d"?'<article class="flow-card"><span>01</span><h3>'+ (lang==="pl"?"Dane":"Inputs") +'</h3><p>'+ (lang==="pl"?"Wprowadzenie lub wybór parametrów związanych ze zużyciem energii.":"Entering or selecting parameters related to energy consumption.") +'</p></article><article class="flow-card"><span>02</span><h3>'+ (lang==="pl"?"Analiza":"Analysis") +'</h3><p>'+ (lang==="pl"?"Przeliczenie zużycia na koszty i szacowaną emisję CO₂.":"Translating consumption into costs and estimated CO₂ emissions.") +'</p></article><article class="flow-card"><span>03</span><h3>'+ (lang==="pl"?"Wizualizacja":"Visualization") +'</h3><p>'+ (lang==="pl"?"Przedstawienie wyników w interaktywnej formie 3D.":"Presenting the results through an interactive 3D experience.") +'</p></article>':'<article class="flow-card"><span>01</span><h3>'+ (lang==="pl"?"Budowanie":"Building") +'</h3><p>'+ (lang==="pl"?"Umieszczanie bramek i elementów logicznych na obszarze roboczym.":"Placing logic gates and components on the workspace.") +'</p></article><article class="flow-card"><span>02</span><h3>'+ (lang==="pl"?"Łączenie":"Connecting") +'</h3><p>'+ (lang==="pl"?"Tworzenie połączeń sygnałowych pomiędzy elementami układu.":"Creating signal connections between circuit components.") +'</p></article><article class="flow-card"><span>03</span><h3>'+ (lang==="pl"?"Symulacja":"Simulation") +'</h3><p>'+ (lang==="pl"?"Uruchamianie układu i analizowanie jego zachowania oraz sygnałów.":"Running the circuit and examining its behaviour and signals.") +'</p></article>')+'</div></section></section>';
initStagger($("detail"));
}
async function loadRepos(){const box=$("repos");box.setAttribute("aria-busy","true");try{const res=await fetch("https://api.github.com/users/J3KUB1/repos?per_page=100&sort=updated");if(!res.ok)throw Error("GitHub API unavailable");const priority=["collectr","energyroom3d","logiclab"];const repos=(await res.json()).filter(r=>!r.fork&&!r.archived).sort((a,b)=>{const ai=priority.indexOf(a.name.toLowerCase()),bi=priority.indexOf(b.name.toLowerCase());return (ai<0?99:ai)-(bi<0?99:bi)||new Date(b.updated_at)-new Date(a.updated_at)}).slice(0,6);box.replaceChildren();if(!repos.length){const p=document.createElement("p");p.className="error";p.textContent=lang==="pl"?"Brak publicznych repozytoriów do wyświetlenia.":"No public repositories to display.";box.append(p)}for(const repo of repos){const card=document.createElement("article");card.className="repo";const info=document.createElement("div"),name=document.createElement("strong"),meta=document.createElement("small"),link=document.createElement("a");name.textContent=repo.name;meta.textContent=[repo.description,repo.language,repo.stargazers_count?"★ "+repo.stargazers_count:""].filter(Boolean).join(" · ")||"Public repository";link.href=repo.html_url;link.target="_blank";link.rel="noopener noreferrer";link.textContent="↗";link.setAttribute("aria-label",(lang==="pl"?"Otwórz repozytorium ":"Open repository ")+repo.name);info.append(name,meta);card.append(info,link);box.append(card)} }catch(e){const p=document.createElement("p");p.className="error";p.textContent=lang==="pl"?"Nie udało się pobrać repozytoriów. Sprawdź profil GitHub.":"Could not load repositories. Visit the GitHub profile.";const link=document.createElement("a");link.href="https://github.com/J3KUB1";link.textContent=" GitHub ↗";p.append(link);box.replaceChildren(p)}finally{box.setAttribute("aria-busy","false")}}

const skillDetails={
 pl:{
  software:{name:"Software development",description:"Projektowanie i rozwijanie aplikacji, logiki działania oraz interfejsów. Pracuję iteracyjnie, od koncepcji do testowalnego rozwiązania.",tags:["APPLICATIONS","LOGIC","UI"]},
  gamedev:{name:"Game development",description:"Projektowanie mechanik, prototypowanie rozgrywki i praca z elementami 3D.",tags:["GAME DESIGN","PROTOTYPING","3D"]},
  networking:{name:"Networking",description:"Konfiguracja i diagnostyka sieci komputerowych, routing, switching oraz praca z urządzeniami sieciowymi.",tags:["TCP/IP","ROUTING","SWITCHING"]},
  systems:{name:"Systems",description:"Praca z systemami Linux i Windows, usługami serwerowymi, wirtualizacją i administracją środowisk.",tags:["LINUX","WINDOWS","SERVERS"]},
  api:{name:"APIs & integrations",description:"Łączenie aplikacji z usługami zewnętrznymi, pobieranie danych i projektowanie przepływu informacji.",tags:["REST API","INTEGRATIONS","DATA"]},
  "3d":{name:"3D & prototyping",description:"Budowanie wizualnych prototypów, prezentowanie danych i eksperymentowanie z interaktywnymi scenami.",tags:["3D","VISUALIZATION","PROTOTYPES"]}
 },
 en:{
  software:{name:"Software development",description:"Designing and developing applications, application logic and interfaces. I work iteratively, from concept to a testable solution.",tags:["APPLICATIONS","LOGIC","UI"]},
  gamedev:{name:"Game development",description:"Designing gameplay mechanics, prototyping gameplay and working with 3D elements.",tags:["GAME DESIGN","PROTOTYPING","3D"]},
  networking:{name:"Networking",description:"Configuring and troubleshooting computer networks, routing, switching and network equipment.",tags:["TCP/IP","ROUTING","SWITCHING"]},
  systems:{name:"Systems",description:"Working with Linux and Windows, server services, virtualization and system administration.",tags:["LINUX","WINDOWS","SERVERS"]},
  api:{name:"APIs & integrations",description:"Connecting applications to external services, retrieving data and designing information flows.",tags:["REST API","INTEGRATIONS","DATA"]},
  "3d":{name:"3D & prototyping",description:"Building visual prototypes, presenting data and experimenting with interactive scenes.",tags:["3D","VISUALIZATION","PROTOTYPES"]}
 }
};
function renderSkillMap(id="software"){
 const item=skillDetails[lang][id]||skillDetails[lang].software;
 document.querySelectorAll(".skill-node").forEach(btn=>{const active=btn.dataset.skill===id;btn.classList.toggle("active",active);btn.setAttribute("aria-pressed",String(active))});
 $("skillMapIndex").textContent=String(["software","gamedev","networking","systems","api","3d"].indexOf(id)+1).padStart(2,"0")+" / "+(lang==="pl"?"OBSZAR":"AREA");
 $("skillMapName").textContent=item.name;$("skillMapDescription").textContent=item.description;
 const tags=$("skillMapTags");tags.replaceChildren();item.tags.forEach(tag=>{const el=document.createElement("span");el.textContent=tag;tags.append(el)});
}
function initSkillMap(){const map=$("skillMap");if(!map||map.dataset.ready)return;map.dataset.ready="true";map.addEventListener("click",e=>{const btn=e.target.closest("[data-skill]");if(btn)renderSkillMap(btn.dataset.skill)});renderSkillMap()}
async function loadGithubActivity(){
 const box=$("githubActivity");if(!box)return;box.setAttribute("aria-busy","true");
 try{
  const response=await fetch("https://api.github.com/users/J3KUB1/events/public?per_page=30");
  if(!response.ok)throw Error("GitHub Events API unavailable");
  const events=await response.json();
  const labels={PushEvent:["PUSH","Wypchnął zmiany","Pushed changes"],CreateEvent:["CREATE","Utworzył","Created"],PullRequestEvent:["PULL REQUEST","Zaktualizował pull request","Updated pull request"],IssuesEvent:["ISSUE","Zaktualizował issue","Updated issue"],ReleaseEvent:["RELEASE","Opublikował wydanie","Published a release"],WatchEvent:["STAR","Dodał gwiazdkę","Starred"],ForkEvent:["FORK","Utworzył fork","Created a fork"]};
  const items=events.filter(e=>labels[e.type]).slice(0,6);box.replaceChildren();
  if(!items.length){const p=document.createElement("p");p.className="error";p.textContent=lang==="pl"?"Brak dostępnych publicznych zdarzeń.":"No public events available.";box.append(p);return}
  items.forEach(event=>{
   const card=document.createElement("article");card.className="activity-item";
   const kind=document.createElement("span");kind.className="activity-kind";kind.textContent=labels[event.type][0];
   const main=document.createElement("div");main.className="activity-main";
   const title=document.createElement("strong"),meta=document.createElement("small");
   const repo=(event.repo&&event.repo.name)||"GitHub";
   let detail=labels[event.type][lang==="pl"?1:2];
   if(event.type==="PushEvent"){const commits=event.payload&&event.payload.commits||[];detail=commits.length?"Commit: "+(commits[0].message||"").split("\n")[0]:detail}
   else if(event.type==="CreateEvent")detail+=(event.payload&&event.payload.ref_type?" "+event.payload.ref_type:"");
   else if(event.type==="PullRequestEvent"||event.type==="IssuesEvent"){const obj=event.payload&&(event.payload.pull_request||event.payload.issue);if(obj&&obj.title)detail+=": "+obj.title}
   title.textContent=detail;meta.textContent=repo;
   const date=new Date(event.created_at);
   const dateText=new Intl.DateTimeFormat(lang==="pl"?"pl-PL":"en-GB",{day:"2-digit",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23",timeZone:"Europe/Warsaw",timeZoneName:"short"}).format(date);
   const time=document.createElement("time");time.className="activity-date";time.dateTime=event.created_at;time.textContent=dateText;time.title=lang==="pl"?"Czas lokalny: Europe/Warsaw":"Local time: Europe/Warsaw";
   const repoLink=document.createElement("a");repoLink.href="https://github.com/"+repo;repoLink.target="_blank";repoLink.rel="noopener noreferrer";repoLink.append(kind);
   main.append(title,meta);card.append(repoLink,main,time);box.append(card);
  });
 }catch(error){const p=document.createElement("p");p.className="error";p.textContent=lang==="pl"?"Nie udało się pobrać aktywności.":"Could not load GitHub activity.";const a=document.createElement("a");a.href="https://github.com/J3KUB1?tab=activity";a.textContent=" GitHub ↗";p.append(a);box.replaceChildren(p)}
 finally{box.setAttribute("aria-busy","false")}
}
function initReveal(){const items=document.querySelectorAll(".reveal");if(!("IntersectionObserver"in window)||matchMedia("(prefers-reduced-motion: reduce)").matches){items.forEach(x=>x.classList.add("visible"));return}const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target)}}),{threshold:.12});items.forEach(x=>io.observe(x))}
function initStagger(root=document){const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduce||!("IntersectionObserver"in window)){root.querySelectorAll(".motion-item").forEach(x=>x.classList.add("motion-visible"));return}const targets=root.querySelectorAll(".project,.skill,.repo,.social-link,.detail-panel,.flow-card,.sectionhead");const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("motion-visible");observer.unobserve(entry.target)}}),{threshold:.1});targets.forEach((el,i)=>{if(el.dataset.motionReady)return;el.dataset.motionReady="true";el.style.transitionDelay=(i%4)*65+"ms";el.classList.add("motion-item");observer.observe(el)})}
$("themeToggle").addEventListener("click",()=>{localStorage.setItem("portfolio-theme",document.documentElement.dataset.theme==="dark"?"light":"dark");applyTheme()});$("lang").addEventListener("click",()=>{lang=lang==="pl"?"en":"pl";localStorage.setItem("portfolio-language",lang);applyLanguage();renderProjects();const id=new URLSearchParams(location.search).get("project");if(id)renderDetail(id);else{renderSkillMap(document.querySelector(".skill-node.active")?.dataset.skill||"software");loadGithubActivity()}});$("menu").addEventListener("click",()=>{const open=$("navlinks").classList.toggle("open");$("menu").setAttribute("aria-expanded",String(open))});$("navlinks").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{$("navlinks").classList.remove("open");$("menu").setAttribute("aria-expanded","false")}));$("year").textContent=new Date().getFullYear();applyTheme();applyLanguage();initSkillMap();const id=new URLSearchParams(location.search).get("project");if(id)renderDetail(id);else{renderProjects();loadRepos();loadGithubActivity();initReveal();initStagger($("home"))}

/* Scroll, pointer and staggered motion */
(()=>{
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const progress=document.createElement("div");progress.id="scrollProgress";document.body.appendChild(progress);
 const glow=document.createElement("div");glow.className="pointer-glow";document.body.appendChild(glow);
 let ticking=false;
 const updateScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+"%";ticking=false};
 addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(updateScroll);ticking=true}},{passive:true});updateScroll();
 if(!reduce&&matchMedia("(hover:hover) and (pointer:fine)").matches){
  let x=innerWidth/2,y=innerHeight/2,cx=x,cy=y;
  addEventListener("pointermove",e=>{x=e.clientX;y=e.clientY},{passive:true});
  const follow=()=>{cx+=(x-cx)*.12;cy+=(y-cy)*.12;glow.style.transform="translate3d("+(cx-220)+"px,"+(cy-220)+"px,0)";requestAnimationFrame(follow)};follow();
  document.querySelectorAll(".project").forEach(card=>{
   card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;card.style.transform="translateY(-5px) perspective(850px) rotateX("+(-py*3)+"deg) rotateY("+(px*3)+"deg)"});
   card.addEventListener("pointerleave",()=>{card.style.transform=""});
  });
 }
 if(!reduce&&"IntersectionObserver"in window){initStagger(document)}
})();


/* Ambient background motion */
(()=>{if(document.querySelector(".ambient-motion"))return;
 const layer=document.createElement("div");layer.className="ambient-motion";layer.setAttribute("aria-hidden","true");
 layer.innerHTML='<div class="volumetric-light"></div><canvas class="ambient-field"></canvas><div class="ambient-blob one"></div><div class="ambient-blob two"></div><div class="ambient-blob three"></div><div class="ambient-orbit"><i></i></div>';
 if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!matchMedia("(max-width: 800px), (pointer: coarse)").matches){
  for(let i=0;i<16;i++){const p=document.createElement("i");p.className="ambient-particle";p.style.left=(5+Math.random()*90)+"%";p.style.top=(35+Math.random()*65)+"%";p.style.setProperty("--duration",(14+Math.random()*18)+"s");p.style.setProperty("--delay",(-Math.random()*24)+"s");layer.appendChild(p)}
 }
 document.body.prepend(layer);
})();


/* Pointer-aware microinteractions */
(()=>{const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
 if(reduce)return;
 const spotlight=".project,.social-link,.repo,.skill,.detail-panel,.flow-card";
 document.addEventListener("pointermove",e=>{
  if(!fine)return;
  const el=e.target.closest(spotlight);if(!el)return;
  const r=el.getBoundingClientRect();el.style.setProperty("--spot-x",(e.clientX-r.left)+"px");el.style.setProperty("--spot-y",(e.clientY-r.top)+"px");
 },{passive:true});
 document.addEventListener("pointermove",e=>{
  if(!fine)return;const b=e.target.closest(".button");if(!b)return;
  const r=b.getBoundingClientRect(),dx=(e.clientX-(r.left+r.width/2))/r.width,dy=(e.clientY-(r.top+r.height/2))/r.height;
  b.style.setProperty("--mag-x",(dx*4)+"px");b.style.setProperty("--mag-y",(dy*3)+"px");
 },{passive:true});
 document.addEventListener("pointerout",e=>{
  const b=e.target.closest(".button");if(b&&!b.contains(e.relatedTarget)){b.style.setProperty("--mag-x","0px");b.style.setProperty("--mag-y","0px")}
 });
 document.addEventListener("click",e=>{
  const b=e.target.closest(".button");if(!b)return;
  const r=b.getBoundingClientRect(),dot=document.createElement("i");dot.className="interaction-ripple";dot.style.left=(e.clientX-r.left)+"px";dot.style.top=(e.clientY-r.top)+"px";b.appendChild(dot);setTimeout(()=>dot.remove(),600);
 });
 document.addEventListener("pointermove",e=>{
  if(!fine)return;const frame=e.target.closest(".visual-frame");if(!frame)return;
  const r=frame.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  frame.style.transform="rotateX("+(-y*2.5)+"deg) rotateY("+(x*3)+"deg)";
 },{passive:true});
 document.addEventListener("pointerout",e=>{const frame=e.target.closest(".visual-frame");if(frame&&!frame.contains(e.relatedTarget))frame.style.transform=""});
})();




/* Neural network, digital rain, reactive grid and parallax */
(()=>{
 const layer=document.querySelector(".ambient-motion"),canvas=layer&&layer.querySelector(".ambient-field");
 if(!layer||!canvas)return;
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,ctx=canvas.getContext("2d",{alpha:true});
 if(!ctx)return;
 // Skip the continuously animated canvas on phones and touch-first devices.
 if(matchMedia("(max-width: 800px), (pointer: coarse)").matches){canvas.style.display="none";return;}
 let w=0,h=0,dpr=1,nodes=[],drops=[],raf=0,last=0;
 let pointer={x:innerWidth*.5,y:innerHeight*.35,tx:innerWidth*.5,ty:innerHeight*.35};
 const chars="01アイウエオ<>/{}[]";
 function resize(){
  dpr=Math.min(devicePixelRatio||1,1.35);w=innerWidth;h=innerHeight;
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  const count=Math.min(58,Math.max(22,Math.round(w/25)));
  nodes=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.16,vy:(Math.random()-.5)*.16,r:.7+Math.random()*1.1}));
  drops=Array.from({length:Math.max(7,Math.floor(w/95))},()=>({x:Math.random()*w,y:Math.random()*h,speed:.25+Math.random()*.55,step:16+Math.random()*12}));
 }
 function draw(t){
  raf=0;if(document.hidden)return;
  if(t-last<32){raf=requestAnimationFrame(draw);return}last=t;
  ctx.clearRect(0,0,w,h);
  const px=pointer.x,py=pointer.y,gap=84,ox=(px-w/2)*-.012,oy=(py-h/2)*-.012;
  // Cursor-reactive technical grid
  ctx.lineWidth=.55;
  for(let x=((ox%gap)+gap)%gap;x<w;x+=gap)for(let y=((oy%gap)+gap)%gap;y<h;y+=gap){
   const dist=Math.hypot(x-px,y-py),a=Math.max(.018,.105-dist/8500);
   ctx.fillStyle="rgba(151,177,255,"+a+")";ctx.fillRect(x,y,1.2,1.2);
  }
  // Neural network
  nodes.forEach(p=>{p.x+=p.vx+(px-p.x)*.000018;p.y+=p.vy+(py-p.y)*.000018;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1});
  for(let i=0;i<nodes.length;i++){
   const a=nodes[i];
   for(let j=i+1;j<nodes.length;j++){const b=nodes[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<145){ctx.strokeStyle="rgba(139,165,255,"+((1-d/145)*.16)+")";ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
   const near=Math.max(0,1-Math.hypot(a.x-px,a.y-py)/180);ctx.beginPath();ctx.arc(a.x,a.y,a.r+near*1.2,0,Math.PI*2);ctx.fillStyle="rgba(181,199,255,"+(.3+near*.5)+")";ctx.fill();
  }
  // Low-contrast digital rain
  ctx.font="10px ui-monospace,monospace";
  drops.forEach(d=>{ctx.fillStyle="rgba(143,169,255,.13)";ctx.fillText(chars[Math.floor(Math.random()*chars.length)],d.x,d.y);d.y+=d.speed*d.step;if(d.y>h+30){d.y=-Math.random()*h*.25;d.x=Math.random()*w}});
  pointer.x+=(pointer.tx-pointer.x)*.055;pointer.y+=(pointer.ty-pointer.y)*.055;
  const volume=layer.querySelector(".volumetric-light");
  if(volume){volume.style.setProperty("--volume-x",((pointer.x/w)-.5)*12+"px");volume.style.setProperty("--volume-y",((pointer.y/h)-.5)*10+"px")}
  raf=requestAnimationFrame(draw);
 }
 addEventListener("pointermove",e=>{pointer.tx=e.clientX;pointer.ty=e.clientY},{passive:true});
 addEventListener("resize",resize,{passive:true});
 document.addEventListener("visibilitychange",()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!reduce&&!raf)raf=requestAnimationFrame(draw)});
 resize();if(!reduce)raf=requestAnimationFrame(draw);
 // Occasional, restrained glitch on the hero accent word
 const word=document.querySelector(".hero h1 span");
 if(word){word.dataset.glitch=word.textContent.trim();if(!reduce){const trigger=()=>{word.classList.add("glitch-active");setTimeout(()=>word.classList.remove("glitch-active"),260)};word.addEventListener("pointerenter",trigger);const schedule=()=>{setTimeout(()=>{if(!document.hidden)trigger();schedule()},9000+Math.random()*7000)};schedule()}}
})();


/* Cursor distortion, depth field, magnetic particles, displacement and bloom */
(()=> {
 const layer=document.querySelector(".ambient-motion");
 if(!layer)return;
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
 const orbA=document.createElement("i"),orbB=document.createElement("i"),band=document.createElement("i");
 orbA.className="depth-orb orb-a";orbB.className="depth-orb orb-b";band.className="displacement-band";
 layer.append(orbA,orbB,band);
 if(reduce)return;
 let tx=innerWidth*.5,ty=innerHeight*.4,x=tx,y=ty,scrollY0=scrollY,lastGlitch=0;
 const particles=[...layer.querySelectorAll(".ambient-particle")];
 const move=e=>{tx=e.clientX;ty=e.clientY};
 if(fine)addEventListener("pointermove",move,{passive:true});
 let frame=0;
 const animate=()=>{
  frame=requestAnimationFrame(animate);
  x+=(tx-x)*.075;y+=(ty-y)*.075;
  const nx=x/innerWidth-.5,ny=y/innerHeight-.5;
  layer.style.setProperty("--depth-x",(nx*18).toFixed(2)+"px");
  layer.style.setProperty("--depth-y",(ny*14).toFixed(2)+"px");
  orbA.style.transform="translate3d("+(-nx*34)+"px,"+(-ny*28)+"px,"+(Math.abs(nx)*18)+"px) rotate("+ (nx*8)+"deg)";
  orbB.style.transform="translate3d("+(nx*22)+"px,"+(ny*20)+"px,"+(Math.abs(ny)*12)+"px)";
  const sy=scrollY;
  if(Math.abs(sy-scrollY0)>1){layer.style.setProperty("--scroll-depth",Math.min(24,sy*.018)+"px");scrollY0=sy}
 };
 if(fine)animate();
 // Magnetic particle field: particles drift toward the pointer inside a soft radius.
 particles.forEach((p,i)=>{
  const baseX=parseFloat(p.style.left)||50,baseY=parseFloat(p.style.top)||50;
  p.dataset.baseX=baseX;p.dataset.baseY=baseY;p.dataset.phase=i*.7;
 });
 let magnetFrame=0;
 const magnet=()=>{
  magnetFrame=requestAnimationFrame(magnet);
  if(!fine||document.hidden)return;
  particles.forEach(p=>{
   const bx=innerWidth*(Number(p.dataset.baseX)/100),by=innerHeight*(Number(p.dataset.baseY)/100);
   const dx=x-bx,dy=y-by,d=Math.hypot(dx,dy),force=Math.max(0,1-d/230);
   const sign=(Number(p.dataset.phase)%2?1:-1);
   p.style.translate=(dx/(d||1)*force*sign*22).toFixed(1)+"px "+(dy/(d||1)*force*sign*22).toFixed(1)+"px";
  });
 };
 if(fine)magnet();
 // Brief digital displacement flashes, intentionally infrequent.
 const glitch=()=>{
  if(document.hidden)return;
  const top=Math.random()*Math.max(1,innerHeight);
  band.style.top=top+"px";
  layer.classList.remove("displacing");void layer.offsetWidth;layer.classList.add("displacing");
  setTimeout(()=>layer.classList.remove("displacing"),450);
  setTimeout(glitch,12000+Math.random()*11000);
 };
 setTimeout(glitch,7000);
 document.addEventListener("visibilitychange",()=>{
  if(document.hidden){cancelAnimationFrame(frame);cancelAnimationFrame(magnetFrame)}
  else if(fine){animate();magnet()}
 });
})();
