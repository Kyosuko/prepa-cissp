// Domaine 6
DATA.cours[6] = [
{ id: "6.1", o: ["6.1"], t: "Stratégie : évaluation, test, audit", en: "Assessment, test and audit strategies", min: 7, c: `
| Terme | But | Qui |
| Test | Vérifier qu'**un** contrôle marche | Équipe technique, souvent automatisé |
| Assessment | Vue d'ensemble du risque, recommandations | Interne ou externe |
| Audit | **Prouver** l'efficacité à un tiers, contre un référentiel | **Independent** (indépendant) |
## Internal, external, third-party (qui audite)
| Audit | Mené par | Pour |
| Internal | L'équipe d'audit interne, rattachée à la direction (senior management) | La direction |
| External | Un cabinet mandaté par l'organisation | Investisseurs, régulateur |
| Third-party | Un auditeur pour le compte d'une autre organisation (régulateur, client) | Ce tiers |
- **Location** : sur site, cloud ou hybride. Dans le cloud, on n'a souvent que les rapports du vendor (fournisseur), faute de right to audit (droit d'audit).
- **Examine, interview, test** : les trois méthodes du NIST SP 800-53A.
- La **fréquence** suit le risque : sensibilité du système, exposition, changements.
! L'auditeur interne ne doit pas dépendre du DSI. L'indépendance est la clé de toute question d'audit.
! Avant tout test : une **written authorization** de la direction, avec un périmètre et des rules of engagement (règles d'engagement).
` },
{ id: "6.2", o: ["6.2"], t: "Vulnérabilités et tests d'intrusion", en: "Vulnerability assessment and penetration testing", min: 13, c: `
| Vulnerability scan (scan de vulnérabilités) | Penetration test |
| Trouve les failles **connues** | Les **exploite** |
| Automatisé, régulier | Humain, ponctuel |
| Peu de risque | Peut provoquer une panne |
- **Credentialed scan** : avec un compte, plus précis, moins de false positives.
- **False positive** : alerte à tort. **False negative** : faille ratée, **la plus grave**.
## Port scanning (scan de ports, Nmap)
TCP SYN (à moitié ouvert, discret), TCP connect (complet), ACK (cartographie le firewall), UDP, Xmas (FIN, PSH, URG). États : open, closed, filtered.
## Le langage commun (SCAP)
| Sigle | Sens |
| CVE | Identifiant d'une faille |
| CVSS | Note de gravité, 0 à 10 |
| CPE | Nom du produit |
| CCE | Problème de configuration |
| XCCDF | Format des checklists |
| OVAL | Description des tests |
= CVSS mesure la **severity** (gravité), pas ton **risk** (risque). Le risque dépend de l'asset (actif), de l'exposition et de l'exploitation réelle.
## Penetration test
Phases : **planning**, **discovery**, **attack**, **reporting** (NIST SP 800-115).
| Connaissance | Nom |
| Aucune | Black box / unknown environment |
| Partielle | Gray box / partially known |
| Totale | White box / known environment |
- **Blind** : le testeur ne sait rien. **Double-blind** : l'équipe de défense n'est pas prévenue non plus, ce qui teste la détection.
- **Red team** attaque, **blue team** défend, **white team** arbitre, **purple team** fait travailler red et blue ensemble.
- **BAS** (breach and attack simulation) : attaques automatisées en continu.
- **Banner grabbing** : lire l'accueil d'un service pour connaître son nom et sa version. **Fingerprinting** : deviner l'OS à ses réponses.
! Le testeur découvre une faille critique pendant le test : il **prévient tout de suite** le client, il n'attend pas le rapport.
` },
{ id: "6.2b", o: ["6.2"], t: "Tester le logiciel", en: "Code review and software testing", min: 12, c: `
| Méthode | Quand | Voit |
| SAST | Sans exécuter, sur le code source | Failles tôt, beaucoup de false positives |
| DAST | Application en marche, vue de l'extérieur | Failles à l'exécution |
| IAST | Agent à l'intérieur pendant les tests | Les deux |
| RASP | En production | Bloque en direct |
| SCA | Dépendances | Composants vulnérables |
| Fuzzing | Entrées aléatoires ou déformées | Plantages, débordements |
- **Fuzzing mutation (dumb)** : modifie de vraies données. **Generational (intelligent)** : construit selon un modèle.
- **Fagan inspection**, la revue la plus formelle : Planning, Overview, Preparation, Inspection, Rework, Follow-up.
- Autres revues : pair programming, over-the-shoulder, pass-around.
## Test levels and types (niveaux et types)
Unit, integration, system, **UAT**. **Regression** : rien n'a cassé après un changement. **Smoke test** : les fonctions de base marchent-elles ? **Interface testing** : API, interface utilisateur, physique.
- **Positive test** : l'usage normal. **Negative test** : l'usage anormal. **Misuse / abuse case** : penser comme l'attaquant.
- **Coverage** = cas testés / cas possibles. Types : branch, condition, function, loop, statement.
- **Synthetic transactions** : transactions scriptées avec un résultat attendu, **active** monitoring (surveillance active). **Real user monitoring** : trafic réel, **passive** monitoring.
- **Boundary value** : tester aux limites. **Equivalence partitioning** : un cas par famille.
! Jamais de données de production dans un environnement de test sans les masquer ou les anonymiser.
` },
{ id: "6.3", o: ["6.3"], t: "Collecter les données du programme", en: "Collect security process data", min: 7, c: `
| Donnée | Ce qu'on regarde |
| Account management | Comptes créés, dormants, privilèges |
| Management review | La direction (senior management) revoit et approuve |
| Backup verification | Restaurations **réellement testées** |
| Training and awareness | Comportement, pas seulement présence |
| DR / BC | Résultats d'exercice contre RTO et RPO |
- **KPI** : mesure la **performance** passée ou présente. Exemple : % de patches (correctifs) posés à temps.
- **KRI** : mesure le **risque** à venir. Exemple : nombre de postes en end of support.
- Une bonne métrique : claire, répétable, liée à un business objective (objectif métier). **ISO 27004** en donne la méthode.
## Logs
Synchroniser l'heure (**NTP**), centraliser (**SIEM**, syslog), protéger contre la modification (**WORM**, droits d'ajout seul), conserver selon la policy (politique).
- **Clipping level** : ne remonter que ce qui dépasse un threshold (seuil). **Sampling** : tirer un échantillon statistique.
- **Limit** ou **circular overwrite** : choix quand le log est plein. Perdre des traces peut être pire que manquer de place.
! Un backup (sauvegarde) jamais restauré n'est pas un backup prouvé.
` },
{ id: "6.4", o: ["6.4"], t: "Analyser et rapporter", en: "Analyze test output and generate report", min: 6, c: `
Un résultat de scan n'est pas un rapport. On le **validate** (vérifier que c'est vrai), on **prioritize** (classer par risque), on l'envoie à la bonne personne.
| Lecteur | Contenu |
| Direction | Synthèse, business risk (risque métier), décision à prendre |
| Technique | Détail, preuve, correction |
## Après le constat
- **Remediation** : corriger. **Mitigation** : réduire en attendant. **Exception** : ne pas corriger, **par écrit**, avec un risk owner (propriétaire du risque), une date de fin et un compensating control.
- Vérifier la correction par un nouveau test.
## Disclosure (divulgation)
| Type | Principe |
| Coordinated / responsible disclosure | On prévient le vendor (éditeur), on lui laisse un délai raisonnable |
| Full disclosure | On publie tout de suite |
| Nondisclosure | On ne dit rien, souvent par contrat |
= La réponse éthique ISC2 : prévenir le vendor et publier après correction ou délai raisonnable.
! Les gens qui reçoivent l'exception ne sont pas ceux qui l'approuvent. C'est le risk owner qui signe.
` },
{ id: "6.5", o: ["6.5"], t: "Audits et rapports SOC", en: "Security audits and SOC reports", min: 8, c: `
| Rapport | Sujet | Lecteur |
| SOC 1 | Contrôles sur le **financial reporting** (comptes financiers) | Auditeurs du client |
| SOC 2 | Security, availability (disponibilité), processing integrity, confidentiality, privacy (vie privée). Détaillé | Clients sous **NDA** |
| SOC 3 | Même sujet, version courte | **Public** |
| Type | Ce qu'il prouve |
| Type I | Contrôles bien conçus (**design**), à une date |
| Type II | Contrôles efficaces (**operating effectiveness**), sur une période de 6 à 12 mois |
= Choisir un contractor (prestataire) cloud ? Demande un **SOC 2 Type II**.
- Normes : **SSAE 18** (US), **ISAE 3402** (international, pour SOC 1). Les critères s'appellent **Trust Services Criteria**. Seule la sécurité est obligatoire.
## Audit steps (déroulé d'un audit)
- 1. **Goals** (objectifs)
- 2. **Business units** (impliquer les métiers)
- 3. **Scope** (périmètre)
- 4. **Audit team** (équipe)
- 5. **Plan**
- 6. **Conduct** (conduire)
- 7. **Document**
- 8. **Communicate**
- **Opinion** : unqualified (favorable), qualified (avec réserves), adverse (défavorable), disclaimer (pas d'avis possible).
- **ISO 27001** : certification de l'**ISMS** (système de management de la sécurité), avec audits de surveillance annuels et renouvellement tous les 3 ans.
- **CSA STAR** : le registre des fournisseurs cloud. Level 1 : **self-assessment** (ils se notent seuls). Level 2 : **third-party audit**.
! Le SOC 2 couvre un périmètre choisi par le vendor. Vérifie les **CUEC** : les contrôles que **toi**, client, dois mettre en place.
` }
];

