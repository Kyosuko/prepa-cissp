// Domaine 8
DATA.cours[8] = [
{ id: "8.1", o: ["8.1"], t: "Cycle de développement et méthodes", en: "Security in the SDLC", min: 12, c: `
= Plus la sécurité arrive tôt, moins elle coûte. Elle entre dès les **requirements** (exigences).
## Phases
Conceptual definition, functional requirements, control specifications, design review, code review, user acceptance testing, maintenance and change management.
| Méthode | Trait | Sécurité |
| Waterfall | Étapes en séquence, documentation lourde | Revue à chaque fin de phase |
| Spiral | Cycles guidés par le **risque**, prototype à chaque tour | Risk analysis (analyse de risque) répétée |
| Agile / Scrum | Livraisons courtes, client proche | User stories de sécurité dans chaque sprint |
| DevOps | Développement, exploitation, qualité réunis | Peut l'oublier |
| DevSecOps | Contrôles automatisés dans le pipeline | **Shift left** |
| SAFe | Agile à grande échelle | Rôles et portes de qualité |
| RAD | Prototypes rapides | Souvent sacrifiée |
- À reconnaître : **JAD** (ateliers avec les utilisateurs), **Cleanroom** (éviter les défauts plutôt que les corriger).
- **IPT** (integrated product team) : métier, dev, ops et sécurité dans la même équipe.
## Maturity models (modèles de maturité)
| Niveau | SW-CMM | CMMI |
| 1 | Initial | Initial |
| 2 | Repeatable | Managed |
| 3 | Defined | Defined |
| 4 | Managed | Quantitatively managed |
| 5 | Optimizing | Optimizing |
- **SAMM** (OWASP) : Governance, Design, Implementation, Verification, Operations.
- **BSIMM** : observe ce que font réellement les entreprises. **IDEAL** : Initiating, Diagnosing, Establishing, Acting, Learning.
## Gérer les changements de code
**Request control**, **change control**, **release control**. Séparer développement, test et production. Un développeur ne met pas lui-même en production.
27 **SSDF** (NIST SP 800-218) : Prepare the organization, Protect the software, Produce well-secured software, Respond to vulnerabilities.
` },
{ id: "8.2", o: ["8.2"], t: "Écosystème de développement", en: "Security controls in development ecosystems", min: 10, c: `
| Brique | Risque | Contrôle |
| Langages | Gestion mémoire (C, C++) | Langages memory-safe (Rust, Go, Java) |
| Libraries | Dépendance vulnérable ou piégée | SCA, SBOM, versions figées, registre interne |
| IDE | Extension malveillante, secret dans le code | Extensions approuvées, secret scanning (détection de secrets) |
| Dépôt de code | Fuite, modification | MFA, branches protégées, commits signés, revue |
| CI/CD | Point d'attaque idéal | Least privilege (moindre privilège), secrets en coffre, artefacts signés |
| Runtime | Exécution détournée | Sandbox, droits réduits |
- **Compiled** (compilé) : code machine, plus dur à relire. **Interpreted** (interprété) : lisible, donc modifiable.
- **Strong typing** : évite les confusions de type.
- **High cohesion, low coupling** (cohésion forte, couplage faible) : c'est le bon design.
- **Object-oriented** : class, method, **inheritance** (héritage), **polymorphism**, **encapsulation**, abstraction.
## Databases (bases de données)
- **ACID** : Atomicity, Consistency, Isolation, Durability.
- **Primary key** : unique. **Foreign key** : lien, garantit la referential integrity. **Candidate key** : pourrait être primaire. **Degree** : colonnes. **Cardinality** : lignes.
- **Concurrency** (plusieurs en même temps) : lost update, dirty read, incorrect summary. Parade : **locks** (verrous).
- **View** : limite ce que voit l'utilisateur. **Polyinstantiation** : plusieurs versions selon le niveau.
- **NoSQL** : key/value, graphe, document. Souvent moins de contrôles par défaut.
- **Automated tests in the pipeline** (tests automatiques) : SAST et SCA au commit, DAST avant mise en production, blocage si faille (flaw) critique.
27 Les langages memory-safe et le **FaaS** sont cités dans le programme 2027.
` },
{ id: "8.3", o: ["8.3"], t: "Évaluer la sécurité du logiciel", en: "Assess effectiveness of software security", min: 6, c: `
- **Audit et logging (journalisation) des changements** : qui a modifié quoi, avec quelle approbation.
- **Risk analysis (analyse de risque) et réduction** : à chaque version, avec un residual risk (risque résiduel) accepté.
- **Verification** : conforme aux spécifications. **Validation** : répond au besoin.
- **Certification** (évaluation technique), puis **accreditation / authorization** (décision de la direction).
- Tests avec des données **limites et invalides**, par des gens qui **n'ont pas écrit** le code.
- **Bug bounty** et policy (politique) de divulgation : complètent les tests, ne les remplacent pas.
| Indicateur | Ce qu'il dit |
| Defect density (densité de défauts) | Qualité du code |
| Time to fix (délai de correction) | Réactivité |
| Flaws found in production | Ce que les tests ont raté |
| Test coverage (couverture) | Étendue, pas la qualité |
! L'auteur du code n'est jamais le bon testeur final. Separation of duties (séparation des tâches), encore.
` },
{ id: "8.4", o: ["8.4"], t: "Logiciels achetés", en: "Security impact of acquired software", min: 6, c: `
| Origine | Point d'attention |
| COTS | Pas d'accès au code. Rapports, certifications, réputation |
| GOTS | Fait par ou pour l'État. Droits d'usage, support à long terme |
| Open source | Code visible, mais personne n'est obligé de le relire. SCA, communauté active, licence |
| Tiers sur mesure | Exigences au contrat, right to audit (droit d'audit), code review (revue de code) |
| SaaS, IaaS, PaaS | SOC 2 Type II, réversibilité, localisation, shared responsibility (responsabilité partagée) |
- **Software escrow** : le code source est déposé chez un tiers, au cas où le vendor disparaît.
- **SBOM** : savoir en minutes si une library vulnérable est chez toi.
- Avant l'achat : évaluer le risque, tester, définir des exigences minimales. Après : suivre les patches, revoir le vendor.
- Vérifier l'**integrity** du téléchargement : hash et **code signing**.
! Un logiciel open source n'est pas plus sûr parce qu'il est ouvert. Il est plus sûr **s'il est relu et maintenu**.
! La signature du code prouve l'origine et l'integrity. Pas l'absence de faille.
` },
{ id: "8.5", o: ["8.5"], t: "Coder proprement et attaques applicatives", en: "Secure coding and application attacks", min: 13, c: `
| Attaque | Mécanisme | Parade principale |
| SQL injection | L'entrée devient une requête | **Parameterized queries**, least privilege (moindre privilège) sur la base |
| XSS | Script exécuté chez la victime | **Output encoding** (encodage de sortie), validation, CSP |
| CSRF | Le navigateur de la victime agit à son insu | **Token (jeton) anti-CSRF**, SameSite, réauthentification |
| SSRF | Le serveur appelle une adresse interne | Allow list (liste d'autorisation), segmentation |
| Buffer overflow | Écrire hors de la zone | Bounds checking (contrôle des limites), langage sûr, ASLR, DEP |
| Directory traversal | ../../ | Valider le chemin, droits réduits |
| Race condition / TOCTOU | Changement entre test et usage | Lock (verrou), atomic operation |
| Privilege escalation | Gagner des droits | Least privilege, patches (correctifs) |
| Backdoor / maintenance hook | Accès laissé par le dev | Code review (revue de code) avant production |
| Insecure deserialization | Objet piégé | Ne pas désérialiser du non fiable |
- **Blind SQL injection** : la page ne montre rien, l'attaquant devine par des réponses vrai ou faux (**content-based**) ou par le temps de réponse (**timing-based**).
- **Command injection**, **LDAP injection** : même idée que SQL, avec une autre cible. **File inclusion** : faire exécuter un fichier, **local** ou **remote**.
- **Clickjacking** : un bouton invisible posé sur un vrai bouton.
- **XSS** : reflected, stored (persistent), DOM. XSS exploite la confiance de **l'utilisateur dans le site**. CSRF exploite la confiance **du site dans l'utilisateur**.
## OWASP Top 10, édition 2025
Dans l'ordre : broken access control, security misconfiguration, **software supply chain failures**, cryptographic failures, injection, insecure design, authentication failures, software or data integrity failures, logging and alerting failures, **mishandling of exceptional conditions**.
- Nouveautés : la supply chain (chaîne d'approvisionnement) au 3e rang, et la mauvaise gestion des erreurs au 10e. La SSRF est rangée avec l'access control (contrôle d'accès).
## Réflexes
- **Server-side validation** (valider côté serveur). La validation côté client est du confort, pas de la sécurité.
- **Allow list** plutôt que deny list.
- **Error messages** (messages d'erreur) : neutres pour l'utilisateur, détaillés dans les logs.
- **Fail secure** : une exception ne doit pas ouvrir l'accès.
- Pas de **hard-coded secret** (secret écrit dans le code). Vault (coffre) et rotation.
- **API** : authentication, autorisation par objet, rate limiting (limitation de débit), validation, versions. REST n'a pas de sécurité intégrée.
- **Software-defined security** : la policy (politique) est du code, versionnée et déployée automatiquement.
! La meilleure parade contre l'injection SQL est la parameterized query. La validation vient en complément, le WAF aussi.
` }
];

