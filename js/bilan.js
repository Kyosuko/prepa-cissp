// Mode CAT, résultats, planning, réglages.

// ---- Mode CAT ----
let EX = null, exMinuteur = 0;
const PHRASE_REGLE = (r, n) => r.court ? "Temps écoulé avant 100 questions : c'est un échec automatique, comme à l'examen réel."
  : r.regle === "confiance" ? `Arrêt à la question ${n} : ton niveau est ${r.reussi ? "au-dessus" : "en dessous"} du seuil, avec 95 % de confiance.`
  : r.regle === "temps" ? `Temps écoulé. Ton niveau final est ${r.reussi ? "au-dessus" : "en dessous"} du seuil.`
  : `Tu es allé au bout des ${n} questions. Ton niveau final est ${r.reussi ? "au-dessus" : "en dessous"} du seuil.`;
VUES.examen = a => {
  if (a) return rapport(a);
  const c = enCours(), L = Object.entries(S.ex).sort((x, y) => y[1].t - x[1].t);
  return `<section class="bande" style="max-width:860px">${RETOUR}<div class="tete2"><h1>Mode CAT</h1><p class="sourd">Chaque réponse change la question suivante. Tu auras souvent l'impression d'échouer : c'est normal, le test vise une réussite sur deux.</p></div>
  ${c ? `<div class="note piege" style="margin-bottom:22px"><b class="et">Un examen est en cours</b>Question ${c.suite.length + 1}, il reste ${duree(c.reste)}.<div class="btns" style="margin-top:12px"><button class="btn" data-a="reprendre">Reprendre</button><button class="btn vide" data-a="exabandon" style="border-color:var(--sur);color:var(--sur)">Abandonner</button></div></div>` : `<div class="btns" style="margin-bottom:26px"><button class="btn acc" data-a="exlancer" data-m="complet">Examen complet, 3 h</button><button class="btn" data-a="exlancer" data-m="express">Express, 40 questions, 1 h</button></div>`}
  <div class="lecon"><h3 style="margin-top:0">Les règles, comme le jour J</h3><ul><li>100 à 150 questions, en anglais, réparties selon le poids officiel des domaines.</li><li>25 questions ne comptent pas, et tu ne sais pas lesquelles.</li><li>Pas de retour en arrière, pas de correction pendant l'épreuve.</li><li>À partir de 100 questions, l'examen s'arrête dès que le résultat est sûr à 95 %.</li><li>Ici, le chrono se met en pause si tu quittes l'appli. Au centre d'examen, non.</li></ul><p class="sourd petit">Simulation d'entraînement : l'ISC2 ne publie ni sa banque ni sa formule de score.</p></div>
  ${L.length ? `<h2 style="margin:28px 0 10px">Mes examens</h2><ul class="lignes">${L.map(([id, x]) => ligne({ h: "examen-" + id, icone: x.reussi ? "oui" : "non", t: `${FORMATS[x.mode].nom}, ${x.reussi ? "réussi" : "échoué"}`, s: `${dateFr(new Date(x.t))}, ${x.ok} justes sur ${x.n}` })).join("")}</ul>` : ""}</section>`;
};
ACT.exlancer = e => { EX = nouvelExamen(e.dataset.m, poids()); exSuivante(); };
ACT.reprendre = () => { EX = JSON.parse(JSON.stringify(enCours())); if (EX.cour && parId(EX.cour)) exPoser(); else exSuivante(); };
ACT.exabandon = e => { if (e.dataset.sur) { garderSession(null); rendre(); } else { e.dataset.sur = 1; e.textContent = "Confirmer l'abandon"; } };
const exGarder = () => { const { choix, tick, sq, ...x } = EX; garderSession(x); };
function exSuivante() { const q = choisirQuestion(EX, DATA.q, S.q); if (!q) return exFin(regleArret(EX, true)); EX.cour = q.id; EX.ordre = melanger([0, 1, 2, 3]); exGarder(); exPoser(); }
function exPoser() {
  const q = parId(EX.cour), f = FORMATS[EX.mode]; EX.choix = null; EX.sq = 0; EX.tick = Date.now(); document.body.dataset.ex = "1";
  activite(`${barre(EX.suite.length / f.max, `<span id="chrono">${heure(EX.reste)}</span>`)}<p class="sourd petit">Question ${EX.suite.length + 1}${f.min === f.max ? ` sur ${f.max}` : ""}</p><div class="enonce" lang="en">${esc(q.q)}</div>${opts(q, EX.ordre, null)}<div class="actions" id="actions"><button class="btn" data-a="exvalider" disabled>Valider définitivement</button></div>`);
  clearInterval(exMinuteur); exMinuteur = setInterval(exTic, 1000);
  quitter = () => { clearInterval(exMinuteur); delete document.body.dataset.ex; exGarder(); };
}
const heure = ms => { const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s % 60).padStart(2, "0"); };
// Un écart de plus de 2 s signifie que l'appli était en arrière-plan : on ne le compte pas.
function exTic() { const n = Date.now(), d = Math.min(2000, n - EX.tick); EX.tick = n; EX.reste -= d; EX.sq += d / 1000; const c = $("#chrono"); if (c) c.textContent = heure(EX.reste); if (EX.reste <= 0) exFin(regleArret(EX, true)); }
ACT.exvalider = () => {
  if (EX.choix == null || EX.fini) return; const q = parId(EX.cour), c = EX.choix, b = Math.round(difficulte(q) * 100) / 100;
  EX.suite.push({ id: q.id, d: domDe(q), b, ok: c === 0, pre: EX.pre.includes(EX.suite.length), c, s: Math.round(EX.sq) });
  const e = estimer(notees(EX)); EX.suite[EX.suite.length - 1].e = [Math.round(e.t * 100) / 100, Math.round(e.se * 100) / 100];
  noterReponse(q, c, EX.sq, true);
  const r = regleArret(EX, false); r ? exFin(r) : exSuivante();
};
function exFin(r) {
  EX.fini = true; clearInterval(exMinuteur); quitter = null; delete document.body.dataset.ex; garderSession(null);
  if (!EX.suite.length) return rendre();
  S.ex[EX.id] = { t: Date.now(), mode: EX.mode, n: EX.suite.length, ok: EX.suite.filter(x => x.ok).length, reussi: r.reussi, regle: r.regle, court: !!r.court, prog: programme(), r: EX.suite.map(x => [x.id, x.c, x.s, x.pre ? 1 : 0, ...x.e]) };
  touche("examens"); noterOutil(EX.mode === "complet" ? "cat" : "express"); setTimeout(ameliorerSeule, 4000); aller("examen-" + EX.id);
}
function rapport(id) {
  const x = S.ex[id]; if (!x) return VUES.examen();
  const L = x.r.filter(r => parId(r[0])), dom = {}; L.forEach(r => { const d = domDe(parId(r[0])); (dom[d] ||= []).push({ b: difficulte(parId(r[0])), ok: r[1] === 0 }); });
  const moy = somme(L.map(r => r[2])) / L.length, rate = L.filter(r => r[1] !== 0);
  return `<section class="bande" style="max-width:980px"><a class="retour" href="#examen">${ic("ret")}Mode CAT</a><div class="tete2"><h1 style="font-size:clamp(56px,16vw,110px)">${x.reussi ? "Réussi" : "Échoué"}</h1><p>${PHRASE_REGLE(x, x.n)}</p><p class="sourd">${FORMATS[x.mode].nom} du ${dateFr(new Date(x.t))}. ${x.ok} justes sur ${x.n}, ${Math.round(moy)} s par question.</p></div>
  <h2>Ton niveau, question après question</h2><p class="sourd petit" style="margin:6px 0 10px">La zone claire est la marge d'erreur. L'examen s'arrête quand elle quitte le seuil.</p><div style="position:relative"><svg class="graphe" id="gx" role="img" tabindex="0" aria-label="Niveau estimé à la fin : ${x.reussi ? "au-dessus" : "en dessous"} du seuil"></svg><div id="gb" class="bulleg cache"></div></div>
  <h2 style="margin:30px 0 8px">Par domaine</h2><div class="lecon" style="max-width:none"><table><thead><tr><th>Domaine</th><th>Justes</th><th>Niveau</th></tr></thead><tbody>${DATA.domaines.filter(y => dom[y.d]).map(y => `<tr><td>${y.d}. ${esc(y.fr)}</td><td>${dom[y.d].filter(r => r.ok).length}/${dom[y.d].length}</td><td style="white-space:nowrap;padding-right:0"><strong>${niveauDomaine(dom[y.d])}</strong></td></tr>`).join("")}</tbody></table></div>
  <div class="btns" style="margin-top:22px"><button class="btn acc siia" data-a="anaex" data-id="${id}">Analyser avec l'IA</button>${rate.length ? `<button class="btn" data-a="exrefaire" data-id="${id}">Refaire mes ${rate.length} erreurs</button>` : ""}</div><div class="ia ${S.ana[id] ? "" : "cache"}" id="ana" style="margin-top:18px">${S.ana[id] ? mdIA(S.ana[id].x) : ""}</div>
  <h2 style="margin:30px 0 10px">Correction</h2><ul class="lignes">${L.map((r, i) => { const q = parId(r[0]), ok = r[1] === 0; return `<li><details class="rev"><summary class="ligne"><span class="case ${ok ? "oui" : ""}">${ic(ok ? "ok" : "croix")}</span><span class="corps petit"><span class="sourd">Question ${i + 1}, domaine ${domDe(q)}, ${r[2]} s${r[3] ? ", non notée" : ""}</span><span lang="en">${esc(q.q)}</span></span></summary><div class="lecon" style="padding:0 0 16px 44px"><p lang="en"><strong>${esc(q.r[0])}</strong></p>${ok ? "" : `<p class="sourd" lang="en">Ta réponse : ${esc(q.r[r[1]])}</p>`}<p>${enFr(q.e)}</p>${blocMots(q)}</div></details></li>`; }).join("")}</ul></section>`;
}
ACT.anaex = e => { const x = S.ex[e.dataset.id]; e.disabled = true; analyser(e.dataset.id, $("#ana"), x.r.filter(r => r[1] !== 0).map(r => r[0]), `Il vient de finir un examen blanc adaptatif (${FORMATS[x.mode].nom}) : ${x.reussi ? "réussi" : "échoué"}, ${x.ok} justes sur ${x.n}, ${Math.round(somme(x.r.map(r => r[2])) / x.n)} secondes par question.`, chiffresGlobaux()).then(() => { e.disabled = false; }); };
ACT.exrefaire = e => lancer({ titre: "Erreurs de l'examen", outil: "erreurs", ids: S.ex[e.dataset.id].r.filter(r => r[1] !== 0 && parId(r[0])).map(r => r[0]) });
APRES.examen = id => {
  const x = S.ex[id], svg = $("#gx"); if (!x || !svg) return;
  const pts = x.r.map(r => [r[4], r[5]]), N = pts.length; let geo = null;
  const tracer = () => {
    const W = svg.clientWidth, H = svg.clientHeight, g = 8, dr = 8, h = 10, b = 26, ymax = Math.min(3, Math.max(1.4, ...pts.map(p => p[0] + 1.96 * p[1]))), ymin = Math.max(-3, Math.min(-1.2, ...pts.map(p => p[0] - 1.96 * p[1])));
    const X = i => g + i / Math.max(1, N - 1) * (W - g - dr), Y = v => h + (ymax - Math.max(ymin, Math.min(ymax, v))) / (ymax - ymin) * (H - h - b), f = n => n.toFixed(1);
    const haut = pts.map((p, i) => `${f(X(i))},${f(Y(p[0] + 1.96 * p[1]))}`), bas = pts.map((p, i) => `${f(X(i))},${f(Y(p[0] - 1.96 * p[1]))}`).reverse();
    const reperes = [1, 50, 100, 150].filter(n => n <= N && (n === 1 || N - n > 12 || n === N)); if (!reperes.includes(N)) reperes.push(N);
    geo = { X, Y, W, H, b };
    svg.innerHTML = `<polygon points="${haut.concat(bas).join(" ")}" fill="var(--ink)" opacity=".1"/><line x1="${g}" x2="${W - dr}" y1="${f(Y(SEUIL))}" y2="${f(Y(SEUIL))}" stroke="var(--sourd)" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${W - dr}" y="${f(Y(SEUIL) + (pts[N - 1][0] >= SEUIL ? 17 : -7))}" text-anchor="end" fill="var(--sourd)" font-size="14">Seuil</text><polyline points="${pts.map((p, i) => `${f(X(i))},${f(Y(p[0]))}`).join(" ")}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${f(X(N - 1))}" cy="${f(Y(pts[N - 1][0]))}" r="6" fill="var(--acc)" stroke="var(--bg)" stroke-width="2"/>${reperes.map(n => `<text x="${f(X(n - 1))}" y="${H - 6}" text-anchor="${n === 1 ? "start" : n === N ? "end" : "middle"}" fill="var(--sourd)" font-size="13">${n}</text>`).join("")}<line id="gl" y1="${h}" y2="${H - b}" stroke="var(--sourd)" stroke-width="1" visibility="hidden"/>`;
  };
  let k = N - 1; const bulle = $("#gb");
  const montrer = i => { k = Math.max(0, Math.min(N - 1, i)); const l = $("#gl"), px = geo.X(k); l.setAttribute("x1", px); l.setAttribute("x2", px); l.setAttribute("visibility", "visible"); const r = x.r[k], q = parId(r[0]); bulle.classList.remove("cache"); bulle.textContent = `Question ${k + 1}, ${r[1] === 0 ? "juste" : "ratée"}${q ? ", domaine " + domDe(q) : ""}. Niveau ${r[4] >= SEUIL ? "au-dessus" : "en dessous"} du seuil`; bulle.style.left = Math.max(0, Math.min(geo.W - 220, px - 110)) + "px"; };
  const cacher = () => { $("#gl")?.setAttribute("visibility", "hidden"); bulle.classList.add("cache"); };
  svg.onpointermove = svg.onpointerdown = e => { const c = svg.getBoundingClientRect(); montrer(Math.round((e.clientX - c.left - 8) / (geo.W - 16) * (N - 1))); };
  svg.onpointerleave = svg.onblur = cacher; svg.onfocus = () => montrer(k);
  svg.onkeydown = e => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); montrer(k + (e.key === "ArrowLeft" ? -1 : 1)); } };
  const ro = new ResizeObserver(tracer); ro.observe(svg); quitter = () => ro.disconnect();
};

// ---- Résultats ----
function criteres() {
  const m = DATA.domaines.map(x => niveau(x.d)), cat = Object.values(S.ex).filter(x => x.mode === "complet" && x.reussi).length, T = toutesLecons().length, lues = nbLues();
  const j = Object.values(S.jour), n = somme(j.map(x => x.q || 0)), s = somme(j.map(x => x.s || 0)), ry = n ? s / n : 0, su = cartes().filter(c => (S.f[c.id]?.[0] || 0) >= 3).length;
  const val = DATA.domaines.filter(x => estValide(x.d)).length, obj = objectifsAcquis(), lg = logiqueAcquise();
  // Dans l'ordre où on les atteint. [texte, avancement, atteint, lien]
  return [
    ["Lire toutes les leçons", `${lues} sur ${T}`, lues >= T, "cours"],
    ["Répondre par la logique à 30 questions sur 36", `${lg} sur 30`, lg >= 30, "logique"],
    ["Valider les 8 domaines", `${val} sur 8`, val >= 8, "validation"],
    ["Acquérir 55 des 62 objectifs officiels", `${obj} sur 55`, obj >= 55, "programme"],
    ["Avoir 75 % de maîtrise dans chaque domaine", `${m.filter(x => x >= .75).length} sur 8`, m.every(x => x >= .75), "quiz"],
    ["Bien savoir 80 % des fiches", `${pct(su / cartes().length)} %`, su / cartes().length >= .8, "fiches"],
    ["Répondre en moins de 90 secondes", n ? Math.round(ry) + " s" : "pas encore", n >= 50 && ry <= 90, "anglais"],
    ["Réussir deux examens blancs complets", `${Math.min(cat, 2)} sur 2`, cat >= 2, "examen"]
  ];
}
VUES.bilan = () => {
  const n = totalReponses(), J = Object.values(S.jour), q = somme(J.map(x => x.q || 0)), ok = somme(J.map(x => x.ok || 0)), C = criteres(), err = aRevoir(), g = S.ana.global;
  const auj0 = deIso(auj()), dec = (auj0.getDay() + 6) % 7, nbj = 12 * 7 - (6 - dec), mx = Math.max(20, ...J.map(x => (x.q || 0) + (x.f || 0)));
  const cases = Array.from({ length: nbj }, (_, i) => { const k = plusJours(auj(), i - nbj + 1), x = S.jour[k], v = x ? (x.q || 0) + (x.f || 0) + (x.l || 0) * 5 : 0; return `<i title="${dateFr(k)} : ${x ? `${x.q || 0} questions, ${x.f || 0} fiches, ${pl(x.l || 0, "leçon")}` : "rien"}" style="${v ? `background:color-mix(in srgb,var(--ink) ${Math.round(25 + 75 * Math.min(1, v / mx))}%,var(--champ))` : ""}"></i>`; }).join("");
  if (!n) return `<section class="bande"><div class="tete2"><h1>Résultats</h1><p class="sourd">Rien à montrer pour l'instant. Le test de positionnement remplit cette page en 25 minutes : 3 questions par domaine, et tu sais par où commencer.</p></div><div class="btns"><button class="btn acc" data-a="positionnement">Faire le test, 24 questions</button><a class="btn vide" href="#programme">Voir le programme officiel</a></div></section>${ville()}`;
  return `<section class="bande"><div class="tete2"><h1>Résultats</h1><p class="sourd">${pl(n, "réponse")}, ${pct(ok / Math.max(1, q))} % de justes.</p></div>
  <div class="grille2"><div><h2 class="grp">Maîtrise par domaine</h2><ul class="lignes">${DATA.domaines.map(({ d, fr }) => { const m = niveau(d), e = err.filter(x => domDe(x) === d).length; return `<li><a class="ligne" href="#cours-${d}"><span class="num">${d}</span><span class="corps"><b>${esc(fr)}</b><span class="jauge but75"><i style="width:${m * 100}%"></i></span><span class="sourd petit">${pl(S.dom[d]?.n || 0, "réponse")}${e ? `, ${e} à revoir` : ""}</span></span><span class="fin">${pct(m)} %</span></a></li>`; }).join("")}</ul><p class="sourd petit" style="margin-top:10px">Calculée sur tes 40 dernières réponses, pleine valeur à partir de 20. Le trait marque 75 %.</p></div>
  <div><h2 class="grp">Prêt à passer ?</h2>${verdict(C)}<div style="border-top:2px solid var(--ink)">${C.map(c => `<a class="critere" href="#${c[3]}"><span class="case ${c[2] ? "oui" : ""}">${c[2] ? ic("ok") : ""}</span><span>${c[0]}</span><span style="font-weight:600">${c[1]}</span></a>`).join("")}</div><p class="sourd petit" style="margin-top:10px">Des repères d'entraînement, pas des seuils de l'ISC2.</p>
  <div class="siia"><h2 class="grp">Analyse de l'IA</h2><div class="btns"><button class="btn acc" data-a="anaglobal">${g ? "Refaire l'analyse" : "Analyser mes résultats"}</button></div><div class="ia ${g ? "" : "cache"}" id="ana" style="margin-top:14px">${g ? mdIA(g.x) : ""}</div>${g ? `<p class="sourd petit" style="margin-top:6px">Faite le ${dateFr(new Date(g.t))}.</p>` : ""}</div></div></div>
  <ul class="lignes" style="margin-top:26px">${ligne({ h: "programme", t: "Programme officiel", s: "Où tu en es, point par point", fin: `${objectifsAcquis()}/62` })}${ligne({ h: "nouveautes", t: "Ce que l'appli a ajouté", s: "Explications plus simples et questions, d'après tes erreurs", fin: Object.keys(S.ren).length + DATA.ajouts.length || ic("va") })}</ul>
  <h2 class="grp">Carnet d'erreurs</h2>${err.length ? `<p style="margin-bottom:12px">${pl(err.length, "question")} à reprendre. Une question sort du carnet quand tu y réponds juste, sans hésiter.</p><div class="puces"><button class="puce" data-a="erreurs" data-d="0">Toutes</button>${DATA.domaines.map(({ d, court }) => [d, court, err.filter(x => domDe(x) === d).length]).filter(x => x[2]).map(x => `<button class="puce" data-a="erreurs" data-d="${x[0]}">${x[0]}. ${x[1]} (${x[2]})</button>`).join("")}</div>` : `<p class="sourd">Vide. Tes erreurs et tes hésitations arriveront ici.</p>`}
  <h2 class="grp">Régularité</h2><p class="sourd petit" style="margin-bottom:10px">Les 12 dernières semaines, du lundi au dimanche. Plus c'est foncé, plus tu as travaillé. ${pl(serie(), "jour")} d'affilée en ce moment.</p><div class="chaleur" role="img" aria-label="${pl(J.filter(x => x.q || x.f || x.l).length, "jour travaillé", "jours travaillés")} au total">${cases}</div>
  ${Object.keys(S.ex).length ? `<h2 class="grp">Examens blancs</h2><ul class="lignes">${Object.entries(S.ex).sort((a, b) => b[1].t - a[1].t).map(([id, x]) => ligne({ h: "examen-" + id, icone: x.reussi ? "oui" : "non", t: `${FORMATS[x.mode].nom}, ${x.reussi ? "réussi" : "échoué"}`, s: `${dateFr(new Date(x.t))}, ${x.ok} justes sur ${x.n}` })).join("")}</ul>` : ""}</section>`;
};
ACT.anaglobal = e => { e.disabled = true; const J = Object.values(S.jour), q = somme(J.map(x => x.q || 0)), s = somme(J.map(x => x.s || 0)); analyser("global", $("#ana"), aRevoir().sort((a, b) => S.q[b.id][2] - S.q[a.id][2]).map(x => x.id), `Bilan général : ${totalReponses()} réponses au total, logique sans savoir : ${logiqueAcquise()} questions acquises sur 36, domaines validés : ${DATA.domaines.filter(x => estValide(x.d)).map(x => x.d).join(", ") || "aucun"}, ${q ? Math.round(s / q) : 0} secondes par question, ${nbLues()} leçons lues sur ${toutesLecons().length}, ${Object.values(S.ex).filter(x => x.reussi).length} examens blancs réussis sur ${Object.keys(S.ex).length}.`, chiffresGlobaux()).then(() => { e.disabled = false; }); };

// ---- Planning ----
const JOURS = [[1, "Lun"], [2, "Mar"], [3, "Mer"], [4, "Jeu"], [5, "Ven"], [6, "Sam"], [0, "Dim"]];
const PHASES = { A: "Apprendre", C: "Consolider", S: "Simuler" };
const OUTILS = { logique: "la logique", associer: "associer", duel: "duel concept", process: "process steps", pas: "question pas à pas", anglais: "anglais", cat: "Examen blanc complet, 3 h", express: "Examen blanc express, 1 h", erreurs: "Reprendre tes erreurs", veille: "Relire les pièges, puis te reposer" };
function decrire(x) {
  if (x.phase === "S") return (x.lecons.length ? pl(x.lecons.length, "leçon") + " en retard, puis : " : "") + OUTILS[x.outil];
  const l = x.lecons.map(id => lecon(id)).filter(Boolean).map(nomL), dom = `domaine${x.dom.length > 1 ? "s" : ""} ${x.dom.join(" et ")}`;
  return [l.slice(0, 3).join(" ; ") + (l.length > 3 ? ` et ${l.length - 3} autres` : ""), `10 questions, ${dom}`, x.outil ? OUTILS[x.outil] : "fiches"].filter(Boolean).map(t => t[0].toUpperCase() + t.slice(1)).join(". ");
}
// Tout faire dans l'appli demande environ 95 h : leçons, questions et leurs reprises, validations, examens blancs, fiches.
const H_TOTAL = 95;
function rythme(n, p) {
  const h = n * p.minutes / 60; if (h >= H_TOTAL - 5) return "";
  const m = [30, 45, 60, 90, 120].find(x => x > p.minutes && n * x / 60 >= H_TOTAL - 5);
  return `<div class="note" style="margin-top:8px"><b class="et">Il te manque environ ${Math.round(H_TOTAL - h)} h</b>Compte ${H_TOTAL} h pour tout faire dans l'appli. ${m ? `Avec des séances de ${m < 60 ? m + " min" : m / 60 === 1.5 ? "1 h 30" : m / 60 + " h"}, tu y es.<div class="btns" style="margin-top:10px"><button class="btn" data-a="rythme" data-m="${m}">Allonger mes séances</button></div>` : "Même avec 2 h par séance, c'est trop court : ajoute des jours, ou recule la date avant de payer l'examen."}</div>`;
}
ACT.rythme = e => { S.profil = { ...S.profil, minutes: +e.dataset.m, u: Date.now() }; touche("profil"); rendre(true); toast("Séances allongées."); };
VUES.planning = () => {
  const p = S.profil, P2 = lePlan(), h = P2.length * p.minutes / 60;
  const form = `<form data-s="planning" class="bloc" style="max-width:640px;margin-bottom:0"><label class="champ" for="pdate">Date de l'examen<input type="date" id="pdate" min="${plusJours(auj(), 1)}" value="${p.date && p.date > auj() ? p.date : dateProposee()}" required></label><fieldset style="border:0;padding:0;margin:0"><legend style="font-weight:600;margin-bottom:6px">Mes jours de travail</legend><div class="puces">${JOURS.map(([v, t]) => `<button type="button" class="puce" data-a="pjour" data-v="${v}" aria-pressed="${p.jours.includes(v)}">${t}</button>`).join("")}</div></fieldset><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><label class="champ" for="pmin">Durée d'une séance<select id="pmin">${[20, 30, 45, 60, 90, 120].map(m => `<option value="${m}" ${m === p.minutes ? "selected" : ""}>${m < 60 ? m + " min" : m / 60 === 1.5 ? "1 h 30" : m / 60 + " h"}</option>`).join("")}</select></label><label class="champ" for="pheure">Heure de début<input type="time" id="pheure" value="${esc(p.heure)}"></label></div><div class="btns"><button class="btn acc">${p.date ? "Mettre à jour" : "Créer mon planning"}</button></div></form>`;
  if (!p.date || !P2.length) return `<section class="bande"><div class="tete2"><h1>Planning</h1><p class="sourd">${p.date && p.date > auj() ? "Aucun de tes jours de travail ne tombe avant l'examen. Ajoutes-en un." : "Donne ta date et tes jours. Le planning répartit les 8 domaines selon leur poids et ton niveau."}</p></div>${form}</section>${bref()}`;
  const S2 = []; for (const x of P2) { const d = deIso(x.jour), l = plusJours(x.jour, -((d.getDay() + 6) % 7)); (S2[S2.length - 1]?.l === l ? S2[S2.length - 1] : S2[S2.push({ l, j: [] }) - 1]).j.push(x); }
  const plage = l => { const f = plusJours(l, 6); return `${dateFr(l, { day: "numeric", month: deIso(l).getMonth() === deIso(f).getMonth() ? undefined : "long" })} au ${dateFr(f, { day: "numeric", month: "long" })}`; };
  return `<section class="bande"><div class="tete2"><h1>Planning</h1><p>Examen le ${dateFr(p.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}. ${pl(P2.length, "séance")}, ${Math.round(h)} h de travail.</p><p class="sourd">${programme() === "p27" ? "Tu passeras le nouveau programme, en vigueur le 15 avril 2027. Les poids des domaines en tiennent compte." : `Tu passeras le programme actuel. Il change le 15 avril 2027${ecart(p.date, DATA.bascule) < 21 ? " : si tu décales ton examen après cette date, le planning basculera tout seul" : ""}.`}</p>${rythme(P2.length, p)}</div>
  <div class="grille2"><div><h2 class="grp">Semaine par semaine</h2><div class="lignes">${S2.map((s, i) => { const ph = [...new Set(s.j.map(x => x.phase))], d = [...new Set(s.j.filter(x => x.phase !== "S").flatMap(x => x.dom))]; return `<details class="rev" style="border-bottom:1px solid var(--filet)" ${i ? "" : "open"}><summary class="sem"><b style="font:800 21px/1.1 var(--titre)">${plage(s.l)}</b><span class="sourd">${pl(s.j.length, "séance")}</span><span class="doms" aria-label="${ph.map(x => PHASES[x]).join(", ")}${d.length ? ", domaines " + d.join(", ") : ""}">${d.map(x => `<i class="${ph.includes("A") ? "" : "c"}" style="flex:1">${x}</i>`).join("")}${ph.includes("S") ? `<i class="s" style="flex:2;font-size:17px">Examens blancs</i>` : ""}</span></summary><div class="jours">${s.j.map(x => `<div><strong>${dateFr(x.jour, { weekday: "short", day: "numeric", month: "short" })}</strong><span>${esc(decrire(x))}</span></div>`).join("")}</div></details>`; }).join("")}</div><p class="sourd petit" style="margin-top:12px">Le planning se recale chaque jour sur ce qu'il te reste à lire et sur tes résultats.</p></div>
  <div><h2 class="grp">Mes réglages</h2>${form}<div class="btns" style="margin-top:12px"><button class="btn vide" data-a="ics">Exporter vers mon agenda</button></div></div></div></section>${bref()}`;
};
const bref = () => `<section class="bande"><h2 style="margin-bottom:10px">L'examen en bref</h2><div class="lecon" style="max-width:860px"><table><tbody>${DATA.examen.map(x => `<tr><td><strong>${x[0]}</strong></td><td>${x[1]}</td></tr>`).join("")}</tbody></table><p class="sourd petit">Vérifié le 31 décembre 2026 sur le site de l'ISC2 : ${DATA.sources.map(x => `<a href="${x[1]}" target="_blank" rel="noopener">${x[0].toLowerCase()}</a>`).join(", ")}.</p></div></section>`;
ACT.pjour = e => { const b = e.getAttribute("aria-pressed") === "true"; e.setAttribute("aria-pressed", !b); };
ACT.planning = f => {
  const jours = $$("[data-a=pjour]", f).filter(b => b.getAttribute("aria-pressed") === "true").map(b => +b.dataset.v), date = $("#pdate", f).value;
  if (!jours.length) return toast("Choisis au moins un jour."); if (!date || date <= auj()) return toast("Choisis une date à venir.");
  S.profil = { ...S.profil, date, jours, minutes: +$("#pmin", f).value, heure: $("#pheure", f).value || "19:00", debut: S.profil.debut && S.profil.date === date ? S.profil.debut : auj(), u: Date.now() }; touche("profil"); rendre(); toast("Planning à jour.");
};
function icsPlanning() {
  const [h, m] = S.profil.heure.split(":").map(Number), z = n => String(n).padStart(2, "0"), T = (j, a) => j.replace(/-/g, "") + "T" + z(a[0]) + z(a[1]) + "00", x = s => s.replace(/([\\;,])/g, "\\$1");
  const plier = l => { const r = []; let c = ""; for (const k of l) { if (new Blob([c + k]).size > 73) { r.push(c); c = " "; } c += k; } r.push(c); return r.join("\r\n"); };
  const ev = lePlan().flatMap(p => { const min = p.outil === "cat" ? 180 : p.outil === "express" ? 60 : S.profil.minutes; const deb = p.outil === "cat" ? [9, 0] : [h, m]; return ["BEGIN:VEVENT", `UID:cissp-${p.jour}@prepa`, `DTSTAMP:${T(auj(), [0, 0])}Z`, `DTSTART:${T(p.jour, deb)}`, `DURATION:PT${min}M`, `SUMMARY:${x("CISSP : " + (p.phase === "S" ? OUTILS[p.outil] : PHASES[p.phase].toLowerCase() + ", domaine " + p.dom.join(" et ")))}`, `DESCRIPTION:${x(decrire(p))}`, "END:VEVENT"]; });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ma prepa CISSP//FR", "CALSCALE:GREGORIAN", ...ev, "BEGIN:VEVENT", "UID:cissp-examen@prepa", `DTSTAMP:${T(auj(), [0, 0])}Z`, `DTSTART;VALUE=DATE:${S.profil.date.replace(/-/g, "")}`, "SUMMARY:Examen CISSP", "END:VEVENT", "END:VCALENDAR"].map(plier).join("\r\n") + "\r\n";
}
async function enregistrer(filename, data) {
  const d = await outil("downloads");
  if (!d) return toast("L'enregistrement de fichiers n'est pas disponible ici.");
  try { await d.save({ filename, data }); toast("Fichier enregistré."); } catch (e) { if (e?.code !== "declined") toast(e?.code === "host_unavailable" ? "Ouvre la page dans un navigateur pour enregistrer le fichier." : "Enregistrement impossible pour l'instant."); }
}
ACT.ics = () => enregistrer("planning-cissp.ics", icsPlanning());

// ---- Réglages ----
const SITE = "https://kyosuko.github.io/prepa-cissp/";
VUES.reglages = () => `<section class="bande" style="max-width:760px"><div class="tete2"><h1>Réglages</h1></div>
  ${WEB ? WEB.compte() : ""}<div class="bloc"><h3>Apparence</h3><div class="puces">${[["", "Comme mon appareil"], ["light", "Clair"], ["dark", "Sombre"]].map(([v, t]) => `<button class="puce" data-a="theme" data-v="${v}" aria-pressed="${lireTheme() === v}">${t}</button>`).join("")}</div></div>
  ${WEB ? WEB.cle() : ""}${IA.lien ? "" : `<div class="bloc"><h3>Explication de l'IA</h3><p class="sourd">Quand tu te trompes ou que tu hésites, ${IA.nom} explique le sujet. ${WEB ? "Cela compte dans la limite de ta clé." : "Cela compte dans ton utilisation de Claude."}</p><div class="puces"><button class="puce" data-a="auto" data-v="1" aria-pressed="${S.profil.auto !== false}">Automatique</button><button class="puce" data-a="auto" data-v="0" aria-pressed="${S.profil.auto === false}">Seulement si je demande</button></div></div>
  <div class="bloc"><h3>Améliorations automatiques</h3><p class="sourd">Quand un sujet te résiste, ${IA.nom} écrit une explication plus simple et 3 questions. Deux fois par jour au maximum. ${WEB ? "Cela compte aussi dans la limite de ta clé." : "Cela compte aussi dans ton utilisation de Claude."}</p><div class="puces"><button class="puce" data-a="amel" data-v="1" aria-pressed="${S.profil.amel !== false}">Activées</button><button class="puce" data-a="amel" data-v="0" aria-pressed="${S.profil.amel === false}">Désactivées</button></div></div>`}
  <div class="bloc"><h3>Mots-clés anglais</h3><p class="sourd">Nouveaux termes à apprendre chaque jour, en plus de ceux qui reviennent.</p><div class="puces">${[8, 15, 25].map(n => `<button class="puce" data-a="nmots" data-v="${n}" aria-pressed="${parJour() === n}">${n} par jour</button>`).join("")}</div></div>
  <div class="bloc"><h3>Ma progression</h3><p class="sourd" id="sync"></p><div class="btns"><button class="btn vide" data-a="sauver">Télécharger une copie</button><label class="btn vide" for="importer">Restaurer une copie</label><input type="file" id="importer" accept=".json,application/json" class="vh"></div></div>
  ${WEB ? "" : `<div class="bloc"><h3>Mon site</h3><p class="sourd">La même appli, hors de Claude. Ouvre-la avec ta progression, connecte-toi, et tu la retrouves sur tous tes appareils.</p><div class="btns"><a class="btn" id="versite" href="${SITE}" target="_blank" rel="noopener">Continuer sur mon site</a></div></div>`}
  <div class="bloc cache" id="zinst"><h3>Appli</h3><div class="btns"><button class="btn" data-a="installer">Installer l'app sur cet ${WEB ? "appareil" : "ordinateur"}</button></div></div>${WEB ? WEB.pose() : ""}
  <div class="bloc"><h3>Tout recommencer</h3><p class="sourd">Efface les réponses, les fiches, les leçons lues et les examens. La date et le rythme restent.</p><div class="btns"><button class="btn vide" data-a="raz">Remettre à zéro</button></div></div>
  <p class="sourd petit">Outil personnel, sans lien avec l'ISC2 ni avec un organisme de formation. Questions et leçons originales, à recouper avec un guide officiel. CISSP et ISC2 sont des marques de l'ISC2.</p></section>`;
APRES.reglages = () => { majSync(); montrerInstall(); if ($("#versite")) emballer().then(x => { const a = $("#versite"); if (a && x.length < 60000) a.href = SITE + "#reprise-" + x; }).catch(() => {}); $("#importer").onchange = async e => { try { ajouterCopie(JSON.parse(await e.target.files[0].text())); toast("Copie restaurée."); } catch { toast("Ce fichier n'est pas une copie de l'appli."); } e.target.value = ""; }; };
const lireTheme = () => { try { return localStorage.getItem("prepa-cissp-theme") || ""; } catch { return ""; } };
ACT.theme = e => { const v = e.dataset.v; try { v ? localStorage.setItem("prepa-cissp-theme", v) : localStorage.removeItem("prepa-cissp-theme"); } catch { /* sans stockage */ } v ? document.documentElement.dataset.theme = v : delete document.documentElement.dataset.theme; rendre(true); };
ACT.auto = e => { S.profil = { ...S.profil, auto: e.dataset.v === "1", u: Date.now() }; touche("profil"); rendre(true); };
ACT.amel = e => { S.profil = { ...S.profil, amel: e.dataset.v === "1", u: Date.now() }; touche("profil"); rendre(true); };
ACT.nmots = e => { S.profil = { ...S.profil, mots: +e.dataset.v, u: Date.now() }; touche("profil"); rendre(true); };
ACT.sauver = () => enregistrer(`prepa-cissp-${auj()}.json`, JSON.stringify(S));
ACT.raz = e => { if (e.dataset.sur) { remettreAZero(); rendre(); toast("C'est remis à zéro."); } else { e.dataset.sur = 1; e.textContent = "Confirmer : tout effacer"; e.classList.replace("vide", "acc"); } };
let INST = null;
(async () => { try { const d = WEB ? null : await outil("desktop"); if (d?.install && await d.install.state() === "available") { INST = d.install; montrerInstall(); } } catch { /* pas d'installation ici */ } })();
function montrerInstall() { $("#zinst")?.classList.toggle("cache", !INST); $("#binst")?.classList.toggle("cache", !INST); }
ACT.installer = () => INST?.request().catch(() => {});

// ---- Démarrage ----
let demarre = false;
function demarrer() {
  if (demarre) return; demarre = true;
  lireLocal(); const t = lireTheme(); if (t) document.documentElement.dataset.theme = t;
  if (WEB) { WEB.demarrer(); brancherIA(); }
  rendre(); addEventListener("hashchange", () => rendre()); brancher(rafraichir);
  setTimeout(() => { if (!document.body.classList.contains("focus")) ameliorerSeule(); }, 15000);
  // L'appli peut rester ouverte plusieurs jours : on recale la date au retour.
  let jour = auj(); document.addEventListener("visibilitychange", () => { if (!document.hidden && jour !== auj()) { jour = auj(); rafraichir(); } if (document.hidden) { ecrireTout(); envoyer(); } });
}
// Une mise à jour de l'appli ne fait pas perdre un quiz en cours.
window.claude?.hot?.snapshot?.(() => ({ conv: CONV, quiz: $("#enonce") && R ? R : null }));
function reprendreQuiz(x) { if (!x?.ids || !x.ids.every(parId)) return; R = x; if (!R.fait) poser(); else if (++R.i < R.ids.length) poser(); else finQuiz(); }
if (window.claude?.hot?.ready) { window.claude.hot.ready(d => { if (d?.conv) CONV = d.conv; demarrer(); if (d?.quiz) reprendreQuiz(d.quiz); }); setTimeout(demarrer, 1500); } else demarrer();
