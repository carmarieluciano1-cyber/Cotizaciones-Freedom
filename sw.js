// Freedom CPQ como app instalable.
// - La página y los scripts: primero internet (siempre la versión nueva); si no hay internet, lo último guardado.
// - Imágenes, letras y librerías: se guardan para abrir más rápido y se renuevan por detrás.
// - Supabase, Microsoft y todo lo demás: pasa directo, nunca se guarda.
const CACHE = "freedom-cpq-v2";   // v2: las letras del PDF (Google Fonts) ya no se guardan aquí
// Las letras (fonts.googleapis.com / fonts.gstatic.com) NO pasan por aquí: el PDF las lee y las incrusta, y una copia guardada "opaca" lo impedía.
const CDN = /(^|\.)((cdn\.tailwindcss\.com)|(cdn\.jsdelivr\.net)|(cdnjs\.cloudflare\.com)|(unpkg\.com))$/;

self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "./manifest.webmanifest", "./icon-192.png"]).catch(() => { }))); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function primeroRed(req) {
  const c = await caches.open(CACHE);
  try {
    const r = await fetch(req);
    if (r && r.ok) c.put(req, r.clone());
    return r;
  } catch (e) {
    const g = await c.match(req, { ignoreSearch: req.mode === "navigate" }) || (req.mode === "navigate" ? await c.match("./") : null);
    if (g) return g;
    throw e;
  }
}
async function guardadoYRenovar(req, ev) {
  const c = await caches.open(CACHE); let g = await c.match(req);
  if (g && g.type === "opaque" && req.mode !== "no-cors") g = null;   // una copia opaca no sirve a quien necesita leerla
  const red = fetch(req).then(r => { if (r && (r.ok || (r.type === "opaque" && req.mode === "no-cors"))) c.put(req, r.clone()); return r; }).catch(() => null);
  if (g) { ev.waitUntil(red); return g; }
  return (await red) || fetch(req);
}

self.addEventListener("fetch", (ev) => {
  const req = ev.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin === self.location.origin) {
    if (req.mode === "navigate" || /\.(html|js|css|json|webmanifest)$/i.test(u.pathname) || u.pathname.endsWith("/")) { ev.respondWith(primeroRed(req)); return; }
    if (/\.(png|jpe?g|webp|svg|gif|ico|woff2?|ttf|pdf)$/i.test(u.pathname)) { ev.respondWith(guardadoYRenovar(req, ev)); return; }
    return;
  }
  if (CDN.test(u.hostname)) { ev.respondWith(guardadoYRenovar(req, ev)); return; }
  // Supabase, Microsoft, etc.: directo
});
