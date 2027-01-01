// La logique : méthode, règles, aide au raisonnement pendant les quiz, entraînement sans savoir.
const REGLE = Object.fromEntries(DATA.logique.regles.map(r => [r[0], r]));

// ---- Indices repérés automatiquement dans une question ----
const COMMANDES = [
  [/\bin the meantime\b|\buntil then\b|\binterim\b|\btemporar/i, "Provisoire", "On te demande une mesure d'attente, pas la vraie correction."],
  [/\bEXCEPT\b|\bNOT\b/, "Question inversée", "Cherche l'intruse : trois réponses vont ensemble, une seule est à part."],
  [/\bLEAST\b/, "LEAST", "Compare les quatre sur le mot qui suit LEAST, et prends la plus basse."],
  [/\bNEXT\b/, "NEXT", "L'étape juste après celle où l'on est. Relis où en est l'équipe."],
  [/\bFIRST\b/, "FIRST", "Plusieurs réponses peuvent être bonnes. Prends celle qui vient avant les autres : comprendre, vérifier, autoriser."],
  [/\bBEFORE\b/, "BEFORE", "Ce qui doit exister avant de commencer : accord, test, analyse."],
  [/\blong[- ]term\b|\bover time\b/i, "Durable", "Une solution qui dure, pas une réparation de plus."],
  [/\bultimately\b|\baccountable\b/i, "Qui répond", "Pense direction, propriétaire du risque ou de la donnée."],
  [/\bPRIMARY\b|\bMAIN\b|\bPRIMARILY\b/, "PRIMARY", "La raison d'être, pas un avantage en plus."],
  [/\bMOST\b|\bGREATEST\b|\bHIGHEST\b/, "MOST", "Compare les quatre sur le mot qui suit. Une seule va le plus loin sur ce point précis."],
  [/\bBEST\b|\bBETTER\b/, "BEST", "Toutes peuvent marcher. Prends la plus complète, la plus en amont, qui traite la cause."]
];
const SIGNAUX = [
  [/\bfire\b(?!wall| suppression)|\bevacuat|\binjur|\barmed\b|\bendanger|\bsafety\b|\bgas leak|\bexplosion/i, "V", "Des personnes sont peut-être en danger. Vérifie si c'est vraiment le cas."],
  [/\blegacy\b|cannot be (patched|replaced|updated)|\bend of support\b|\bno patch\b|cannot support/i, "A", "On ne peut pas corriger : pense à isoler, surveiller, compenser."],
  [/\bcourt\b|\blawsuit\b|\bprosecut|\blegal (counsel|action|case|hold)\b|\blitigation|\bcriminal (case|investigation)\b/i, "L", "Il y a un enjeu juridique : la preuve et le service juridique comptent."],
  [/\bcontractor\b|\bsupplier\b|\bthird[- ]party (service|company|vendor|access)|\b(cloud|service|payroll|hosting) provider\b|\boutsourc/i, "P", "Un tiers est impliqué : le minimum d'accès, des exigences au contrat, une preuve indépendante."],
  [/\bbudget\b|\bcost[- ]effective\b|\bcosts more\b|\bexpensive\b/i, "M", "Un coût est en jeu : compare-le à ce qu'on protège."],
  [/\bnew (law|regulation)\b/i, "C", "Nouvelle exigence : analyse d'écart d'abord."],
  [/\bagain\b|\bevery (month|time)\b|\brecurr|\beach time\b|\bkeeps? (failing|happening|coming)\b/i, "R", "Le problème revient : cherche la cause."],
  [/\bat which (stage|phase|point)\b/i, "T", "Question de moment : le plus tôt possible."],
  [/\b(is|are|has been|was|were) (confirmed|infected|compromised)\b|\bspreading\b|\bduring an (incident|intrusion|attack)\b/i, "O", "Un incident est en cours : confirmer, contenir, puis seulement restaurer."],
  [/\bassurance\b|\bprove\b|\bevidence that\b|\bis effective\b/i, "I", "On cherche une preuve : indépendante, testée, dans la durée."]
];
const TYPES = [
  [/^(wait|ignor|accept|continue|let\b|leave|allow)/i, "laisse faire"],
  [/^(assess|identify|analy[sz]e|determine|verify|review|evaluate|define|classify|confirm|compare|validate|(perform|conduct|carry out) .*(analysis|assessment|review)|creat(e|ing) an inventory|test\b|retest|gap analysis)/i, "comprend ou vérifie"],
  [/(authorization from|senior management|risk owner|data owner|business owner|legal counsel|\bpolicy\b|document(ed)? (it|and|every|the)|approved by|approval)/i, "passe par la règle ou la direction"],
  [/^(isolat|contain|segment|revok|disabl|restrict|limit|suspend|separat)/i, "contient ou restreint"],
  [/^(buy|install|deploy|implement|purchas|replac|upgrad|increas)/i, "agit ou installe"],
  [/^(restor|reinstall|rebuild|format)/i, "remet en service"],
  [/\b(disciplin|punish|dismiss|journalist|press release|blame)/i, "punit ou rend public"]
];
const ABSOLU = /\b(always|never|completely|totally|guarantees?|impossible|forever)\b/i;
function indices(q) {
  const cmd = COMMANDES.find(c => c[0].test(q.q)), auto = SIGNAUX.filter(s => s[0].test(q.q) && s[1] !== q.l).slice(0, 2);
  return { cmd, sig: auto, opt: q.r.map(x => { const t = TYPES.find(y => y[0].test(x)); return [t?.[1], ABSOLU.test(x) ? "mot absolu, à vérifier" : null].filter(Boolean); }) };
}
// Affichage de l'aide avant validation : ne donne jamais la réponse, montre où regarder.
ACT.aider = e => {
  const q = parId(R.ids[R.i]), k = indices(q), r = REGLE[q.l]; R.aide = true; e.remove();
  const mot = k.cmd && q.q.match(k.cmd[0])?.[0];
  if (mot) $("#enonce").innerHTML = anglais(q.q, mot);
  $$(".opt").forEach(o => { const t = k.opt[+o.dataset.k]; if (t.length) o.lastElementChild.insertAdjacentHTML("beforeend", `<br><span class="sourd petit" lang="fr">${esc(t.join(", "))}</span>`); });
  const p = (t, x) => `<p style="margin-top:8px"><strong>${esc(t)}.</strong> ${esc(x)}</p>`;
  $("#aide").innerHTML = `<div class="note" style="margin-bottom:16px"><b class="et">Raisonne sans savoir</b>${q.h ? p("L'indice", q.h) : `${k.cmd ? p("Le mot qui commande : " + k.cmd[1], k.cmd[2]) : ""}${r ? p("La règle : " + r[1].toLowerCase(), `On choisit : ${bas(r[3])}. On élimine : ${bas(r[4])}.`) : p("Question de connaissance", "Aucune règle ne donne la réponse ici. Écarte ce que tu sais faux, puis ce qui répond à une autre question.")}${k.sig.map(s => p("Indice", s[2])).join("")}`}${p("Maintenant", "Écarte deux réponses à voix haute, puis tranche. À l'examen tu dois répondre pour avancer : réponds, puis oublie la question.")}</div>`;
  $("#enonce").scrollIntoView({ block: "start" });
};
const bas = t => t[0].toLowerCase() + t.slice(1);
const carteRegle = q => { const r = REGLE[q.l]; return r ? `<p class="note retenir"><b class="et">La logique : ${esc(r[1].toLowerCase())}</b>${enFr(`On choisit : ${bas(r[3])}. On élimine : ${bas(r[4])}.`)}</p>` : ""; };

// ---- Page La logique ----
function scoresRegles() {
  const s = {};
  for (const q of banque().concat(DATA.logique.sans)) { const e = S.q[q.id]; if (!q.l || !e) continue; const x = s[q.l] ||= [0, 0]; x[0] += e[1]; x[1] += e[0]; }
  return s;
}
VUES.logique = () => {
  const s = scoresRegles(), Z = DATA.logique.sans, vues = Z.filter(q => S.q[q.id]).length, rates = Object.entries(s).filter(x => x[1][1] >= 3).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])[0];
  return `<section class="bande">${RETOUR}<div class="tete2"><h1>La logique</h1><p class="sourd">Comment trouver la réponse quand tu ne sais pas. Elle marche sur les questions de décision. Sur un numéro de port, elle t'aide seulement à éliminer.</p></div>
  <div class="btns" style="margin-bottom:26px"><button class="btn acc" data-a="sanssavoir">S'entraîner sans savoir, 10 questions</button><button class="btn" data-a="logvrai">10 vraies questions de logique</button></div>
  <div class="grille2"><div><h2 class="grp">Les 6 questions, dans l'ordre</h2><ol class="lignes etapes">${DATA.logique.methode.map((m, i) => `<li><div class="ligne"><span class="num">${i + 1}</span><span class="corps"><b>${esc(m[0])}</b><span>${esc(m[1])}</span></span></div></li>`).join("")}</ol>
  <p class="note" style="margin-top:18px"><b class="et">Pourquoi des produits inventés ?</b>Quorvex, Zentrix, Tandrel n'existent pas. Tu ne peux donc pas répondre de mémoire : tu es obligé de raisonner. ${vues ? `Tu en as vu ${vues} sur ${Z.length}.` : ""}</p></div>
  <div><h2 class="grp">Les 13 règles</h2>${rates && rates[1][0] / rates[1][1] < .75 ? `<p style="margin-bottom:12px">Celle que tu rates le plus : <strong>${esc(REGLE[rates[0]][1].toLowerCase())}</strong>.</p>` : ""}<div class="lignes">${DATA.logique.regles.map(r => { const x = s[r[0]], n = DATA.q.concat(Z).filter(q => q.l === r[0]).length; return `<details class="rev" style="border-bottom:1px solid var(--filet)"><summary class="ligne"><span class="corps"><b>${esc(r[1])}</b><span class="sourd petit">${esc(r[2])}</span></span><span class="fin">${x ? pct(x[0] / x[1]) + " %" : ""}</span></summary><div style="padding:0 0 16px"><p><strong>Choisis :</strong> ${enFr(r[3])}.</p><p style="margin-top:8px"><strong>Élimine :</strong> ${enFr(r[4])}.</p><button class="lien" data-a="logregle" data-r="${r[0]}">M'entraîner sur cette règle, ${pl(Math.min(n, 10), "question")}</button></div></details>`; }).join("")}</div></div></div>
  <h2 class="grp">Ce qui trahit une mauvaise réponse</h2><div class="lecon"><ul><li>Deux réponses disent la même chose avec d'autres mots : aucune des deux n'est la bonne.</li><li>Deux réponses s'opposent : la bonne est souvent l'une des deux.</li><li>Une réponse en contient une autre : garde la plus large.</li><li>Un terme que tu n'as jamais vu, alors que tu as fini les cours : c'est probablement un leurre. Ne le choisis pas parce qu'il a l'air savant.</li><li>« Always », « never », « completely », « guarantee » : rarement vrais en sécurité.</li><li>Une réponse juste, mais à une autre question : le piège le plus courant.</li></ul><p class="sourd">Ces signes aident à trancher en dernier recours. Les vrais distracteurs de l'ISC2 sont tous plausibles : c'est le raisonnement qui fait la différence.</p></div></section>`;
};
ACT.sanssavoir = () => { const Z = DATA.logique.sans, neuves = melanger(Z.filter(q => !S.q[q.id])), reste = melanger(Z.filter(q => S.q[q.id])).sort((a, b) => S.q[a.id][3] - S.q[b.id][3]); lancer({ titre: "Sans savoir", outil: "logique", logique: true, ids: neuves.concat(reste).slice(0, 10).map(q => q.id) }); };
const parRegle = f => melanger(DATA.q.filter(q => q.l && f(q))).sort((a, b) => (S.q[a.id]?.[3] ?? -1) - (S.q[b.id]?.[3] ?? -1));
ACT.logvrai = () => lancer({ titre: "Logique", outil: "logique", logique: true, ids: parRegle(() => true).slice(0, 10).map(q => q.id) });
ACT.logregle = e => { const r = e.dataset.r; lancer({ titre: REGLE[r][1], outil: "logique", logique: true, ids: parRegle(q => q.l === r).concat(DATA.logique.sans.filter(q => q.l === r)).slice(0, 10).map(q => q.id) }); };
