(() => {
  const $ = id => document.getElementById(id);
  const legacy = new URLSearchParams(location.search).get("project");
  if (legacy && ["collectr","energyroom-3d","logiclab","drivevault","sentinel-soc","admin-toolbox"].includes(legacy)) {
    location.replace("projects/" + legacy + "/"); return;
  }
  const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  let language = read("portfolio-language") === "pl" ? "pl" : "en";
  let theme = read("portfolio-theme") === "light" ? "light" : "dark";
  function localize() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-pl][data-en]").forEach(el => { el.textContent = el.dataset[language]; });
    $("language").textContent = language === "pl" ? "EN" : "PL";
    $("language").setAttribute("aria-label", language === "pl" ? "Switch to English" : "Zmień język na polski");
    $("theme").setAttribute("aria-label", language === "pl" ? "Zmień motyw" : "Toggle theme");
    if ($("copy")) $("copy").textContent = language === "pl" ? "Kopiuj link" : "Copy link";
  }
  function applyTheme() {
    document.documentElement.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === "light" ? "#e7f7ed" : "#080f0d";
    $("theme").textContent = theme === "dark" ? "☼" : "☾";
  }
  $("language").onclick = () => { language = language === "pl" ? "en" : "pl"; save("portfolio-language", language); localize(); };
  $("theme").onclick = () => { theme = theme === "dark" ? "light" : "dark"; save("portfolio-theme", theme); applyTheme(); };
  const closeMenu = () => { $("navlinks").classList.remove("open"); $("menu").setAttribute("aria-expanded", "false"); };
  $("menu").onclick = () => { const open = $("navlinks").classList.toggle("open"); $("menu").setAttribute("aria-expanded", String(open)); };
  $("navlinks").addEventListener("click", closeMenu);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  if ($("grid")) {
    const cards = [...$("grid").children];
    function filter() {
      const query = $("search").value.trim().toLowerCase();
      const category = $("category").value;
      const order = $("sort").value;
      const sorted = [...cards].sort((a,b) => order === "featured" ? cards.indexOf(a)-cards.indexOf(b) : (order === "az" ? 1 : -1)*a.dataset.name.localeCompare(b.dataset.name));
      let count = 0;
      sorted.forEach(card => {
        const match = card.textContent.toLowerCase().includes(query) && (category === "All" || card.dataset.category.split("|").includes(category));
        card.hidden = !match; if (match) count++; $("grid").append(card);
      });
      $("empty").hidden = count > 0;
    }
    $("search").addEventListener("input", filter);
    $("category").addEventListener("change", filter);
    $("sort").addEventListener("change", filter);
    $("language").addEventListener("click", filter);
    const load = async () => {
      try {
        const response = await fetch("https://api.github.com/users/J3KUB1/repos?per_page=100&sort=updated");
        if (!response.ok) return;
        const repos = (await response.json()).filter(r => !r.fork && !r.archived && !r.private).slice(0,6);
        const list = document.createElement("ul");
        repos.forEach(repo => { const li=document.createElement("li"), a=document.createElement("a"); a.href=repo.html_url; a.textContent=repo.name+" ↗"; li.append(a); list.append(li); });
        $("repos").replaceChildren(list);
        const events = await fetch("https://api.github.com/users/J3KUB1/events/public?per_page=5");
        if (events.ok) {
          const activity = document.createElement("ul");
          (await events.json()).forEach(event => {
            const item = document.createElement("li");
            item.textContent = event.type + " · " + event.repo.name + " · " + new Date(event.created_at).toLocaleDateString(language);
            activity.append(item);
          });
          $("activity").after(activity);
        }
      } catch {}
    };
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => { if(entries.some(e=>e.isIntersecting)){observer.disconnect();load();} });
      observer.observe($("repos"));
    } else load();
  }
  if ($("copy")) $("copy").onclick = async () => {
    try { await navigator.clipboard.writeText(location.href); $("copy-status").textContent = language === "pl" ? "Skopiowano" : "Copied"; }
    catch { $("copy-status").textContent = language === "pl" ? "Nie udało się skopiować linku." : "Could not copy link."; }
  };
  $("year").textContent = new Date().getFullYear();
  applyTheme(); localize();
})();
