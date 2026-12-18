(() => {
  const root = new URL("../../", document.currentScript.src);
  const $ = id => document.getElementById(id);
  const t = (pl,en) => document.documentElement.lang === "pl" ? pl : en;
  const projects = [
    ["drivevault","DriveVault"],["sentinel-soc","SENTINEL SOC"],
    ["logiclab","LogicLab"],["collectr","COLLECTR"],
    ["energyroom-3d","EnergyRoom 3D"],["admin-toolbox","Admin Toolbox"]
  ];
  const url = path => new URL(path,root).href;
  const el = (tag, text, cls) => {
    const node=document.createElement(tag);
    if(text !== undefined) node.textContent=text;
    if(cls) node.className=cls;
    return node;
  };
  if(!("HTMLDialogElement" in window)) {
    if($("command-open")) $("command-open").hidden=true;
    return;
  }
  function dialog() {
    const d=el("dialog",undefined,"tool-dialog");
    document.body.append(d);
    return d;
  }
  function button(text, fn, cls) {
    const b=el("button",text,cls);
    b.type="button"; b.addEventListener("click",fn); return b;
  }
  function heading(d,title) {
    const head=el("div",undefined,"dialog-head"), h=el("h2",title);
    h.id=d.id+"-title"; d.setAttribute("aria-labelledby",h.id);
    head.append(h,button(t("Zamknij","Close"),()=>d.close()));
    return head;
  }
  const palette=dialog(); palette.id="command-dialog";
  let paletteTrigger=null;
  function openPalette() {
    if(palette.open) {palette.close(); return;}
    document.querySelectorAll("dialog[open]").forEach(d=>d.close());
    paletteTrigger=document.activeElement;
    palette.replaceChildren(heading(palette,t("Szybka nawigacja","Command palette")));
    const input=el("input");
    input.type="search";
    input.placeholder=t("Szukaj projektu lub polecenia…","Search projects or commands…");
    input.setAttribute("aria-label",input.placeholder);
    const list=el("ul",undefined,"command-list");
    const items=[
      ...projects.map(([id,name])=>({name,href:url("projects/"+id+"/index.html")})),
      ...[["projects","Projekty","Projects"],["stack","Technologie","Tech stack"],
        ["experience","Doświadczenie","Experience"],["credentials","Certyfikaty","Credentials"],
        ["notes","Notatki techniczne","Technical Notes"],["contact","Kontakt","Contact"]]
        .map(([id,pl,en])=>({name:t(pl,en),href:url("index.html#"+id)})),
      {name:t("Zmień motyw","Toggle theme"),action:()=>$("theme").click()},
      {name:t("Zmień język","Switch language"),action:()=>$("language").click()}
    ];
    function render() {
      list.replaceChildren();
      const query=input.value.trim().toLocaleLowerCase();
      for(const item of items.filter(x=>x.name.toLocaleLowerCase().includes(query))) {
        const li=el("li");
        if(item.href) {
          const a=el("a",item.name); a.href=item.href;
          a.addEventListener("click",()=>palette.close()); li.append(a);
        } else li.append(button(item.name,()=>{palette.close();item.action()}));
        list.append(li);
      }
      if(!list.children.length) list.append(el("li",t("Brak wyników","No results")));
    }
    input.addEventListener("input",render);
    palette.replaceChildren(palette.firstChild,input,list);
    palette.onkeydown=navigatePalette;
    render(); palette.showModal(); input.focus();
    function navigatePalette(e) {
      if(!["ArrowDown","ArrowUp","Enter"].includes(e.key)) return;
      const options=[...list.querySelectorAll("a,button")];
      if(!options.length) return;
      const index=options.indexOf(document.activeElement);
      if(e.key==="Enter" && document.activeElement===input) {
        e.preventDefault(); options[0].click(); return;
      }
      if(e.key==="Enter") return;
      e.preventDefault();
      options[index < 0 ? (e.key==="ArrowDown" ? 0 : options.length-1) : (index+(e.key==="ArrowDown"?1:-1)+options.length)%options.length].focus();
    }
  }
  palette.addEventListener("close",()=>{if(paletteTrigger?.isConnected) paletteTrigger.focus()});
  // Replace the dialog on each opening to avoid retaining old keyboard handlers.
  // Keyboard navigation is delegated once to the dialog below.
  $("command-open")?.addEventListener("click",openPalette);
  document.addEventListener("keydown",e=>{
    if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==="k") {e.preventDefault();openPalette()}
  });
  const cards=[...document.querySelectorAll("#grid .card")];
  const preview=dialog(); preview.id="preview-dialog";
  let active=0, previewTrigger=null;
  function showPreview(index) {
    const visible=[...document.querySelectorAll("#grid .card")].filter(c=>!c.hidden && !c.classList.contains("extra-hidden"));
    if(!visible.length) return;
    active=(index+visible.length)%visible.length;
    const card=visible[active], link=card.querySelector(".card-link");
    const img=card.querySelector(".visual img");
    const title=card.querySelector("h3").textContent.replace("↗","").trim();
    const desc=card.querySelector(".card-body p").textContent;
    const content=el("div");
    if(img) {const copy=img.cloneNode();copy.className="preview-image";copy.alt="";content.append(copy)}
    content.append(el("p",desc,"preview-description"));
    const tags=card.querySelector(".card-tags .tags");
    if(tags) content.append(tags.cloneNode(true));
    const actions=el("div",undefined,"dialog-actions");
    actions.append(button(t("← Poprzedni","← Previous"),()=>showPreview(active-1)));
    const full=el("a",t("Strona projektu ↗","Project page ↗"),"primary");
    full.href=link.href;
    actions.append(full,button(t("Następny →","Next →"),()=>showPreview(active+1)));
    preview.replaceChildren(heading(preview,title),content,actions);
    if(!preview.open) preview.showModal();
    else {const title=preview.querySelector("h2");title.tabIndex=-1;title.focus();}
  }
  preview.addEventListener("keydown",e=>{
    if(e.key==="ArrowLeft"||e.key==="ArrowRight") {
      e.preventDefault(); showPreview(active+(e.key==="ArrowRight"?1:-1));
      preview.querySelector("button")?.focus();
    }
  });
  preview.addEventListener("close",()=>previewTrigger?.focus());
  cards.forEach(card=>{
    const b=button(t("Szybki podgląd","Quick preview"),()=>{
      previewTrigger=b;
      const visible=cards.filter(c=>!c.hidden && !c.classList.contains("extra-hidden"));
      showPreview(visible.indexOf(card));
    },"quick-open");
    card.append(b);
  });
  let statusSelect, techSelect, statusLabel, techLabel;
  if(cards.length) {
    const filters=el("div",undefined,"extra-filters");
    function makeSelect(labelText,values) {
      const label=el("label"), caption=el("span",labelText), select=el("select");
      select.append(new Option(t("Wszystkie","All"),"all"));
      for(const [value,name] of values) select.append(new Option(name,value));
      label.append(caption,select);filters.append(label);
      return [select,caption];
    }
    const statuses=new Map(), tech=new Set();
    cards.forEach(c=>{
      const s=c.querySelector(".card-meta [data-en]");
      if(s) statuses.set(s.dataset.en,s.textContent);
      c.querySelectorAll(".card-tags .tags span").forEach(tag=>tech.add(tag.textContent));
    });
    [statusSelect,statusLabel]=makeSelect(t("Status","Status"),statuses);
    [techSelect,techLabel]=makeSelect(t("Technologia","Technology"),[...tech].sort().map(x=>[x,x]));
    $("grid").before(filters);
    function apply() {
      let count=0;
      cards.forEach(card=>{
        const status=card.querySelector(".card-meta [data-en]")?.dataset.en;
        const tags=[...card.querySelectorAll(".card-tags .tags span")].map(x=>x.textContent);
        const hidden=(statusSelect.value!=="all" && statusSelect.value!==status) ||
          (techSelect.value!=="all" && !tags.includes(techSelect.value));
        card.classList.toggle("extra-hidden",hidden);
        if(!hidden && !card.hidden) count++;
      });
      if($("empty")) $("empty").hidden=count>0;
    }
    [statusSelect,techSelect,$("search"),$("category"),$("sort")].forEach(input=>{
      input?.addEventListener(input===$("search")?"input":"change",apply);
    });
    $("language")?.addEventListener("click",()=>queueMicrotask(()=>{
      statusLabel.textContent=t("Status","Status");techLabel.textContent=t("Technologia","Technology");
      for(const select of [statusSelect,techSelect]) select.options[0].textContent=t("Wszystkie","All");
      for(const option of statusSelect.options) {
        if(option.value==="all") continue;
        const node=cards.map(c=>c.querySelector(".card-meta [data-en]")).find(n=>n?.dataset.en===option.value);
        if(node) option.textContent=node.textContent;
      }
      cards.forEach(c=>{const b=c.querySelector(".quick-open");if(b) b.textContent=t("Szybki podgląd","Quick preview")});
      apply();
    }));
    apply();
  }
  const noteFilter=$("note-category");
  noteFilter?.addEventListener("change",()=>{
    document.querySelectorAll(".note-card").forEach(card=>{
      card.hidden=noteFilter.value!=="all" && card.dataset.noteCategory!==noteFilter.value;
    });
  });
})();
