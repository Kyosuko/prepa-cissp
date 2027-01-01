// Garde l'appli sur l'appareil : elle s'ouvre même sans connexion.
// Après chaque changement de fichier, change VERSION : c'est ce qui fait partir la mise à jour.
const VERSION = "2027-01-01-2";
const FICHIERS = ["./","app.css","config.js","manifest.webmanifest","data/ajouts.js","data/anglais.js","data/associer.js","data/base.js","data/cartes.js","data/cours-1.js","data/cours-2.js","data/cours-3.js","data/cours-4.js","data/cours-5.js","data/cours-6.js","data/cours-7.js","data/cours-8.js","data/dossier-q.js","data/dossier.js","data/duels.js","data/expressions.js","data/fiches.js","data/ia-cours.js","data/ia-outils.js","data/ia-questions.js","data/lexique.js","data/logique.js","data/methode.js","data/mots.js","data/nouv-1.js","data/nouv-2.js","data/nouv-3.js","data/nouv-4.js","data/nouv-5.js","data/nouv-6.js","data/nouv-7.js","data/nouv-8.js","data/pas.js","data/plus-1.js","data/plus-2.js","data/plus-3.js","data/plus-4.js","data/plus-5.js","data/plus-6.js","data/plus-7.js","data/plus-8.js","data/process.js","data/programme.js","data/questions-1.js","data/questions-2.js","data/questions-3.js","data/questions-4.js","data/questions-5.js","data/questions-6.js","data/questions-7.js","data/questions-8.js","data/reseau.js","data/sigles.js","js/associer.js","js/bilan.js","js/dossier-ia.js","js/entrainement.js","js/etat.js","js/ia.js","js/logique.js","js/moteur.js","js/mots.js","js/programme.js","js/questions.js","js/renfort.js","js/ui.js","js/web.js","icones/icone-180.png","icones/icone-192.png","icones/icone-512.png","icones/icone.svg","polices/instrument-sans-latin-400-normal.woff2","polices/instrument-sans-latin-600-normal.woff2","polices/instrument-sans-latin-700-normal.woff2","polices/polices.css","polices/sofia-sans-condensed-latin-700-normal.woff2","polices/sofia-sans-condensed-latin-800-normal.woff2"];
const PREFIXE = "prepa-cissp-", CACHE = PREFIXE + VERSION;
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: "reload" }))))));
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PREFIXE) && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("message", e => { if (e.data === "passer") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    return await c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true }) || fetch(e.request);
  })());
});
