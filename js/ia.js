// Claude dans l'appli : explication des erreurs, questions jumelles, analyse des résultats, coach. Et la voix anglaise.
// f : pose une question et rend la réponse. lien : pas de réponse ici, la question s'ouvre dans Claude. court : service gratuit, textes plus courts.
const IA = { f: null, stop: null, lien: false, court: false, nom: "Claude", Nom: "Claude" };
const iaLa = () => !!(IA.f || IA.lien);
const VOIX = { t: null };
async function brancherIA() {
  const x = WEB ? WEB.ia() : { f: await outil("sample") };
  Object.assign(IA, { f: null, lien: false, court: false, nom: "Claude", Nom: "Claude" }, x);
  document.body.classList.toggle("avec-ia", !!IA.f); document.body.classList.toggle("ia-lien", IA.lien);
  if (!WEB && IA.f && ICI.nom === "coach" && !CONV.length) rendre(true);
}
if (!WEB) brancherIA();
(async () => { VOIX.t = await outil("tts"); document.body.classList.toggle("avec-son", !!VOIX.t || "speechSynthesis" in window); })();

function dire(texte, vitesse = 0.9) {
  const secours = () => { if (!("speechSynthesis" in window)) return toast("La lecture audio n'est pas disponible ici."); speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(texte); u.lang = "en-US"; u.rate = vitesse; speechSynthesis.speak(u); };
  if (!VOIX.t) return secours();
  VOIX.t.speak(texte.slice(0, 1900), { language: "en", rate: vitesse }).catch(e => { if (["not_granted", "capability_disabled", "unavailable"].includes(e?.code)) { VOIX.t = null; secours(); } else if (e?.code === "rate_limited") toast("Trop de lectures d'un coup. Réessaie dans un moment."); });
}
ACT.dire = e => dire(e.dataset.t);

const MOTIFS = {
  not_granted: "Claude n'est pas autorisé dans cette appli. La correction écrite et la leçon restent là.", sampling_disabled: "Claude n'est pas disponible sur ce compte.",
  rate_limited: "Limite d'utilisation atteinte. Réessaie un peu plus tard.", session_expired: "Reconnecte-toi à Claude, puis réessaie.", refused: "Claude n'a pas répondu à cette demande. Reformule-la.", invalid_json: "La réponse était mal formée. Réessaie.",
  cle_refusee: "Ta clé d'IA est refusée. Vérifie-la dans les réglages.", prompt_too_large: "C'est trop long pour ta clé gratuite. Pose une question plus courte, ou attends une minute."
};
const motif = e => (MOTIFS[e?.code] || "La connexion à Claude a coupé. Réessaie.").replace(/^Claude/, IA.Nom).replace(/Claude/g, IA.nom);
// Mise en forme minimale et sûre d'une réponse : gras, puces, paragraphes.
const mdIA = t => esc(t).replace(/^#+\s*(.+)$/gm, "**$1**").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/^\s*[-*•]\s+/gm, "• ");

// Demande en continu dans un élément. Renvoie le texte, ou null en cas d'échec.
async function demander(el, entree, o = {}) {
  if (IA.lien) return WEB.ouvrir(el, entree);
  if (!IA.f) return null;
  IA.stop?.abort(); const ctl = IA.stop = new AbortController();
  el.classList.remove("cache"); el.setAttribute("aria-live", "polite"); el.textContent = IA.Nom + " réfléchit…";
  try {
    const { text } = await IA.f(entree, { signal: ctl.signal, onText: ({ text }) => { el.innerHTML = mdIA(text); }, ...o });
    el.innerHTML = surligne(mdIA(text)); iaVue(); return text;
  } catch (e) {
    if (e?.code === "cancelled") { if (e.text) el.innerHTML = mdIA(e.text); return null; }
    if (["not_granted", "sampling_disabled", "not_declared", "capability_disabled", "capability_removed"].includes(e?.code)) { IA.f = null; document.body.classList.remove("avec-ia"); }
    el.innerHTML = (e?.text ? mdIA(e.text) + "\n\n" : "") + esc(motif(e)); return null;
  }
}

const TERMES = "Laisse les termes de l'examen en anglais, et donne leur sens en français entre parenthèses à la première apparition, par exemple : least privilege (moindre privilège).";
const TON = `Tu es un formateur CISSP francophone, clair et direct. Tu tutoies. Tu écris en français simple. ${TERMES} L'élève lit l'anglais avec difficulté : ne suppose jamais qu'il a compris un mot anglais rare. Phrases courtes. Pas d'emoji, pas de titre, pas de tableau.`;
// Version courte, écrite à la première personne : c'est l'élève qui l'envoie, depuis son propre Claude.
const MOI = "Je prépare l'examen CISSP et je lis mal l'anglais. Réponds en français simple, en gardant les termes de l'examen en anglais avec leur sens en français entre parenthèses.";
const enonce = q => `Question : ${q.q}\nRéponses proposées :\n${q.r.map(x => "- " + x).join("\n")}\nBonne réponse : ${q.r[0]}`;
const extrait = q => { const l = leconDe(q), x = l && DATA.plus[l.id]; return l ? `Leçon liée (${l.t}) :\n${l.c.slice(0, 3000)}${x ? "\n" + x.x.slice(0, 1200) : ""}` : ""; };
const logiqueDe = q => { const r = REGLE[q.l]; return r ? `Règle de logique qui s'applique : ${r[1]}. On choisit : ${r[3]}. On élimine : ${r[4]}.` : "Question surtout de connaissance : la logique aide seulement à éliminer."; };

// Explication du sujet après une erreur ou une hésitation.
function promptErreur(q, choix, sur) {
  if (IA.lien) return `${MOI} ${choix ? "Je viens de me tromper à cette question." : "J'ai répondu juste à cette question, mais j'hésitais."}\n\n${q.q}\n${q.r.map(x => "- " + x).join("\n")}\n\n${choix ? `Ma réponse : ${q.r[choix]}\n` : ""}Bonne réponse : ${q.r[0]}\n\nExplique-moi en 250 mots au maximum : le sujet depuis zéro, ${choix ? "pourquoi je me suis trompé" : "ce qui faisait douter"}, comment trouver la réponse même sans savoir, un exemple en entreprise, puis les mots anglais à retenir avec leur sens.`;
  return `${TON}
L'élève s'entraîne à l'examen CISSP (domaine ${domDe(q)}, objectif ${q.o}). ${choix ? `Il vient de se tromper. Sa réponse : « ${q.r[choix]} ».` : "Il a répondu juste, mais il hésitait."}
${enonce(q)}
Correction courte déjà affichée : ${q.e}
${logiqueDe(q)}
${extrait(q)}

Écris exactement ces six parties, séparées par une ligne vide, 250 mots au maximum au total :
**Le sujet en clair.** La notion expliquée depuis zéro, en 2 ou 3 phrases.
**${choix ? "Pourquoi tu t'es trompé." : "Ce qui faisait douter."}** Ce qui rend la mauvaise réponse tentante, et le mot de l'énoncé qui l'élimine.
**La logique, même sans savoir.** Comment arriver à la bonne réponse, ou au moins éliminer, sans connaître la notion : le mot de l'énoncé à repérer, puis ce qu'on écarte et pourquoi. Si ça ne se devine pas, dis-le.
**Exemple concret.** Une situation réelle en entreprise, en 1 ou 2 phrases.
**Les mots à retenir.** Deux ou trois mots-clés anglais de la question ou des réponses, chacun avec son sens en français.
**Pour t'en souvenir.** Une seule phrase.
Ne répète pas la correction courte. N'invente ni chiffre ni source. Si la bonne réponse annoncée te semble contestable, dis-le franchement.`;
}

const questionsValides = rep => (Array.isArray(rep) ? rep : rep ? [rep] : []).filter(x => x && typeof x.q === "string" && x.q.length > 25 && Array.isArray(x.r) && x.r.length === 4 && x.r.every(y => typeof y === "string" && y.trim()) && new Set(x.r).size === 4 && typeof x.e === "string");
// Retient que Claude a déjà répondu ici : les améliorations automatiques attendent ce premier accord.
const iaVue = () => { try { localStorage.setItem("prepa-cissp-ia", "1"); } catch { /* sans stockage */ } };

// Question jumelle ou questions inédites : renvoie des questions vérifiées et enregistrées.
async function creerQuestions({ n, d, o, niv, modele }) {
  const objectifs = [...new Set(DATA.cours[d].flatMap(l => l.o))];
  const L = o ? DATA.cours[d].filter(l => l.o.includes(o)) : [...DATA.cours[d]].sort(() => Math.random() - .5).slice(0, 3);
  const dejas = banque().filter(q => domDe(q) === d).slice(-30).map(q => q.q.slice(0, 90));
  const rep = await IA.f.json(`Tu rédiges des questions d'entraînement CISSP originales, niveau examen, en anglais simple et précis.
Domaine ${d} (${nomDom(d)})${o ? `, objectif ${o}` : ""}. ${niv ? `Difficulté ${niv} sur 3.` : "Difficulté variée."}
${modele ? `L'élève vient de rater cette question. Écris-en une JUMELLE : même notion, autre situation, autres réponses.\n${enonce(modele)}\n` : ""}Matière :
${L.map(l => l.c.slice(0, IA.court ? 1600 : 2500)).join("\n---\n")}
${modele ? "" : `Évite ces sujets déjà posés :\n${dejas.join("\n")}\n`}
Règles : scénario réaliste, une seule réponse défendable, trois distracteurs plausibles de longueur proche, point de vue d'un manager de la sécurité. Aucune question réelle de l'examen. Relis chaque question et rejette-la si deux réponses se défendent.
Réponds uniquement par un tableau JSON de ${n} objet(s) : [{"o":"${o || objectifs[0]}","n":2,"q":"question en anglais","r":["bonne réponse","mauvaise","mauvaise","mauvaise"],"e":"explication en français, 40 à 60 mots : pourquoi la première est juste, pourquoi les autres non. Termes techniques en anglais, traduits entre parenthèses la première fois","l":""}]. "l" est le code de la règle de logique qui mène à la réponse, ou "" si c'est une question de connaissance : ${DATA.logique.regles.map(r => r[0] + " = " + r[1]).join(" ; ")}. "o" est choisi dans ${JSON.stringify(objectifs)}. La bonne réponse est toujours la première.`, { cache: false });
  const bons = questionsValides(rep); iaVue();
  const t = Date.now();
  const qs = bons.map((x, i) => ({ id: `g${t}${i}`, ...(modele ? { lec: leconDe(modele)?.id } : {}), o: objectifs.includes(x.o) ? x.o : o || objectifs[0], n: [1, 2, 3].includes(+x.n) ? +x.n : 2, q: x.q.trim(), r: x.r.map(y => y.trim()), e: x.e.trim(), ...(REGLE[x.l] ? { l: x.l } : {}), ia: 1 }));
  for (const q of qs) S.gen[q.id] = q;
  if (qs.length) touche("generees");
  return qs;
}

// Analyse des résultats : type d'erreur dominant et plan d'action.
function promptAnalyse(ids, titre, chiffres) {
  const err = ids.map(id => [parId(id), S.q[id]]).filter(([q]) => q).slice(0, IA.lien ? 7 : IA.court ? 15 : 25).map(([q, e], i) => `${i + 1}. [D${domDe(q)}, ${q.o}] ${q.q}\n   Répondu : ${e?.[4] ? q.r[e[4]] : "juste, mais en hésitant"}\n   Attendu : ${q.r[0]}`).join("\n");
  return `${TON}
Analyse les résultats d'un élève qui prépare la CISSP${S.profil.date ? ` pour le ${S.profil.date}` : ""}. ${titre}
Chiffres : ${chiffres}
Questions ratées ou hésitantes :
${err || "aucune"}

Écris ces parties, séparées par une ligne vide, 260 mots au maximum :
**Diagnostic.** Deux phrases franches.
**Ton erreur la plus fréquente.** Choisis parmi : lecture trop rapide d'un mot clé, réflexe de technicien au lieu de manager, deux notions confondues, lacune de connaissance. Prouve-le avec 2 ou 3 questions ci-dessus, en citant leur sujet.
**À revoir en premier.** Trois notions précises, avec le numéro d'objectif entre parenthèses, et en une ligne ce qu'il faut comprendre.
**Tes 3 prochaines séances.** Une ligne chacune, avec les outils de l'appli : cours, fiches, quiz, la logique (questions sur des produits inventés), question pas à pas, process steps, duel, associer, validation de domaine, examen blanc.
S'il y a trop peu de réponses pour conclure, dis-le et reste prudent. N'invente rien.`;
}
async function analyser(cle, el, ids, titre, chiffres) {
  const x = await demander(el, promptAnalyse(ids, titre, chiffres), { cache: false });
  if (x) { S.ana[cle] = { t: Date.now(), x }; touche("analyses"); }
}
const chiffresGlobaux = () => DATA.domaines.map(({ d }) => `D${d} maîtrise ${pct(niveau(d))} %, ${S.dom[d]?.n || 0} réponses`).join(" ; ");
