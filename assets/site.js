const menu = document.querySelector(".languages");
function routeLinks() {
  for (const link of menu.querySelectorAll("a")) {
    link.search = location.search;
    link.hash = location.hash;
  }
  for (const link of document.querySelectorAll("nav a")) {
    link.toggleAttribute("data-active", link.pathname === location.pathname && link.hash === location.hash);
  }
}
routeLinks();
window.addEventListener("hashchange", routeLinks);
document.addEventListener("click", e => {
  if (!menu.contains(e.target) || e.target.closest("a")) menu.open = false;
});
document.addEventListener("keydown", e => {
  if (menu.open && e.key === "Escape") {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});
menu.addEventListener("focusout", e => {
  if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
});

const viewer = document.querySelector("dialog");
if (viewer) {
  const picture = viewer.querySelector("img");
  for (const print of document.querySelectorAll(".print")) {
    print.addEventListener("click", () => {
      picture.src = print.querySelector("img").src;
      picture.alt = print.querySelector("img").alt;
      viewer.showModal();
    });
  }
  viewer.addEventListener("click", e => {
    if (e.target === viewer) viewer.close();
  });
}

const search = document.querySelector('input[type="search"]');
if (search) {
  const cards = [...document.querySelectorAll("[data-type]")];
  const filters = [...document.querySelectorAll("[data-filter]")];
  const params = new URLSearchParams(location.search);
  search.value = params.get("q") || "";
  let active = filters.find(f => f.dataset.filter === params.get("type")) || filters[0];
  const normalize = s => s.normalize("NFKC").toLowerCase().replace(/\s/g, "");
  const names = cards.map(card => normalize(card.dataset.name + card.textContent));
  function filter() {
    const query = normalize(search.value);
    const type = active.dataset.filter;
    let count = 0;
    for (const f of filters) f.setAttribute("aria-pressed", String(f === active));
    cards.forEach((card, i) => {
      card.hidden = !(type === "all" || card.dataset.type === type) || !names[i].includes(query);
      if (!card.hidden) count++;
    });
    document.querySelector("#count").textContent = count;
    document.querySelector("#empty").hidden = count !== 0;
    if (query) params.set("q", search.value);
    else params.delete("q");
    if (type !== "all") params.set("type", type);
    else params.delete("type");
    history.replaceState(null, "", location.pathname + (params.size ? "?" + params : ""));
    routeLinks();
  }
  for (const f of filters) f.addEventListener("click", () => { active = f; filter(); });
  search.addEventListener("input", filter);
  filter();

  const status = document.querySelector("#feedback");
  let timer;
  document.querySelector(".cards").addEventListener("click", async e => {
    const button = e.target.closest("[data-copy]");
    if (!button) return;
    const number = button.dataset.copy;
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(number);
      status.textContent = status.dataset.success + "  " + number;
    } catch {
      const selection = getSelection();
      selection.selectAllChildren(button);
      status.textContent = status.dataset.fallback + "  " + number;
    }
    timer = setTimeout(() => { status.textContent = ""; }, 3500);
  });
}
