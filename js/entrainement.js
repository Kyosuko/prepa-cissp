// Tous les entraînements : quiz, pas à pas, process, duel, fiches, anglais, calculs.
const LET = ["A", "B", "C", "D"];
let R = null; // quiz en cours

// ---- Quiz ----
let QC = { doms: [], n: 10, niv: 0, src: "hasard" };
try { QC = { ...QC, ...JSON.parse(localStorage.getItem("prepa-cissp-quiz") || "{}") }; } catch { /* sans stockage */ }
function selection({ doms = [], n, niv = 0, src = "hasard" }) {
  const j3 = Date.now() - 3 * JOUR;
  let L = banque().filter(q => (!doms.length || doms.includes(domDe(q))) && (!niv || q.n === niv));
  if (src === "neuves") L = L.filter(q => !S.q[q.id]);
  if (src === "ratees") L = L.filter(q => S.q[q.id]?.[3] === 0);
  if (src === "ia") L = L.filter(q => q.ia);
  // Jamais vues et ratées d'abord, puis les plus anciennes.
  const rang = q => { const e = S.q[q.id]; return !e || e[3] === 0 ? 0 : e[2] < j3 ? 1 : 2; };
  return melanger(L).sort((a, b) => rang(a) - rang(b)).slice(0, n).map(q => q.id);
}
VUES.quiz = () => {
  const dispo = selection({ ...QC, n: 9999 }).length;
  const P = (cle, v, t) => `<button class="puce" data-a="qc" data-k="${cle}" data-v="${v}" aria-pressed="${QC[cle] === v}">${t}</button>`;
  return `<section class="bande" style="max-width:860px">${RETOUR}<div class="tete2"><h1>Quiz</h1><p class="sourd">Questions en anglais, comme à l'examen. Correction en français. Si tu te trompes, l'IA t'explique le sujet.</p></div>
  <div class="btns"><button class="btn acc" data-a="qlancer" ${dispo ? "" : "disabled"}>${dispo ? `Commencer, ${pl(Math.min(QC.n, dispo), "question")}` : "Aucune question avec ces choix"}</button><button class="btn vide siia sicle" data-a="qia">5 questions inédites par l'IA</button></div><p id="qiaetat" class="sourd petit" role="status" style="margin:8px 0 20px"></p>
  <div class="bloc"><h3>Domaines</h3><div class="puces"><button class="puce" data-a="qcd" data-v="0" aria-pressed="${!QC.doms.length}">Tous</button>${DATA.domaines.map(x => `<button class="puce" data-a="qcd" data-v="${x.d}" aria-pressed="${QC.doms.includes(x.d)}">${x.d}. ${x.court}</button>`).join("")}</div></div>
  <div class="bloc"><h3>Nombre de questions</h3><div class="puces">${[5, 10, 20, 40].map(n => P("n", n, n)).join("")}</div></div>
  <div class="bloc"><h3>Difficulté</h3><div class="puces">${P("niv", 0, "Toutes")}${P("niv", 1, "Facile")}${P("niv", 2, "Examen")}${P("niv", 3, "Piège")}</div></div>
  <div class="bloc"><h3>Lesquelles</h3><div class="puces">${P("src", "hasard", "Un mélange")}${P("src", "neuves", "Jamais vues")}${P("src", "ratees", "À revoir")}${Object.keys(S.gen).length ? P("src", "ia", "Créées par l'IA") : ""}</div></div></section>`;
};
const garderQC = () => { try { localStorage.setItem("prepa-cissp-quiz", JSON.stringify(QC)); } catch { /* sans stockage */ } rendre(true); };
ACT.qc = e => { const v = e.dataset.v; QC[e.dataset.k] = isNaN(v) ? v : +v; garderQC(); };
ACT.qcd = e => { const v = +e.dataset.v; QC.doms = !v ? [] : QC.doms.includes(v) ? QC.doms.filter(x => x !== v) : [...QC.doms, v].sort(); garderQC(); };
ACT.qlancer = () => lancer({ titre: "Quiz", ids: selection(QC) });
ACT.qia = async e => {
  const d = QC.doms[0] || [1, 2, 3, 4, 5, 6, 7, 8].sort((a, b) => niveau(a) - niveau(b))[0];
  e.disabled = true; $("#qiaetat").textContent = `${IA.Nom} écrit 5 questions sur le domaine ${d}. Compte une minute environ.`;
  try { const qs = await creerQuestions({ n: 5, d, niv: QC.niv }); if (ICI.nom !== "quiz" || document.body.classList.contains("focus")) return toast("Tes questions inédites sont prêtes dans Quiz."); qs.length ? lancer({ titre: "Questions inédites", ids: qs.map(q => q.id) }) : ($("#qiaetat").textContent = "Aucune question assez solide cette fois. Réessaie."); }
  catch (x) { const el = $("#qiaetat"); if (el) el.textContent = motif(x); if (["not_granted", "sampling_disabled"].includes(x?.code)) { IA.f = null; document.body.classList.remove("avec-ia"); } }
  e.disabled = false;
};
ACT.quizdom = e => { const doms = e.dataset.d ? e.dataset.d.split(",").map(Number) : []; lancer({ titre: doms.length === 1 ? "Domaine " + doms[0] : "Quiz", ids: selection({ doms, n: 10 }) }); };
ACT.quizlecon = e => { const l = lecon(e.dataset.id); lancer({ titre: l.t, ids: melanger(DATA.q.filter(q => l.o.includes(q.o))).slice(0, 10).map(q => q.id) }); };
ACT.positionnement = () => lancer({ titre: "Positionnement", pos: true, ids: melanger(DATA.domaines.flatMap(({ d }) => [1, 2, 3].map(n => melanger(DATA.q.filter(q => domDe(q) === d && q.n === n))[0].id))) });
ACT.erreurs = e => { const d = e?.dataset?.d ? +e.dataset.d : 0; lancer({ titre: "Mes erreurs", outil: "erreurs", ids: melanger(aRevoir().filter(q => !d || domDe(q) === d)).slice(0, 20).map(q => q.id) }); };

function lancer(o) {
  if (!o.ids.length) return toast("Aucune question ici pour l'instant.");
  R = { ...o, i: 0, rep: [], ordre: null, choix: null, fait: false, t0: Date.now() };
  poser();
}
const opts = (q, ordre, choix) => `<div class="opts" role="group" aria-label="Réponses">${ordre.map((k, i) => `<button class="opt" data-a="choisir" data-k="${k}" aria-pressed="${choix === k}" lang="en"><span class="l" aria-hidden="true">${LET[i]}</span><span>${esc(q.r[k])}</span></button>`).join("")}</div>`;
const lisible = (q, ordre) => q.q + " " + ordre.map((k, i) => LET[i] + ". " + q.r[k]).join(". ");
function poser() {
  const q = parId(R.ids[R.i]); R.ordre = melanger([0, 1, 2, 3]); R.choix = null; R.fait = false; R.aide = false; R.t0 = Date.now(); R.conv = null;
  activite(`${barre(R.i / R.ids.length, `${R.i + 1}/${R.ids.length}`)}<p class="sourd petit">${esc(R.titre)}. ${domDe(q) ? `Domaine ${domDe(q)}, objectif ${esc(q.o)}${q.ia ? ". Créée par l'IA" : ""}` : "Le produit n'existe pas : raisonne"}</p><div class="enonce" lang="en" id="enonce" tabindex="-1">${R.valid ? esc(q.q) : anglais(q.q)}</div><div id="aide" aria-live="polite"></div>${opts(q, R.ordre, null)}${R.valid ? "" : `<div class="outils"><button class="lien" data-a="motscles">Mots-clés en français</button>${R.pos ? "" : `<button class="lien" data-a="aider">Je ne sais pas : aide-moi à raisonner</button>`}</div><div id="motscles" aria-live="polite"></div>`}
  <div id="suite"></div><div class="actions" id="actions">${R.valid ? "" : `<button class="btn vide" data-a="valider" data-s="0" disabled>J'hésite, valider</button>`}<button class="btn" data-a="valider" data-s="1" disabled>${R.valid ? "Valider et continuer" : "Sûr, valider"}</button></div>`);
}
ACT.choisir = e => { if (R?.fait) return; const X = document.body.dataset.ex ? EX : R; X.choix = +e.dataset.k; $$(".opt").forEach(o => o.setAttribute("aria-pressed", o === e)); $$("#actions .btn").forEach(b => { b.disabled = false; }); };
ACT.valider = e => {
  if (R.choix == null || R.fait) return; R.fait = true;
  const q = parId(R.ids[R.i]), c = R.choix, ok = c === 0, sur = e.dataset.s === "1" && !R.aide, s = (Date.now() - R.t0) / 1000, l = leconDe(q);
  noterReponse(q, c, s, sur); R.rep.push({ id: q.id, c, ok, sur, s });
  if (R.valid) return ACT.suivante(); // correction à la fin seulement
  $$(".opt").forEach(o => { const k = +o.dataset.k; o.disabled = true; o.classList.add(k === 0 ? "juste" : k === c ? "faux" : "pale"); $(".l", o).innerHTML = k === 0 ? ic("ok") : k === c ? ic("croix") : $(".l", o).innerHTML; });
  $$(".opt").forEach(o => { const d = document.createElement("div"); d.className = o.className; d.lang = "en"; d.innerHTML = o.innerHTML; d.lastElementChild.innerHTML = anglais(q.r[+o.dataset.k]); o.replaceWith(d); });
  const aide = !ok || !sur; $("[data-a=aider]")?.parentElement.remove(); $("[data-a=motscles]")?.remove(); $("#motscles")?.replaceChildren();
  $("#suite").innerHTML = `<div class="verdict" aria-live="polite"><h2>${ok ? sur ? "Juste" : R.aide ? "Juste, en raisonnant" : "Juste, mais tu hésitais" : "Faux"}</h2><p>${enFr(q.e)}</p>${carteRegle(q)}${blocMots(q)}
  <div class="outils"><button class="lien sison" data-a="lireq">${ic("son")}Écouter</button><button class="lien siia" data-a="traduire">Traduire</button><button class="lien siia" data-a="expliquer">${ic("bulle")}Expliquer avec l'IA</button><button class="lien siia sicle" data-a="jumelle">Question jumelle</button></div>
  <div class="ia cache" id="trad"></div>
  <section id="zoneia" class="${aide ? "" : "cache"} siia"><h3>L'explication de l'IA</h3><div class="ia" id="expl" style="margin-top:10px">${IA.lien ? `<button class="btn vide" data-a="expliquer">Ouvrir dans Claude</button>` : ""}</div><div id="filq" class="fil" style="margin-top:10px"></div><form data-s="suiteq" class="btns sicle" style="flex-wrap:nowrap"><label class="vh" for="qsuite">Ta question sur cette correction</label><input type="text" id="qsuite" maxlength="400" placeholder="Pas clair ? Demande ici" autocomplete="off"><button class="btn vide">Demander</button></form></section>
  ${l ? `<details class="aide" style="margin-top:6px"><summary>Relire la leçon : ${esc(nomL(l))}</summary><div class="lecon">${corpsLecon(l)}</div></details>` : ""}</div>`;
  $("#actions").innerHTML = `<button class="btn acc" data-a="suivante">${R.i + 1 < R.ids.length ? "Question suivante" : "Voir le résultat"}</button>`;
  $("#suite").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", block: "nearest" });
  if (aide && IA.f && S.profil.auto !== false) expliquer();
};
async function expliquer() {
  const q = parId(R.ids[R.i]), r = R.rep[R.rep.length - 1], p = promptErreur(q, r.c, r.sur);
  $("#zoneia").classList.remove("cache"); const x = await demander($("#expl"), p); if (x) R.conv = [{ role: "user", content: p }, { role: "assistant", content: x }];
}
ACT.expliquer = () => expliquer();
ACT.lireq = () => dire(lisible(parId(R.ids[R.i]), R.ordre));
ACT.traduire = () => { const q = parId(R.ids[R.i]); demander($("#trad"), `Traduis en français cette question de CISSP et ses quatre réponses. Garde entre parenthèses les termes techniques anglais importants. Réponds seulement par la traduction : la question, une ligne vide, puis une réponse par ligne.\n\n${q.q}\n${R.ordre.map((k, i) => LET[i] + ". " + q.r[k]).join("\n")}`); };
ACT.suiteq = async f => {
  const i = $("#qsuite", f), t = i.value.trim(); if (!t || !IA.f) return; i.value = "";
  const q = parId(R.ids[R.i]), r = R.rep[R.rep.length - 1], a = document.createElement("div"), b = document.createElement("div");
  a.className = "bulle moi"; a.textContent = t; b.className = "bulle"; $("#filq").append(a, b);
  const conv = [...(R.conv || [{ role: "user", content: promptErreur(q, r.c, r.sur) }, { role: "assistant", content: q.e }]), { role: "user", content: t + "\n(Réponds en 110 mots au maximum, en français.)" }];
  const x = await demander(b, conv, { cache: false }); if (!x) return; R.conv = [...conv, { role: "assistant", content: x }];
  S.qa[ID_QA()] = { t: Date.now(), l: leconDe(q)?.id || null, q: `${t} (à propos de : ${q.q.slice(0, 140)}${q.q.length > 140 ? "…" : ""})`, r: x.slice(0, 3000) }; touche("questions");
};
ACT.jumelle = async e => {
  const q = parId(R.ids[R.i]), moi = R; e.disabled = true; e.textContent = IA.Nom + " écrit la question…";
  try { const [n] = await creerQuestions({ n: 1, d: domDe(q), o: q.o, niv: q.n, modele: q }); if (!n) throw { code: "invalid_json" }; if (R === moi) { R.ids.splice(R.i + 1, 0, n.id); e.textContent = "Ajoutée : c'est la prochaine"; const b = $("#actions .btn"); if (b) b.textContent = "Question jumelle"; } }
  catch (x) { e.textContent = "Question jumelle"; e.disabled = false; toast(motif(x)); }
};
ACT.suivante = () => { IA.stop?.abort(); if (++R.i < R.ids.length) poser(); else finQuiz(); };

function finQuiz() {
  const ok = R.rep.filter(r => r.ok).length, n = R.rep.length, t = somme(R.rep.map(r => r.s)) / n, rate = R.rep.filter(r => !r.ok || !r.sur);
  noterOutil(R.outil || "quiz"); const reussi = R.valid && noterValidation(R.valid, ok, n);
  setTimeout(ameliorerSeule, 3000);
  const dom = {}; R.rep.forEach(r => { const d = domDe(parId(r.id)); (dom[d] ||= [0, 0])[1]++; if (r.ok) dom[d][0]++; });
  const faibles = Object.entries(dom).filter(x => +x[0]).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).slice(0, 3).map(x => DATA.domaines[x[0] - 1].fr);
  activite(`<div style="padding:26px 0 10px">${R.valid ? `<h1 style="margin-bottom:14px">Domaine ${R.valid} ${reussi ? "validé" : "pas encore validé"}</h1>` : ""}<div class="score">${ok}/${n}</div><p style="margin-top:12px">${pct(ok / n)} % de bonnes réponses, ${Math.round(t)} s par question. ${t > 108 ? "Trop lent pour l'examen : vise 72 à 108 s." : t > 72 ? "Dans le rythme, si tu termines à 100 questions." : "Bon rythme, même si tu vas jusqu'à 150 questions."}</p>${R.pos ? `<p class="note" style="margin-top:14px"><b class="et">Tes points de départ</b>À travailler en premier : ${esc(faibles.join(", "))}. Ton planning leur donne plus de temps.</p>` : ""}${R.logique && ok < n ? `<p class="note" style="margin-top:14px"><b class="et">Les règles à retravailler</b>${[...new Set(R.rep.filter(r => !r.ok).map(r => REGLE[parId(r.id).l]?.[1]).filter(Boolean))].map(esc).join(", ")}.</p>` : ""}</div>
  <div class="btns">${rate.length ? `<button class="btn acc" data-a="refaire">Refaire les ${rate.length} à revoir</button>` : ""}<button class="btn" data-a="sortir">Terminer</button>${rate.length ? `<button class="btn vide siia" data-a="anaquiz">Analyser mes erreurs avec l'IA</button>` : ""}</div><div class="ia cache" id="ana" style="margin-top:18px"></div>
  ${R.valid && !reussi || R.pos ? aRelire(R.rep) : ""}
  <h2 style="margin:30px 0 10px">Question par question</h2><ul class="lignes">${R.rep.map(r => { const q = parId(r.id); return `<li><details class="rev"><summary class="ligne"><span class="case ${r.ok ? "oui" : ""}">${ic(r.ok ? "ok" : "croix")}</span><span class="corps petit" lang="en">${esc(q.q)}</span></summary><div class="lecon" style="padding:0 0 16px 44px"><p lang="en"><strong>${esc(q.r[0])}</strong></p>${r.ok ? "" : `<p class="sourd" lang="en">Ta réponse : ${esc(q.r[r.c])}</p>`}<p>${enFr(q.e)}</p>${carteRegle(q)}${blocMots(q)}</div></details></li>`; }).join("")}</ul>`);
}
ACT.refaire = () => lancer({ titre: "À revoir", outil: "erreurs", ids: melanger(R.rep.filter(r => !r.ok || !r.sur).map(r => r.id)) });
ACT.anaquiz = e => { e.disabled = true; const rate = R.rep.filter(r => !r.ok || !r.sur).map(r => r.id), ok = R.rep.filter(r => r.ok).length; analyser("quiz", $("#ana"), rate, `Il vient de finir un quiz (${R.titre}) : ${ok} justes sur ${R.rep.length}.`, chiffresGlobaux()); };
document.addEventListener("keydown", ev => {
  if (!document.body.classList.contains("focus") || /INPUT|TEXTAREA|SELECT/.test(ev.target.tagName) || ev.metaKey || ev.ctrlKey) return;
  const i = "abcd1234".indexOf(ev.key.toLowerCase());
  if (i >= 0) $$(".opt")[i % 4]?.click();
});

// ---- Question CISSP, pas à pas ----
let P = null;
VUES.pas = () => `<section class="bande" style="max-width:860px">${RETOUR}<div class="tete2"><h1>Question CISSP, pas à pas</h1><p class="sourd">Cinq gestes à répéter jusqu'à ce qu'ils deviennent automatiques : reformuler, repérer le mot clé, prendre le bon rôle, éliminer deux réponses, trancher.</p></div><div class="btns" style="margin-bottom:20px"><button class="btn acc" data-a="paslancer" data-i="${Math.floor(Math.random() * DATA.pas.length)}">Une question au hasard</button></div><ul class="lignes">${DATA.pas.map((s, i) => ligne({ a: "paslancer", d: `data-i="${i}"`, num: s.d, t: esc(s.key), s: esc(s.q.length > 110 ? s.q.slice(0, 108) + "…" : s.q) })).join("")}</ul></section>`;
ACT.paslancer = e => { const s = DATA.pas[+e.dataset.i]; P = { s, i: +e.dataset.i, e: 0, fautes: 0, elim: new Set(), ordre: melanger([0, 1, 2, 3]) }; pasEtape(); };
function pasEtape() {
  const { s, e } = P, tour = (t, choix) => `<h2 style="margin:22px 0 12px">${t}</h2><div class="opts">${choix}</div>`;
  const b = (t, bon, l = "fr") => `<button class="opt" style="grid-template-columns:1fr" data-a="pasrep" data-b="${bon ? 1 : 0}" lang="${l}"><span>${esc(t)}</span></button>`;
  let c = "";
  if (e === 0) c = tour("Qu'est-ce qu'on te demande vraiment ?", melanger(s.ask.map((t, i) => b(t, i === 0))).join(""));
  if (e === 1) { const mots = melanger([...new Set(s.q.match(/[A-Za-z]{6,}/g))].filter(m => m.toUpperCase() !== s.key)).slice(0, 3); c = tour("Quel mot commande la réponse ?", melanger([s.key, ...mots]).map(m => b(m, m === s.key, "en")).join("")); }
  if (e === 2) c = tour("Dans quel rôle dois-tu te placer ?", melanger(s.role.map((t, i) => b(t, i === 0))).join(""));
  if (e === 3) c = `<h2 style="margin:22px 0 12px">Élimine les deux réponses les plus faibles</h2><div class="opts">${P.ordre.map(k => `<button class="opt" style="grid-template-columns:1fr" data-a="paselim" data-k="${k}" aria-pressed="false" lang="en"><span>${esc(s.opt[k][0])}</span></button>`).join("")}</div><div class="actions"><button class="btn" data-a="pasvalelim" disabled>Éliminer</button></div>`;
  if (e === 4) c = `<h2 style="margin:22px 0 12px">Il en reste deux. Laquelle ?</h2><div class="opts">${P.ordre.filter(k => s.opt[k][1] !== "out").map(k => `<button class="opt" style="grid-template-columns:1fr" data-a="pasfin" data-k="${k}" lang="en"><span>${esc(s.opt[k][0])}</span></button>`).join("")}</div>`;
  activite(`${barre(e / 5, `${e + 1}/5`)}<p class="sourd petit">Domaine ${s.d}</p><div class="enonce" lang="en">${anglais(s.q, e > 1 ? s.q.match(new RegExp(`\\b${s.key}\\b`, "i"))?.[0] : "")}</div><button class="lien sison" data-a="dire" data-t="${esc(s.q)}">${ic("son")}Écouter</button><div id="pasc">${c}</div><div id="pasn" aria-live="polite"></div>`);
}
const continuer = (n) => `<div class="actions"><button class="btn acc" data-a="passuite" data-n="${n}">Continuer</button></div>`;
ACT.passuite = e => { P.e = +e.dataset.n; pasEtape(); };
ACT.pasrep = e => {
  if (e.dataset.b === "0") { e.classList.add("faux"); e.disabled = true; P.fautes++; $("#pasn").innerHTML = `<p style="margin-top:14px">${["Relis la dernière phrase : c'est elle qui pose la question.", "Cherche un mot qui classe ou qui trie, souvent en majuscules.", "À l'examen tu conseilles et tu pilotes. Tu ne tapes pas les commandes."][P.e]}</p>`; return; }
  $$("#pasc .opt").forEach(o => { o.disabled = true; o.classList.add(o === e ? "juste" : "pale"); });
  const m = DATA.anglais.mots.find(x => x[0].startsWith(P.s.key) || x[0].includes(P.s.key));
  $("#pasn").innerHTML = `<p style="margin-top:14px">${P.e === 1 && m ? `<strong>${esc(m[0])}</strong> : ${esc(m[2])}` : P.e === 0 ? "Oui. Garde cette phrase en tête en lisant les réponses." : "Oui. Chaque réponse se lit maintenant avec ce regard."}</p>${continuer(P.e + 1)}`;
};
ACT.paselim = e => { const k = +e.dataset.k; P.elim.has(k) ? P.elim.delete(k) : P.elim.size < 2 && P.elim.add(k); $$("[data-a=paselim]").forEach(o => o.setAttribute("aria-pressed", P.elim.has(+o.dataset.k))); $("[data-a=pasvalelim]").disabled = P.elim.size !== 2; };
ACT.pasvalelim = () => {
  const s = P.s, ok = [...P.elim].every(k => s.opt[k][1] === "out"); if (!ok) P.fautes++;
  $$("[data-a=paselim]").forEach(o => { const k = +o.dataset.k; o.disabled = true; o.classList.add(s.opt[k][1] === "out" ? (P.elim.has(k) ? "juste" : "faux") : "pale"); });
  $("#pasc .actions").remove();
  $("#pasn").innerHTML = `<div class="verdict"><h3>${ok ? "Bien éliminé" : "Pas tout à fait"}</h3>${s.opt.filter(o => o[1] === "out").map(o => `<p><strong lang="en">${esc(o[0])}</strong><br>${esc(o[2])}</p>`).join("")}</div>${continuer(4)}`;
};
ACT.pasfin = e => {
  const s = P.s, k = +e.dataset.k, ok = s.opt[k][1] === "ok"; if (!ok) P.fautes++;
  $$("[data-a=pasfin]").forEach(o => { o.disabled = true; o.classList.add(s.opt[+o.dataset.k][1] === "ok" ? "juste" : +o.dataset.k === k ? "faux" : "pale"); });
  noterOutil("pas"); const suiv = (P.i + 1) % DATA.pas.length;
  $("#pasn").innerHTML = `<div class="verdict"><h2>${ok ? P.fautes ? "Bonne réponse" : "Sans faute" : "La tentante t'a eu"}</h2>${s.opt.filter(o => o[1] !== "out").map(o => `<p><strong lang="en">${esc(o[0])}</strong><br>${esc(o[2])}</p>`).join("")}<p class="note retenir"><b class="et">Le réflexe</b>${esc(s.p)}</p></div><div class="actions"><button class="btn vide" data-a="sortir">Terminer</button><button class="btn acc" data-a="paslancer" data-i="${suiv}">Une autre</button></div>`;
};

// ---- Process steps ----
let O = null;
VUES.ordre = () => `<section class="bande" style="max-width:860px">${RETOUR}<div class="tete2"><h1>Process steps</h1><p class="sourd">Touche les étapes dans le bon ordre. L'examen adore demander ce qui vient juste après.</p></div><div class="btns" style="margin-bottom:20px"><button class="btn acc" data-a="olancer">3 processus au hasard</button></div><ul class="lignes">${DATA.process.map(p => ligne({ a: "olancer", d: `data-id="${p.id}"`, num: p.d, t: esc(p.t), s: pl(p.s.length, "étape") })).join("")}</ul></section>`;
ACT.olancer = e => { O = { L: e.dataset.id ? [DATA.process.find(p => p.id === e.dataset.id)] : melanger(DATA.process).slice(0, 3), i: 0, ok: 0, n: 0 }; oPoser(); };
function oPoser() { const p = O.L[O.i]; O.mis = []; let m; do { m = melanger(p.s.map((_, i) => i)); } while (m.every((x, i) => x === i)); O.mel = m; oDessin(); }
function oDessin() {
  const p = O.L[O.i], fini = O.mis.length === p.s.length;
  activite(`${barre(O.i / O.L.length, `${O.i + 1}/${O.L.length}`)}<p class="sourd petit">Domaine ${p.d}</p><h1 style="font-size:32px;margin-bottom:16px">${esc(p.t)}</h1><div class="opts">${O.mel.map(k => { const r = O.mis.indexOf(k); return `<button class="etape ${r >= 0 ? "mis" : ""}" data-a="omettre" data-k="${k}" lang="en" aria-label="${esc(p.s[k][0])}${r >= 0 ? ", position " + (r + 1) : ""}"><span class="rang" aria-hidden="true">${r >= 0 ? r + 1 : ""}</span><span>${esc(p.s[k][0])}</span></button>`; }).join("")}</div><div class="actions"><button class="btn vide" data-a="oeffacer" ${O.mis.length ? "" : "disabled"}>Effacer</button><button class="btn" data-a="ovalider" ${fini ? "" : "disabled"}>Valider</button></div>`);
}
ACT.omettre = e => { const k = +e.dataset.k, i = O.mis.indexOf(k), y = scrollY; i >= 0 ? O.mis.splice(i, 1) : O.mis.push(k); oDessin(); scrollTo(0, y); $(`[data-k="${k}"]`)?.focus({ preventScroll: true }); };
ACT.oeffacer = () => { O.mis = []; oDessin(); };
ACT.ovalider = () => {
  const p = O.L[O.i], bons = O.mis.filter((k, i) => k === i).length; O.ok += bons; O.n += p.s.length; const der = O.i + 1 === O.L.length; if (der) noterOutil("ordre");
  activite(`${barre((O.i + 1) / O.L.length, `${bons}/${p.s.length}`)}<h1 style="font-size:32px;margin-bottom:16px">${bons === p.s.length ? "Parfait" : `${pl(bons, "étape")} à sa place`.replace("étapes à sa place", "étapes à leur place")}</h1><div class="opts">${p.s.map((x, i) => `<div class="etape ${O.mis[i] === i ? "ok" : "ko"}"><span class="rang">${i + 1}</span><span><strong lang="en">${esc(x[0])}</strong><br><span class="petit">${esc(x[1])}</span></span></div>`).join("")}</div><p class="note" style="margin-top:14px">${esc(p.n)}</p><div class="actions">${bons < p.s.length ? `<button class="btn vide" data-a="orefaire">Refaire</button>` : ""}${der ? `<button class="btn acc" data-a="sortir">Terminer</button>` : `<button class="btn acc" data-a="osuite">Suivant</button>`}</div>`);
};
ACT.orefaire = () => oPoser(); ACT.osuite = () => { O.i++; oPoser(); };

// ---- Duel concept ----
let U = null, UD = 0;
// « X, contre Y. » se lit comme deux définitions courtes.
const diff = u => { const m = /^(.+), contre (.+)\.$/.exec(u.k); return m ? `<strong>${esc(u.a)}</strong> : ${esc(m[1][0].toLowerCase() + m[1].slice(1))}.<br><strong>${esc(u.b)}</strong> : ${esc(m[2])}.` : esc(u.k); };
VUES.duel = () => `<section class="bande" style="max-width:860px">${RETOUR}<div class="tete2"><h1>Duel concept</h1><p class="sourd">Deux notions qu'on confond. Une affirmation. Laquelle des deux ?</p></div><div class="puces" style="margin-bottom:16px"><button class="puce" data-a="ud" data-v="0" aria-pressed="${!UD}">Tous</button>${DATA.domaines.map(x => `<button class="puce" data-a="ud" data-v="${x.d}" aria-pressed="${UD === x.d}">${x.d}. ${x.court}</button>`).join("")}</div><div class="btns" style="margin-bottom:26px"><button class="btn acc" data-a="ulancer">Lancer 12 affirmations</button></div><h2 style="margin-bottom:10px">Les paires</h2><ul class="lignes">${DATA.duels.filter(u => !UD || u.d === UD).map(u => `<li><div class="ligne"><span class="num">${u.d}</span><span class="corps"><span>${diff(u)}</span></span></div></li>`).join("")}</ul></section>`;
ACT.ud = e => { UD = +e.dataset.v; rendre(true); };
ACT.ulancer = () => { U = { L: melanger(DATA.duels.filter(u => !UD || u.d === UD).flatMap(u => u.s.map(s => ({ u, s })))).slice(0, 12), i: 0, ok: 0, rate: new Set(), t: Date.now() }; uPoser(); };
function uPoser() { const { u, s } = U.L[U.i]; U.fait = false; activite(`${barre(U.i / U.L.length, `${U.ok}`)}<div class="enonce" style="font:800 clamp(28px,7.5vw,40px)/1.08 var(--titre);min-height:24vh;display:grid;align-content:center">${esc(s[0])}</div><div class="duel"><button data-a="uchoix" data-v="a">${esc(u.a)}</button><button data-a="uchoix" data-v="b">${esc(u.b)}</button></div><div id="uret" aria-live="polite"></div>`); }
ACT.uchoix = e => {
  if (U.fait) return; U.fait = true; const { u, s } = U.L[U.i], ok = e.dataset.v === s[1]; if (ok) U.ok++; else U.rate.add(u);
  $$(".duel button").forEach(b => b.classList.toggle("non", b.dataset.v !== s[1])); $("#cpt").textContent = U.ok;
  if (ok) { $("#uret").innerHTML = `<h2 style="padding:16px 0">Juste</h2>`; const m = U; setTimeout(() => { if (U === m && document.body.classList.contains("focus")) uSuite(); }, 650); }
  else $("#uret").innerHTML = `<div class="verdict"><h2>C'était ${esc(s[1] === "a" ? u.a : u.b)}</h2><p>${diff(u)}</p></div><div class="actions"><button class="btn acc" data-a="usuite">Continuer</button></div>`;
};
const uSuite = () => { if (++U.i < U.L.length) return uPoser(); noterOutil("duel"); activite(`<div style="padding:26px 0"><div class="score">${U.ok}/${U.L.length}</div><p style="margin-top:12px">En ${Math.round((Date.now() - U.t) / 1000)} secondes.</p></div>${U.rate.size ? `<h2 style="margin-bottom:10px">À démêler</h2><ul class="lignes">${[...U.rate].map(u => `<li><div class="ligne"><span class="corps"><span>${diff(u)}</span></span></div></li>`).join("")}</ul>` : ""}<div class="actions"><button class="btn vide" data-a="sortir">Terminer</button><button class="btn acc" data-a="ulancer">Rejouer</button></div>`); };
ACT.usuite = () => uSuite();

// ---- Fiches ----
let F = null, FD = 0;
VUES.fiches = () => {
  const T = cartes().filter(c => !FD || c.d === FD), dues = fichesDues(T).length, su = T.filter(c => (S.f[c.id]?.[0] || 0) >= 3).length;
  return `<section class="bande" style="max-width:860px">${RETOUR}<div class="tete2"><h1>Fiches mémo</h1><p class="sourd">Réponds dans ta tête, retourne, sois honnête. Une fiche sue revient après 1, 3, 7, 16 puis 35 jours.</p></div><div class="puces" style="margin-bottom:18px"><button class="puce" data-a="fd" data-v="0" aria-pressed="${!FD}">Tous</button>${DATA.domaines.map(x => `<button class="puce" data-a="fd" data-v="${x.d}" aria-pressed="${FD === x.d}">${x.d}. ${x.court}</button>`).join("")}</div><p style="margin-bottom:16px"><strong>${su}</strong> sues sur ${T.length}. ${dues ? `<strong>${dues}</strong> à voir maintenant.` : "Rien à revoir pour l'instant, reviens demain."}</p><div class="btns">${dues ? `<button class="btn acc" data-a="flancer">Commencer, ${pl(Math.min(dues, 30), "fiche")}</button>` : ""}<button class="btn vide" data-a="flibre">Réviser librement</button></div></section>`;
};
ACT.fd = e => { FD = +e.dataset.v; rendre(true); };
const fStart = (L, retour) => { if (!L.length) return toast("Aucune fiche à voir."); F = { L, i: 0, dos: false, su: 0, vues: 0, n0: L.length, retour }; fPoser(); };
ACT.flancer = () => fStart(melanger(fichesDues(cartes().filter(c => !FD || c.d === FD))).slice(0, 30));
ACT.flibre = () => fStart(melanger(cartes().filter(c => !FD || c.d === FD)).slice(0, 20));
ACT.vlancer = () => { const v = fichesDues(vocabulaire(), 20); fStart(melanger(v.length ? v : vocabulaire()).slice(0, 20), "anglais"); };
function fPoser() {
  const c = F.L[F.i], en = c.en || c.id[0] === "v";
  activite(`${barre(F.i / F.L.length, `${F.i + 1}/${F.L.length}`)}<button class="fiche ${F.dos ? "dos" : ""}" data-a="fretourner"><span class="petit">${en ? "Anglais" + (c.d ? ", domaine " + c.d : "") : "Domaine " + c.d}</span><span class="q" ${en ? 'lang="en"' : ""}>${esc(c.r)}</span>${c.ex ? `<span class="r" lang="en">${esc(c.ex)}</span>` : ""}${F.dos ? `<span class="r">${c.x ? `<strong>${esc(c.v)}</strong><br>${esc(c.x)}` : esc(c.v)}</span>` : `<span class="petit">Touche pour retourner</span>`}</button>${en ? `<button class="lien sison" data-a="dire" data-t="${esc(c.r.replace(/\(.*?\)/g, "") + (c.ex ? ". " + c.ex.split(" Attention")[0] : ""))}">${ic("son")}Écouter</button>` : ""}<div class="actions trois">${F.dos ? `<button class="btn acc" data-a="fnote" data-n="0">À revoir</button><button class="btn vide" data-a="fnote" data-n="1">Presque</button><button class="btn" data-a="fnote" data-n="2">Je savais</button>` : `<button class="btn" data-a="fretourner">Retourner</button>`}</div>`);
}
ACT.fretourner = () => { F.dos = !F.dos; fPoser(); };
ACT.fnote = e => {
  const n = +e.dataset.n, c = F.L[F.i]; noterCarte(c.id, n); F.vues++; if (n === 2) F.su++; else if (n === 0) F.L.push(c);
  F.dos = false; if (++F.i < F.L.length) return fPoser(); if (F.retour === "anglais") noterOutil("anglais");
  activite(`<div style="padding:26px 0"><div class="score">${F.n0}</div><p style="margin-top:12px">${pl(F.n0, "fiche vue", "fiches vues")}. ${F.su} sues du premier coup ou après rappel.</p></div><div class="btns"><button class="btn" data-a="sortir">Terminer</button></div>`);
};

// ---- Anglais ----
let A = null;
VUES.anglais = a => {
  if (a === "mots") return pageMots("Les mots qui commandent", "Un seul mot change la bonne réponse. Repère-le avant de lire les choix.", DATA.anglais.mots.map(m => [m[0], m[1] + ".", m[2]]));
  if (a === "debuts") return pageMots("Les débuts de question", "Les mêmes tournures reviennent tout le temps. Quand tu les reconnais, il ne reste que la situation à lire.", DATA.anglais.debuts);
  if (a === "faux") return pageMots("Les faux amis", "Ils ressemblent au français et veulent dire autre chose. À l'examen, ils coûtent des points.", DATA.anglais.faux);
  const V = vocabulaire(), dues = fichesDues(V, 20).length, mc = motsDus().length, M = mesMots(), md2 = fichesDues(M, 0).length, T = ENTREES.filter(x => !x.s), su = T.filter(x => (S.f[x.id]?.[0] || 0) >= 2).length, sg = ENTREES.length - T.length, ss = ENTREES.filter(x => x.s && (S.f[x.id]?.[0] || 0) >= 2).length;
  return `<section class="bande" style="max-width:860px">${RETOUR}<div class="tete2"><h1>Anglais</h1><p class="sourd">L'examen n'existe plus en français. Les leçons t'expliquent en français et gardent les termes en anglais. Ici, tu les apprends.</p></div>
  <div class="btns" style="margin-bottom:20px"><button class="btn acc" data-a="tlancer">${mc ? `Mes cartes du jour, ${Math.min(mc, 30)}` : "Réviser mes mots-clés"}</button><button class="btn" data-a="qmots">Quiz de 12 mots</button></div>
  <h2 class="grp">Les termes de l'examen</h2><ul class="lignes">
  ${ligne({ a: "tlancer", t: "Mots-clés", s: `${T.length} termes, ${parJour()} nouveaux par jour, le domaine du moment d'abord`, fin: `${su} sus`, j: su / T.length })}
  ${ligne({ a: "slancer", t: "Sigles", s: `${sg} sigles : AES, RPO, SAML, CVSS…`, fin: `${ss} sus`, j: ss / sg })}
  ${M.length ? ligne({ a: "wlancer", t: "Mes mots à revoir", s: `${pl(M.length, "mot touché", "mots touchés")} dans les questions et les leçons`, fin: md2 ? `${md2} à voir` : ic("va") }) : ""}
  ${ligne({ h: "lexique", t: "Lexique", s: "Chercher un terme, en anglais ou en français" })}</ul>
  <h2 class="grp">Comprendre la question</h2><ul class="lignes">
  ${ligne({ h: "anglais-mots", t: "Les mots qui commandent", s: "FIRST, BEST, MOST, LEAST, EXCEPT : ce que chacun change" })}
  ${ligne({ h: "anglais-debuts", t: "Les débuts de question", s: `${DATA.anglais.debuts.length} tournures à reconnaître d'un coup d'œil` })}
  ${ligne({ h: "anglais-faux", t: "Les faux amis", s: "control, evidence, assume, prevent, library…" })}
  ${ligne({ a: "vlancer", t: "Vocabulaire général", s: `${V.length} mots d'examen, avec l'audio et un exemple`, fin: dues ? `${dues} à voir` : ic("va") })}
  ${ligne({ a: "alancer", t: "Phrases pièges", s: "Unless, no longer, has yet to : comprendre au premier coup" })}
  ${ligne({ a: "lecture", t: "Lecture chronométrée", s: "Lire et répondre au rythme de l'examen" })}</ul></section>`;
};
ACT.alancer = () => { A = { L: melanger(DATA.anglais.phrases).slice(0, 10), i: 0, ok: 0 }; aPoser(); };
function aPoser() { const p = A.L[A.i]; A.fait = false; activite(`${barre(A.i / A.L.length, `${A.i + 1}/${A.L.length}`)}<p class="sourd petit">Que veut dire cette phrase ?</p><div class="enonce" lang="en" style="font-size:22px">${esc(p[0])}</div><button class="lien sison" data-a="dire" data-t="${esc(p[0])}">${ic("son")}Écouter</button><div class="opts" style="margin-top:8px">${melanger([1, 2, 3]).map(k => `<button class="opt" style="grid-template-columns:1fr" data-a="arep" data-k="${k}"><span>${esc(p[k])}</span></button>`).join("")}</div><div id="aret" aria-live="polite"></div>`); }
ACT.arep = e => { if (A.fait) return; A.fait = true; const p = A.L[A.i], k = +e.dataset.k; if (k === 1) A.ok++; $$(".opt").forEach(o => { o.disabled = true; o.classList.add(o.dataset.k === "1" ? "juste" : o === e ? "faux" : "pale"); }); $("#aret").innerHTML = `<div class="verdict"><h2>${k === 1 ? "Juste" : "Faux"}</h2><p>${esc(p[4])}</p></div><div class="actions"><button class="btn acc" data-a="asuite">${A.i + 1 < A.L.length ? "Suivante" : "Résultat"}</button></div>`; };
ACT.asuite = () => { if (++A.i < A.L.length) return aPoser(); noterOutil("anglais"); activite(`<div style="padding:26px 0"><div class="score">${A.ok}/${A.L.length}</div></div><div class="btns"><button class="btn vide" data-a="sortir">Terminer</button><button class="btn acc" data-a="alancer">Rejouer</button></div>`); };
let LC = null;
ACT.lecture = () => { const q = parId(selection({ n: 1 })[0]); LC = { q, t: 0 }; activite(`${barre(0, "0 s")}<h1 style="font-size:34px;margin-bottom:12px">Prêt ?</h1><p>La question s'affiche dès que tu appuies. Lis-la une fois, en entier, puis appuie sur « J'ai lu ». Ensuite tu réponds.</p><p class="sourd" style="margin-top:12px">Rythme à tenir : 72 secondes par question si tu vas jusqu'à 150, 108 si tu t'arrêtes à 100.</p><div class="actions"><button class="btn acc" data-a="lgo">Afficher la question</button></div>`); };
ACT.lgo = () => {
  LC.t = Date.now(); const mots = LC.q.q.split(/\s+/).length;
  activite(`${barre(0, "0 s")}<div class="enonce" lang="en">${esc(LC.q.q)}</div><div class="actions"><button class="btn acc" data-a="llu">J'ai lu</button></div>`);
  const m = setInterval(() => { const s = Math.round((Date.now() - LC.t) / 1000), c = $("#cpt"), b = $(".prog i"); if (c && !LC.fin) { c.textContent = s + " s"; b.style.width = Math.min(100, s / 72 * 100) + "%"; } }, 250);
  quitter = () => clearInterval(m); LC.stop = () => clearInterval(m); LC.mots = mots;
};
ACT.llu = () => { LC.lu = (Date.now() - LC.t) / 1000; LC.ordre = melanger([0, 1, 2, 3]); $(".enonce").insertAdjacentHTML("afterend", LC.ordre.map((k, i) => `<button class="opt" style="margin-bottom:10px" data-a="lrep" data-k="${k}" lang="en"><span class="l">${LET[i]}</span><span>${esc(LC.q.r[k])}</span></button>`).join("")); $(".act .actions").innerHTML = ""; };
ACT.lrep = e => {
  if (LC.fin) return; LC.fin = (Date.now() - LC.t) / 1000; LC.stop(); const k = +e.dataset.k, vit = Math.round(LC.mots / LC.lu * 60); noterReponse(LC.q, k, LC.fin, true); noterOutil("anglais");
  $$(".opt").forEach(o => { o.disabled = true; o.classList.add(o.dataset.k === "0" ? "juste" : o === e ? "faux" : "pale"); });
  $(".act .actions").innerHTML = `<button class="btn vide" data-a="sortir">Terminer</button><button class="btn acc" data-a="lecture">Une autre</button>`;
  $(".act .actions").insertAdjacentHTML("beforebegin", `<div class="verdict"><h2>${k === 0 ? "Juste" : "Faux"}, en ${Math.round(LC.fin)} s</h2><p>Lecture : ${vit} mots par minute. ${LC.fin <= 72 ? "Tu tiens le rythme le plus exigeant." : LC.fin <= 108 ? "Tu tiens le rythme de 100 questions." : "Trop lent : entraîne-toi à repérer le mot clé dès la première lecture."}</p><p>${enFr(LC.q.e)}</p>${blocMots(LC.q)}</div>`); $(".enonce").innerHTML = anglais(LC.q.q);
};

// ---- Calculs ----
let K = null; const al = (a, b, p = 1) => a + p * Math.floor(Math.random() * ((b - a) / p + 1)), eur = x => x.toLocaleString("fr-FR");
const CALCULS = [
  () => { const v = al(100, 900, 50) * 1000, f = al(10, 80, 10); return { q: `Un actif vaut ${eur(v)} €. Un incident en détruit ${f} %. Quel est le SLE, en euros ?`, r: v * f / 100, f: `SLE = AV × EF = ${eur(v)} × ${nb(f / 100)}` }; },
  () => { const s = al(10, 90, 5) * 1000, n = [2, 4, 5, 10, 20][al(0, 4)]; return { q: `Le SLE est de ${eur(s)} €. L'incident arrive une fois tous les ${n} ans. Quel est l'ALE, en euros ?`, r: s / n, f: `ALE = SLE × ARO = ${eur(s)} × ${nb(1 / n)}` }; },
  () => { const a = al(40, 120, 10) * 1000, b = al(5, 30, 5) * 1000, c = al(5, 40, 5) * 1000; return { q: `ALE avant : ${eur(a)} €. ALE après : ${eur(b)} €. Coût annuel de la mesure : ${eur(c)} €. Quelle est la valeur annuelle de la mesure, en euros ?`, r: a - b - c, f: `Valeur = ALE avant − ALE après − coût = ${eur(a)} − ${eur(b)} − ${eur(c)}` }; },
  () => { const m = al(12, 72, 6), w = al(2, 8, 2); return { q: `Le MTD est de ${m} h. Il faut ${w} h pour vérifier les données et relancer le métier. Quel est le RTO maximal, en heures ?`, r: m - w, f: `RTO ≤ MTD − WRT = ${m} − ${w}` }; },
  () => { const n = al(5, 40, 5); return { q: `${n} personnes communiquent deux à deux en chiffrement symétrique. Combien de clés faut-il ?`, r: n * (n - 1) / 2, f: `n(n − 1) / 2 = ${n} × ${n - 1} / 2` }; },
  () => { const n = al(10, 200, 10); return { q: `${n} personnes utilisent du chiffrement asymétrique. Combien de clés au total ?`, r: 2 * n, f: `2n = 2 × ${n}` }; },
  () => { const n = al(4, 10), t = al(2, 8, 2); return { q: `Un RAID 5 compte ${n} disques de ${t} To. Quelle est la capacité utile, en To ?`, r: (n - 1) * t, f: `(n − 1) × taille = ${n - 1} × ${t}. Un disque part en parité.` }; },
  () => { const [b, r] = [[998, 2], [495, 5], [99, 1], [190, 10], [970, 30]][al(0, 4)]; return { q: `MTBF : ${b} h. MTTR : ${r} h. Quelle est la disponibilité, en % ?`, r: b / (b + r) * 100, f: `MTBF / (MTBF + MTTR) = ${b} / ${b + r}` }; }
];
VUES.calculs = () => `<section class="bande" style="max-width:860px">${RETOUR}<div class="tete2"><h1>Calculs</h1><p class="sourd">Peu de points à l'examen, mais des points faciles si la formule est automatique.</p></div><div class="btns" style="margin-bottom:22px"><button class="btn acc" data-a="klancer">Commencer</button></div><ul class="lignes">${[["SLE", "AV × EF"], ["ALE", "SLE × ARO"], ["Valeur d'une mesure", "ALE avant − ALE après − coût annuel"], ["RTO maximal", "MTD − WRT"], ["Clés symétriques", "n(n − 1) / 2"], ["Clés asymétriques", "2n"], ["Capacité d'un RAID 5", "(n − 1) × taille d'un disque"], ["Disponibilité", "MTBF / (MTBF + MTTR)"]].map(x => `<li><div class="ligne"><span class="corps"><b>${x[0]}</b></span><span class="fin">${x[1]}</span></div></li>`).join("")}</ul></section>`;
ACT.klancer = () => { K = { n: 0, ok: 0 }; kPoser(); };
function kPoser() { K.c = CALCULS[al(0, CALCULS.length - 1)](); K.fait = false; activite(`${barre(K.n % 10 / 10, `${K.ok}/${K.n}`)}<div class="enonce">${esc(K.c.q)}</div><form data-s="krep" class="bloc"><label class="champ" for="kval">Ta réponse<input type="text" inputmode="decimal" id="kval" autocomplete="off"></label><div id="kret" aria-live="polite"></div><div class="actions"><button class="btn vide" type="button" data-a="sortir">Terminer</button><button class="btn" id="kbtn">Valider</button></div></form>`); $("#kval").focus(); }
ACT.krep = f => {
  if (K.fait) return kPoser(); const v = parseFloat($("#kval", f).value.replace(/[\s\u202f\u00a0€%]/g, "").replace(",", ".")); if (isNaN(v)) return toast("Entre un nombre.");
  const ok = Math.abs(v - K.c.r) <= Math.max(0.05, Math.abs(K.c.r) * 0.001); K.fait = true; K.n++; if (ok) K.ok++; $("#cpt").textContent = `${K.ok}/${K.n}`; $("#kval").readOnly = true; if (K.n === 5) noterOutil("calculs");
  $("#kret").innerHTML = `<div class="verdict"><h2>${ok ? "Juste" : "C'était " + eur(Math.round(K.c.r * 100) / 100)}</h2><p>${esc(K.c.f)}</p></div>`; $("#kbtn").textContent = "Suivant";
};
