import { mkdirSync, writeFileSync } from "node:fs";
import { languages, words, translate } from "./words.mjs";
import { sites, groupList } from "./catalog.mjs";

const root = new URL("../", import.meta.url);
const paths = {
  home: "M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",
  sites: "M6 18a5 5 0 1 1 1-9.9A6.5 6.5 0 0 1 19.5 10a4 4 0 1 1-.5 8Z",
  groups: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM17 4a4 4 0 0 1 0 7.5m1 4a4 4 0 0 1 4 4V21",
  heart: "M12 21 4 13C-2 7 5 0 10 5l2 2 2-2c5-5 12 2 6 8Z",
  globe:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z",
  down:"m6 9 6 6 6-6", right:"m9 6 6 6-6 6", close:"M5 5l14 14M5 19 19 5",
  image:"M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 4 4 4-6 5 6M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z",
  star:"m12 2 3.1 6.4 7 1-5 4.9 1.2 7L12 18l-6.3 3.3 1.2-7-5-4.9 7-1Z",
  map:"m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16",
  pin:"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0ZM15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z",
  book:"M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  copy:"M10 9h9a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2ZM4 15H3V5a2 2 0 0 1 2-2h10v1",
  search:"M17 17l5 5m-3-11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  fly:"m2 11 20-8-7 18-4-7-9-3Zm9 3L22 3",
  compass:"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-5-5-7 3-3 7 7-3Z",
};
const icon = name => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`;
const stars = '<i class="spark"></i><i class="spark"></i><i class="spark"></i><i class="spark"></i>';
const route = (page, code) => "/" + [page === "home" ? "" : page, code].filter(Boolean).map(x => x + "/").join("");
const esc = str => str.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const output = (url, html) => {
  const folder = new URL(url.slice(1), root);
  mkdirSync(folder, {recursive:true});
  writeFileSync(new URL("index.html", folder), html + "\n");
};

function landing(w, path) {
  const art = ["cloud-portrait", "sketchbook", "studio"];
  return `<section class="hero">
    <div class="wrap scene">
      <div class="message">
        <div class="welcome"><i></i>${w.welcome}<i></i></div>
        <h1>Cloudsdale</h1>
        <h2>${w.hello}</h2>
        <p>${w.intro.replace("Bluie。", "Bluie。<br>")}</p>
        <div class="actions">
          <a class="primary" href="${path("sites")}">${icon("compass")}${w.sites}</a>
          <a href="${path("groups")}">${icon("groups")}${w.groups}</a>
        </div>
      </div>
      <div class="portrait">${stars}<img src="/assets/skyblue.webp" fetchpriority="high" alt="Skyblue Mornbreeze" width="900" height="852"></div>
    </div>
  </section>
  <section class="album wrap">
    <div class="section-title"><h2>${icon("image")}${w.album}</h2>
    <a class="more" href="https://gallery.hachile.org/">${w.gallery}${icon("right")}</a></div>
    <div class="prints">
      ${art.map((src,i) => `<button class="print" type="button" aria-haspopup="dialog">
        <img src="/assets/${src}.webp" alt="${w["art"+i]}"><span>${w["art"+i]}</span></button>`).join("\n      ")}
    </div>
    <dialog aria-label="${w.album}"><form method="dialog"><button aria-label="${w.close}">${icon("close")}</button></form><img alt=""></dialog>
  </section>
  <section class="friends wrap" id="friends">
    <div><h2>${icon("heart")}${w.friends}</h2>
    <p>${w.bio}</p>
    <div class="social"><a href="https://t.me/skybluepega">Telegram</a><a href="https://discord.gg/R6hDRQgZ">Discord</a><a href="https://fimtale.net/u/PegasusBluie">Fimtale</a></div></div>
    <div class="friend-links">
      <a href="https://blog.cuteleaf.cn/">${icon("star")}${w.friendBlog}${icon("right")}</a>
      <a href="https://docs-firefly.cuteleaf.cn/">${icon("book")}Firefly Docs${icon("right")}</a>
      <a href="https://t.me/skybluepega">${icon("fly")}${w.invite}${icon("right")}</a>
    </div>
  </section>`;
}

function directory(page, w, index) {
  const isSites = page === "sites";
  const groups = groupList(index, w);
  const cards = isSites ? sites.map(([key, name, symbol, desc]) =>
    `<a class="card" href="https://${key}.hachile.org/">
      <span class="badge">${icon(symbol)}</span><h2>${name.includes("|") ? translate(name, index) : name}</h2>
      <p>${translate(desc, index)}</p><span class="domain">${key}.hachile.org${icon("right")}</span></a>`) :
    groups.map(g => `<article class="card" data-type="${g.category}" data-name="${esc(g.name)}">
      <span class="tag">${w[g.category]}</span>
      <h2 title="${esc(g.name)}">${esc(g.title)}</h2>${g.note ? `<p>${g.note}</p>` : ""}
      <button data-copy="${g.id}" aria-label="${w.copy} ${g.id}" title="${w.copy}">${g.id}${icon("copy")}</button></article>`);
  const tools = `<div class="tools"><label>${icon("search")}<input type="search" aria-label="${w.search}" placeholder="${w.search}"></label>
    <div class="filters">${["all", "chat", "local", "hobby", "study", "project"].map(key =>
    `<button data-filter="${key}" aria-pressed="${key === "all"}">${w[key]}</button>`).join("")}</div></div>
    <p id="empty" hidden>${w.empty}</p>
    <div role="status" id="feedback" data-success="${w.copied}" data-fallback="${w.manual}"></div>`;
  return `<section class="banner">
    <span class="eyebrow" aria-live="polite">${isSites ? sites.length + " " + w.siteCount : `QQ <b id="count">${groups.length}</b> / ${groups.length}`}</span>
    <h1>${w[page]}</h1><p>${isSites ? w.siteLead : w.groupLead}</p>
  </section><div class="wrap directory">${isSites ? "" : tools}
    <div class="cards">${cards.join("\n    ")}</div></div>`;
}

for (const [index, [code, lang, language]] of languages.entries()) {
  const w = words(index);
  const path = page => route(page, code);
  for (const page of ["home", "sites", "groups"]) {
    const name = page === "home" ? "Skyblue Mornbreeze" : w[page];
    const description = page === "home" ? w.hello + " " + w.intro : page === "groups" ? w.groupLead : w.siteLead;
    const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#eff9ff">
  <title>${name} | Cloudsdale</title>
  <meta name="description" content="${esc(description)}">
  <link rel="icon" href="/assets/mark.png">
  <link rel="canonical" href="https://cloudsdale.hachile.org${path(page)}">
  ${languages.map(([c,l]) => `<link rel="alternate" hreflang="${l}" href="https://cloudsdale.hachile.org${route(page,c)}">`).join("\n  ")}
  <link rel="stylesheet" href="/assets/site.css">
  <script src="/assets/site.js" defer></script>
</head>
<body class="${page}">
<header><div class="bar wrap">
  <a class="brand" href="${path("home")}"><img src="/assets/mark.png" width="38" height="38" alt="">Cloudsdale</a>
  <nav>${["home","sites","groups","friends"].map(p => `<a href="${p === "friends" ? path("home")+"#friends" : path(p)}"${page === p ? ' aria-current="page"' : ""}>${icon(p === "friends" ? "heart" : p)}${w[p]}</a>`).join("")}</nav>
  <details class="languages"><summary aria-label="${w.language} (${language})">${icon("globe")}${language}${icon("down")}</summary>
    <div>${languages.map(([c,l,n]) => `<a lang="${l}" hreflang="${l}" href="${route(page,c)}"${c===code ? ' aria-current="true"' : ""}>${n}</a>`).join("")}</div>
  </details>
</div></header>
<main>${page === "home" ? landing(w,path) : directory(page,w,index)}</main>
<footer><a href="${path("home")}">${icon("sites")}Cloudsdale</a><span>© 2026 Skyblue Mornbreeze</span></footer>
</body>
</html>`;
    output(path(page), html);
    // Language suffixes are canonical. Also accept links written with a language prefix.
    if (code && page !== "home") {
      const url = path(page);
      output(`/${code}/${page}/`, `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${name} | Cloudsdale</title><link rel="canonical" href="https://cloudsdale.hachile.org${url}"><script>location.replace("${url}"+location.search+location.hash)</script><meta http-equiv="refresh" content="0;url=${url}"><a href="${url}">${name}</a></html>`);
    }
  }
}
