// L'appli s'améliore seule : quand un sujet résiste, Claude écrit une explication plus simple et de nouvelles questions.
const RENFORTS_JOUR = 2; let AMEL = false;
const iaConnue = () => { try { return localStorage.getItem("prepa-cissp-ia") === "1"; } catch { return false; } };
// Sujets qui résistent : au moins 3 questions à revoir, et 2 sur 5 ou plus parmi celles déjà vues.
function sujetsFaibles() {
  const g = {}, p = poids();
  for (const q of banque()) { const e = S.q[q.id]; if (!e) continue; const l = leconDe(q); if (!l) continue; const x = g[l.id] ||= { l, n: 0, ko: [] }; x.n++; if (e[3] === 0) x.ko.push(q); }
  return Object.values(g).filter(x => { const r = S.ren[x.l.id]; return x.ko.length >= 3 && x.ko.length / x.n >= .4 && (!r || x.ko.filter(q => S.q[q.id][2] > r.t).length >= 3); }).sort((a, b) => b.ko.length * p[b.l.id[0]] - a.ko.length * p[a.l.id[0]]);
}
function promptRenfort({ l, ko }, avant) {
  const x = DATA.plus[l.id];
  return `${TON}
Un élève prépare la CISSP et bloque sur « ${l.t} ». Écris pour lui une page qui débloque.
Leçon qu'il a déjà lue :\n${(l.c + (x ? "\n" + x.i : "")).slice(0, 5000)}
Questions ratées ou hésitantes :
${ko.slice(0, 6).map(q => `- ${q.q}\n  Répondu : ${S.q[q.id][4] ? q.r[S.q[q.id][4]] : "juste, mais en hésitant"}\n  Attendu : ${q.r[0]}`).join("\n")}
${avant ? `Ta version précédente ne l'a pas aidé. Change complètement d'angle, d'image et d'exemple :\n${avant.slice(0, 900)}` : ""}
Règles : ne recopie pas la leçon, prends un autre chemin. N'invente ni chiffre, ni loi, ni source. Si tu n'es pas sûr d'un point, ne l'écris pas.
Réponds uniquement par un objet JSON :
{"titre":"6 mots au maximum","simple":"la notion depuis zéro, avec une image de la vie courante, 90 à 130 mots","exemple":"une situation en entreprise, 40 à 60 mots","confusion":"ce qu'il confond, prouvé par ses erreurs, 30 à 50 mots","logique":"comment trouver la réponse même sans savoir, 30 à 50 mots",
"questions":[{"n":2,"q":"question originale en anglais, scénario","r":["bonne réponse","mauvaise","mauvaise","mauvaise"],"e":"explication en français, 40 à 60 mots, termes techniques en anglais traduits entre parenthèses","l":"code de règle ou vide"}]}
Exactement 3 questions, une seule réponse défendable chacune, distracteurs plausibles et de longueur proche, la bonne réponse toujours en premier. Codes de règle : ${DATA.logique.regles.map(r => r[0] + " = " + r[1]).join(" ; ")}.`;
}
async function ameliorer(sujet, avant) {
  if (AMEL || !IA.f) return false;
  if (!sujet) { if (S.profil.amel === false || !iaConnue() || (jourCourant().o?.renfort || 0) >= RENFORTS_JOUR) return false; sujet = sujetsFaibles()[0]; }
  if (!sujet) return false; AMEL = true;
  try {
    const r = await IA.f.json(promptRenfort(sujet, avant), { cache: false }), ok = k => typeof r?.[k] === "string" && r[k].trim().length > 20;
    if (!ok("simple") || !ok("exemple") || typeof r.titre !== "string") return false;
    const t = Date.now(), l = sujet.l, qs = questionsValides(r.questions).slice(0, 3).map((x, i) => ({ id: `g${t}${i}`, lec: l.id, o: sujet.ko[0]?.o || l.o[0], n: [1, 2, 3].includes(+x.n) ? +x.n : 2, q: x.q.trim(), r: x.r.map(y => y.trim()), e: x.e.trim(), ...(REGLE[x.l] ? { l: x.l } : {}), ia: 1 }));
    for (const q of qs) S.gen[q.id] = q;
    S.ren[l.id] = { t, titre: r.titre.trim().slice(0, 80), simple: r.simple.trim().slice(0, 1400), exemple: r.exemple.trim().slice(0, 800), confusion: ok("confusion") ? r.confusion.trim().slice(0, 600) : "", logique: ok("logique") ? r.logique.trim().slice(0, 600) : "", q: qs.map(q => q.id), vu: 0 };
    noterOutil("renfort"); touche("renforts", "generees"); return l.id;
  } catch (e) { if (["not_granted", "sampling_disabled"].includes(e?.code)) { IA.f = null; document.body.classList.remove("avec-ia"); } return false; }
  finally { AMEL = false; }
}
// En arrière-plan, jamais pendant une question.
async function ameliorerSeule() { const id = await ameliorer(); if (!id) return; toast(`Nouveau pour toi : ${S.ren[id].titre}`); rafraichir(); }
const blocRenfort = l => { const r = S.ren[l.id]; if (!r) return ""; const p = (t, x) => x ? `<h3>${t}</h3><p>${surligne(gras(x))}</p>` : ""; return `<section class="ajout"><p class="petit">Ajouté pour toi le ${dateFr(new Date(r.t), { day: "numeric", month: "long" })}, d'après tes erreurs. Écrit par l'IA : compare avec la leçon.</p><h2>${esc(r.titre)}</h2>${p("En plus simple", r.simple)}${p("Exemple", r.exemple)}${p("Ce que tu confonds", r.confusion)}${p("La logique", r.logique)}<div class="btns" style="margin-top:14px">${r.q.some(parId) ? `<button class="btn" data-a="quizren" data-id="${esc(l.id)}">${pl(r.q.filter(parId).length, "question")} sur ce point</button>` : ""}<button class="btn vide siia sicle" data-a="reecrire" data-id="${esc(l.id)}">Toujours pas clair, réécris</button></div></section>`; };
const blocAjouts = l => DATA.ajouts.filter(a => a.l === l.id).map(a => `<section class="ajout"><p class="petit">Ajouté le ${dateFr(a.j, { day: "numeric", month: "long" })}</p><h2>${esc(a.t)}</h2><div class="lecon">${md(a.c)}</div></section>`).join("");
ACT.quizren = e => { const r = S.ren[e.dataset.id]; lancer({ titre: r.titre, ids: r.q.filter(parId) }); };
ACT.reecrire = async e => {
  const id = e.dataset.id, l = lecon(id), r = S.ren[id]; e.disabled = true; e.textContent = IA.Nom + " réécrit…";
  const ko = banque().filter(q => S.q[q.id]?.[3] === 0 && leconDe(q)?.id === id), ok = await ameliorer({ l, ko }, r.simple + "\n" + r.exemple);
  if (ok) { if (ICI.nom === "lecon" && !document.body.classList.contains("focus")) rendre(true); } else { e.disabled = false; e.textContent = "Toujours pas clair, réécris"; toast("Ça n'a pas marché cette fois. Réessaie dans un moment."); }
};
// Nouveautés à montrer dans la liste du jour.
function nouveautes() {
  const N = Object.entries(S.ren).filter(([id, r]) => !r.vu && lecon(id)).map(([id, r]) => ({ t: `Nouveau pour toi : ${esc(r.titre)}`, s: `Une explication plus simple${r.q.length ? " et " + pl(r.q.length, "question") : ""}, 5 min`, h: "lecon-" + cleL(id) }));
  const A = DATA.ajouts.filter(a => !S.lu["aj:" + a.id] && ecart(a.j, auj()) <= 14).map(a => ({ t: `Nouveau : ${esc(a.t)}`, s: a.l ? "Leçon complétée" : "Nouveauté de l'examen ou de l'appli", h: a.l ? "lecon-" + cleL(a.l) : "nouveautes" }));
  return N.concat(A).slice(0, 3);
}
const marquerVu = f => { let c = false; for (const a of DATA.ajouts) if (f(a) && !S.lu["aj:" + a.id]) { S.lu["aj:" + a.id] = Date.now(); c = true; } if (c) touche("memo"); };
VUES.nouveautes = () => {
  const L = [...Object.entries(S.ren).filter(([id]) => lecon(id)).map(([id, r]) => ({ t: r.t, titre: r.titre, s: `D'après tes erreurs, leçon « ${lecon(id).t} »`, h: "lecon-" + cleL(id) })), ...DATA.ajouts.map(a => ({ t: +deIso(a.j), titre: a.t, s: a.l ? `Leçon « ${lecon(a.l)?.t} » complétée` : "", h: a.l ? "lecon-" + cleL(a.l) : null, c: a.l ? "" : a.c }))].sort((a, b) => b.t - a.t);
  return `<section class="bande" style="max-width:820px"><a class="retour" href="#bilan">${ic("ret")}Résultats</a><div class="tete2"><h1>Ce que l'appli a ajouté</h1><p class="sourd">Quand un sujet te résiste, au moins 3 questions ratées, ${IA.nom} écrit une explication plus simple et 3 nouvelles questions. ${S.profil.amel === false ? "C'est désactivé en ce moment, dans les réglages." : "Deux par jour au maximum."}</p></div>${L.length ? `<ul class="lignes">${L.map(x => x.h ? ligne({ h: x.h, t: esc(x.titre), s: `${dateFr(new Date(x.t), { day: "numeric", month: "long" })}. ${esc(x.s)}` }) : `<li><div class="lecon" style="padding:14px 0"><h3 style="margin-top:0">${esc(x.titre)}</h3><p class="sourd petit">${dateFr(new Date(x.t), { day: "numeric", month: "long" })}</p>${md(x.c)}</div></li>`).join("")}</ul>` : `<p>Rien pour l'instant. Fais quelques quiz : l'appli repère toute seule ce qui bloque.</p>`}</section>`;
};
APRES.nouveautes = () => marquerVu(a => !a.l);
