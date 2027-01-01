// État de l'élève. Copie locale immédiate, puis synchronisation privée entre appareils quand elle est disponible.
const CLE = "prepa-cissp-1";
// Hors de Claude, le fichier web.js fournit les comptes, la sauvegarde en ligne, l'IA et l'installation. Dans Claude, il n'existe pas.
const WEB = window.PREPA_WEB || null;
const outil = async n => { try { return WEB ? await WEB.use(n) : window.claude?.use ? await window.claude.use(n) : null; } catch { return null; } };
const S = {
  profil: { u: 0, date: null, debut: null, jours: [1, 2, 3, 4, 6], minutes: 45, heure: "19:00" },
  q: {},      // question → [vues, justes, date, boîte, mauvais choix] ; boîte 0 = à revoir
  dom: {},    // domaine → { s: "1101…" (40 dernières), n: total, t }
  f: {},      // fiche → [boîte, jour dû, date]
  lu: {},     // leçon → date
  vid: {},    // vidéo → date
  jour: {},   // "2026-12-31" → { q, ok, f, s (secondes), l (leçons), d: { domaine: nb }, o: { outil: nb }, p (plan du jour) }
  todo: {},   // tâche → { x: texte, j: jour, ok, t, sup }
  ex: {},     // examen terminé → résumé
  val: {},    // domaine → validation : { t, ok, n, b: meilleur score, p: date de réussite ou 0 }
  gen: {},    // question générée → question
  qa: {},     // question posée à Claude → { t, l: leçon, q, r } ou { t, sup }
  ren: {},    // leçon → explication ajoutée après des erreurs : { t, titre, simple, exemple, confusion, logique, q: [questions], vu }
  ana: {},    // analyse IA → { t, x: texte }
  ses: null,  // examen en cours, ou { vide: true, maj } une fois terminé
  raz: 0      // date de la dernière remise à zéro
};
const VIERGE = JSON.stringify(S);
const MORCEAUX = { profil: ["profil"], reponses: ["q", "dom"], memo: ["f", "lu", "vid"], jours: ["jour"], taches: ["todo"], examens: ["ex", "val"], generees: ["gen"], analyses: ["ana"], questions: ["qa"], renforts: ["ren"], session: ["ses"] };

const cleL = id => id.replace(/\./g, "-");
const auj = () => iso();
const programme = () => S.profil.date && S.profil.date >= DATA.bascule ? "p27" : "p24";
const poids = () => Object.fromEntries(DATA.domaines.map(x => [x.d, x[programme()]]));
const nomDom = d => { const x = DATA.domaines[d - 1]; return programme() === "p27" ? x.en27 : x.en; };
const banque = () => DATA.q.concat(Object.values(S.gen));
const parId = id => DATA.q.find(q => q.id === id) || S.gen[id] || DATA.logique.sans.find(q => q.id === id);
const toutesLecons = () => DATA.domaines.flatMap(({ d }) => DATA.cours[d].map(l => ({ ...l, d })));
const METHODE = DATA.methode.map(l => ({ ...l, d: 0 }));
const lecon = id => toutesLecons().concat(METHODE).find(l => l.id === id);
// Temps de lecture réel, approfondissements compris.
for (const l of Object.values(DATA.cours).flat().concat(METHODE)) { const x = DATA.plus[l.id]; l.min = Math.max(l.min, Math.round((l.c + (x ? x.i + x.x : "")).split(/\s+/).length / 130)); }
const jourCourant = () => { const j = auj(); return S.jour[j] ||= { q: 0, ok: 0, f: 0, s: 0, l: 0, d: {} }; };

// ---- Fusion de deux copies : la donnée la plus récente gagne, clé par clé ----
const FUSION = {
  profil: (a, b) => (b?.u || 0) > (a?.u || 0) ? { ...a, ...b } : a,
  q: (a, b) => parCle(a, b, (x, y) => (y[2] || 0) > (x[2] || 0) ? y : x),
  dom: (a, b) => parCle(a, b, (x, y) => (y.t || 0) > (x.t || 0) ? y : x),
  f: (a, b) => parCle(a, b, (x, y) => (y[2] || 0) > (x[2] || 0) ? y : x),
  lu: (a, b) => parCle(a, b, Math.max), vid: (a, b) => parCle(a, b, Math.max),
  todo: (a, b) => parCle(a, b, (x, y) => (y.t || 0) > (x.t || 0) ? y : x),
  ana: (a, b) => parCle(a, b, (x, y) => (y.t || 0) > (x.t || 0) ? y : x),
  val: (a, b) => parCle(a, b, (x, y) => ({ ...((y.t || 0) > (x.t || 0) ? y : x), b: Math.max(x.b || 0, y.b || 0), p: Math.max(x.p || 0, y.p || 0) })),
  ex: (a, b) => ({ ...b, ...a }), gen: (a, b) => derniers({ ...b, ...a }, N_GEN, (k, x) => +k.slice(1)),
  qa: (a, b) => derniers(parCle(a, b, (x, y) => x.sup || y.sup ? { t: x.t, sup: Math.max(x.sup || 0, y.sup || 0) } : x), N_QA, (k, x) => x.t),
  ren: (a, b) => parCle(a, b, (x, y) => (y.t || 0) > (x.t || 0) ? y : (x.t || 0) > (y.t || 0) ? x : { ...x, vu: Math.max(x.vu || 0, y.vu || 0) }),
  jour: (a, b) => parCle(a, b, (x, y) => ({ q: Math.max(x.q || 0, y.q || 0), ok: Math.max(x.ok || 0, y.ok || 0), f: Math.max(x.f || 0, y.f || 0), s: Math.max(x.s || 0, y.s || 0), l: Math.max(x.l || 0, y.l || 0), d: parCle(x.d || {}, y.d || {}, Math.max), o: parCle(x.o || {}, y.o || {}, Math.max), ...(x.p || y.p ? { p: planCommun(x.p, y.p) } : {}) })),
  ses: (a, b) => !b ? a : !a ? b : (b.maj || 0) > (a.maj || 0) ? b : a
};
// Garde les n plus récents : un document de la base ne doit pas grossir sans fin.
const N_GEN = 240, N_QA = 80;
function derniers(o, n, age) { const K = Object.keys(o); return K.length <= n ? o : Object.fromEntries(K.sort((a, b) => age(b, o[b]) - age(a, o[a]) || (a < b ? 1 : -1)).slice(0, n).map(k => [k, o[k]])); }
// Texte stable, quel que soit l'ordre des clés : évite de réécrire une copie identique.
const canon = x => Array.isArray(x) ? "[" + x.map(canon).join() + "]" : x && typeof x === "object" ? "{" + Object.keys(x).sort().map(k => JSON.stringify(k) + ":" + canon(x[k])).join() + "}" : JSON.stringify(x ?? null);
const planCommun = (a, b) => !a ? b : !b ? a : (a.u || 0) !== (b.u || 0) ? ((a.u || 0) > (b.u || 0) ? a : b) : canon(a) <= canon(b) ? a : b;
function parCle(a = {}, b = {}, f) { const r = { ...a }; for (const k in b) r[k] = k in r ? f(r[k], b[k]) : b[k]; return r; }

// ---- Copie locale ----
const MARQUE = CLE + "-compte";   // à qui est la copie locale : identifiant du compte, ou « ? » tant qu'aucun compte n'est connu
function lireLocal() { try { const d = JSON.parse(localStorage.getItem(CLE) || "null"); if (d) for (const k in S) if (k in d) S[k] = d[k]; if (!d && !localStorage.getItem(MARQUE)) localStorage.setItem(MARQUE, "?"); } catch { /* stockage indisponible */ } }
let minuteurLocal;
function ecrireLocal() { clearTimeout(minuteurLocal); minuteurLocal = setTimeout(ecrireTout, 250); }
function ecrireTout() { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch { /* idem */ } }
addEventListener("pagehide", ecrireTout);
// Ajoute une autre copie à celle-ci. Après une remise à zéro, seule la copie la plus récente compte.
function fondre(d) {
  if ((d.raz || 0) < S.raz) return;
  if ((d.raz || 0) > S.raz) { for (const k in S) if (k in d) S[k] = d[k]; return; }
  for (const k in FUSION) S[k] = FUSION[k](S[k], d[k] ?? (k === "ses" ? null : {}));
}
// Copie apportée exprès, par un fichier ou par un lien : elle s'ajoute toujours à ce qu'il y a ici.
function ajouterCopie(d) {
  const objet = x => x && typeof x === "object" && !Array.isArray(x); if (!objet(d) || !objet(d.profil) || !objet(d.q)) throw new Error("copie illisible");
  for (const k in FUSION) S[k] = FUSION[k](S[k], objet(d[k]) ? d[k] : k === "ses" ? null : {}); touche(...Object.keys(MORCEAUX));
}
// Toute la progression dans un texte court, pour la passer d'une version à l'autre par un lien.
async function emballer() {
  const brut = new TextEncoder().encode(JSON.stringify(S)); let t = "j", b = brut, s = "";
  try { b = new Uint8Array(await new Response(new Blob([brut]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer()); t = "z"; } catch { /* sans compression */ }
  for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192));
  return t + btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
// Deux comptes Claude peuvent ouvrir l'appli sur le même navigateur : chacun retrouve sa propre copie, sans mélange.
// Renvoie "change" si l'écran doit être refait, "bloque" si la copie de l'autre n'a pas pu être mise de côté.
function prendreCompte(id, proprio) {
  const tiroir = x => CLE + "/" + x; let avant;
  try { avant = localStorage.getItem(MARQUE); } catch { return "ok"; }
  // Sans repère, la copie date d'avant le partage : l'appli était privée, elle est donc au propriétaire.
  if (!avant && !proprio) avant = "proprio";
  const autre = avant && avant !== id && avant !== "?"; let refaire = !!autre;
  try {
    if (autre) { localStorage.setItem(tiroir(avant), JSON.stringify(S)); const d = JSON.parse(VIERGE); for (const k in S) S[k] = d[k]; localStorage.setItem(CLE, VIERGE); localStorage.removeItem("prepa-cissp-ia"); }
    if (avant !== id) localStorage.setItem(MARQUE, id);
  } catch { return autre ? "bloque" : "ok"; }
  // Ce que cette personne avait laissé ici la dernière fois.
  for (const x of proprio ? [id, "proprio"] : [id]) try {
    const r = JSON.parse(localStorage.getItem(tiroir(x)) || "null"); if (!r) continue;
    fondre(r); localStorage.setItem(CLE, JSON.stringify(S)); localStorage.removeItem(tiroir(x)); refaire = true;
  } catch { /* elle attend la prochaine visite */ }
  return refaire ? "change" : "ok";
}

// ---- Synchronisation ----
const sync = { etat: "local", base: null, pret: false, sales: new Set(), occupe: false, minuteur: 0 };
function touche(...noms) {
  noms.forEach(n => sync.sales.add(n)); ecrireLocal();
  clearTimeout(sync.minuteur); sync.minuteur = setTimeout(envoyer, 1500);
}
async function envoyer() {
  if (!sync.pret || sync.occupe || !sync.sales.size) return;
  sync.occupe = true;
  for (const n of [...sync.sales]) {
    sync.sales.delete(n);
    try {
      const corps = JSON.parse(JSON.stringify(Object.fromEntries(MORCEAUX[n].map(k => [k, S[k]]))));
      await sync.base.doc(n).set({ ...corps, raz: S.raz, maj: Date.now() });
      sync.etat = "ok";
    } catch (e) {
      if (["invalid_argument", "not_granted", "revoked", "quota_exceeded", "capability_disabled"].includes(e?.code)) { sync.pret = false; sync.etat = "local"; break; }
      sync.sales.add(n); sync.etat = "attente"; clearTimeout(sync.minuteur); sync.minuteur = setTimeout(envoyer, 20000); break;
    }
  }
  sync.occupe = false;
  if (sync.sales.size && sync.etat === "ok") sync.minuteur = setTimeout(envoyer, 1500);
  majSync();
}
async function brancher(rafraichir) {
  const [db, user] = await Promise.all([outil("db"), outil("user")]);
  const [id, proprio] = user ? await Promise.all([user.id(), user.isOwner ? user.isOwner() : true]) : [null, false];
  if (id) {
    const c = prendreCompte(id, proprio);
    if (c === "change") { sync.sales.clear(); rendre(); }
    if (c === "bloque") { majSync(); return; }
  }
  if (!db || !id) { majSync(); return; }
  sync.fin?.(); sync.pret = false; sync.base = db.collection("data/users/" + id);
  sync.fin = sync.base.onSnapshot(snap => {
    let change = false;
    for (const d of snap.docs) {
      const noms = MORCEAUX[d.id]; if (!noms || d.metadata.hasPendingWrites) continue;
      const c = d.data();
      if ((c.raz || 0) < S.raz) { sync.sales.add(d.id); continue; }              // copie d'avant une remise à zéro
      if ((c.raz || 0) > S.raz) { S.raz = c.raz; viderTravail(); change = true; } // remise à zéro faite ailleurs
      for (const k of noms) {
        const avant = canon(S[k]);
        S[k] = FUSION[k](S[k], JSON.parse(JSON.stringify(c[k] ?? null)) ?? (k === "ses" ? null : {}));
        const apres = canon(S[k]);
        if (apres !== avant) change = true;
        if (apres !== canon(c[k])) sync.sales.add(d.id);
      }
    }
    if (!snap.metadata.fromCache && !sync.pret) {
      sync.pret = true; sync.etat = "ok";
      const la = new Set(snap.docs.map(d => d.id));
      for (const n in MORCEAUX) if (!la.has(n) && MORCEAUX[n].some(k => S[k] && (k === "profil" ? S[k].u : Object.keys(S[k]).length))) sync.sales.add(n);
      clearTimeout(sync.minuteur); sync.minuteur = setTimeout(envoyer, 800);
    }
    if (change) { ecrireLocal(); rafraichir(); }
    if (sync.pret && sync.sales.size) { clearTimeout(sync.minuteur); sync.minuteur = setTimeout(envoyer, 1500); }
    majSync();
  }, () => { sync.pret = false; sync.etat = "local"; majSync(); });
}
function viderTravail() { for (const k of ["q", "dom", "f", "lu", "vid", "jour", "todo", "ex", "val", "gen", "ana", "qa", "ren"]) S[k] = {}; S.ses = null; }
function remettreAZero() { S.raz = Date.now(); viderTravail(); touche(...Object.keys(MORCEAUX)); }
function majSync() {
  const e = document.getElementById("sync"); if (!e) return;
  e.textContent = { ok: "Progression sauvegardée et synchronisée entre tes appareils.", attente: "Hors ligne : la progression partira dès que la connexion revient.", local: `Progression gardée sur cet appareil seulement. ${WEB ? WEB.local() : "Pour l'avoir ailleurs, télécharge une copie ici et restaure-la là-bas."}` }[sync.etat];
}

// ---- Enregistrer le travail ----
// sur : true si l'élève était sûr de lui. Une bonne réponse hésitante reste à revoir.
function noterReponse(q, choix, secondes, sur = true) {
  const ok = choix === 0;
  const d = domDe(q), e = S.q[q.id] || [0, 0, 0, 0], t = Date.now();
  S.q[q.id] = [e[0] + 1, e[1] + (ok ? 1 : 0), t, ok && sur ? Math.min(5, e[3] + 1) : 0, ok ? e[4] ?? 0 : choix];
  const j = jourCourant(); j.q++; if (ok) j.ok++; j.s += Math.min(300, Math.round(secondes || 0));
  // Domaine 0 : entraînement à la logique sur des produits inventés, sans effet sur la maîtrise.
  if (d) { const x = S.dom[d] || { s: "", n: 0 }; S.dom[d] = { s: (x.s + (ok ? "1" : "0")).slice(-40), n: x.n + 1, t }; j.d[d] = (j.d[d] || 0) + 1; }
  touche("reponses", "jours");
}
function noterOutil(nom) { const j = jourCourant(); (j.o ||= {})[nom] = (j.o[nom] || 0) + 1; touche("jours"); }
const enCours = () => S.ses && !S.ses.vide ? S.ses : null;
function garderSession(x) { S.ses = x ? { ...x, maj: Date.now() } : { vide: true, maj: Date.now() }; touche("session"); }
function noterLecture(id) { if (!S.lu[cleL(id)]) { jourCourant().l++; } S.lu[cleL(id)] = Date.now(); touche("memo", "jours"); }
const estLue = id => !!S.lu[cleL(id)];
const aRevoir = () => banque().filter(q => S.q[q.id] && S.q[q.id][3] === 0);
// ---- Retrouver la leçon d'une question, ou d'un texte libre, par les mots qu'ils partagent ----
const motsDe = s => [...new Set((s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[a-z0-9+.-]{3,}/g) || []).map(m => m.replace(/[.\-]+$/, "").replace(/s$/, "")))];
const MOTS_VIDES = new Set(motsDe("the and for that which with from what this are not une des les est pas pour que qui dans sur par son ses avec plus sans elle aux ces cette best most should company user users data security system does has have been who when how can its one two into only same reponse question autre autres bien fait mais donc tout tous comprend compris comprends explique expliquer moi simplement exemple difference entre quoi comment pourquoi jai cest partie veut dire examen lecon proteger protege protection faire utiliser choisir gerer savoir type role mettre donner"));
let INDEX = null;
function index() {
  if (INDEX) return INDEX; const T = {}, df = {};
  for (const l of Object.values(DATA.cours).flat()) { const x = DATA.plus[l.id], tout = l.c + (x ? "\n" + x.i + "\n" + x.x : ""); T[l.id] = { l, t: new Set(motsDe(l.t + " " + l.en)), h: new Set(motsDe((tout.match(/^## .+|\*\*.+?\*\*/gm) || []).join(" "))), c: new Set(motsDe(tout)) }; for (const m of T[l.id].c) df[m] = (df[m] || 0) + 1; }
  const n = Object.keys(T).length; return INDEX = { T, idf: m => df[m] ? Math.log(n / df[m]) : 0 };
}
const pointer = (l, mots, p) => { const { T, idf } = index(), x = T[l.id]; let s = 0; for (const m of mots) if (!MOTS_VIDES.has(m)) s += (x.t.has(m) ? p[0] : x.h.has(m) ? p[1] : x.c.has(m) ? p[2] : 0) * idf(m); return s; };
const LEC_FORCEE = { 1016: "1.4", 1059: "1.4c", 3016: "3.3", 3081: "3.8", 3085: "3.8", 4051: "4.1c", 4077: "4.2", 8015: "8.2", 8044: "8.2b", 8045: "8.2b", 8048: "8.2", 4021: "4.1b", 4019: "4.1f", 4076: "4.1f", 4074: "4.1d", 4078: "4.1b", 4054: "4.1b", 4060: "4.1b", 4062: "4.1b", 4063: "4.1b", 4042: "4.1e", 6009: "6.2", 3025: "3.5c", 3065: "3.5c", 3066: "3.5c", 3068: "3.6b", 1017: "1.4", 7018: "7.6", 7023: "7.6", 7068: "7.6" }, LEC_Q = new Map();
function leconDe(q) {
  if (LEC_Q.has(q.id)) return LEC_Q.get(q.id);
  const T = DATA.cours[domDe(q)] || METHODE, L = T.filter(l => (l.o.includes(q.o) || l.id === q.o) && !l.ia), nom = q.lec || LEC_FORCEE[q.id];
  // Leçon indiquée, sinon celle du dossier IA pour ses questions, sinon la plus proche par les mots.
  let r = nom ? T.find(l => l.id === nom) : q.t === "ia" ? T.find(l => l.ia) : null;
  if (!r) r = L[0];
  if (!nom && q.t !== "ia" && L.length > 1) { const a = motsDe(q.r[0]), b = motsDe(q.q + " " + q.e); r = L.map(l => [l, pointer(l, a, [4, 3, 2]) + pointer(l, b, [1.5, 1, .6])]).sort((x, y) => y[1] - x[1])[0][0]; }
  LEC_Q.set(q.id, r); return r;
}
const leconsProches = (texte, n) => { const m = motsDe(texte); return Object.values(index().T).map(x => [x.l, pointer(x.l, m, [4, 3, 1])]).filter(x => x[1] > 3).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]); };
const niveau = d => maitrise(S.dom[d]?.s);
const estimations = () => Object.fromEntries(DATA.domaines.map(x => [x.d, estime(S.dom[x.d]?.s)]));

// ---- Fiches ----
// Entrée : [boîte, jour dû, date, premier jour]
function noterCarte(id, note) {
  const j = numJour(new Date()), e = S.f[id], r = noterFiche(e, note, j);
  r[3] = e?.[3] ?? j; if (e?.length > 4) { r[4] = e[4]; if (e[5]) r[5] = e[5]; } S.f[id] = r; jourCourant().f++; touche("memo", "jours");
}
const cartes = () => DATA.fiches.map(([id, d, r, v]) => ({ id, d, r, v }));
const vocabulaire = () => DATA.anglais.vocab.map(([r, v, ex], i) => ({ id: "v" + i, d: 0, r, v, ex }));
function fichesDues(liste, neuves = 15) {
  const j = numJour(new Date()), dues = [], nv = [];
  for (const c of liste) { const e = S.f[c.id]; if (!e) nv.push(c); else if (e[1] <= j) dues.push(c); }
  // Chaque paquet a sa propre limite de nouveautés : fiches, vocabulaire, mots-clés, sigles.
  const p = liste[0]?.id[0], faites = Object.entries(S.f).filter(([id, e]) => e[3] === j && id[0] === p && !e[4]).length;
  return dues.concat(nv.slice(0, Math.max(0, neuves - faites)));
}

// ---- Planning ----
const lePlan = () => planifier(S.profil, toutesLecons().filter(l => !estLue(l.id)), estimations(), poids(), auj());
// Le programme du jour est figé à la première ouverture, pour ne pas bouger pendant que tu travailles.
function planDuJour() {
  if (!S.profil.date) return null;
  const j = jourCourant();
  if (!j.p || j.p.u !== S.profil.u) {
    const x = lePlan().find(y => y.jour === auj());
    j.p = x ? { u: S.profil.u, phase: x.phase, dom: x.dom, lecons: x.lecons, outil: x.outil } : { u: S.profil.u, phase: null };
    touche("jours");
  }
  return j.p;
}
function serie() {
  let n = 0, j = auj();
  const actif = k => { const x = S.jour[k]; return x && (x.q || x.f || x.l); };
  if (!actif(j)) j = plusJours(j, -1);
  while (actif(j)) { n++; j = plusJours(j, -1); }
  return n;
}
