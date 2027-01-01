// Calculs purs : dates, test adaptatif, répétition espacée, planning. Aucun accès à la page.
const JOUR = 864e5;
const iso = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const deIso = s => { const [a, m, j] = s.split("-").map(Number); return new Date(a, m - 1, j); };
const numJour = d => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / JOUR);
const ecart = (a, b) => numJour(deIso(b)) - numJour(deIso(a));
const plusJours = (s, n) => { const d = deIso(s); d.setDate(d.getDate() + n); return iso(d); };
const melanger = t => { const a = t.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const somme = t => t.reduce((a, b) => a + b, 0);
const domDe = q => +q.o[0];

// ---- Test adaptatif ----
// Modèle à 3 paramètres simplifié. Le seuil correspond à environ 67 % de réussite sur des questions de niveau 2.
const SEUIL = 0.3;
const GRILLE = Array.from({ length: 81 }, (_, i) => -4 + i * 0.1);
const hacher = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const difficulte = q => [0, -1.2, 0, 1.1][q.n] + ((hacher(q.id) % 71) / 100 - 0.35);
const proba = (t, b) => 0.2 + 0.8 / (1 + Math.exp(-1.2 * (t - b)));
// rep : [{ b, ok }] → niveau estimé t et erreur standard se
function estimer(rep, mu = 0) {
  const l = GRILLE.map(t => { let x = -((t - mu) ** 2) / 2; for (const r of rep) { const p = proba(t, r.b); x += Math.log(r.ok ? p : 1 - p); } return x; });
  const mx = Math.max(...l), w = l.map(x => Math.exp(x - mx)), s = somme(w);
  let m = 0, v = 0;
  GRILLE.forEach((t, i) => { m += t * w[i] / s; });
  GRILLE.forEach((t, i) => { v += (t - m) ** 2 * w[i] / s; });
  return { t: m, se: Math.sqrt(v) };
}

const FORMATS = {
  complet: { min: 100, max: 150, pre: 25, duree: 180 * 60000, nom: "Examen complet" },
  express: { min: 40, max: 40, pre: 0, duree: 60 * 60000, nom: "Express" }
};

function nouvelExamen(mode, poids) {
  const f = FORMATS[mode];
  const pre = f.pre ? melanger(Array.from({ length: f.min }, (_, i) => i)).slice(0, f.pre) : [];
  return { id: "x" + Date.now(), mode, poids, pre, debut: Date.now(), reste: f.duree, suite: [], cour: null, ordre: null, fini: null };
}
// Choisit la question : domaine le plus en retard sur son poids, puis difficulté proche du niveau estimé.
function choisirQuestion(ex, banque, vues) {
  const pris = new Set(ex.suite.map(r => r.id)), n = ex.suite.length, parDom = {};
  for (const r of ex.suite) parDom[r.d] = (parDom[r.d] || 0) + 1;
  const dispo = {};
  for (const q of banque) if (!pris.has(q.id)) (dispo[domDe(q)] ||= []).push(q);
  const doms = Object.keys(dispo).map(Number);
  if (!doms.length) return null;
  const manque = d => (ex.poids[d] || 0) / 100 * (n + 1) - (parDom[d] || 0) + Math.random() * 0.15;
  const d = doms.map(x => [x, manque(x)]).sort((a, b) => b[1] - a[1])[0][0];
  // Le premier item est nettement sous le seuil, comme à l'examen réel.
  const cible = n === 0 ? -1.2 : estimer(notees(ex)).t;
  const recent = Date.now() - 6 * JOUR;
  const cout = q => Math.abs(difficulte(q) - cible) + ((vues[q.id]?.[2] || 0) > recent ? 0.7 : 0) + Math.random() * 0.35;
  return dispo[d].map(q => [q, cout(q)]).sort((a, b) => a[1] - b[1])[0][0];
}
const notees = ex => ex.suite.filter(r => !r.pre).map(r => ({ b: r.b, ok: r.ok }));
// Applique les trois règles ISC2 : intervalle de confiance à 95 %, longueur maximale, temps écoulé.
function regleArret(ex, tempsFini) {
  const f = FORMATS[ex.mode], n = ex.suite.length, e = estimer(notees(ex));
  if (tempsFini) return n < f.min ? { regle: "temps", reussi: false, court: true } : { regle: "temps", reussi: e.t >= SEUIL };
  if (n >= f.min && f.max > f.min && Math.abs(e.t - SEUIL) > 1.96 * e.se) return { regle: "confiance", reussi: e.t > SEUIL };
  if (n >= f.max) return { regle: "longueur", reussi: e.t >= SEUIL };
  return null;
}
// Tient compte de la difficulté : quatre réponses justes sur des questions dures valent plus que sur des faciles.
function niveauDomaine(rep) {
  const e = estimer(rep, SEUIL).t - SEUIL;
  return e >= 0.25 ? "au-dessus" : e > -0.25 ? "proche" : "en dessous";
}

// ---- Répétition espacée ----
const PALIERS = [0, 1, 3, 7, 16, 35];
function noterFiche(etat, note, auj) {
  let b = etat?.[0] || 0;
  if (note === 0) b = 0; else if (note === 2) b = Math.min(5, b + 1);
  return [b, auj + (note === 0 ? 0 : note === 1 ? 1 : PALIERS[b]), Date.now()];
}

// ---- Maîtrise d'un domaine : bonnes réponses sur les 40 dernières, pleine valeur à partir de 20 réponses ----
const maitrise = s => { const n = (s || "").length; return n ? (s.split("1").length - 1) / Math.max(n, 20) : 0; };
const estime = s => ((s || "").split("1").length - 1 + 2) / ((s || "").length + 4);

// ---- Planning ----
// p : { debut, date, jours:[0-6], minutes } ; lecons : [{ id, d, min }] non lues, dans l'ordre ; est : { d: 0..1 }
function planifier(p, lecons, est, poids, auj) {
  if (!p.date || p.date <= auj) return [];
  const debut = p.debut && p.debut < p.date ? p.debut : auj, tous = [];
  for (let s = debut; s < p.date; s = plusJours(s, 1)) if (p.jours.includes(deIso(s).getDay())) tous.push(s);
  const n = tous.length;
  if (!n) return [];
  const nS = n < 6 ? Math.min(1, n - 1) : Math.max(3, Math.round(n * 0.16));
  const nC = n < 6 ? 0 : Math.round(n * 0.22);
  const phase = i => i < n - nS - nC ? "A" : i < n - nS ? "C" : "S";
  const plan = tous.map((j, i) => ({ jour: j, phase: phase(i), dom: [], lecons: [], outil: null })).filter(x => x.jour >= auj);
  // Phase A : les leçons restantes, étalées. Un domaine faible reçoit plus de temps.
  let zone = plan.filter(x => x.phase === "A");
  if (!zone.length && lecons.length) zone = plan.filter(x => x.phase === "C");
  if (!zone.length) zone = plan.slice(0, 1);
  const cout = lecons.map(l => l.min * (1.5 - (est[l.d] ?? 0.5)) * poids[l.d]);
  const total = somme(cout) || 1;
  let cumul = 0;
  lecons.forEach((l, i) => {
    const k = Math.min(zone.length - 1, Math.floor(cumul / total * zone.length));
    zone[k].lecons.push(l.id);
    if (!zone[k].dom.includes(l.d)) zone[k].dom.push(l.d);
    cumul += cout[i];
  });
  let dernier = lecons[0]?.d || 1;
  for (const x of zone) { if (!x.dom.length) x.dom = [dernier]; else dernier = x.dom[x.dom.length - 1]; }
  // Phase A : la logique une séance sur deux, un autre outil court entre deux.
  const iA = tous.length - plan.length;
  plan.filter(x => x.phase === "A").forEach((x, i) => { const k = i + iA; x.outil = k % 2 ? ["duel", "associer", "process", "pas"][(k - 1) / 2 % 4] : "logique"; });
  // Phase C : les domaines les plus rentables d'abord, un outil différent chaque jour.
  const faibles = Object.keys(poids).map(Number).sort((a, b) => (1.2 - (est[b] ?? 0.5)) * poids[b] - (1.2 - (est[a] ?? 0.5)) * poids[a]);
  const outils = ["logique", "associer", "pas", "duel", "anglais", "process"];
  plan.filter(x => x.phase === "C").forEach((x, i) => {
    for (const d of [faibles[(2 * i) % 8], faibles[(2 * i + 1) % 8]]) if (!x.dom.includes(d)) x.dom.push(d);
    x.outil = outils[i % 6];
  });
  // Phase S : examens blancs, corrections entre deux, veille légère.
  const sim = plan.filter(x => x.phase === "S");
  let complets = 0;
  sim.forEach((x, i) => {
    const we = [0, 6].includes(deIso(x.jour).getDay());
    if (i === sim.length - 1 && sim.length > 1) x.outil = "veille";
    else if (we && complets < 3) { x.outil = "cat"; complets++; }
    else x.outil = i % 2 ? "erreurs" : "express";
  });
  if (!complets && sim.length > 1) sim[0].outil = "cat";
  return plan;
}

if (typeof module !== "undefined") module.exports = { iso, deIso, ecart, plusJours, estimer, nouvelExamen, choisirQuestion, regleArret, notees, difficulte, proba, planifier, noterFiche, maitrise, estime, domDe, FORMATS, SEUIL };
