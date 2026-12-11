/* =========================================================
   CARVALHO BEAUTY — comportamento do site
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- utilidades ---------- */
const money = v => v == null ? "Consulte o valor" :
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

/* ---------- partículas douradas (canvas) ---------- */
function sparkles(canvas, { count = 70, speed = 0.25, size = 1.6 } = {}) {
  if (!canvas) return { start() {}, stop() {} };
  const ctx = canvas.getContext("2d");
  let w, h, dpr, parts = [], raf = null, running = false;
  const rand = (a, b) => a + Math.random() * (b - a);

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function make(randomY = true) {
    return {
      x: rand(0, w), y: randomY ? rand(0, h) : h + 10,
      r: rand(.4, size), vy: -rand(.05, 1) * speed - .04, vx: rand(-.1, .1),
      t: rand(0, Math.PI * 2), ts: rand(.01, .035),
      star: Math.random() < .12
    };
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.t += p.ts;
      if (p.y < -10) Object.assign(p, make(false));
      const a = .25 + .75 * Math.abs(Math.sin(p.t));
      ctx.globalAlpha = a;
      if (p.star) { // brilho em cruz
        const L = p.r * 5 * a;
        ctx.strokeStyle = "#f6dea0"; ctx.lineWidth = .7;
        ctx.beginPath(); ctx.moveTo(p.x - L, p.y); ctx.lineTo(p.x + L, p.y); ctx.moveTo(p.x, p.y - L); ctx.lineTo(p.x, p.y + L); ctx.stroke();
      }
      ctx.fillStyle = p.star ? "#fff3cf" : "#e0b45c";
      ctx.shadowColor = "#e8b94b"; ctx.shadowBlur = p.r * 6;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
    }
    ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    raf = requestAnimationFrame(draw);
  }
  function start() { if (running || reduceMotion) return; running = true; resize(); if (!parts.length) parts = Array.from({ length: count }, () => make()); draw(); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  window.addEventListener("resize", () => { if (running) resize(); });
  if (reduceMotion) { resize(); parts = Array.from({ length: count / 2 }, () => make()); }
  return { start, stop };
}

/* =========================================================
   INTRO
   ========================================================= */
const intro = $("#intro");
const introFx = sparkles($("#introSparkles"), { count: 110, speed: .5, size: 2 });
let introDone = false;

function runIntro() {
  intro.classList.add("intro-play");
  introFx.start();
  // contador de carregamento sincronizado com a animação
  const fill = $("#loaderFill"), num = $("#loaderNum");
  const DUR = reduceMotion ? 10 : 2600, DELAY = reduceMotion ? 0 : 2300;
  setTimeout(() => {
    const t0 = performance.now();
    (function tick(now) {
      const p = Math.min((now - t0) / DUR, 1), e = 1 - Math.pow(1 - p, 3);
      fill.style.width = (e * 100) + "%"; num.textContent = Math.round(e * 100);
      if (p < 1 && !introDone) requestAnimationFrame(tick);
      else if (!introDone) { intro.classList.add("ready"); $("#enterButton").tabIndex = 0; $("#enterButton").focus({ preventScroll: true }); }
    })(t0);
  }, DELAY);
}

function enterSite() {
  if (introDone) return;
  introDone = true;
  intro.classList.add("leaving");
  window.scrollTo(0, 0);
  setTimeout(() => { document.body.classList.add("site-ready"); initReveal(); heroFx.start(); }, 650);
  setTimeout(() => {
    document.body.classList.remove("intro-active");
    intro.style.display = "none"; introFx.stop();
  }, 1900);
}
$("#enterButton").addEventListener("click", enterSite);
$("#skipIntro").addEventListener("click", enterSite);
document.addEventListener("keydown", e => { if (!introDone && e.key === "Enter" && intro.classList.contains("ready")) enterSite(); });

// só começa a animar quando o logo carregou (evita "pulo" no começo)
(function boot() {
  const img = $("#introLogo");
  let started = false;
  const go = () => { if (!started) { started = true; runIntro(); } };
  if (img.complete) go(); else { img.addEventListener("load", go); img.addEventListener("error", go); }
  setTimeout(go, 1500);
})();

/* =========================================================
   REVELAR AO ROLAR
   ========================================================= */
function initReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach(i => i.classList.add("in")); return; }
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  items.forEach(i => io.observe(i));
}

/* =========================================================
   HEADER · PROGRESSO · MENU · NAV ATIVA
   ========================================================= */
const header = $("#siteHeader"), progress = $("#scrollProgress");
function onScroll() {
  const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
  header.classList.toggle("scrolled", y > 30);
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const menuToggle = $("#menuToggle"), nav = $("#mainNav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open);
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}
menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
$$("#mainNav a").forEach(a => a.addEventListener("click", () => setMenu(false)));

if ("IntersectionObserver" in window) {
  const links = new Map($$("[data-spy]").map(a => [a.dataset.spy, a]));
  const spy = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { links.forEach(l => l.classList.remove("active")); links.get(en.target.id)?.classList.add("active"); }
  }), { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
}

/* =========================================================
   HERO: partículas + parallax com o mouse
   ========================================================= */
const heroFx = sparkles($("#heroSparkles"), { count: 55, speed: .3, size: 1.7 });
const manifestoFx = sparkles($("#manifestoSparkles"), { count: 45, speed: .25, size: 1.6 });
if ("IntersectionObserver" in window) {
  const watch = (el, fx) => new IntersectionObserver(es => es.forEach(e => e.isIntersecting && introDone ? fx.start() : fx.stop())).observe(el);
  watch($(".hero"), heroFx); watch($(".manifesto"), manifestoFx);
} else manifestoFx.start();

if (finePointer && !reduceMotion) {
  const art = $("#heroArt"), hero = $(".hero");
  hero.addEventListener("mousemove", e => {
    const r = hero.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5;
    $$("[data-depth]", art).forEach(el => {
      const d = parseFloat(el.dataset.depth);
      el.style.transform = `translate(${nx * -14 * d}px, ${ny * -14 * d}px)`;
    });
  });
  hero.addEventListener("mouseleave", () => $$("[data-depth]", art).forEach(el => el.style.transform = ""));

  // brilho que acompanha o cursor
  let last = 0;
  window.addEventListener("mousemove", e => {
    const now = performance.now();
    if (!introDone || now - last < 70) return; last = now;
    const s = document.createElement("span");
    s.className = "trail-star"; s.textContent = Math.random() > .5 ? "✦" : "✧";
    s.style.left = e.clientX + "px"; s.style.top = e.clientY + "px";
    s.style.setProperty("--tx", (Math.random() * 40 - 20) + "px"); s.style.setProperty("--ty", (Math.random() * 40 + 10) + "px");
    s.style.fontSize = (8 + Math.random() * 9) + "px";
    document.body.appendChild(s); setTimeout(() => s.remove(), 900);
  });

  // luz que segue o mouse nos cartões de coleção
  $$(".collection-card").forEach(c => c.addEventListener("mousemove", e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", (e.clientX - r.left) + "px"); c.style.setProperty("--my", (e.clientY - r.top) + "px");
  }));
}

/* =========================================================
   CATÁLOGO
   ========================================================= */
const grid = $("#productGrid");
const GROUPS = typeof CATEGORY_GROUPS !== "undefined" ? CATEGORY_GROUPS : {};
let activeGroup = "Todos", activeType = "Todos", searchTerm = "";

const groupOf = cat => Object.keys(GROUPS).find(g => GROUPS[g].includes(cat)) || cat;
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/* fotos: aceita caminho sem extensão e testa jpg/jpeg/png/webp; se nenhuma existir, mostra o logo */
const EXTS = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG"];
const hasExt = f => /\.(jpe?g|png|webp|gif|avif)$/i.test(f);
const imgSrc = (base, n) => hasExt(base) ? base : `${base}.${EXTS[n]}`;
grid.addEventListener("error", e => {
  const img = e.target; if (img.tagName !== "IMG" || !img.dataset.base) return;
  const base = img.dataset.base, n = Number(img.dataset.try) + 1;
  if (!hasExt(base) && n < EXTS.length) { img.dataset.try = n; img.src = imgSrc(base, n); }
  else img.parentElement.insertBefore(Object.assign(document.createElement("span"), { className: "product-placeholder", innerHTML: '<img src="assets/logo-small.jpg" alt="" aria-hidden="true">' }), img), img.remove();
}, true);

/* ---------- carrossel de fotos por produto ---------- */
// image continua sendo a capa; images é uma lista opcional de fotos extras.
function productImages(p) {
  const extra = Array.isArray(p.images) ? p.images : [];
  return [...new Set([p.image, ...extra].filter(v => typeof v === "string" && v.trim()).map(v => v.trim()))];
}
function productPhoto(p, base, index = 0, total = 1) {
  const alt = total > 1 ? `${p.name} — foto ${index + 1} de ${total}` : p.name;
  return base
    ? `<img src="${esc(imgSrc(base, 0))}" data-base="${esc(base)}" data-try="0" alt="${esc(alt)}" loading="lazy">`
    : '<span class="product-placeholder"><img src="assets/logo-small.jpg" alt="" aria-hidden="true"></span>';
}
function renderProductGallery(p) {
  const photos = productImages(p);
  if (photos.length < 2) return productPhoto(p, photos[0]);
  return `<div class="product-gallery" data-gallery-id="${p.id}" data-index="0" role="group" aria-label="Fotos de ${esc(p.name)}">
    <div class="product-gallery-media">${productPhoto(p, photos[0], 0, photos.length)}</div>
    <button type="button" class="gallery-arrow gallery-prev" data-gallery-step="-1" aria-label="Foto anterior de ${esc(p.name)}"><span aria-hidden="true">‹</span></button>
    <button type="button" class="gallery-arrow gallery-next" data-gallery-step="1" aria-label="Próxima foto de ${esc(p.name)}"><span aria-hidden="true">›</span></button>
    <span class="gallery-count" role="status" aria-label="Foto atual">1 / ${photos.length}</span>
  </div>`;
}
function moveGallery(gallery, step) {
  const p = PRODUCTS.find(p => p.id === Number(gallery.dataset.galleryId));
  if (!p) return;
  const photos = productImages(p);
  if (photos.length < 2) return;
  const index = (Number(gallery.dataset.index) + step + photos.length) % photos.length;
  gallery.dataset.index = index;
  $(".product-gallery-media", gallery).innerHTML = productPhoto(p, photos[index], index, photos.length);
  $(".gallery-count", gallery).textContent = `${index + 1} / ${photos.length}`;
}
// Delegação: continua funcionando após buscas e mudanças de filtro.
grid.addEventListener("click", e => {
  const button = e.target.closest("[data-gallery-step]");
  if (button) moveGallery(button.closest(".product-gallery"), Number(button.dataset.galleryStep));
});
// Deslizar horizontalmente sobre a foto, sem impedir a rolagem vertical.
let galleryTouch = null;
grid.addEventListener("touchstart", e => {
  const media = e.target.closest(".product-gallery-media");
  galleryTouch = media && e.touches.length === 1
    ? { gallery: media.closest(".product-gallery"), x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
}, { passive: true });
grid.addEventListener("touchend", e => {
  const start = galleryTouch; galleryTouch = null;
  if (!start || !start.gallery.isConnected || !e.changedTouches.length) return;
  const dx = e.changedTouches[0].clientX - start.x;
  const dy = e.changedTouches[0].clientY - start.y;
  if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.3) moveGallery(start.gallery, dx < 0 ? 1 : -1);
}, { passive: true });
grid.addEventListener("touchcancel", () => { galleryTouch = null; }, { passive: true });

function renderFilters() {
  const names = ["Todos", ...Object.keys(GROUPS)];
  $("#filters").innerHTML = names.map(n =>
    `<button class="filter${n === activeGroup ? " active" : ""}" data-group="${esc(n)}" role="tab" aria-selected="${n === activeGroup}">${n === "Todos" ? "Todas" : esc(n)}</button>`).join("");
  const types = GROUPS[activeGroup] || [];
  const sub = $("#subfilters");
  if (types.length > 1) {
    sub.innerHTML = ["Todos", ...types].map(t =>
      `<button class="filter${t === activeType ? " active" : ""}" data-type="${esc(t)}">${t === "Todos" ? "Todas as " + activeGroup.toLowerCase() : esc(t)}</button>`).join("");
    sub.classList.add("open");
  } else { sub.classList.remove("open"); }
}

function renderProducts() {
  const q = norm(searchTerm);
  const visible = PRODUCTS.filter(p =>
    (activeGroup === "Todos" || groupOf(p.category) === activeGroup) &&
    (activeType === "Todos" || p.category === activeType) &&
    norm(`${p.name} ${p.description} ${p.category}`).includes(q));
  $("#resultsCount").textContent = visible.length ? `${visible.length} ${visible.length === 1 ? "peça" : "peças"}` : "";
  if (!visible.length) {
    grid.innerHTML = '<p class="empty-results">Nenhuma peça encontrada. Tente outra busca ou categoria ✧</p>';
    return;
  }
  grid.innerHTML = visible.map((p, i) => `
    <article class="product-card" style="--i:${i}">
      <div class="product-image">
        ${renderProductGallery(p)}
        <span class="product-category">${esc(p.category.toUpperCase())}</span>
        ${p.badge ? `<span class="product-badge">${esc(p.badge)}</span>` : ""}
        <button class="add-product" data-add="${p.id}" type="button" aria-label="Adicionar ${esc(p.name)} à sacola">+ ADICIONAR À SACOLA</button>
      </div>
      <div class="product-info">
        <h3>${esc(p.name)}</h3>${p.description ? `<p>${esc(p.description)}</p>` : ""}
        <span class="product-price${p.price == null ? " ask" : ""}">${money(p.price)}</span>
      </div>
    </article>`).join("");
}

function setGroup(group, type = "Todos") {
  activeGroup = group; activeType = type;
  renderFilters(); renderProducts();
}
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("[data-group]"); if (b) setGroup(b.dataset.group);
});
$("#subfilters").addEventListener("click", e => {
  const b = e.target.closest("[data-type]"); if (b) setGroup(activeGroup, b.dataset.type);
});
$$(".collection-card").forEach(card => card.addEventListener("click", () => {
  setGroup(card.dataset.group);
  $("#catalogo").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}));
$("#searchInput").addEventListener("input", e => { searchTerm = e.target.value.trim(); renderProducts(); });

/* =========================================================
   SACOLA (guarda no navegador: não se perde ao recarregar)
   ========================================================= */
let cart = store.get("cb-cart-v2", []).filter(i => PRODUCTS.some(p => p.id === i.id) && i.qty > 0);
const find = id => PRODUCTS.find(p => p.id === id);
const saveCart = () => store.set("cb-cart-v2", cart);

function renderCart() {
  const count = cart.reduce((n, i) => n + i.qty, 0);
  $("#cartCount").textContent = count;
  const area = $("#cartItems");
  if (!cart.length) {
    area.innerHTML = '<div class="empty-cart"><b>Sua sacola está vazia</b>Adicione peças especiais e finalize pelo WhatsApp.</div>';
    $("#cartTotal").innerHTML = "";
    return;
  }
  area.innerHTML = cart.map(i => { const p = find(i.id); return `
    <div class="cart-row">
      <div><strong>${esc(p.name)}</strong><small>${esc(p.category)} · ${money(p.price)}</small>
        <div class="qty"><button data-dec="${p.id}" aria-label="Diminuir">−</button><span>${i.qty}</span><button data-inc="${p.id}" aria-label="Aumentar">+</button></div></div>
      <button class="remove-item" data-remove="${p.id}" aria-label="Remover ${esc(p.name)}">REMOVER ×</button>
    </div>`; }).join("");
  const priced = cart.every(i => find(i.id).price != null);
  const total = cart.reduce((s, i) => s + (find(i.id).price || 0) * i.qty, 0);
  $("#cartTotal").innerHTML = priced
    ? `<span>TOTAL ESTIMADO</span><strong>${money(total)}</strong>`
    : `<span>${count} ${count === 1 ? "ITEM" : "ITENS"}</span><strong style="font-size:18px">Valores no WhatsApp</strong>`;
}
function addToCart(id) {
  const row = cart.find(i => i.id === id);
  row ? row.qty++ : cart.push({ id, qty: 1 });
  saveCart(); renderCart();
  const t = $("#cartTrigger"); t.classList.remove("bump"); void t.offsetWidth; t.classList.add("bump");
  toast(`✧ ${find(id).name} foi para a sacola`);
}
function openCart() {
  $("#toast").classList.remove("show");
  $("#cartDrawer").classList.add("open"); $("#drawerBackdrop").classList.add("open");
  $("#cartDrawer").setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
}
function closeCart() {
  $("#cartDrawer").classList.remove("open"); $("#drawerBackdrop").classList.remove("open");
  $("#cartDrawer").setAttribute("aria-hidden", "true"); if (introDone) document.body.style.overflow = "";
}
let toastTimer;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

grid.addEventListener("click", e => {
  const b = e.target.closest("[data-add]"); if (!b) return;
  addToCart(Number(b.dataset.add));
  b.classList.add("added"); const old = b.textContent; b.textContent = "✓ ADICIONADO";
  setTimeout(() => { b.classList.remove("added"); b.textContent = old; }, 1300);
});
$("#cartItems").addEventListener("click", e => {
  const t = e.target.closest("button"); if (!t) return;
  const id = Number(t.dataset.inc || t.dataset.dec || t.dataset.remove);
  const row = cart.find(i => i.id === id); if (!row) return;
  if (t.dataset.inc) row.qty++;
  else if (t.dataset.dec) row.qty--;
  else row.qty = 0;
  cart = cart.filter(i => i.qty > 0); saveCart(); renderCart();
});
$("#cartTrigger").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#drawerBackdrop").addEventListener("click", closeCart);
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeCart(); setMenu(false); $("#fab").classList.remove("open"); } });

$("#sendOrder").addEventListener("click", () => {
  if (!cart.length) { toast("Adicione pelo menos uma peça à sacola"); return; }
  const phone = $("#contactChoice").value;
  const lines = cart.map((i, n) => { const p = find(i.id);
    return `${n + 1}. ${p.name} (${p.category}) x${i.qty} — ${money(p.price)}`; });
  const priced = cart.every(i => find(i.id).price != null);
  const total = cart.reduce((s, i) => s + (find(i.id).price || 0) * i.qty, 0);
  const msg = `Olá! Vim pelo site da Carvalho Beauty e gostaria de consultar estas peças:\n\n${lines.join("\n")}\n` +
    (priced ? `\nTotal estimado: ${money(total)}\n` : "") +
    `\nPode me informar disponibilidade, valores e entrega em Nossa Senhora da Glória?`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

/* ---------- WhatsApp flutuante ---------- */
$("#fabBtn").addEventListener("click", () => {
  const f = $("#fab"); f.classList.toggle("open"); $("#fabBtn").setAttribute("aria-expanded", f.classList.contains("open"));
});
document.addEventListener("click", e => { if (!e.target.closest("#fab")) $("#fab").classList.remove("open"); });

/* ---------- início ---------- */
$("#year").textContent = new Date().getFullYear();
renderFilters(); renderProducts(); renderCart();
