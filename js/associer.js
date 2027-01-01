// Associer : relier chaque terme à sa définition. On touche un terme, puis sa place.
let AS = null;
VUES.associer = () => `<section class="bande" style="max-width:860px">${RETOUR}<div class="tete2"><h1>Associer</h1><p class="sourd">Touche un terme, puis sa définition. L'examen contient aussi ce genre de questions, en plus des choix multiples.</p></div><div class="btns" style="margin-bottom:20px"><button class="btn acc" data-a="aslancer">3 séries au hasard</button></div><ul class="lignes">${DATA.associer.map((x, i) => ligne({ a: "aslancer", d: `data-i="${i}"`, num: x.d, t: esc(x.t), s: pl(x.p.length, "paire") })).join("")}</ul></section>`;
ACT.aslancer = e => { AS = { L: e.dataset.i ? [DATA.associer[+e.dataset.i]] : melanger(DATA.associer).slice(0, 3), i: 0 }; asPoser(); };
function asPoser() { const x = AS.L[AS.i], n = x.p.map((_, i) => i); AS.termes = melanger(n); AS.defs = melanger(n); AS.mis = {}; AS.sel = AS.termes[0]; AS.fini = false; asDessin(); }
function asDessin() {
  const x = AS.L[AS.i], pris = new Set(Object.values(AS.mis)), y = scrollY;
  activite(`${barre(AS.i / AS.L.length, `${AS.i + 1}/${AS.L.length}`)}<p class="sourd petit">Domaine ${x.d}</p><h1 style="font-size:32px;margin-bottom:14px">${esc(x.t)}</h1>
  <div class="puces" role="group" aria-label="Termes" style="margin-bottom:14px">${AS.termes.map(k => `<button class="puce" data-a="asterme" data-k="${k}" aria-pressed="${AS.sel === k}" lang="en" ${pris.has(k) ? 'style="opacity:.4"' : ""}>${esc(x.p[k][0])}</button>`).join("")}</div>
  <div class="opts">${AS.defs.map(k => { const m = AS.mis[k]; return `<button class="etape ${m != null ? "mis" : ""}" style="grid-template-columns:minmax(0,1fr)" data-a="asplace" data-k="${k}"><span>${m != null ? `<strong lang="en">${esc(x.p[m][0])}</strong><br>` : ""}${esc(x.p[k][1])}</span></button>`; }).join("")}</div>
  <div class="actions"><button class="btn vide" data-a="aseffacer" ${pris.size ? "" : "disabled"}>Effacer</button><button class="btn" data-a="asvalider" ${pris.size === x.p.length ? "" : "disabled"}>Valider</button></div>`);
  scrollTo(0, y);
}
ACT.asterme = e => { const k = +e.dataset.k; for (const d in AS.mis) if (AS.mis[d] === k) delete AS.mis[d]; AS.sel = k; asDessin(); $(`[data-a=asterme][data-k="${k}"]`)?.focus({ preventScroll: true }); };
ACT.asplace = e => {
  const k = +e.dataset.k; if (AS.sel == null) { if (AS.mis[k] != null) { AS.sel = AS.mis[k]; delete AS.mis[k]; asDessin(); } return; }
  AS.mis[k] = AS.sel; const pris = new Set(Object.values(AS.mis)); AS.sel = AS.termes.find(t => !pris.has(t)) ?? null; asDessin(); $(`[data-a=asplace][data-k="${k}"]`)?.focus({ preventScroll: true });
};
ACT.aseffacer = () => { AS.mis = {}; AS.sel = AS.termes[0]; asDessin(); };
ACT.asvalider = () => {
  const x = AS.L[AS.i], bons = AS.defs.filter(k => AS.mis[k] === k).length, der = AS.i + 1 === AS.L.length; if (der) noterOutil("associer");
  activite(`${barre((AS.i + 1) / AS.L.length, `${bons}/${x.p.length}`)}<h1 style="font-size:32px;margin-bottom:16px">${bons === x.p.length ? "Parfait" : `${bons} sur ${x.p.length}`}</h1><div class="opts">${x.p.map((p, k) => { const ok = AS.mis[k] === k; return `<div class="etape ${ok ? "ok" : "ko"}" style="grid-template-columns:minmax(0,1fr)"><span><strong lang="en">${esc(p[0])}</strong><br>${esc(p[1])}${ok ? "" : `<br><span class="petit">Tu avais mis <span lang="en">${esc(x.p[AS.mis[k]][0])}</span></span>`}</span></div>`; }).join("")}</div><div class="actions">${bons < x.p.length ? `<button class="btn vide" data-a="asrefaire">Refaire</button>` : ""}${der ? `<button class="btn acc" data-a="sortir">Terminer</button>` : `<button class="btn acc" data-a="assuite">Suivant</button>`}</div>`);
};
ACT.asrefaire = () => asPoser(); ACT.assuite = () => { AS.i++; asPoser(); };
