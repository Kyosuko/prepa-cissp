// L'anglais de l'examen : chaque mot se touche pour sa traduction, les termes ont leur lexique, leurs cartes et leur quiz.
const DICO = new Map(DATA.mots.split(";").map(x => { const i = x.indexOf(":"); return i < 0 ? [x.replace("=", ""), x.replace("=", "")] : [x.slice(0, i), x.slice(i + 1)]; }));
const FORMES_FR = new Map(DATA.formes.split(";").map(x => { const i = x.indexOf(":"); return [x.slice(0, i), x.slice(i + 1)]; }));
const IRREG = new Map(DATA.irr.split(";").map(x => x.split("="))), INVENTES = new Set(DATA.inventes.split(" "));
const cleM = s => s.toLowerCase().replace(/\+/g, " plus").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const ENTREES = DATA.lexique.concat(DATA.sigles).map(x => ({ ...x, id: (x.s ? "s-" : "t-") + cleM(x.t) })), PAR_ID = new Map(ENTREES.map(x => [x.id, x]));
// Un sigle se reconnaît à sa casse exacte (MAC, SaaS), un mot sans tenir compte des majuscules.
const estSigle = t => t.length < 16 && /[A-Z0-9][^ ]*[A-Z0-9+]/.test(t) && !/[a-z]{4}/.test(t);
const FORMES = new Map();
for (const e of ENTREES) for (const t of [e.t, ...e.a]) for (const f of estSigle(t) ? [t, t + "s"] : [t.toLowerCase()]) if (!FORMES.has(f) || e.s) FORMES.set(f, e);
const RXT = new RegExp("(^|[^A-Za-z0-9À-ÿ_-])(" + [...FORMES.keys()].sort((a, b) => b.length - a.length).map(x => x.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&")).join("|") + ")(?![A-Za-z0-9À-ÿ_-])", "gi");
const entree = w => FORMES.get(w) || FORMES.get(w.toLowerCase());
// Mots écrits pareil en français : inutile de les souligner dans une phrase française.
const PAREIL = new Set("production incident incidents audit audits standard standards classification segment segments segmentation certification injection attestation agile substitution transposition amplification collusion identification tunnel proxy quantum hot warm cold object lock guard event exploit sample volatile monitor digest parallel sandbox firewall firewalls".split(" "));

// Texte français déjà échappé : souligne la première apparition de chaque terme d'examen.
function surligne(html, vus = new Set()) {
  return html.split(/(<[^>]*>)/).map((p, i) => i % 2 ? p : p.replace(RXT, (m, av, w) => {
    const e = entree(w); if (!e || !e.d || PAREIL.has(w.toLowerCase()) || vus.has(e.id)) return m;
    vus.add(e.id); return `${av}<span class="t" lang="en" data-a="mot" data-k="${e.id}">${w}</span>`;
  })).join("");
}
const enFr = (s, vus) => surligne(esc(s), vus);
// Texte anglais : tous les mots se touchent, les termes d'examen sont soulignés. marque : passage à mettre en évidence.
function anglais(s, marque) {
  const i = marque ? s.indexOf(marque) : -1;
  if (i >= 0) return anglais(s.slice(0, i)) + `<mark>${anglais(marque)}</mark>` + anglais(s.slice(i + marque.length));
  const simples = x => x.split(/([A-Za-z][A-Za-z'’-]*)/).map((p, k) => k % 2 ? `<span class="m" data-a="mot">${esc(p)}</span>` : esc(p)).join("");
  let h = "", fin = 0;
  s.replace(RXT, (m, av, w, pos) => { const e = entree(w), d = pos + av.length; if (!e) return m; h += simples(s.slice(fin, d)) + `<span class="m${e.d ? " t" : ""}" data-a="mot" data-k="${e.id}">${esc(w)}</span>`; fin = d + w.length; return m; });
  return h + simples(s.slice(fin));
}

// ---- Chercher un mot ----
// Une forme garde sa propre traduction : « encrypted » se lit « chiffré », et renvoie au terme « encryption ».
const pluriel = (w, t) => [t, t + "s", t + "es", t.replace(/y$/, "ies"), t.replace(/^to /, "")].includes(w);
const lire = (e, w) => { const l = w.toLowerCase(), p = FORMES_FR.get(l), pl2 = e.s || pluriel(l, e.t.toLowerCase()); return { id: e.id, d: e.d, t: pl2 && !p ? e.t : w, f: p || (e.s ? `${e.f} : ${bas(e.x)}` : e.f), x: e.s ? "" : e.x, base: !pl2 && e.d ? e : null }; };
function racines(w) {
  const c = [w]; if (IRREG.has(w)) c.push(IRREG.get(w));
  if (/ies$/.test(w)) c.push(w.slice(0, -3) + "y"); if (/es$/.test(w)) c.push(w.slice(0, -1), w.slice(0, -2)); else if (/s$/.test(w) && !/ss$/.test(w)) c.push(w.slice(0, -1));
  if (/ied$/.test(w)) c.push(w.slice(0, -3) + "y"); if (/ed$/.test(w)) c.push(w.slice(0, -1), w.slice(0, -2), w.slice(0, -3));
  if (/ing$/.test(w)) c.push(w.slice(0, -3) + "e", w.slice(0, -3), w.slice(0, -4));
  if (/ly$/.test(w)) c.push(w.slice(0, -2)); return c;
}
function chercheMot(brut) {
  const w = brut.replace(/’/g, "'").replace(/'s?$/, "").trim(), l = w.toLowerCase(), e = FORMES.get(w); if (e) return lire(e, w);
  const cmd = w.length > 2 && w === w.toUpperCase() && DATA.anglais.mots.find(m => m[0].split(" / ").includes(w)); if (cmd) return { t: w, f: cmd[1], x: cmd[2] };
  if (INVENTES.has(l)) return { t: w, f: "nom inventé", x: "Ce produit n'existe pas. Raisonne sans lui." };
  const R = racines(l); for (const r of R) { const y = FORMES.get(r); if (y) return lire(y, r); }
  for (const r of R) if (DICO.has(r)) return { id: "w-" + cleM(r), t: r, f: DICO.get(r), vu: r === l ? "" : w };
  if (l.includes("-")) { const p = l.split("-").map(y => racines(y).map(z => DICO.get(z) || FORMES.get(z)?.f).find(Boolean)); if (p.every(Boolean)) return { id: "w-" + cleM(l), t: l, f: p.join(" + "), g: p.join(" + ") }; }
  return { t: w, f: null };
}
const PAR_SLUG = new Map([...DICO.keys()].map(w => ["w-" + cleM(w), w]));
const carteDe = id => { const e = PAR_ID.get(id); if (e) return { id, d: e.d, r: e.t, v: e.f, x: e.x, en: 1 }; const w = PAR_SLUG.get(id), g = S.f[id]?.[5]; return w ? { id, d: 0, r: w, v: DICO.get(w), en: 1 } : g ? { id, d: 0, r: id.slice(2).replace(/-/g, " "), v: g, en: 1 } : null; };
// Entrée d'une carte touchée : [boîte, jour dû, date, premier jour, 1, traduction si hors dictionnaire]
function noterMot(id, trad) { const e = S.f[id], j = numJour(new Date()); S.f[id] = [0, j, Date.now(), e?.[3] ?? j, 1, ...(trad ? [trad] : [])]; touche("memo"); }

function fermerMot() { $(".mot")?.remove(); $$(".sel").forEach(e => e.classList.remove("sel")); }
document.addEventListener("click", ev => { if ($(".mot") && !ev.target.closest(".mot,[data-a=mot]")) fermerMot(); }, true);
ACT.mot = el => {
  fermerMot(); const r = el.dataset.k ? lire(PAR_ID.get(el.dataset.k), el.textContent) : chercheMot(el.textContent), b = r.base, d = document.createElement("aside");
  el.classList.add("sel"); if (r.id) noterMot(r.id, r.g); d.className = "mot"; d.setAttribute("role", "status");
  d.innerHTML = `<div class="tetemot"><b lang="en">${esc(r.t)}</b><button class="sison" data-a="dire" data-t="${esc(r.t)}" aria-label="Écouter">${ic("son")}</button><button data-a="motfermer" aria-label="Fermer">${ic("croix")}</button></div><p id="mottrad"><strong>${r.f ? esc(r.f) : "Pas dans le dictionnaire"}</strong></p>${b ? `<p>Terme à retenir : <strong lang="en" style="font-size:inherit">${esc(b.t)}</strong>, ${esc(b.f)}.</p>` : ""}${r.x ? `<p>${esc(r.x)}${/[.!?]$/.test(r.x) ? "" : "."}</p>` : ""}${r.id ? `<p class="petit">Gardé dans tes mots à revoir. <button class="lien" data-a="motoublier" data-id="${r.id}">Retirer</button></p>` : r.f ? "" : `<button class="lien siia" data-a="motclaude" data-m="${esc(r.t)}">Demander à ${IA.nom}</button>`}`;
  document.body.append(d); const bas = document.body.classList.contains("focus") ? $(".actions") : $(".onglets"); const z = bas?.getBoundingClientRect(); if (z?.height && z.bottom > innerHeight - 24 && z.top > innerHeight / 2) d.style.bottom = innerHeight - z.top + "px";
};
ACT.motfermer = fermerMot;
ACT.motoublier = e => { const x = S.f[e.dataset.id]; if (x) { S.f[e.dataset.id] = [x[0], x[1], Date.now(), x[3], 0]; touche("memo"); } fermerMot(); };
ACT.motclaude = async e => {
  const m = e.dataset.m, phrase = ($("#enonce") || $(".enonce"))?.textContent || "", p = $("#mottrad"); if (!iaLa()) return; e.remove();
  if (IA.lien) return WEB.ouvrir(p, `${MOI} Dans cette question, que veut dire « ${m} » ?\n\n${phrase.slice(0, 600)}`);
  p.textContent = IA.Nom + " cherche…";
  try { const { text } = await IA.f(`Dans une question d'examen CISSP, que veut dire « ${m} » ? Contexte : ${phrase.slice(0, 400)}\nRéponds en français, 12 mots au maximum, seulement la traduction et une précision si besoin.`); p.textContent = text.trim().slice(0, 160); noterMot("w-" + cleM(m), text.trim().slice(0, 120)); } catch (x) { p.textContent = motif(x); }
};

// ---- Mots-clés d'une question et d'une leçon ----
const FACILES = new Set("a an the of to in on at by for from with and or but if is are be was were has have had do does did can may must will would should could not no yes it its this that these those they them their he she his her you your we who what which when where why how all any each every one two three four five first next best most more less than then after before between during into over under about because so as also only same other another new old big small good bad day week month year time people person user users company data system systems server computer file files network password security team manager employee employees use uses used using need needs want wants make makes made give gives take get help work works two many much some never always now without within up down out off number name main type test question answer".split(" "));
function termesDe(textes, avecExpressions) {
  const v = new Map(); for (const t of textes) t.replace(RXT, (m, av, w) => { const e = entree(w); if (e && !v.has(e.id) && (e.d || avecExpressions && !FACILES.has(e.t))) v.set(e.id, lire(e, w)); return m; });
  return [...v.values()].sort((a, b) => (b.d ? 1 : 0) - (a.d ? 1 : 0));
}
const memeMot = (a, b) => { a = cleM(a); b = cleM(b.normalize("NFD").replace(/[\u0300-\u036f]/g, "")); let i = 0; while (i < a.length && a[i] === b[i]) i++; return i >= Math.min(4, a.length - 1); };
function autresMots(textes, n) {
  const v = new Map(); for (const t of textes) for (const m of t.match(/[A-Za-z][A-Za-z'’-]*/g) || []) { const l = m.toLowerCase(); if (FACILES.has(l) || racines(l).some(x => FACILES.has(x)) || m === m.toUpperCase()) continue; const r = chercheMot(m); if (r.f && r.id?.startsWith("w-") && !memeMot(r.t, r.f) && !v.has(r.id)) v.set(r.id, r); }
  return [...v.values()].slice(0, n);
}
const ligneMot = e => `<li><span class="t" lang="en" data-a="mot" ${PAR_ID.has(e.id) ? `data-k="${e.id}"` : ""}>${esc(e.t)}</span> <span>${esc(e.f)}</span></li>`;
ACT.motscles = e => { const q = parId(R.ids[R.i]), T = [q.q, ...R.ordre.map(k => q.r[k])]; e.remove(); $("#motscles").innerHTML = `<div class="note" style="margin-top:14px"><b class="et">Les mots à comprendre</b><ul class="listemots">${termesDe(T, 1).concat(autresMots(T.map(x => x.replace(RXT, "$1")), 12)).map(ligneMot).join("")}</ul><p class="petit sourd">Tu peux aussi toucher n'importe quel mot de la question.</p></div>`; };
const blocMots = q => { const L = termesDe([q.q, ...q.r]).slice(0, 9); return L.length ? `<details class="aide" style="margin-top:6px"><summary>Les mots-clés de la question : ${L.length}</summary><ul class="listemots" style="padding-bottom:12px">${L.map(ligneMot).join("")}</ul></details>` : ""; };
const termesLecon = l => { const x = DATA.plus[l.id] || {}; return termesDe([l.en, (x.i || "") + "\n" + l.c + "\n" + (x.x || "")]).filter(e => !PAREIL.has(e.t.toLowerCase())).map(e => lire(PAR_ID.get(e.id), PAR_ID.get(e.id).t)); };
const blocMotsLecon = l => { const L = termesLecon(l); return L.length > 2 ? `<details class="aide motsl"><summary>Les mots-clés de la leçon : ${L.length}</summary><ul class="listemots">${L.map(ligneMot).join("")}</ul><button class="btn vide" style="margin:6px 0 14px" data-a="tlecon" data-id="${esc(l.id)}">Les apprendre en cartes</button></details>` : ""; };

// ---- Cartes : 15 nouveaux mots-clés par jour, le domaine du moment d'abord ----
const parJour = () => S.profil.mots ?? 15;
function cartesCles(sigles) {
  const D = S.profil.date ? planDuJour()?.dom || [] : [], L = ENTREES.filter(x => !!x.s === !!sigles), E = L.filter(x => !x.d), r = [];
  // Une expression courante tous les quatre termes : elles servent dans toutes les questions.
  L.filter(x => x.d).sort((a, b) => (D.includes(b.d) ? 1 : 0) - (D.includes(a.d) ? 1 : 0)).forEach((x, i) => { r.push(x); if (i % 4 === 3 && E.length) r.push(E.shift()); });
  return r.concat(E).map(x => carteDe(x.id));
}
const mesMots = () => Object.entries(S.f).filter(([, e]) => e[4] === 1).sort((a, b) => b[1][2] - a[1][2]).map(([id]) => carteDe(id)).filter(Boolean);
const motsDus = () => { const v = new Map(); for (const c of fichesDues(mesMots(), 0).concat(fichesDues(cartesCles(0), parJour()))) v.set(c.id, c); return [...v.values()]; };
ACT.tlancer = () => { const L = motsDus(); fStart((L.length ? L : melanger(cartesCles(0).filter(c => S.f[c.id]))).slice(0, 30), "anglais"); };
ACT.slancer = () => { const L = fichesDues(cartesCles(1), 10); fStart((L.length ? L : melanger(cartesCles(1))).slice(0, 20), "anglais"); };
ACT.wlancer = () => { const M = mesMots(), L = fichesDues(M, 0); fStart(melanger(L.length ? L : M).slice(0, 30), "anglais"); };
ACT.tlecon = e => fStart(termesLecon(lecon(e.dataset.id)).map(x => carteDe(x.id)), "anglais");

// ---- Quiz de mots : le terme anglais, quatre sens français ----
let QM = null;
ACT.qmots = () => { const T = ENTREES.filter(x => !x.s), vus = melanger(T.filter(x => S.f[x.id])), nv = melanger(T.filter(x => !S.f[x.id])); n = Math.min(8, vus.length); QM = { L: melanger(vus.slice(0, n).concat(nv.slice(0, 12 - n))), i: 0, ok: 0, rate: [], t: Date.now() }; qmPoser(); };
function qmPoser() {
  const e = QM.L[QM.i], autres = melanger(ENTREES.filter(x => !x.s && x.d === e.d && x.id !== e.id && x.f !== e.f)).slice(0, 3); QM.fait = false;
  activite(`${barre(QM.i / QM.L.length, `${QM.ok}`)}<p class="sourd petit">${e.d ? "Domaine " + e.d : "Expression courante"}. Que veut dire ${e.d ? "ce terme" : "cette expression"} ?</p><div class="enonce" lang="en" style="font:800 clamp(30px,8vw,44px)/1.08 var(--titre);min-height:16vh;display:grid;align-content:center">${esc(e.t)}</div><button class="lien sison" data-a="dire" data-t="${esc(e.t)}">${ic("son")}Écouter</button><div class="opts" style="margin-top:8px">${melanger([e, ...autres]).map(x => `<button class="opt" style="grid-template-columns:1fr" data-a="qmrep" data-id="${x.id}"><span>${esc(x.f)}</span></button>`).join("")}</div><div id="qmret" aria-live="polite"></div>`);
}
ACT.qmrep = b => {
  if (QM.fait) return; QM.fait = true; const e = QM.L[QM.i], ok = b.dataset.id === e.id; if (ok) QM.ok++; else { QM.rate.push(e); noterMot(e.id); }
  $$(".opt").forEach(o => { o.disabled = true; o.classList.add(o.dataset.id === e.id ? "juste" : o === b ? "faux" : "pale"); }); $("#cpt").textContent = QM.ok;
  $("#qmret").innerHTML = `<div class="verdict"><h2>${ok ? "Juste" : "Faux"}</h2><p><strong lang="en">${esc(e.t)}</strong> : ${esc(e.f)}.${e.x ? " " + esc(e.x) + "." : ""}</p></div><div class="actions"><button class="btn acc" data-a="qmsuite">${QM.i + 1 < QM.L.length ? "Suivant" : "Résultat"}</button></div>`;
  $("#qmret .verdict").scrollIntoView({ block: "center" });
};
ACT.qmsuite = () => { if (++QM.i < QM.L.length) return qmPoser(); noterOutil("anglais"); activite(`<div style="padding:26px 0"><div class="score">${QM.ok}/${QM.L.length}</div><p style="margin-top:12px">En ${Math.round((Date.now() - QM.t) / 1000)} secondes.${QM.rate.length ? " Les mots ratés reviendront dans tes cartes." : ""}</p></div>${QM.rate.length ? `<h2 style="margin-bottom:10px">À retenir</h2><ul class="listemots">${QM.rate.map(ligneMot).join("")}</ul>` : ""}<div class="actions"><button class="btn vide" data-a="sortir">Terminer</button><button class="btn acc" data-a="qmots">Rejouer</button></div>`); };

// ---- Écrans ----
let LXD = 1, LXQ = "";
const ligneLex = e => `<li><div class="ligne"><span class="corps"><b lang="en">${esc(e.t)}</b><span>${esc(e.f)}. <span class="sourd">${esc(e.x)}</span></span></span><button class="fin sison" style="min-width:44px;min-height:44px;text-align:center" data-a="dire" data-t="${esc(e.t)}" aria-label="Écouter ${esc(e.t)}">${ic("son")}</button></div></li>`;
function resultatsLex() {
  const q = cleM(LXQ.normalize("NFD").replace(/[\u0300-\u036f]/g, "")).replace(/-/g, " "), plat = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ");
  const L = q ? ENTREES.filter(e => plat([e.t, e.f, ...e.a].join(" ")).includes(q)).slice(0, 60) : ENTREES.filter(e => e.d === LXD).sort((a, b) => a.t.toLowerCase() < b.t.toLowerCase() ? -1 : 1);
  if (q && !L.length) { const w = [...DICO].filter(([k, v]) => k.startsWith(q) || plat(v).split(" ").includes(q)).slice(0, 20); return w.map(([k, v]) => ligneLex({ t: k, f: v, x: "" })).join("") || `<li><p style="padding:14px 0">Rien trouvé. Demande à ${IA.nom} dans son onglet.</p></li>`; }
  return L.map(ligneLex).join("");
}
VUES.lexique = () => `<section class="bande" style="max-width:860px"><a class="retour" href="#anglais">${ic("ret")}Anglais</a><div class="tete2"><h1>Lexique</h1><p class="sourd">${ENTREES.length} termes et sigles de l'examen. Cherche en anglais ou en français.</p></div><label class="vh" for="lxq">Chercher un mot</label><input type="text" id="lxq" value="${esc(LXQ)}" placeholder="Chercher : escrow, brevet, RPO…" autocomplete="off" style="margin-bottom:12px"><div class="puces" style="margin-bottom:16px">${DATA.domaines.map(x => [x.d, `${x.d}. ${x.court}`]).concat([[0, "Expressions"]]).map(([v, t]) => `<button class="puce" data-a="lxd" data-v="${v}" aria-pressed="${!LXQ && LXD === v}">${t}</button>`).join("")}</div><ul class="lignes" id="lxl">${resultatsLex()}</ul></section>`;
APRES.lexique = () => { const i = $("#lxq"); i.oninput = () => { LXQ = i.value; $("#lxl").innerHTML = resultatsLex(); $$("[data-a=lxd]").forEach(b => b.setAttribute("aria-pressed", !LXQ && +b.dataset.v === LXD)); }; };
ACT.lxd = e => { LXD = +e.dataset.v; LXQ = ""; rendre(true); };
const pageMots = (titre, texte, L) => `<section class="bande" style="max-width:860px"><a class="retour" href="#anglais">${ic("ret")}Anglais</a><div class="tete2"><h1>${titre}</h1><p class="sourd">${texte}</p></div><ul class="lignes">${L.map(m => `<li><div class="ligne"><span class="corps"><b lang="en">${esc(m[0])}</b><span>${esc(m[1])} <span class="sourd">${esc(m[2])}</span></span></span><button class="fin sison" style="min-width:44px;min-height:44px;text-align:center" data-a="dire" data-t="${esc(m[0].replace(/…/g, ""))}" aria-label="Écouter">${ic("son")}</button></div></li>`).join("")}</ul></section>`;
