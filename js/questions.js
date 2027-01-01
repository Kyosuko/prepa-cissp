// Demander à Claude : un onglet, une case dans chaque leçon, et toutes les réponses gardées au bon endroit.
let CONV = [], SUJET = null, LCONV = [], LCLE = null;
const ID_QA = () => "q" + Date.now();
const DEPARTS = ["Apprends-moi à répondre quand je ne sais pas", "Interroge-moi sur mon point faible", "Aide-moi à comprendre l'anglais des questions", "Quelle est la différence entre due care et due diligence ?", "Donne-moi un moyen de retenir Bell-LaPadula et Biba"];

// Pose une question avec les bonnes leçons en contexte. Renvoie le texte de la réponse, ou null.
async function interroger({ texte, l, el, hist = [], garder = true }) {
  if (IA.lien) return demander(el, `${MOI}${l ? ` Le sujet : ${l.t}.` : ` Mon niveau : ${chiffresGlobaux()}.`}\n\n${texte}${l?.partie ? `\n\nVoici la partie de ma leçon :\n${l.partie.slice(0, 1400)}` : ""}`);
  const L = l ? [l] : leconsProches(texte, 2);
  const err = aRevoir().sort((a, b) => S.q[b.id][2] - S.q[a.id][2]).filter(q => !l || leconDe(q)?.id === l.id).slice(0, 8).map(q => `[${q.o}] ${q.q.slice(0, 150)} → attendu : ${q.r[0]}`).join("\n");
  const cadre = `${TON} Tu aides un élève à préparer la CISSP (test adaptatif, 100 à 150 questions en anglais).
Il te demande de l'aide parce qu'il n'a pas compris. Pars de zéro, sans jargon non expliqué, en gardant les mots-clés de l'examen en anglais avec leur sens en français, avec un exemple de la vie courante puis un exemple en entreprise. 170 mots au maximum, sauf s'il demande plus. Montre, quand c'est utile, comment la notion tombe à l'examen et la logique qui mène à la réponse.
Si tu l'interroges : une question en anglais avec 4 choix, attends sa réponse, puis corrige en français. Reste sur la cybersécurité et la préparation. Si une information te manque ou si tu n'es pas sûr, dis-le.
Règles de logique de l'appli : ${DATA.logique.regles.map(r => r[1]).join(", ")}.
Niveau : ${chiffresGlobaux()}
Ses erreurs récentes${l ? " sur ce sujet" : ""} :\n${err || "aucune"}
${L.map(x => `Leçon de l'appli, ${x.id} ${x.t} :\n${(x.c + (DATA.plus[x.id] ? "\n" + DATA.plus[x.id].i + "\n" + DATA.plus[x.id].x : "")).slice(0, IA.court ? (l ? 4200 : 1800) : l ? 7000 : 3500)}`).join("\n---\n")}`;
  const m = [...hist.slice(IA.court ? -4 : -8), { role: "user", content: texte }].map((x, i) => i ? x : { role: x.role, content: cadre + "\n\nMessage de l'élève : " + x.content });
  const x = await demander(el, m, { cache: false });
  if (x) {
    if (!l && L.length && garder) el.insertAdjacentHTML("afterend", `<p class="petit sourd">À lire : ${L.map(y => `<a href="#lecon-${cleL(y.id)}">${esc(y.t)}</a>`).join(", ")}</p>`);
    if (garder) { S.qa[ID_QA()] = { t: Date.now(), l: L[0]?.id || null, q: texte.slice(0, 600), r: x.slice(0, 3000) }; touche("questions"); }
  }
  return x;
}
const sansGarder = t => /interroge|teste-moi|pose-moi/i.test(t);
const mesQuestions = f => Object.entries(S.qa).filter(([, x]) => !x.sup && f(x)).sort((a, b) => b[1].t - a[1].t);
const listeQA = (L, sujet) => `<div class="lignes">${L.map(([id, x]) => `<details class="rev" style="border-bottom:1px solid var(--filet)"><summary class="ligne"><span class="corps"><b style="font:600 16px/1.35 var(--texte)">${esc(x.q)}</b><span class="sourd petit">${dateFr(new Date(x.t), { day: "numeric", month: "long" })}${sujet && lecon(x.l) ? ", " + esc(lecon(x.l).t) : ""}</span></span></summary><div class="ia">${surligne(mdIA(x.r))}</div><div class="outils" style="padding:4px 0 10px">${sujet && lecon(x.l) ? `<a class="lien" href="#lecon-${cleL(x.l)}">Ouvrir la leçon</a>` : ""}<button class="lien" data-a="qasup" data-id="${id}">Supprimer</button></div></details>`).join("")}</div>`;

// ---- L'onglet ----
VUES.coach = a => {
  if (a) SUJET = toutesLecons().concat(METHODE).find(l => cleL(l.id) === a)?.id || null;
  const L = mesQuestions(() => true), s = SUJET && lecon(SUJET);
  return `<section class="bande" style="max-width:820px"><div class="tete2"><h1>Demander à ${IA.nom}</h1><p class="sourd">Dis ce que tu n'as pas compris, avec tes mots. ${IA.lien ? `Ta question s'ouvre dans Claude, avec ton compte gratuit. Pour lire la réponse ici, ajoute une clé dans les <a href="#reglages">réglages</a>.` : `La réponse s'appuie sur les leçons, ton niveau et tes erreurs. ${IA.Nom} peut se tromper : compare avec la leçon.`}</p></div>
  ${iaLa() ? `<label class="champ" for="qsujet" style="margin-bottom:16px">Sur quel sujet ?<select id="qsujet"><option value="">Je ne sais pas, trouve toi-même</option><optgroup label="Méthode">${METHODE.map(l => `<option value="${l.id}" ${SUJET === l.id ? "selected" : ""}>${esc(l.t)}</option>`).join("")}</optgroup>${DATA.domaines.map(({ d, fr }) => `<optgroup label="${d}. ${esc(fr)}">${DATA.cours[d].map(l => `<option value="${l.id}" ${SUJET === l.id ? "selected" : ""}>${esc(l.t)}</option>`).join("")}</optgroup>`).join("")}</select></label>
  <div class="fil" id="fil">${CONV.map(m => `<div class="bulle ${m.role === "user" ? "moi" : ""}">${m.role === "user" ? esc(m.content) : mdIA(m.content)}</div>`).join("") || `<div class="puces">${(s ? PHRASES : DEPARTS).map(t => `<button class="puce" style="text-align:left" data-a="depart" data-t="${esc(t)}">${esc(t)}</button>`).join("")}</div>`}</div>
  <form class="saisie" data-s="coach"><label class="vh" for="msgcoach">Ta question</label><input type="text" id="msgcoach" maxlength="600" placeholder="Je n'ai pas compris…" autocomplete="off"><button class="btn acc">Envoyer</button></form>${CONV.length ? `<button class="lien" data-a="viderconv">Nouvelle question</button>` : ""}`
  : `<p class="note">Claude n'a pas encore répondu à l'appel. Ouvre cette page depuis ton compte Claude et autorise l'accès quand il te le demande.</p>`}
  ${L.length ? `<h2 class="grp">Mes questions</h2><p class="sourd petit" style="margin-bottom:10px">Les ${N_QA} dernières sont gardées. Chacune apparaît aussi au bas de sa leçon.</p>${listeQA(L, true)}` : ""}</section>`;
};
APRES.coach = () => { const s = $("#qsujet"); if (s) s.onchange = () => { SUJET = s.value || null; CONV = []; rendre(true); }; };
async function parler(t) {
  if (!iaLa()) return; $("#fil .puces")?.remove();
  const fil = $("#fil"), moi = document.createElement("div"), lui = document.createElement("div");
  moi.className = "bulle moi"; moi.textContent = t; lui.className = "bulle"; fil.append(moi, lui); lui.scrollIntoView({ block: "nearest" });
  const x = await interroger({ texte: t, l: SUJET ? lecon(SUJET) : null, el: lui, hist: CONV, garder: !sansGarder(t) && !(CONV.length && sansGarder(CONV[0].content)) });
  if (x) CONV.push({ role: "user", content: t }, { role: "assistant", content: x });
}
ACT.coach = f => { const i = $("#msgcoach", f), t = i.value.trim(); if (!t) return; i.value = ""; parler(t); };
ACT.depart = e => parler(e.dataset.t);
ACT.viderconv = () => { CONV = []; rendre(); };
ACT.qasup = e => { S.qa[e.dataset.id] = { t: S.qa[e.dataset.id].t, sup: Date.now() }; touche("questions"); rendre(true); };

// ---- Dans chaque leçon ----
const PHRASES = ["Explique-moi ça plus simplement", "Donne-moi un exemple concret", "Comment ça tombe à l'examen ?", "Interroge-moi là-dessus"];
const blocAide = l => `<section class="siia" id="aidel" style="margin-top:34px"><h2>Pas clair ? Demande à ${IA.nom}</h2><div class="puces" style="margin:12px 0">${PHRASES.map(t => `<button class="puce" data-a="demandel" data-id="${esc(l.id)}" data-t="${esc(t)}">${esc(t)}</button>`).join("")}</div><div class="fil" id="fill"></div><form class="btns" style="flex-wrap:nowrap" data-s="demandel" data-id="${esc(l.id)}"><label class="vh" for="msgl">Ta question sur cette leçon</label><input type="text" id="msgl" maxlength="600" placeholder="Je n'ai pas compris…" autocomplete="off"><button class="btn">Demander</button></form></section>`;
const blocQA = l => { const L = mesQuestions(x => x.l === l.id); return L.length ? `<h2 class="grp">Tes questions sur cette leçon</h2>${listeQA(L)}` : ""; };
async function demanderLecon(id, t) {
  const l = lecon(id); if (!l || !iaLa()) return; if (LCLE !== id) { LCLE = id; LCONV = []; }
  const fil = $("#fill"), moi = document.createElement("div"), lui = document.createElement("div");
  moi.className = "bulle moi"; moi.textContent = t; lui.className = "bulle"; fil.append(moi, lui); moi.scrollIntoView({ block: "center" });
  const x = await interroger({ texte: t, l, el: lui, hist: LCONV, garder: !sansGarder(t) && !(LCONV.length && sansGarder(LCONV[0].content)) });
  if (x) LCONV.push({ role: "user", content: t }, { role: "assistant", content: x });
}
ACT.demandel = e => { if (e.tagName === "FORM") { const i = $("#msgl", e), t = i.value.trim(); if (!t) return; i.value = ""; demanderLecon(e.dataset.id, t); } else demanderLecon(e.dataset.id, e.dataset.t); };
// « Expliquer » à côté de chaque titre : la réponse s'ouvre juste en dessous.
function boutonsPartie(l) { $$(".lecon h3").filter(h => !h.closest(".ajout") && h.nextElementSibling && h.nextElementSibling.tagName !== "H3").forEach(h => { const b = document.createElement("button"); b.className = "lien petit siia expl"; b.dataset.a = "partie"; b.dataset.id = l.id; b.textContent = "Expliquer"; b.setAttribute("aria-label", "Expliquer plus simplement : " + h.textContent); h.append(b); }); }
ACT.partie = async e => {
  const h = e.closest("h3"), titre = h.firstChild.textContent.trim(), l = lecon(e.dataset.id); let suite = "", n = h.nextElementSibling;
  while (n && n.tagName !== "H3") { suite += n.innerText + "\n"; n = n.nextElementSibling; }
  const el = document.createElement("div"); el.className = "ia"; h.after(el); e.remove();
  await interroger({ texte: `Je n'ai pas compris la partie « ${titre} ». Explique-la plus simplement, avec un exemple.`, l: { ...l, partie: suite, c: `Partie à expliquer : ${titre}\n${suite.slice(0, 2500)}\n\nReste de la leçon :\n${l.c}` }, el });
};
