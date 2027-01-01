// Version hors de Claude : comptes et sauvegarde par Firebase, IA au choix, installation sur le téléphone.
// Chargé seulement sur le site. Le reste de l'appli est le même code que dans Claude.
window.PREPA_WEB = (() => {
  const C = window.PREPA_CONFIG || {};
  const lire = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } };
  const ecrire = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
  const refus = (code, detail = "") => Object.assign(new Error(detail || code), { code, detail });

  // ---- Compte ----
  const C_COMPTE = "prepa-cissp-compte";
  let compte = lire(C_COMPTE), jeton = null, fin = 0, echange = null;      // compte : { id, mail, r: jeton de renouvellement, perime }
  const IDT = a => `https://identitytoolkit.googleapis.com/v1/accounts:${a}?key=${C.cle}`;
  async function identite(a, corps) {
    let r; try { r = await fetch(IDT(a), { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(corps) }); } catch { throw refus("unavailable"); }
    const d = await r.json().catch(() => ({})); if (!r.ok) throw refus("identite", d.error?.message || String(r.status)); return d;
  }
  async function entrer(mail, passe, nouveau) {
    const d = await identite(nouveau ? "signUp" : "signInWithPassword", { email: mail, password: passe, returnSecureToken: true });
    compte = { id: d.localId, mail: d.email || mail, r: d.refreshToken, s: await secret(passe, d.localId).catch(() => null) }; ecrire(C_COMPTE, compte); jeton = d.idToken; fin = Date.now() + (+d.expiresIn || 3600) * 1000;
  }
  const PHRASES_CNX = [[/EMAIL_EXISTS/, "Un compte existe déjà avec cet e-mail. Touche « Se connecter »."], [/INVALID_LOGIN|EMAIL_NOT_FOUND|INVALID_PASSWORD|MISSING_PASSWORD/, "E-mail ou mot de passe incorrect."], [/WEAK_PASSWORD|DOES_NOT_MEET/, "Mot de passe trop simple : 6 caractères au minimum."], [/INVALID_EMAIL|MISSING_EMAIL/, "Cet e-mail n'est pas valable."], [/TOO_MANY/, "Trop d'essais. Attends quelques minutes."], [/USER_DISABLED/, "Ce compte est désactivé."], [/NOT_ALLOWED|DISABLED|ADMIN_ONLY/, "La connexion par e-mail n'est pas activée dans Firebase."]];
  const phraseCnx = e => e.code === "unavailable" ? "Pas de connexion internet. Réessaie." : PHRASES_CNX.find(([r]) => r.test(e.detail))?.[1] || "Connexion impossible pour l'instant. Réessaie.";
  // Le jeton dure une heure. Un seul renouvellement à la fois.
  function leJeton(force) {
    if (!compte) return Promise.reject(refus("revoked"));
    if (!force && jeton && Date.now() < fin - 60000) return Promise.resolve(jeton);
    return echange ||= (async () => {
      try {
        let r; try { r = await fetch(`https://securetoken.googleapis.com/v1/token?key=${C.cle}`, { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: compte.r }) }); } catch { throw refus("unavailable"); }
        const d = await r.json().catch(() => ({}));
        if (!r.ok) { if (r.status === 400 || r.status === 403) { compte.perime = true; ecrire(C_COMPTE, compte); throw refus("revoked"); } throw refus("unavailable"); }
        jeton = d.id_token; fin = Date.now() + (+d.expires_in || 3600) * 1000; compte.r = d.refresh_token || compte.r; ecrire(C_COMPTE, compte); return jeton;
      } finally { echange = null; }
    })();
  }

  // ---- Sauvegarde : un document par morceau, dans l'espace privé du compte ----
  let panne = false;                                                         // la sauvegarde en ligne a été refusée
  const RACINE = `projects/${C.projet}/databases/(default)/documents`, PREFIXE = "cissp-";
  async function firestore(action, corps) {
    const texte = JSON.stringify(corps);                                     // keepalive : l'envoi se termine même si l'appli est fermée juste après
    for (let essai = 0; ; essai++) {
      const j = await leJeton(essai > 0); let r;
      try { r = await fetch(`https://firestore.googleapis.com/v1/${RACINE}:${action}`, { method: "POST", headers: { authorization: "Bearer " + j, "content-type": "application/json" }, body: texte, keepalive: action === "commit" && texte.length < 50000 }); } catch { throw refus("unavailable"); }
      if (r.status === 401 && !essai) continue;
      const d = await r.json().catch(() => null); if (r.ok) return d;
      const nom = (Array.isArray(d) ? d[0] : d)?.error?.status || "";
      if (r.status === 409 || r.status === 404 || nom === "FAILED_PRECONDITION") throw refus("conflit");
      throw refus(r.status === 403 ? "not_granted" : r.status === 429 ? "resource_exhausted" : r.status === 400 ? "invalid_argument" : "unavailable", nom);
    }
  }
  function collection(chemin) {
    const vu = {}; let relire = () => {};                                   // morceau → date de sa dernière version connue, "" s'il n'existe pas
    const adresse = n => `${RACINE}/${chemin}/${PREFIXE}${n}`;
    async function toutLire() {
      const L = await firestore("batchGet", { documents: Object.keys(MORCEAUX).map(adresse) }), docs = []; let neuf = false;
      for (const x of L || []) {
        const p = x.found?.name || x.missing; if (!p) continue;
        const n = p.split("/").pop().slice(PREFIXE.length), t = x.found?.updateTime || ""; if (vu[n] !== t) { vu[n] = t; neuf = true; }
        if (x.found) try { const c = JSON.parse(x.found.fields.j.stringValue); docs.push({ id: n, data: () => c, metadata: { hasPendingWrites: false } }); } catch { /* document illisible : il sera réécrit */ }
      }
      return { docs, neuf };
    }
    return {
      doc: n => ({
        async set(corps) {
          if (vu[n] === undefined) throw refus("unavailable");
          // N'écrase jamais une version plus récente, écrite par un autre appareil.
          const ecriture = { update: { name: adresse(n), fields: { j: { stringValue: JSON.stringify(corps) } } }, currentDocument: vu[n] ? { updateTime: vu[n] } : { exists: false } };
          try { vu[n] = (await firestore("commit", { writes: [ecriture] })).writeResults[0].updateTime; }
          catch (e) { if (e.code !== "conflit") throw e; relire(true); throw refus("unavailable"); }
        }
      }),
      onSnapshot(suite, rate) {
        let arrete = false, premier = true, dernier = 0, tour = null;
        const arreter = () => { arrete = true; clearInterval(h); document.removeEventListener("visibilitychange", retour); removeEventListener("online", retour); };
        relire = force => tour ||= (async () => {
          dernier = Date.now();
          try { const { docs, neuf } = await toutLire(); panne = false; if (!arrete && (neuf || premier || force)) { premier = false; suite({ docs, metadata: { fromCache: false } }); } }
          catch (e) { if (arrete) return; if (["not_granted", "revoked", "invalid_argument"].includes(e.code)) { arreter(); panne = true; rate(e); if (ICI.nom === "accueil") rafraichir(); } else dernier = Date.now() - 70000; }
          finally { tour = null; }
        })();
        const retour = () => { if (!document.hidden && Date.now() - dernier > 15000) relire(); };
        const h = setInterval(() => { if (!document.hidden && Date.now() - dernier > 90000) relire(); }, 10000);
        document.addEventListener("visibilitychange", retour); addEventListener("online", retour); relire();
        return arreter;
      }
    };
  }

  // ---- IA : une clé liée au compte, ou un lien qui ouvre Claude ----
  // La clé suit le compte, chiffrée avec un secret tiré du mot de passe. En base, elle est illisible, même pour qui gère Firebase.
  const C_CLE = "prepa-cissp-cle", b64 = o => btoa(String.fromCharCode(...o)), deB64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0)), oct = t => new TextEncoder().encode(t);
  let cleIllisible = false;                                                  // la clé en ligne a été chiffrée avec un ancien mot de passe
  async function secret(passe, id) {
    const b = await crypto.subtle.importKey("raw", oct(passe), "PBKDF2", false, ["deriveBits"]);
    return b64(new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: oct("prepa-cissp:" + id), iterations: 600000 }, b, 256)));
  }
  const coffre = () => crypto.subtle.importKey("raw", deB64(compte.s), "AES-GCM", false, ["encrypt", "decrypt"]);
  async function chiffrer(o) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await coffre(), oct(JSON.stringify(o)))); return b64(iv) + "." + b64(c); }
  async function dechiffrer(t) { const [iv, c] = t.split(".").map(deB64); return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv }, await coffre(), c))); }
  // Sur l'appareil : { s: service, k: clé, m: modèle, id: compte, env: déjà en ligne }. Une clé ne sert qu'au compte qui l'a ajoutée.
  const maCle = () => { const c = lire(C_CLE); return c && connecte() && c.id === compte.id ? c : null; };
  const adresseCle = () => `${RACINE}/data/users/${compte.id}/${PREFIXE}cle`;
  async function envoyerCle(c) {
    if (!compte.s) return false;
    await firestore("commit", { writes: [c ? { update: { name: adresseCle(), fields: { c: { stringValue: await chiffrer({ s: c.s, k: c.k, m: c.m }) } } } } : { delete: adresseCle() }] });
    if (c) { c.env = true; ecrire(C_CLE, c); } cleIllisible = false; return true;
  }
  // Aligne la clé de cet appareil sur celle du compte. Renvoie true si quelque chose a changé.
  async function accorderCle() {
    if (!connecte()) return false;
    const brut = lire(C_CLE); if (brut && !brut.id) { brut.id = compte.id; ecrire(C_CLE, brut); }        // clé ajoutée avant que les clés soient liées aux comptes
    if (brut && brut.id !== compte.id) ecrire(C_CLE, null);                  // reste d'un autre compte : effacé
    const c = maCle(); if (!compte.s) return !!c;
    try {
      const t = (await firestore("batchGet", { documents: [adresseCle()] }))?.[0]?.found?.fields?.c?.stringValue;
      if (!t) { if (c && c.env) { ecrire(C_CLE, null); return true; } if (c) await envoyerCle(c); return !!c; }
      if (c && !c.env) { await envoyerCle(c); return true; }
      let d; try { d = await dechiffrer(t); cleIllisible = false; } catch { cleIllisible = true; if (c) ecrire(C_CLE, null); return true; }
      if (c && c.k === d.k) return false; ecrire(C_CLE, { ...d, id: compte.id, env: true }); return true;
    } catch { return false; }                                                // pas de réseau : on garde ce qu'on a
  }
  const PREFERES = ["openai/gpt-oss-120b", "qwen/qwen3.8-27b", "openai/gpt-oss-20b"];
  const SERVICES = {
    groq: { nom: "Groq", base: "https://api.groq.com/openai/v1", tetes: k => ({ authorization: "Bearer " + k }) },
    claude: { nom: "Claude", base: "https://api.anthropic.com/v1", tetes: k => ({ "x-api-key": k, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" }) }
  };
  const motsDe = async r => { const d = await r.json().catch(() => ({})); return `${d.error?.code || ""} ${d.error?.type || ""} ${d.error?.message || ""}`; };
  const refusDe = (statut, t) => refus(/not scoped to a workspace|workspace-id/i.test(t) ? "cle_portee" : /credit balance|billing/i.test(t) || statut === 402 ? "sans_credit" : statut === 401 || statut === 403 ? "cle_refusee" : statut === 413 || /too large|too long|context_length/i.test(t) ? "prompt_too_large" : statut === 429 ? "rate_limited" : "upstream_error", t);
  const serviceDe = k => /^gsk_/.test(k) ? "groq" : /^sk-ant-/.test(k) ? "claude" : null;
  // Demande au service la liste de ses modèles : vérifie la clé, et choisit un modèle qui existe encore.
  async function choisirModele(s, k) {
    let r; try { r = await fetch(SERVICES[s].base + "/models", { headers: SERVICES[s].tetes(k) }); } catch { throw refus("upstream_error"); }
    if (!r.ok) throw refusDe(r.status, await motsDe(r));
    const L = ((await r.json().catch(() => ({}))).data || []).filter(m => m.active !== false), ids = L.map(m => m.id);
    const m = s === "claude" ? ids.find(x => /haiku/.test(x)) || ids[0] : PREFERES.find(x => ids.includes(x)) || L.filter(x => !/whisper|guard|tts|orpheus|embed|compound/i.test(x.id)).sort((a, b) => (b.context_window || 0) - (a.context_window || 0))[0]?.id;
    if (!m) throw refus("upstream_error"); return m;
  }
  async function repondre(cle, entree, { signal, onText } = {}, encore = true) {
    const g = cle.s === "groq", messages = typeof entree === "string" ? [{ role: "user", content: entree }] : entree; let texte = "", coupe = false, r;
    const corps = { model: cle.m, messages, stream: true, ...(g ? { max_completion_tokens: 2600, ...(/gpt-oss/.test(cle.m) ? { reasoning_effort: "low", include_reasoning: false } : /qwen/.test(cle.m) ? { reasoning_effort: "none" } : {}) } : { max_tokens: 4000 }) };
    const arret = () => Object.assign(refus("cancelled"), texte ? { text: texte } : {});
    try { r = await fetch(SERVICES[cle.s].base + (g ? "/chat/completions" : "/messages"), { method: "POST", signal, headers: { "content-type": "application/json", ...SERVICES[cle.s].tetes(cle.k) }, body: JSON.stringify(corps) }); } catch { throw signal?.aborted ? arret() : refus("upstream_error"); }
    if (!r.ok) {
      const t = await motsDe(r), x = refusDe(r.status, t);
      if (x.code === "upstream_error" && encore && (r.status === 404 || /model/i.test(t))) { const m = await choisirModele(cle.s, cle.k); if (m !== cle.m) { cle.m = m; ecrire(C_CLE, cle); envoyerCle(cle).catch(() => {}); return repondre(cle, entree, { signal, onText }, false); } }
      throw x;
    }
    const lecteur = r.body.getReader(), dec = new TextDecoder(); let reste = "";
    try {
      for (;;) {
        const { done, value } = await lecteur.read(); if (done) break;
        const lignes = (reste + dec.decode(value, { stream: true })).split("\n"); reste = lignes.pop();
        for (const l of lignes) {
          if (!l.startsWith("data:")) continue; const brut = l.slice(5).trim(); if (!brut || brut === "[DONE]") continue;
          let d; try { d = JSON.parse(brut); } catch { continue; }
          if (d.error || d.type === "error") throw refus(/rate|overloaded/i.test(JSON.stringify(d.error)) ? "rate_limited" : "upstream_error");
          const bout = g ? d.choices?.[0]?.delta?.content : d.type === "content_block_delta" && d.delta?.type === "text_delta" ? d.delta.text : "";
          if ((g ? d.choices?.[0]?.finish_reason : d.delta?.stop_reason) && /^(length|max_tokens)$/.test(g ? d.choices[0].finish_reason : d.delta.stop_reason)) coupe = true;
          if (bout) { texte += bout; if (texte.trim()) onText?.({ text: texte, delta: bout }); }
        }
      }
    } catch (e) { if (signal?.aborted) throw arret(); throw e.code ? Object.assign(e, texte ? { text: texte } : {}) : Object.assign(refus("upstream_error"), texte ? { text: texte } : {}); }
    if (!texte.trim()) throw refus("upstream_error");
    return { text: texte, truncated: coupe };
  }
  const enJson = t => { for (const x of [t, t.match(/```(?:json)?\s*([\s\S]*?)```/)?.[1], t.slice(t.search(/[[{]/), Math.max(t.lastIndexOf("]"), t.lastIndexOf("}")) + 1)]) { try { const v = JSON.parse(x); if (v && typeof v === "object") return v; } catch { /* essai suivant */ } } throw Object.assign(refus("invalid_json"), { text: t }); };
  const parler2 = cle => { const f = (e, o) => repondre(cle, e, o); f.json = async (e, o) => enJson((await repondre(cle, e, o)).text); return f; };

  // ---- Installation et mises à jour ----
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const posee = matchMedia("(display-mode:standalone)").matches || navigator.standalone === true;
  function installation() {
    addEventListener("beforeinstallprompt", e => { e.preventDefault(); INST = { request: async () => { await e.prompt(); INST = null; montrerInstall(); } }; montrerInstall(); $("#zpose")?.classList.add("cache"); });
    addEventListener("appinstalled", () => { INST = null; montrerInstall(); });
    if (!("serviceWorker" in navigator)) return;
    // Une nouvelle version s'installe en silence. Elle prend la place tout de suite si on n'a encore rien touché, sinon quand l'appli n'est plus à l'écran.
    const avait = !!navigator.serviceWorker.controller; let pret = null, recharge = false, touchee = false;
    for (const g of ["pointerdown", "keydown"]) addEventListener(g, () => { touchee = true; }, { once: true, capture: true });
    const libre = () => document.hidden || !touchee, passer = () => { if (pret && libre()) pret.postMessage("passer"); };
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (avait && !recharge && libre()) { recharge = true; ecrireTout(); location.reload(); } });
    document.addEventListener("visibilitychange", passer);
    navigator.serviceWorker.register("sw.js").then(r => {
      const suivre = w => w?.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) { pret = w; passer(); } });
      if (r.waiting && navigator.serviceWorker.controller) { pret = r.waiting; passer(); } suivre(r.installing); r.addEventListener("updatefound", () => suivre(r.installing));
      document.addEventListener("visibilitychange", () => { if (!document.hidden) r.update().catch(() => {}); });
    }).catch(() => { /* sans installation, l'appli marche en ligne */ });
  }

  // ---- Écrans ----
  const connecte = () => !!compte && !compte.perime;
  const blocCompte = () => connecte()
    ? `<div class="bloc"><h3>Mon compte</h3><p>Connecté avec <strong>${esc(compte.mail)}</strong></p><div class="btns"><button class="btn vide" data-a="csortir">Se déconnecter</button></div></div>`
    : `<div class="bloc"><h3>Mon compte</h3><p class="sourd">${compte?.perime ? "Ta connexion a expiré. Reconnecte-toi pour reprendre la sauvegarde." : "Connecte-toi pour retrouver ta progression sur ton téléphone et ton PC. Sans compte, elle reste sur cet appareil."}</p><form data-s="cnx" class="bloc" style="margin:0"><label class="champ" for="cmail">E-mail<input type="email" id="cmail" autocomplete="username" value="${esc(compte?.mail || "")}" required></label><label class="champ" for="cpasse">Mot de passe<input type="password" id="cpasse" autocomplete="current-password" minlength="6" required></label><p class="petit cache" id="cetat" role="status"></p><div class="btns"><button class="btn acc" value="entrer">Se connecter</button><button class="btn vide" value="creer">Créer un compte</button></div></form><p><button class="lien" data-a="cperdu">Mot de passe oublié</button></p></div>`;
  const blocCle = () => {
    const c = maCle(), titre = `<h3>Réponses de l'IA dans l'appli</h3>`;
    if (c) return `<div class="bloc">${titre}<p class="sourd">${c.s === "claude" ? "Claude répond ici, avec ta clé" : "Une IA gratuite de Groq répond ici, avec ta clé"} qui finit par ${esc(c.k.slice(-4))}. Elle est liée à ton compte : personne d'autre ne peut s'en servir. ${c.env ? "Tu la retrouves sur tous tes appareils." : compte.s ? "Elle arrivera sur tes autres appareils dès que la connexion revient." : "Pour la retrouver sur tes autres appareils, déconnecte-toi puis reconnecte-toi ici."}</p><div class="btns"><button class="btn vide" data-a="cleoter">Retirer la clé</button></div></div>`;
    if (!connecte()) return `<div class="bloc">${titre}<p class="sourd">Connecte-toi d'abord, en haut de cette page : ta clé d'IA sera liée à ton compte, et personne d'autre ne pourra s'en servir. Sans clé, tes questions s'ouvrent dans Claude.</p></div>`;
    return `<div class="bloc">${titre}<p class="sourd">${cleIllisible ? "Ton mot de passe a changé, donc ta clé ne peut plus être lue. Colle-la de nouveau." : "Colle ta clé Claude, payante à l'usage, ou une clé Groq, gratuite. Elle est liée à ton compte : tu la retrouves sur tous tes appareils, et personne d'autre ne peut s'en servir. Sans clé, tes questions s'ouvrent dans Claude."}</p><form data-s="cle" class="bloc" style="margin:0"><label class="champ" for="ccle">Ta clé<input type="password" id="ccle" autocomplete="off" spellcheck="false" placeholder="sk-ant-… ou gsk_…"></label><p class="petit cache" id="cleetat" role="status"></p><div class="btns"><button class="btn">Enregistrer</button></div></form><p class="petit"><a href="https://platform.claude.com/settings/keys" target="_blank" rel="noopener">Créer une clé Claude</a> ou <a href="https://console.groq.com/keys" target="_blank" rel="noopener">une clé Groq</a></p></div>`;
  };
  // ---- Progression apportée par un lien, depuis la version Claude ----
  let apport = null;
  async function deballer(x) {
    if (!/^[zj][\w-]+$/.test(x) || x.length > 200000) throw refus("invalid_json");
    const b = Uint8Array.from(atob(x.slice(1).replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(x[0] === "z" ? await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer() : b));
  }
  function ecranReprise() {
    VUES.reprise = () => `<section class="bande" style="max-width:760px"><div class="tete2"><h1>Reprendre ta progression</h1><p class="sourd" id="repdit" role="status">Lecture…</p></div><div class="btns"><button class="btn acc cache" id="repok" data-a="reprise">Reprendre ici</button><a class="btn vide" href="#accueil">Annuler</a></div></section>`;
    APRES.reprise = async x => {
      try { const d = await deballer(x || ""), n = o => Object.keys(o || {}).length; if (!d.profil || !d.q) throw 0; apport = d; $("#repdit").textContent = `${pl(n(d.q), "question faite", "questions faites")}, ${pl(Object.keys(d.lu || {}).filter(k => !k.startsWith("aj:")).length, "leçon lue", "leçons lues")}, ${pl(n(d.f), "carte")}. Elles s'ajoutent à ce qu'il y a déjà ici.`; $("#repok").classList.remove("cache"); }
      catch { if ($("#repdit")) $("#repdit").textContent = "Ce lien est incomplet. Dans la version Claude, rouvre Réglages et touche de nouveau « Continuer sur mon site »."; }
    };
    ACT.reprise = () => { try { ajouterCopie(apport); } catch { return toast("Cette progression est illisible."); } apport = null; history.replaceState(null, "", connecte() ? "#accueil" : "#reglages"); rendre(); toast(connecte() ? "Progression reprise." : "Progression reprise. Connecte-toi pour la retrouver partout."); };
  }
  const dit = (id, t) => { const e = $(id); if (e) { e.textContent = t; e.classList.toggle("cache", !t); } };
  function gestes() {
    Object.assign(MOTIFS, { sans_credit: "Ton crédit Claude est vide. Ajoutes-en sur platform.claude.com, page Billing.", cle_portee: "Cette clé n'est liée à aucun espace de travail. Crée-en une autre en choisissant « Default workspace » dans « Scope »." });
    ACT.cnx = async (f, ev) => {
      const nouveau = ev?.submitter?.value === "creer", mail = $("#cmail", f).value.trim(), passe = $("#cpasse", f).value, B = $$("button", f);
      if (!mail || passe.length < 6) return dit("#cetat", "Donne ton e-mail et un mot de passe de 6 caractères au minimum.");
      B.forEach(b => b.disabled = true); dit("#cetat", nouveau ? "Création du compte…" : "Connexion…");
      try { await entrer(mail, passe, nouveau); await brancher(rafraichir); await accorderCle(); brancherIA(); rendre(true); toast(nouveau ? "Compte créé." : "Connecté."); }
      catch (e) { dit("#cetat", phraseCnx(e)); B.forEach(b => b.disabled = false); }
    };
    ACT.cperdu = async () => {
      const mail = $("#cmail").value.trim(); if (!mail) return dit("#cetat", "Écris d'abord ton e-mail, puis touche « Mot de passe oublié ».");
      try { await identite("sendOobCode", { requestType: "PASSWORD_RESET", email: mail }); dit("#cetat", "Si un compte existe avec cet e-mail, tu reçois un lien pour changer le mot de passe."); } catch (e) { dit("#cetat", /EMAIL_NOT_FOUND/.test(e.detail) ? "Si un compte existe avec cet e-mail, tu reçois un lien pour changer le mot de passe." : phraseCnx(e)); }
    };
    // La copie de cette personne est rangée : la suivante repart de zéro, et celle-ci la retrouve en se reconnectant.
    ACT.csortir = async e => {
      e.disabled = true; clearTimeout(sync.minuteur); await envoyer().catch(() => {});
      if (!ecrire(CLE + "/" + compte.id, S)) { e.disabled = false; return toast("Impossible de ranger ta progression. Télécharge une copie d'abord."); }
      sync.fin?.(); sync.fin = null; sync.pret = false; sync.etat = "local"; sync.sales.clear(); clearTimeout(sync.minuteur);
      const d = JSON.parse(VIERGE); for (const k in S) S[k] = d[k]; ecrireTout(); try { localStorage.setItem(MARQUE, "?"); } catch { /* sans stockage */ }
      compte = null; jeton = null; ecrire(C_COMPTE, null); if (lire(C_CLE)?.env) ecrire(C_CLE, null); cleIllisible = false; brancherIA(); rendre(); toast("Déconnecté. Ta progression t'attend.");
    };
    ACT.cle = async f => {
      const k = $("#ccle", f).value.trim(), s = serviceDe(k), b = $("button", f); if (!s) return dit("#cleetat", "Cette clé n'est pas reconnue. Une clé Groq commence par gsk_, une clé Claude par sk-ant-.");
      b.disabled = true; dit("#cleetat", "Vérification…");
      try {
        const c = { s, k, m: await choisirModele(s, k), id: compte.id, env: false }; let vide = false;
        if (s === "claude") await repondre(c, "Réponds seulement : ok").catch(x => { if (x.code !== "sans_credit") throw x; vide = true; });   // vérifie aussi le crédit
        ecrire(C_CLE, c); await envoyerCle(c).catch(() => {}); brancherIA(); rendre(true); toast(vide ? "Clé enregistrée, mais ton crédit Claude est vide." : `Clé enregistrée. ${IA.Nom} répond ici.`);
      } catch (e) { b.disabled = false; dit("#cleetat", e.code === "cle_refusee" ? "Cette clé est refusée. Copie-la de nouveau en entier." : motif(e)); }
    };
    ACT.cleoter = async e => {
      e.disabled = true; const c = maCle(); try { if (c?.env) await envoyerCle(null); } catch { e.disabled = false; return toast("Pas de connexion. La clé n'est pas encore retirée de ton compte."); }
      ecrire(C_CLE, null); brancherIA(); rendre(true); toast("Clé retirée de ton compte et de tes appareils.");
    };
  }

  return {
    use: async n => n === "user" ? connecte() ? { id: async () => compte.id, isOwner: async () => true } : null
      : n === "db" ? connecte() && C.cle ? { collection } : null
      : n === "downloads" ? { async save({ filename, data }) {
        const f = new File([data], filename, { type: /\.ics$/.test(filename) ? "text/calendar" : "application/json" });
        if (navigator.standalone === true && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); } catch (e) { throw refus(e?.name === "AbortError" ? "declined" : "upstream_error"); } return { status: "saved" }; }
        const u = URL.createObjectURL(f), a = document.createElement("a"); a.href = u; a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 10000); return { status: "saved" };
      } } : null,
    ia() { const c = maCle(); return !c ? { lien: true } : { f: parler2(c), ...(c.s === "groq" ? { court: true, nom: "l'IA", Nom: "L'IA" } : {}) }; },
    // Ouvre Claude avec la question déjà écrite. Elle est aussi copiée, au cas où Claude s'ouvre vide.
    ouvrir(el, entree) {
      const t = (typeof entree === "string" ? entree : entree[entree.length - 1].content).slice(0, 4500), h = "https://claude.ai/new?q=" + encodeURIComponent(t);
      navigator.clipboard?.writeText(t).catch(() => {}); window.open(h, "_blank", "noopener");
      el.classList.remove("cache"); el.replaceChildren("Ta question est prête dans Claude. S'il s'ouvre vide, colle-la : elle est déjà copiée. ");
      const a = document.createElement("a"); a.href = h; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Ouvrir Claude"; el.append(a); return null;
    },
    demarrer() { gestes(); ecranReprise(); installation(); accorderCle().then(x => { if (x) { brancherIA(); if (ICI.nom === "reglages" && !/INPUT/.test(document.activeElement?.tagName)) rendre(true); else rafraichir(); } }); },
    local: () => connecte() ? "Elle partira en ligne dès que la sauvegarde répond." : "Connecte-toi, en haut de cette page, pour la retrouver ailleurs.",
    accueil: () => connecte() && !panne ? "" : `<p class="bande petit" style="padding-block:14px 0">${connecte() ? "La sauvegarde en ligne ne marche pas pour l'instant. Ta progression reste sur cet appareil." : `<a href="#reglages">${compte?.perime ? "Reconnecte-toi" : "Connecte-toi"}</a> pour retrouver ta progression sur tous tes appareils.`}</p>`,
    compte: blocCompte, cle: blocCle,
    pose: () => posee || INST ? "" : `<div class="bloc" id="zpose"><h3>Icône sur l'écran d'accueil</h3><p class="sourd">${ios ? "Ouvre cette page dans Safari, touche Partager, puis « Sur l'écran d'accueil »." : "Ouvre le menu du navigateur, puis « Ajouter à l'écran d'accueil » ou « Installer l'application »."}</p></div>`
  };
})();
