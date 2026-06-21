(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const a of t)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function s(t){const a={};return t.integrity&&(a.integrity=t.integrity),t.referrerPolicy&&(a.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?a.credentials="include":t.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(t){if(t.ep)return;t.ep=!0;const a=s(t);fetch(t.href,a)}})();const l=document.getElementById("searchInput"),d=document.getElementById("animeList"),m=document.getElementById("loading");let o=[];function u(n){const e=document.createElement("div");e.classList.add("notification-card"),e.innerHTML=`<p>${n}</p>`,l.insertAdjacentElement("afterend",e)}function r(n=!0){m.style.display=n?"block":"none"}function f(n){if(d.innerHTML="",n.length===0){d.innerHTML="<p>Loading data...</p>";return}n.slice(0,20).forEach(({anime:e,linkDownload:s})=>{const i=document.createElement("div");i.classList.add("anime-card"),i.innerHTML=`
      <img src="${e.images.jpg.image_url}" alt="${e.title}" />
      <div class="anime-info">
        <div class="status-tag">${e.status||"Unknown"}</div>
        <div class="title">${e.title}</div>
        <div class="ratings">★ ${e.score||"-"} • ${e.episodes||"?"} Eps</div>
        <div class="genre-tags">
          ${e.genres.slice(0,2).map(t=>`<div class="genre-tag">${t.name}</div>`).join("")}
        </div>
        <a href="${s}" target="_blank" class="download-btn">Download</a>
      </div>
      <div>
    `,d.appendChild(i)})}function g(){r(!0),fetch("assets/listAnime.json").then(n=>n.json()).then(n=>{const e=Object.keys(n);if(e.length===0){u("Tidak ada data anime yang tersedia."),r(!1);return}return Promise.all(e.map(s=>fetch(`https://api.jikan.moe/v4/anime/${s}`).then(i=>i.json()).then(i=>({anime:i.data,linkDownload:n[s]})).catch(()=>null))).then(s=>{o=s.filter(i=>i!==null),f(o),r(!1)})}).catch(()=>{u("Gagal memuat data download."),r(!1)})}l.addEventListener("input",()=>{const n=l.value.toLowerCase().trim(),e=n?o.filter(({anime:s})=>s.title.toLowerCase().includes(n)):o;f(e)});u("Selamat datang di MikasaDDL!");g();
