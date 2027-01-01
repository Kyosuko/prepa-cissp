// Programme officiel point par point, validation de domaine, verdict « prêt ou pas ».
function etatObjectif([id, , pts]) {
  const L = [...new Set(pts.map(p => p[1]))], lus = L.filter(estLue).length, Q = DATA.q.filter(q => q.o === id), rep = Q.filter(q => S.q[q.id]), ok = rep.filter(q => S.q[q.id][3] > 0).length;
  // Acquis : leçons lues, au moins 5 questions faites, et 3 sur 4 justes sans hésiter la dernière fois.
  const st = lus === L.length && rep.length >= Math.min(5, Q.length) && ok / rep.length >= .75 ? 2 : lus || rep.length ? 1 : 0;
  return { L, lus, nq: Q.length, rep: rep.length, ok, st };
}
const objectifsAcquis = () => DATA.programme.filter(o => etatObjectif(o).st === 2).length;
VUES.programme = a => {
  const E = DATA.programme.map(o => [o, etatObjectif(o)]), n = E.filter(x => x[1].st === 2).length, pts = somme(DATA.programme.map(o => o[2].length));
  return `<section class="bande" style="max-width:900px"><a class="retour" href="#bilan">${ic("ret")}Résultats</a><div class="tete2"><h1>Programme officiel</h1><p>${pl(n, "objectif acquis", "objectifs acquis")} sur ${E.length}.</p><p class="sourd">Les ${E.length} objectifs de l'ISC2, découpés en ${pts} points. Chacun a sa leçon et ses questions. Un objectif est acquis quand tu as lu la leçon et répondu juste, sans hésiter, à 3 questions sur 4.</p></div>
  <div class="lignes">${DATA.domaines.map(({ d, fr }) => { const D = E.filter(x => +x[0][0].split(".")[0] === d), k = D.filter(x => x[1].st === 2).length; return `<details class="rev" style="border-bottom:1px solid var(--filet)" ${+a === d ? "open" : ""}><summary class="ligne"><span class="num">${d}</span><span class="corps"><b>${esc(nomDom(d))}</b><span class="sourd petit">${esc(fr)}</span><span class="jauge"><i style="width:${k / D.length * 100}%"></i></span></span><span class="fin">${k}/${D.length}</span></summary><div class="objs">${D.map(([o, e]) => `<div class="obj"><span class="case ${e.st === 2 ? "oui" : ""}">${e.st === 2 ? ic("ok") : ""}</span><div><h3>${o[0]} ${esc(DATA.programmeEN[o[0]])}</h3><p class="sourd petit" style="margin-bottom:6px">${esc(o[1])}</p><ul>${o[2].map(p => `<li><a href="#lecon-${cleL(p[1])}">${esc(p[0])}</a>${estLue(p[1]) ? ` <span class="sourd petit">lu</span>` : ""}</li>`).join("")}</ul><button class="lien" data-a="quizobj" data-o="${o[0]}">${e.rep ? `${e.ok} sur ${e.nq} questions acquises, continuer` : `${pl(e.nq, "question")} sur ce point`}</button></div></div>`).join("")}</div></details>`; }).join("")}</div>
  <ul class="lignes" style="border-top:0">${ligne({ h: "ia", num: "IA", t: "L'IA dans les 8 domaines", s: "D'après le guide de l'ISC2 mis à jour en septembre 2026", fin: `${DATA.dossierIA.d.filter(x => estLue(x[1])).length}/8` })}</ul>
  <p class="sourd petit" style="margin-top:14px">Programme en vigueur jusqu'au 14 avril 2027. Les nouveautés d'après sont signalées dans les leçons. Les intitulés sont les miens, <a href="${DATA.sources[0][1]}" target="_blank" rel="noopener">le texte officiel est chez l'ISC2</a>.</p></section>`;
};
ACT.quizobj = e => { const o = e.dataset.o; lancer({ titre: "Objectif " + o, ids: melanger(DATA.q.filter(q => q.o === o)).sort((a, b) => (S.q[a.id]?.[3] ?? -1) - (S.q[b.id]?.[3] ?? -1)).slice(0, 10).map(q => q.id) }); };

// ---- Validation : 25 questions, tout le domaine, aucune correction avant la fin ----
const N_VAL = 25, S_VAL = .75;
function tirageValidation(d) {
  const L = melanger(DATA.q.filter(q => domDe(q) === d && q.n > 1)).sort((a, b) => (S.q[a.id] ? 1 : 0) - (S.q[b.id] ? 1 : 0)), O = {}, pris = [];
  L.forEach(q => (O[q.o] ||= []).push(q));
  while (pris.length < N_VAL && Object.values(O).some(x => x.length)) for (const o in O) if (pris.length < N_VAL && O[o].length) pris.push(O[o].shift());
  return melanger(pris).map(q => q.id);
}
const estValide = d => !!S.val[d]?.p;
const pretAValider = d => DATA.cours[d].every(l => estLue(l.id)) && !estValide(d);
const etatVal = d => { const v = S.val[d]; return !v ? "pas encore passée" : v.p ? `validé, ${v.b} sur ${N_VAL}` : `${v.ok} sur ${v.n}, il en faut ${Math.ceil(N_VAL * S_VAL)}`; };
VUES.validation = () => `<section class="bande" style="max-width:860px">${RETOUR}<div class="tete2"><h1>Valider un domaine</h1><p class="sourd">25 questions qui couvrent tout le domaine. Pas d'aide, pas de correction avant la fin. Il faut 19 bonnes réponses, soit 75 %. Compte 30 minutes.</p></div><ul class="lignes">${DATA.domaines.map(({ d, fr }) => { const l = DATA.cours[d], n = l.filter(x => estLue(x.id)).length; return ligne({ a: "validation", d: `data-d="${d}"`, icone: estValide(d) ? "oui" : "non", t: `${d}. ${esc(nomDom(d))}`, s: `${esc(fr)}. ${etatVal(d)[0].toUpperCase() + etatVal(d).slice(1)}. ${n === l.length ? "Cours lu" : `${n} leçons lues sur ${l.length}`}` }); }).join("")}</ul></section>`;
ACT.validation = e => { const d = +e.dataset.d; lancer({ titre: "Validation du domaine " + d, outil: "validation", valid: d, ids: tirageValidation(d) }); };
function noterValidation(d, ok, n) { const p = ok / n >= S_VAL, a = S.val[d]; S.val[d] = { t: Date.now(), ok, n, b: Math.max(a?.b || 0, ok), p: p ? Date.now() : a?.p || 0 }; touche("examens"); return p; }
// Ce qu'il faut relire, d'après les objectifs ratés.
function aRelire(rep) { const L = [...new Map(rep.filter(r => !r.ok).map(r => leconDe(parId(r.id))).filter(Boolean).map(l => [l.id, l])).values()]; return L.length ? `<h2 style="margin:30px 0 10px">À relire d'abord</h2><ul class="lignes">${L.slice(0, 5).map(l => ligne({ h: "lecon-" + cleL(l.id), t: esc(nomL(l)), s: `${esc(sousL(l))}. Leçon ${esc(l.id.replace(/[a-z]$/, ""))}` })).join("")}</ul>` : ""; }

// ---- Prêt ou pas ----
const logiqueAcquise = () => DATA.logique.sans.filter(q => S.q[q.id]?.[3] > 0).length;
function verdict(C) {
  const n = C.filter(c => c[2]).length, m = C.find(c => !c[2]);
  return m ? `<p class="note" style="margin-bottom:14px"><b class="et">Pas encore prêt : ${n} sur ${C.length}</b>La prochaine étape : ${esc(m[0][0].toLowerCase() + m[0].slice(1))}.</p>` : `<p class="note retenir" style="margin-bottom:14px"><b class="et">Prêt, d'après l'appli</b>Tous les critères sont atteints. Avant de payer l'examen, passe un test blanc d'un autre éditeur : il mesure ce que l'appli ne peut pas mesurer.</p>`;
}
