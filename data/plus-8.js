Object.assign(DATA.plus, {
"8.1": { i: `
Tu n'as pas besoin de savoir coder. Tu dois savoir **où placer la sécurité** dans la fabrication d'un logiciel, et comprendre que cet endroit change selon la méthode.
En **waterfall** (cascade), le projet ressemble à la construction d'un pont : on finit les plans, puis on coule le béton. Revenir en arrière coûte très cher, donc la sécurité doit être complète dans les plans. En **agile**, on construit une maison pièce par pièce en l'habitant : la sécurité vient dans chaque pièce, à chaque livraison. En **DevOps**, on livre dix fois par jour : aucun humain ne peut tout relire, donc les contrôles deviennent automatiques. C'est le **DevSecOps**.
« Shift left » dit la même chose en deux mots : sur la frise du projet, on pousse la sécurité vers la gauche, vers le début.
La **maturity** (maturité) mesure si la réussite dépend du talent d'une personne ou du fonctionnement de l'équipe. Niveau 1 : un héros sauve le projet. Niveau 3 : tout le monde suit la même méthode écrite. Niveau 5 : on améliore en continu, chiffres à l'appui.
`, x: `
- « Requirements are stable and well known » → waterfall. « Requirements change often » → agile. « High risk project » → spiral.
- « Developers push to production » → séparer les rôles, automatiser les contrôles.
- « Which maturity level has documented standard processes? » → niveau 3, Defined.
- « Assess and improve software security practices » → SAMM (prescriptif) ou BSIMM (descriptif).
- « Security slows down the sprint » → security criteria dans la « definition of done » et **automated tests**.
- **Operations and maintenance** : corriger, gérer les versions, surveiller, retirer proprement.
- **Change management** s'applique aussi au code : demande, revue, test, approbation, mise en production.
` },
"8.2": { i: `
Un logiciel moderne contient peut-être 10 % de code écrit par l'équipe. Le reste vient de libraries, d'outils et de services. Protéger seulement ses 10 %, c'est verrouiller la porte d'une maison sans murs.
Suis le code. Le développeur l'écrit dans son **IDE** : une extension malveillante peut tout lire. Il ajoute une **library** (bibliothèque de code) : est-elle maintenue ? est-ce la vraie, ou un nom presque identique ? Il l'envoie au **repository** (dépôt de code) : qui peut le modifier ? Le **CI/CD pipeline** (chaîne automatique) compile et déploie avec des droits très élevés : c'est la cible idéale. Une seule machine compromise, et tous tes clients reçoivent le piège, signé par toi.
Côté bases de données, retiens l'idée derrière **ACID** avec un virement. Atomicity : l'argent est débité **et** crédité, ou rien. Consistency : le total reste juste. Isolation : deux virements simultanés ne se mélangent pas. Durability : une coupure de courant n'efface pas l'opération validée.
`, x: `
- « Known vulnerable component » → SCA, SBOM.
- « Secret found in the repository » → le **changer** d'abord, puis nettoyer l'historique et installer un scanner.
- « Build server compromised » → **everything it built** est suspect.
- « Eliminate buffer overflows » → langage memory-safe, bounds checking (contrôle des limites).
- « Two users see different values for the same record, by clearance » → polyinstantiation.
- « Order refers to a missing customer » → referential integrity.
- « Lost update », « dirty read » → **concurrency control**, locks (verrous).
- NoSQL : vérifier l'authentication et l'encryption (chiffrement), souvent absents par défaut.
` },
"8.3": { i: `
Comment sais-tu que ton logiciel est sûr ? Pas parce que le développeur le dit, ni parce que personne ne s'est plaint.
Tu réunis trois types de preuves (evidence). **Le processus** : les changements sont tracés, revus et approuvés. **Les tests** : menés par d'autres personnes, avec des cas hostiles. **Les faits** : combien de failles (flaws) ont été trouvées en production, et en combien de temps corrigées.
La dernière est la plus parlante. Si tes tests trouvent 40 défauts et la production 2, ta méthode tient. Si c'est l'inverse, tes clients sont tes testeurs.
Vient ensuite la décision. L'équipe technique fait la **certification** : voici ce qu'on a vérifié et ce qui reste. La direction (senior management) donne l'**accreditation** : j'accepte ce reste, tu peux ouvrir. Deux rôles différents, deux signatures.
`, x: `
- « Track who changed the code » → logging et gestion de versions.
- « Who should test? » → **not the author** : une autre personne.
- « Residual risk before release » → accepté par le business owner (propriétaire métier).
- « Best indicator of test effectiveness » → défauts en production comparés aux défauts trouvés avant.
- « Start a bug bounty » → d'abord un processus de traitement et un **scope** clair.
- Refaire une risk analysis à **chaque** version majeure.
` },
"8.4": { i: `
Acheter un logiciel, c'est importer les failles (flaws) d'un autre. Tu ne vois pas le code, tu ne choisis pas les délais de correction, et tu en restes responsable devant tes clients.
Trois moments comptent. **Avant** : tu as du pouvoir. Mets tes exigences (requirements) dans l'appel d'offres : patches (correctifs) sous x jours, SBOM, rapport d'audit, réversibilité. **Pendant** : tu suis les annonces, tu appliques les mises à jour, tu revois le vendor (éditeur) chaque année. **À la fin** : tu récupères tes données dans un format utilisable et tu fais effacer le reste.
L'open source n'est ni magique ni dangereux. Il est **transparent**. Ça ne sert que si quelqu'un regarde. Avant d'adopter une library (bibliothèque de code) : combien de mainteneurs ? dernière mise à jour ? délai de correction ? licence compatible ?
Le petit vendor indispensable pose une autre question : et s'il ferme ? L'**escrow** met le code source chez un notaire technique. S'il disparaît, tu peux continuer.
`, x: `
- « Vendor may go out of business » → escrow.
- « When to set security requirements? » → avant la sélection.
- « Verify the downloaded file » → hash et signature.
- « COTS with no source code » → tests en boîte noire, rapports tiers, isolement.
- « Managed service » : tu délègues l'exploitation, pas l'**accountability**.
- « Open source license » : certaines obligent à publier ton code dérivé (copyleft).
- « SaaS vendor lock-in » → clause de sortie, format d'export, test de récupération.
` },
"8.5": { i: `
Presque toutes les attaques applicatives ont une même racine : **le programme a cru l'utilisateur**. Il a cru que le champ « nom » contenait un nom, que le prix envoyé par le navigateur était le bon, que le numéro de facture appartenait à celui qui le demandait.
L'injection le montre bien. Tu demandes à un serveur de restaurant : « une eau, et donnez-moi la caisse ». S'il exécute toute la phrase, c'est une injection. La **parameterized query** (requête paramétrée) lui donne un bon de commande avec une case « boisson » : quoi que tu écrives dedans, ce n'est qu'une boisson.
Le **XSS** vise les autres clients : tu écris au mur un message piégé qui agit sur ceux qui le lisent. La **CSRF** utilise la main de la victime : elle est connectée à sa banque, et une autre page lui fait envoyer un ordre à son insu.
Quatre réflexes couvrent l'essentiel. Valider ce qui entre, **côté serveur**. Encoder ce qui sort. Vérifier les droits **à chaque objet**. Échouer en refusant.
`, x: `
- « SQL injection, BEST control » → parameterized queries. WAF : seulement en attendant.
- « Script runs in the victim's browser » → XSS, output encoding.
- « Unwanted action while logged in » → CSRF, token.
- « Change the ID in the URL and see someone else's data » → access control par objet (IDOR / BOLA).
- « Validation in JavaScript only » → insuffisant, il faut **server-side validation**.
- « Detailed error shown to user » → message neutre, détail dans les logs.
- « Check then use » → TOCTOU.
- « Hard-coded password » → vault (coffre).
- Buffer overflow : bounds checking (cause), ASLR et DEP (atténuation).
` },
"8.2b": { i: "", x: `
- « Attackers modified code after it was reviewed » → signature des commits et des artefacts, droits limités sur la chaîne.
- « Which version is running in production? » → gestion de configuration logicielle.
- « Stop a build with a critical flaw » → quality gate dans le pipeline.
- « Same artifact in test and production » → on promeut le même binaire, on ne recompile pas.
` },
"8.5b": { i: "", x: `
- « API returns more data than needed » → exposition excessive : filtrer côté serveur.
- « Thousands of requests per second from one client » → **rate limiting**.
- « Forgotten old API version still online » → inventaire et retrait.
- « Policy deployed by code to 300 firewalls » → software-defined security : relire et tester ce code comme un autre.
` }
});
DATA.cours[8].splice(2, 0, { id: "8.2b", o: ["8.2"], t: "CI/CD, dépôts et gestion de configuration logicielle", en: "CI/CD, repositories and software configuration management", min: 7, c: `
## La chaîne, étape par étape
| Étape | Contrôle automatique |
| Commit | Secret scanning (détection de secrets), SAST, commits signés |
| Pull request | Revue par une autre personne, branche protégée |
| Build | Machine éphémère, dépendances figées, SCA, SBOM |
| Test | Tests unitaires et de sécurité, DAST, IAST |
| Release | Signature de l'artefact, approbation |
| Deploy | Droits minimum, déploiement progressif, rollback (retour arrière) |
| Run | Monitoring (surveillance), RASP, patches (correctifs) |
**CI** (continuous integration) : on assemble et teste souvent. **CD** : continuous **delivery** (prêt à livrer, un humain décide) ou continuous **deployment** (livré automatiquement).
## Code repository (dépôt de code)
- MFA, accès par rôle, branches principales protégées, historique conservé.
- Public par erreur : la fuite (leak) la plus banale. On scanne ce qui est exposé.
## Software configuration management (SCM)
Savoir **quelle version** est où, qui a changé quoi, et pouvoir revenir. **Identification**, **version control**, **status accounting** (suivi d'état), **audit**.
## Runtime environment (environnement d'exécution)
Containers minimaux, pas de root, système en lecture seule, secrets injectés au démarrage, limites de ressources.
## Outils
- **IDE** : extensions approuvées, analyse en direct.
- **Tool sets** : compilateurs et outils à jour, obtenus de source sûre. Un compilateur piégé piège tout ce qu'il compile.
- **DAST, SAST, SCA, IAST** : placés à l'étape où ils voient le mieux.
! La chaîne CI/CD a souvent plus de droits que n'importe quel administrateur. Elle se protège comme un système critique.
27 **SSDF**, shift-left, langages memory-safe et FaaS sont nommés dans le programme 2027.
` });
DATA.cours[8].push({ id: "8.5b", o: ["8.5"], t: "API et sécurité définie par logiciel", en: "API security and software-defined security", min: 6, c: `
Une API est une porte pour les machines. Pas d'écran, pas d'humain, donc beaucoup d'oublis.
| Risque | Parade |
| Accès à l'objet d'un autre | Vérifier la propriété **à chaque appel** |
| Authentication faible | OAuth 2.0 / OIDC, tokens (jetons) courts, mTLS |
| Trop de données renvoyées | Ne renvoyer que les champs utiles |
| Pas de limite | Rate limiting, quotas |
| Accès à une fonction d'admin | Contrôle par fonction, refus par défaut |
| Vieilles versions oubliées | Inventaire, retrait planifié |
| Entrée non validée | Schéma strict, allow list |
- **REST** : simple, sur HTTPS, sans sécurité intégrée. **SOAP** : XML, avec WS-Security.
- **API gateway** : point unique pour authentifier, limiter, journaliser.
- **API key** (clé d'API) : identifie une application, pas une personne. Ce n'est pas une authentication forte.
## Software-defined security
La policy (politique) de sécurité devient du **code** : versionné, relu, testé, déployé partout de la même façon.
- Avantage : rapide, cohérent, réversible, traçable.
- Risque : une erreur se propage aussi vite que le reste. D'où la revue et les tests.
## Serverless / FaaS
Tu ne gères plus de serveur, mais chaque fonction a ses droits. Un rôle par fonction, minimum de permissions, entrées validées, dépendances suivies, durée limitée.
= Authentifier l'appelant ne suffit jamais : vérifie qu'il a droit à **cet objet**.
` });
