// Outils d'affichage, navigation, écrans « Ma liste » et « Cours et quiz ».
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
// Échappe le texte, et colle la ponctuation française au mot : pas de « » ni de « ? » seul en début de ligne.
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])).replace(/« /g, "«\u00a0").replace(/ ([»?!:;%])/g, "\u00a0$1");
const pl = (n, mot, pluriel = mot + "s") => n + " " + (n > 1 ? pluriel : mot);
const pct = x => Math.round(x * 100);
const dateFr = (s, o = { weekday: "long", day: "numeric", month: "long" }) => new Intl.DateTimeFormat("fr-FR", o).format(typeof s === "string" ? deIso(s) : s);
const nb = x => String(x).replace(".", ",");
const ICONES = {
  jour: '<path d="M4 5h16v16H4zM4 10h16M9 3v4M15 3v4M8 15l3 2 5-4"/>', livre: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>',
  cible: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 1v5M12 18v5M1 12h5M18 12h5"/>', barres: '<path d="M4 21V11M10 21V4M16 21v-7M21 21H2"/>',
  plan: '<path d="M4 6h10M4 12h16M4 18h7"/>', reglages: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  croix: '<path d="M5 5l14 14M19 5L5 19"/>', ok: '<path d="M4 12l6 6L20 6"/>', va: '<path d="M5 12h14M13 6l6 6-6 6"/>', ret: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  son: '<path d="M4 9v6h4l5 4V5L8 9zM17 9c1.500 2 1.500 4 0 6M20 6c3 4 3 8 0 12"/>', dehors: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>', bulle: '<path d="M4 4h16v12H10l-6 5z"/>', plus: '<path d="M12 4v16M4 12h16"/>', oeil: '<path d="M2 12c5-8 15-8 20 0-5 8-15 8-20 0z"/><circle cx="12" cy="12" r="3"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONES[n]}</svg>`;
function toast(t) { $(".toast")?.remove(); const e = document.createElement("div"); e.className = "toast"; e.setAttribute("role", "status"); e.textContent = t; document.body.append(e); setTimeout(() => e.remove(), 2800); }

// ---- Navigation ----
const VUES = {}, APRES = {}, ACT = {};
const PARENT = Object.fromEntries("cours lecon videos fiches carte concepts quiz pas ordre anglais examen duel calculs logique associer validation ia".split(" ").map(n => [n, "outils"]).concat([["programme", "bilan"], ["nouveautes", "bilan"], ["lexique", "outils"]]));
let ICI = { nom: "accueil", arg: null }, quitter = null;
function lireHash() { const m = /^([a-z]+)(?:-(.+))?$/.exec(location.hash.slice(1)); return m && VUES[m[1]] ? { nom: m[1], arg: m[2] || null } : { nom: "accueil", arg: null }; }
function aller(h) { if (location.hash.slice(1) === h) rendre(); else location.hash = h; }
function rendre(garder) {
  fermerMot();
  quitter?.(); quitter = null; document.body.classList.remove("focus");
  ICI = lireHash();
  const y = scrollY;
  $("#vue").innerHTML = VUES[ICI.nom](ICI.arg);
  const actif = PARENT[ICI.nom] || ICI.nom;
  $$(".onglets a").forEach(a => a.getAttribute("href") === "#" + actif ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  APRES[ICI.nom]?.(ICI.arg);
  scrollTo(0, garder ? y : 0);
}
// Rafraîchit seulement les écrans de consultation, jamais une activité en cours ni un champ en saisie.
function rafraichir() { if (!document.body.classList.contains("focus") && !["coach", "reglages", "concepts", "carte"].includes(ICI.nom) && !$("#fill")?.children.length && !$(".lecon .ia") && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) rendre(true); }
document.addEventListener("click", ev => { const e = ev.target.closest("[data-a]"); if (e && !e.disabled) { const f = ACT[e.dataset.a]; if (f) { ev.preventDefault(); f(e, ev); } } });
document.addEventListener("submit", ev => { ev.preventDefault(); const f = ACT[ev.target.dataset.s]; if (f) f(ev.target, ev); });

// Activité plein écran : masque la navigation sur téléphone.
function activite(html) { document.body.classList.add("focus"); $("#vue").innerHTML = `<div class="act">${html}</div>`; scrollTo(0, 0); }
const barre = (part, compteur) => `<div class="barre"><button class="x" data-a="sortir" aria-label="Quitter">${ic("croix")}</button><div class="prog" role="progressbar" aria-valuenow="${pct(part)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${part * 100}%"></i></div><span class="cpt" id="cpt">${compteur}</span></div>`;
ACT.sortir = () => rendre();
ACT.va = e => aller(e.dataset.h);

const ligne = ({ h, a, d, num, icone, t, s, fin, j }) => `<li><a class="ligne" ${h ? `href="#${h}"` : `href="#" data-a="${a}" ${d || ""}`}>${num != null ? `<span class="num">${num}</span>` : icone ? `<span class="case${icone === "oui" ? " oui" : ""}">${icone === "oui" ? ic("ok") : ""}</span>` : ""}<span class="corps"><b>${t}</b>${s ? `<span class="sourd petit">${s}</span>` : ""}${j != null ? `<span class="jauge"><i style="width:${j * 100}%"></i></span>` : ""}</span><span class="fin">${fin ?? ic("va")}</span></a></li>`;

// ---- Texte des leçons ----
const gras = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
function md(t, vus = new Set()) {
  const L = t.trim().split("\n"), X = s => surligne(gras(s), vus); let h = "", i = 0;
  const cel = l => l.trim().replace(/^\||\|$/g, "").split("|").map(x => x.trim());
  while (i < L.length) {
    const l = L[i];
    if (l.startsWith("## ")) { h += `<h3>${gras(l.slice(3))}</h3>`; i++; }
    else if (l.startsWith("- ")) { h += "<ul>"; while (L[i]?.startsWith("- ")) h += `<li>${X(L[i++].slice(2))}</li>`; h += "</ul>"; }
    else if (l.startsWith("|")) {
      const tete = cel(l), n = tete.length; i++;
      let corps = "";
      while (L[i]?.startsWith("|") && cel(L[i]).length === n) corps += `<tr>${cel(L[i++]).map((c, k) => `<td data-l="${esc(tete[k].replace(/\*/g, ""))}">${X(c)}</td>`).join("")}</tr>`;
      h += `<div class="scroll"><table class="${n > 2 ? "stack" : ""}"><thead><tr>${tete.map(c => `<th>${gras(c)}</th>`).join("")}</tr></thead><tbody>${corps}</tbody></table></div>`;
    }
    else if (l.startsWith("! ")) { h += `<p class="note piege"><b class="et">Piège d'examen</b>${X(l.slice(2))}</p>`; i++; }
    else if (l.startsWith("= ")) { h += `<p class="note retenir"><b class="et">À retenir</b>${X(l.slice(2))}</p>`; i++; }
    else if (l.startsWith("27 ")) { h += `<p class="note"><b class="et">${programme() === "p27" ? "Nouveau à ton examen" : "Nouveau à partir du 15 avril 2027"}</b>${X(l.slice(3))}</p>`; i++; }
    else if (l.trim()) { h += `<p>${X(l)}</p>`; i++; } else i++;
  }
  return h;
}

// ---- Ma liste ----
function ville() {
  const p = poids(), mx = Math.max(...Object.values(p));
  return `<div class="ville" role="list">${DATA.domaines.map(({ d, fr, court }) => { const m = niveau(d), lab = `<span class="nm">${court}</span><span class="no">${d}</span>`; return `<a class="tour" role="listitem" href="#cours-${d}" style="height:${p[d] / mx * 100}%" aria-label="Domaine ${d}, ${esc(fr)}, ${nb(p[d])} % de l'examen, maîtrise ${pct(m)} %"><span class="pds" aria-hidden="true">${nb(p[d])}</span><span aria-hidden="true">${lab}</span><span class="plein" aria-hidden="true" style="height:${m * 100}%">${m > .02 ? lab : ""}</span><i class="but"></i></a>`; }).join("")}</div>`;
}
// Titre d'une leçon : l'intitulé anglais de l'examen, le français en dessous. La méthode reste en français.
const nomL = l => l.d === 0 || !l.en ? l.t : l.en, sousL = l => l.d === 0 || !l.en ? "" : l.t;
const nbLues = () => toutesLecons().filter(l => estLue(l.id)).length;
const totalReponses = () => somme(Object.values(S.dom).map(x => x.n));
function tachesDuJour() {
  const j = jourCourant(), p = planDuJour(), t = nouveautes(), dues = fichesDues(cartes()).length;
  if (totalReponses() < 16) t.push({ t: "Test de positionnement", s: "24 questions, 3 par domaine, environ 25 min", a: "positionnement" });
  // Une leçon de méthode par jour au début : elle sert à toutes les questions.
  const mj = METHODE.find(l => S.lu[cleL(l.id)] && iso(new Date(S.lu[cleL(l.id)])) === auj()) || METHODE.slice(0, 3).find(l => !estLue(l.id));
  if (mj) t.push({ t: esc(mj.t), s: `Méthode, ${mj.min} min`, h: "lecon-" + cleL(mj.id), ok: estLue(mj.id) });
  const lecs = p ? p.lecons || [] : toutesLecons().filter(l => !estLue(l.id)).slice(0, 1).map(l => l.id);
  for (const id of lecs.slice(0, 4)) { const l = lecon(id); if (l) t.push({ t: esc(nomL(l)), s: `${esc(sousL(l))}. Cours ${esc(id.replace(/[a-z]$/, ""))}, ${l.min} min`, h: "lecon-" + cleL(id), ok: estLue(id) }); }
  if (lecs.length > 4) t.push({ t: `Encore ${pl(lecs.length - 4, "leçon")} aujourd'hui`, s: "Ta date est proche : les séances sont chargées", h: "cours" });
  if (p?.phase === "A" || p?.phase === "C") { const f = somme(p.dom.map(d => j.d[d] || 0)); t.push({ t: `10 questions sur ${p.dom.length > 1 ? "les domaines" : "le domaine"} ${p.dom.join(" et ")}`, s: `${Math.min(f, 10)} sur 10 faites`, a: "quizdom", d: `data-d="${p.dom.join()}"`, ok: f >= 10 }); }
  else if (!p) t.push({ t: "10 questions au hasard", s: `${Math.min(j.q, 10)} sur 10 faites`, a: "quizdom", d: 'data-d=""', ok: j.q >= 10 });
  const O = { logique: ["La logique : répondre sans savoir", "10 questions sur des produits inventés, 8 min", "logique"], associer: ["Associer les notions", "3 séries, 4 min", "associer"], duel: ["Un duel de concepts", "12 affirmations, 2 min", "duel"], process: ["Remettre un processus dans l'ordre", "3 séries, 5 min", "ordre"], pas: ["Une question CISSP pas à pas", "5 min", "pas"], anglais: ["Anglais de l'examen", "10 min", "anglais"], cat: ["Examen blanc complet", "100 à 150 questions, 3 h au calme", "examen"], express: ["Examen blanc express", "40 questions, 1 h", "examen"], erreurs: ["Revoir tes erreurs", pl(aRevoir().length, "question") + " à reprendre", "bilan"], veille: ["Veille d'examen : relire les pièges, puis te reposer", "Pas de nouveau sujet aujourd'hui", "cours"] };
  const CLE_O = { logique: "logique", associer: "associer", duel: "duel", process: "ordre", pas: "pas", anglais: "anglais", cat: "cat", express: "express", erreurs: "erreurs" };
  if (p?.outil && O[p.outil]) t.push({ t: O[p.outil][0], s: O[p.outil][1], h: O[p.outil][2], ok: !!j.o?.[CLE_O[p.outil]] });
  const av = DATA.domaines.find(({ d }) => pretAValider(d));
  if (av || j.o?.validation) t.push({ t: av ? `Valider le domaine ${av.d}` : "Valider un domaine", s: "25 questions sans correction, 19 justes pour réussir, 30 min", h: "validation", ok: !!j.o?.validation });
  if (dues || j.f) t.push({ t: "Fiches mémo", s: dues ? pl(dues, "fiche") + " à voir, " + Math.max(1, Math.round(dues / 4)) + " min" : "À jour pour aujourd'hui", h: "fiches", ok: !dues });
  const mc = motsDus().length; if (mc || j.o?.anglais) t.push({ t: "Mots-clés en anglais", s: mc ? pl(Math.min(mc, 30), "carte") + ", " + Math.max(1, Math.round(Math.min(mc, 30) / 5)) + " min" : "À jour pour aujourd'hui", ...(mc ? { a: "tlancer" } : { h: "anglais" }), ok: !mc });
  return t;
}
const mesTaches = () => Object.entries(S.todo).filter(([, x]) => !x.sup && (!x.ok || x.j === auj())).sort((a, b) => a[1].c - b[1].c);
const dateProposee = () => { let s = "2027-04-10"; if (ecart(auj(), s) < 70) { s = plusJours(auj(), 100); while (deIso(s).getDay() !== 6) s = plusJours(s, 1); } return s; };

VUES.accueil = () => {
  const D = S.profil.date, r = D ? ecart(auj(), D) : null, p = planDuJour(), t = tachesDuJour(), n = serie(), faites = t.filter(x => x.ok).length;
  const ex = enCours(), C = criteres();
  const tete = D && r >= 0
    ? `<div><h1 class="gros">${r === 0 ? "C'est le jour" : r}<span class="vh"> jours</span></h1><p>${r === 0 ? "Respire, lis chaque question deux fois." : `${r > 1 ? "jours" : "jour"} avant ton examen du ${dateFr(D)}`}</p></div>`
    : `<form data-s="date" class="bloc" style="margin:0"><h1>${D ? "Ton examen est passé. On fixe la suite ?" : "Quand passes‑tu la CISSP ?"}</h1><label class="champ" for="dateex">Date de l'examen<input type="date" id="dateex" min="${plusJours(auj(), 1)}" value="${dateProposee()}" required></label><div class="btns"><button class="btn acc">Créer mon planning</button></div><p class="sourd petit">Pas encore réservé ? Garde la date proposée, tu pourras la changer. Avant le 15 avril 2027, tu passes le programme actuel.</p></form>`;
  return `<section class="hero">${tete}<div class="chiffres petit"><span><b>${totalReponses()}</b>${totalReponses() > 1 ? "questions" : "question"}</span><span><b>${nbLues()}/${toutesLecons().length}</b>leçons</span><span><b>${n}</b>${n > 1 ? "jours" : "jour"} de suite</span><a href="#bilan"><b>${C.filter(c => c[2]).length}/${C.length}</b>pour être prêt</a></div></section>
  ${WEB ? WEB.accueil() : ""}${ville()}
  <p class="legende sourd petit">Hauteur : poids à l'examen. Remplissage : ce que tu maîtrises. Trait : l'objectif, 75 %.</p>
  <section class="bande"><div class="tete2"><h2>Ma liste du jour</h2><p class="sourd">${p && p.phase === null ? `Pas de séance prévue aujourd'hui. ${prochaine()}` : faites === t.length ? "Tout est fait pour aujourd'hui. Le reste est du bonus." : faites ? `${faites} sur ${t.length} ${faites > 1 ? "faites" : "faite"}` : pl(t.length, "chose") + " à faire"}</p></div>
  ${ex ? `<ul class="lignes">${ligne({ a: "reprendre", t: "Reprendre l'examen blanc", s: `Question ${ex.suite.length + 1}, il reste ${duree(ex.reste)}` })}</ul>` : ""}
  <ul class="lignes">${t.map(x => ligne({ ...x, icone: x.ok ? "oui" : "non" })).join("")}${mesTaches().map(([id, x]) => `<li><div class="ligne"><button class="case ${x.ok ? "oui" : ""}" data-a="cocher" data-id="${id}" aria-label="${x.ok ? "Décocher" : "Cocher"} ${esc(x.x)}">${x.ok ? ic("ok") : ""}</button><span class="corps"><b>${esc(x.x)}</b></span><button class="fin" style="min-width:44px;min-height:44px;text-align:center" data-a="supprimer" data-id="${id}" aria-label="Supprimer ${esc(x.x)}">${ic("croix")}</button></div></li>`).join("")}</ul>
  <form data-s="tache" class="btns" style="margin-top:14px;flex-wrap:nowrap"><label class="vh" for="nvtache">Ajouter une tâche</label><input type="text" id="nvtache" maxlength="140" placeholder="Ajouter une tâche à moi" autocomplete="off"><button class="btn vide" aria-label="Ajouter">${ic("plus")}</button></form></section>`;
};
const prochaine = () => { const x = lePlan().find(y => y.jour > auj()); return x ? "Prochaine séance " + dateFr(x.jour) + "." : ""; };
ACT.date = f => { const d = $("#dateex", f).value; if (!d || d <= auj()) return toast("Choisis une date à venir."); S.profil = { ...S.profil, date: d, debut: auj(), u: Date.now() }; touche("profil"); rendre(); toast("Planning créé. Commence par le test de positionnement."); };
ACT.tache = f => { const v = $("#nvtache", f).value.trim(); if (!v) return; S.todo["t" + Date.now()] = { x: v, j: auj(), ok: false, c: Date.now(), t: Date.now() }; touche("taches"); rendre(true); $("#nvtache").focus(); };
ACT.cocher = e => { const x = S.todo[e.dataset.id]; x.ok = !x.ok; x.j = auj(); x.t = Date.now(); touche("taches"); rendre(true); };
ACT.supprimer = e => { const x = S.todo[e.dataset.id]; x.sup = true; x.x = ""; x.t = Date.now(); touche("taches"); rendre(true); };

// ---- Cours et quiz ----
const RETOUR = `<a class="retour" href="#outils">${ic("ret")}Cours et quiz</a>`;
VUES.outils = () => {
  const dues = fichesDues(cartes()).length, lues = nbLues(), ex = Object.values(S.ex).sort((a, b) => b.t - a.t)[0], err = aRevoir().length;
  return `<section class="bande"><div class="tete2"><h1>Cours et quiz</h1></div><div class="grille2"><div>
  <h2 class="grp">Apprendre</h2><ul class="lignes">
  ${ligne({ h: "cours", t: "Cours", s: "8 domaines expliqués en français, avec les termes de l'examen en anglais", fin: `${lues}/${toutesLecons().length}` })}
  ${ligne({ h: "ia", t: "L'IA à l'examen", s: "Une leçon par domaine, d'après le guide de l'ISC2", fin: `${DATA.dossierIA.d.filter(x => estLue(x[1])).length}/8` })}
  ${ligne({ h: "videos", t: "Vidéos", s: "Les meilleures ressources gratuites, par domaine" })}
  ${ligne({ h: "fiches", t: "Fiches mémo", s: "Chaque fiche revient juste avant que tu l'oublies", fin: dues ? `${dues} à voir` : ic("va") })}
  ${ligne({ h: "anglais", t: "Anglais de l'examen", s: `${ENTREES.length} mots-clés et sigles, en cartes, en quiz et en lexique`, fin: (n => n ? `${n} à voir` : ic("va"))(motsDus().length) })}
  ${ligne({ h: "coach", t: `Demander à ${IA.nom}`, s: "Ce que tu n'as pas compris, expliqué autrement. Ou fais-toi interroger" })}</ul>
  <h2 class="grp">Si tu as le temps</h2><ul class="lignes">
  ${ligne({ h: "carte-1", t: "Mind map", s: "Tout un domaine en une image, avec un mode rappel" })}
  ${ligne({ h: "concepts", t: "Carte des concepts", s: "Comment les notions s'enchaînent entre domaines" })}</ul></div><div>
  <h2 class="grp">T'entraîner</h2><ul class="lignes">
  ${ligne({ h: "logique", t: "La logique", s: "Trouver la bonne réponse même quand tu ne sais pas" })}
  ${ligne({ h: "quiz", t: "Quiz", s: `${banque().length} questions en anglais. L'IA t'explique quand tu te trompes`, fin: err ? `${err} à revoir` : ic("va") })}
  ${ligne({ h: "validation", t: "Valider un domaine", s: "25 questions sans correction, 75 % pour réussir", fin: `${DATA.domaines.filter(x => estValide(x.d)).length}/8` })}
  ${ligne({ h: "pas", t: "Question CISSP, pas à pas", s: "Apprendre à lire une question et à éliminer" })}
  ${ligne({ h: "ordre", t: "Process steps", s: "Remettre les étapes dans l'ordre : incident, BCP, RMF" })}
  ${ligne({ h: "examen", t: "Mode CAT", s: "Examen blanc adaptatif, aux règles de l'ISC2", fin: enCours() ? "En cours" : ex ? (ex.reussi ? "Réussi" : "Échoué") : ic("va") })}
  ${ligne({ h: "associer", t: "Associer", s: "Relier chaque terme à sa définition, comme à l'examen" })}
  ${ligne({ h: "duel", t: "Duel concept", s: "Deux notions qu'on confond, une affirmation, choisis vite" })}
  ${ligne({ h: "calculs", t: "Calculs", s: "ALE, valeur d'une mesure, RTO, clés : exercices sans fin" })}</ul></div></div>
  <details class="aide"><summary>À quoi sert chaque outil, et quand l'utiliser</summary><div class="lecon">
  <p><strong>Tu n'as pas compris.</strong> Dans une leçon, touche « Expliquer » à côté du titre, ou pose ta question en bas. ${IA.lien ? "" : `L'onglet ${WEB ? "IA" : "Claude"} garde toutes tes questions.`}</p>
  <p><strong>Tu ne sais pas répondre.</strong> La logique : 6 questions à te poser, dans l'ordre, et des exercices où la connaissance ne sert à rien.</p>
  <p><strong>Tu découvres un domaine.</strong> Lis le cours, puis fais 10 questions dans la foulée. Regarde la vidéo si une notion reste floue.</p>
  <p><strong>Tu as fini un domaine.</strong> Valide-le : 25 questions sans aide. En dessous de 19, l'appli te dit quoi relire.</p>
  <p><strong>Tu as 5 minutes.</strong> Fiches mémo, duel concept, associer ou process steps. Ils fixent ce que tu as déjà lu.</p>
  <p><strong>Tu rates des questions que tu croyais savoir.</strong> Passe au pas à pas : le souci vient souvent de la lecture, pas des connaissances.</p>
  <p><strong>L'anglais te ralentit.</strong> Dans un quiz ou une leçon, touche un mot : sa traduction s'affiche et le mot revient dans tes cartes. Quinze mots-clés par jour suffisent.</p>
  <p><strong>Ton examen approche.</strong> Mode CAT, dans les conditions réelles, puis une séance entière sur tes erreurs.</p>
  <p><strong>Tu veux une vue d'ensemble.</strong> Mind map en mode rappel la veille, carte des concepts pour relier les domaines.</p></div></details></section>`;
};
VUES.cours = a => {
  if (a == null) return `<section class="bande">${RETOUR}<div class="tete2"><h1>Cours</h1><p class="sourd">Un domaine à la fois. Lis, puis teste-toi tout de suite : c'est là que ça rentre. <a href="#programme">Voir le programme officiel, point par point</a></p></div><h2 class="grp">À lire avant tout le reste</h2><ul class="lignes">${METHODE.map(l => ligne({ h: "lecon-" + cleL(l.id), icone: estLue(l.id) ? "oui" : "non", t: esc(l.t), fin: l.min + " min" })).join("")}</ul><h2 class="grp">Les 8 domaines</h2><ul class="lignes">${DATA.domaines.map(({ d, fr }) => { const l = DATA.cours[d], n = l.filter(x => estLue(x.id)).length; return ligne({ h: "cours-" + d, num: d, t: esc(nomDom(d)), s: esc(fr), fin: `${n}/${l.length}`, j: n / l.length }); }).join("")}</ul></section>`;
  const d = +a, x = DATA.domaines[d - 1]; if (!x) return VUES.cours();
  const n = DATA.q.filter(q => domDe(q) === d).length;
  return `<section class="bande"><a class="retour" href="#cours">${ic("ret")}Cours</a><div class="tete2"><h1>${d}. ${esc(nomDom(d))}</h1><p class="sourd">${esc(x.fr)}. ${nb(poids()[d])} % de l'examen, maîtrise ${pct(niveau(d))} %.${programme() === "p27" ? ` Avant le 15 avril 2027, il pesait ${nb(x.p24)} %.` : ` À partir du 15 avril 2027 : ${nb(x.p27)} %.`}</p></div>
  <div class="btns" style="margin-bottom:20px"><button class="btn acc" data-a="quizdom" data-d="${d}">10 questions</button><button class="btn" data-a="validation" data-d="${d}">Valider le domaine</button><a class="btn vide" href="#carte-${d}">Mind map</a><a class="btn vide" href="#videos-${d}">Vidéos</a></div>
  <ul class="lignes">${DATA.cours[d].map(l => ligne({ h: "lecon-" + cleL(l.id), icone: estLue(l.id) ? "oui" : "non", t: esc(l.en), s: esc(l.t), fin: l.min + " min" })).join("")}</ul><p class="sourd petit" style="margin-top:14px">${n} questions sur ce domaine dans la banque. Validation : ${etatVal(d)}. <a href="#programme-${d}">Voir les objectifs officiels</a></p></section>`;
};
VUES.lecon = a => {
  const T = METHODE.concat(toutesLecons()), i = T.findIndex(l => cleL(l.id) === a), l = T[i]; if (!l) return VUES.cours();
  const q = DATA.q.filter(x => l.o.includes(x.o)).length, s = T[i + 1], lu = estLue(l.id);
  return `<section class="bande">${l.d ? `<a class="retour" href="#cours-${l.d}">${ic("ret")}Domaine ${l.d}</a>` : `<a class="retour" href="#cours">${ic("ret")}Cours</a>`}<article class="lecon"><h1>${esc(nomL(l))}</h1><p class="sourd">${sousL(l) ? `<strong>${esc(sousL(l))}</strong>. ` : esc(l.en) + ". "}${l.o.length ? `Objectif ${esc(l.o.join(", "))}, ` : ""}${l.min} min. Touche un terme souligné pour sa traduction.</p>${blocMotsLecon(l)}${blocRenfort(l)}${corpsLecon(l)}${blocAjouts(l)}</article>
  <div class="btns" style="margin-top:28px"><button class="btn ${lu ? "vide" : "acc"}" data-a="lire" data-id="${esc(l.id)}">${lu ? "Relue" : "J'ai lu"}</button>${q ? `<button class="btn" data-a="quizlecon" data-id="${esc(l.id)}">Me tester, ${pl(Math.min(q, 10), "question")}</button>` : ""}</div>${blocAide(l)}${blocQA(l)}
  ${s ? `<ul class="lignes" style="margin-top:28px">${ligne({ h: "lecon-" + cleL(s.id), t: esc(nomL(s)), s: "Leçon suivante" })}</ul>` : ""}</section>`;
};
APRES.lecon = a => {
  const l = METHODE.concat(toutesLecons()).find(x => cleL(x.id) === a); if (!l) return; LCLE = null; boutonsPartie(l);
  const r = S.ren[l.id]; if (r && !r.vu) { r.vu = Date.now(); touche("renforts"); } marquerVu(x => x.l === l.id);
};
function corpsLecon(l) { const x = DATA.plus[l.id] || {}, vus = new Set(); return (x.i ? `<h3>Pour bien comprendre</h3>${md(x.i, vus)}${l.c.trim().startsWith("## ") ? "" : "<h3>À connaître</h3>"}` : "") + md(l.c, vus) + (x.x ? `<h3>Comment ça tombe à l'examen</h3>${md(x.x, vus)}` : ""); }
ACT.lire = e => { noterLecture(e.dataset.id); toast("Leçon notée comme lue."); rendre(true); };

VUES.videos = a => {
  const d = a == null ? null : +a, L = DATA.videos.filter(v => d == null || v.d === d);
  return `<section class="bande">${RETOUR}<div class="tete2"><h1>Vidéos</h1><p class="sourd">Gratuites et en anglais, comme l'examen. Elles s'ouvrent hors de l'appli.</p></div>
  <div class="puces" style="margin-bottom:18px"><a class="puce" href="#videos" ${d == null ? "aria-current=true" : ""}>Toutes</a>${DATA.domaines.map(x => `<a class="puce" href="#videos-${x.d}" ${d === x.d ? "aria-current=true" : ""}>${x.d}. ${x.court}</a>`).join("")}</div>
  <ul class="lignes">${L.map(v => { const k = hacher(v.u) + "", vu = S.vid[k]; return `<li><div class="ligne"><button class="case ${vu ? "oui" : ""}" data-a="vue" data-k="${k}" aria-label="Marquer comme vue">${vu ? ic("ok") : ""}</button><a class="corps" href="${v.u}" target="_blank" rel="noopener" style="text-decoration:none"><b>${esc(v.t)}</b><span class="sourd petit">${v.d ? "Domaine " + v.d + ", " : "Tous domaines, "}${esc(v.par)}${v.n ? ". " + esc(v.n) : ""}</span></a><span class="fin">${ic("dehors")}</span></div></li>`; }).join("")}</ul></section>`;
};
ACT.vue = e => { const k = e.dataset.k; if (S.vid[k]) delete S.vid[k]; else S.vid[k] = Date.now(); touche("memo"); rendre(true); };

// ---- Mind map ----
let MM = { d: 0, plies: new Set(), rappel: false, vus: new Set() };
function arbre(t) { const r = [], pile = []; t.split("\n").forEach((l, i) => { const p = l.search(/\S/), n = { id: i, t: l.trim(), p, enf: [] }; pile[p] = n; if (p) pile[p - 1].enf.push(n); else r.push(n); }); return r[0]; }
VUES.carte = a => {
  const d = +a || 1; if (MM.d !== d) MM = { d, plies: new Set(arbre(DATA.mind[d]).enf.slice(1).map(n => n.id)), rappel: false, vus: new Set() };
  return `<section class="bande">${RETOUR}<div class="tete2"><h1>Mind map</h1><p class="sourd">Touche une branche pour l'ouvrir ou la fermer. En mode rappel, récite avant de découvrir.</p></div>
  <div class="puces" style="margin-bottom:12px">${DATA.domaines.map(x => `<a class="puce" href="#carte-${x.d}" ${d === x.d ? "aria-current=true" : ""}>${x.d}. ${x.court}</a>`).join("")}</div>
  <div class="puces" style="margin-bottom:16px"><button class="puce" data-a="mmrappel" aria-pressed="${MM.rappel}">${ic("oeil")}Mode rappel</button><button class="puce" data-a="mmtout" data-v="plier">Tout plier</button><button class="puce" data-a="mmtout" data-v="ouvrir">Tout ouvrir</button></div>
  <div class="toile" tabindex="0" aria-label="Mind map du domaine ${d}"><div class="arbre" id="arbre"></div></div></section>`;
};
APRES.carte = () => dessinerArbre();
function dessinerArbre() {
  const r = arbre(DATA.mind[MM.d]), boite = $("#arbre"), LIG = 44; let y = 0; const vus = [];
  const mes = document.createElement("canvas").getContext("2d");
  const larg = n => { mes.font = (n.p === 0 ? "800 20px " : n.p === 1 ? "800 18px " : "15px ") + (n.p < 2 ? '"Sofia Sans Condensed","Arial Narrow"' : '"Instrument Sans",sans-serif'); return Math.ceil(mes.measureText(n.t).width) + 26 + (n.enf.length && n.p ? 20 : 0); };
  const cols = [];
  (function pose(n) { n.w = larg(n); vus.push(n); cols[n.p] = Math.max(cols[n.p] || 0, n.w); const e = MM.plies.has(n.id) ? [] : n.enf; if (!e.length) { n.y = y; y += LIG; } else { e.forEach(pose); n.y = (e[0].y + e[e.length - 1].y) / 2; } })(r);
  const X = cols.reduce((a, w, i) => (a.push(i ? a[i - 1] + cols[i - 1] + 44 : 0), a), []);
  const W = X[cols.length - 1] + cols[cols.length - 1];
  const liens = vus.flatMap(n => MM.plies.has(n.id) ? [] : n.enf.map(e => { const a = X[n.p] + n.w, b = X[e.p], y1 = n.y + 18, y2 = e.y + 18; return `<path d="M${a} ${y1}C${a + 24} ${y1} ${b - 24} ${y2} ${b} ${y2}"/>`; })).join("");
  boite.style.cssText = `width:${W}px;height:${y}px`;
  boite.innerHTML = `<svg width="${W}" height="${y}">${liens}</svg>` + vus.map(n => { const m = MM.rappel && n.p > 1 && !MM.vus.has(n.id); return `<button class="noeud n${Math.min(n.p, 2)}${m ? " masque" : ""}" style="left:${X[n.p]}px;top:${n.y}px" data-a="mmnoeud" data-id="${n.id}" data-e="${n.enf.length}" ${m ? 'aria-label="Découvrir"' : ""}>${esc(n.t)}${n.enf.length && n.p ? `<span aria-hidden="true">${MM.plies.has(n.id) ? "+" : "−"}</span>` : ""}</button>`; }).join("");
}
ACT.mmnoeud = e => { const id = +e.dataset.id; if (e.classList.contains("masque")) MM.vus.add(id); else if (+e.dataset.e && id) MM.plies.has(id) ? MM.plies.delete(id) : MM.plies.add(id); dessinerArbre(); };
ACT.mmrappel = e => { MM.rappel = !MM.rappel; MM.vus.clear(); e.setAttribute("aria-pressed", MM.rappel); dessinerArbre(); };
ACT.mmtout = e => { MM.plies.clear(); if (e.dataset.v === "plier") (function f(n) { if (n.p && n.enf.length) MM.plies.add(n.id); n.enf.forEach(f); })(arbre(DATA.mind[MM.d])); dessinerArbre(); };

// ---- Carte des concepts : un concept au centre, ses liens autour ----
let CENTRE = "risque", CHEMIN = [];
VUES.concepts = () => {
  const N = Object.fromEntries(DATA.reseau.n.map(x => [x[0], x])), c = N[CENTRE], large = matchMedia("(min-width:900px)").matches;
  const sort = DATA.reseau.l.filter(l => l[0] === CENTRE), entre = DATA.reseau.l.filter(l => l[2] === CENTRE);
  // Se lit comme une phrase : « Gouvernance accepte Risque », « Risque guide Classification ».
  const v = (l, id, dir) => { const nom = `<b>${esc(N[id][1])}</b>`, lien = `<span class="sourd petit">${dir === "out" ? esc(l[1]) : esc(l[1]) + " " + esc(c[1])}</span>`; return `<button class="voisin" data-a="centrer" data-id="${id}">${dir === "out" ? lien + nom : nom + lien}</button>`; };
  const E = entre.map(l => v(l, l[0], "in")).join(""), O = sort.map(l => v(l, l[2], "out")).join("");
  return `<section class="bande">${RETOUR}<div class="tete2"><h1>Carte des concepts</h1><p class="sourd">Touche une notion pour la placer au centre. Dis le lien à voix haute avant de passer à la suivante.</p></div>
  <div class="btns" style="margin-bottom:18px;flex-wrap:nowrap"><label class="vh" for="choixc">Aller à une notion</label><select id="choixc">${DATA.domaines.map(({ d, fr }) => `<optgroup label="${d}. ${esc(fr)}">${DATA.reseau.n.filter(x => x[2] === d).map(x => `<option value="${x[0]}" ${x[0] === CENTRE ? "selected" : ""}>${esc(x[1])}</option>`).join("")}</optgroup>`).join("")}</select>${CHEMIN.length ? `<button class="btn vide" data-a="creculer" aria-label="Notion précédente">${ic("ret")}</button>` : ""}</div>
  <div class="reseau" id="reseau"><svg aria-hidden="true"></svg>${large ? `<div class="voisins">${E}</div>` : ""}<div class="centre">${esc(c[1])}</div><div class="voisins">${large ? "" : E}${O}</div></div>
  <div class="note" style="margin-top:22px"><b class="et">${esc(c[1])}</b>${esc(c[3])}<br><a class="lien" href="#cours-${c[2]}">Domaine ${c[2]}, ${esc(DATA.domaines[c[2] - 1].fr)}</a></div></section>`;
};
APRES.concepts = () => {
  const r = $("#reseau"), svg = $("svg", r);
  const tracer = () => { const R = r.getBoundingClientRect(), c = $(".centre", r).getBoundingClientRect(); svg.innerHTML = $$(".voisin", r).map(e => { const b = e.getBoundingClientRect(), g = b.left < c.left, x1 = (g ? c.left : c.right) - R.left, y1 = c.top + c.height / 2 - R.top, x2 = (g ? b.right : b.left) - R.left, y2 = b.top + b.height / 2 - R.top, m = (x1 + x2) / 2; return `<path d="M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}"/>`; }).join(""); };
  const ro = new ResizeObserver(tracer); ro.observe(r); quitter = () => ro.disconnect();
  $("#choixc").onchange = e => { CHEMIN.push(CENTRE); CENTRE = e.target.value; rendre(true); };
};
ACT.centrer = e => { CHEMIN.push(CENTRE); CENTRE = e.dataset.id; rendre(true); };
ACT.creculer = () => { CENTRE = CHEMIN.pop() || CENTRE; rendre(true); };
const duree = ms => { const m = Math.max(0, Math.ceil(ms / 60000)); return m >= 60 ? Math.floor(m / 60) + " h " + String(m % 60).padStart(2, "0") : m + " min"; };
