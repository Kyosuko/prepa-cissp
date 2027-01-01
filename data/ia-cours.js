// Dossier IA : une leçon par domaine, d'après les thèmes du guide « Exam Guidance for Artificial Intelligence » de l'ISC2 (1er septembre 2026).
// Textes originaux. Faits vérifiés le 31 décembre 2026 : ISC2, NIST, OWASP, Union européenne.
{
const placer = (d, apres, l) => { l.ia = 1; const L = DATA.cours[d]; L.splice(L.findIndex(x => x.id === apres) + 1, 0, l); };

placer(1, "1.9", { id: "1.9b", o: ["1.9", "1.11"], t: "IA : gouverner et évaluer le risque", en: "AI governance and risk", min: 7, c: `
## Le cadre à connaître : NIST AI RMF
| Fonction | Question |
| Govern | Qui décide, avec quelles règles et quelles responsabilités ? |
| Map | À quoi sert ce système, pour qui, avec quels risques ? |
| Measure | Comment mesure-t-on l'exactitude, le biais, la robustesse ? |
| Manage | Que traite-t-on d'abord, et qui accepte le reste ? |
**Govern** traverse les trois autres. Le cadre est **volontaire**. La version 1.0 date de 2023, avec un profil pour l'IA générative en 2024. Un projet de version 2.0 est sorti le 9 décembre 2026 : mêmes quatre fonctions.
- **ISO/IEC 42001** : système de management de l'IA, **certifiable**. C'est le pendant d'ISO 27001.
## Le règlement européen (AI Act)
Il classe par **risque**, pas par technologie.
| Niveau | Exemple | Conséquence |
| Interdit | Notation sociale des personnes | Pas le droit |
| Haut risque | Recrutement, crédit, justice | Risk management (gestion des risques), données de qualité, contrôle humain, logs |
| Transparence | Chatbot, contenu généré | Dire que c'est une IA |
| Minimal | Filtre à spam | Pas d'obligation spéciale |
Le calendrier a été repoussé en juillet 2026 : haut risque autonome au **2 décembre 2027**, IA intégrée à un produit réglementé au **2 août 2028**.
## Ethics (éthique)
- **Algorithmic bias** : des données passées injustes donnent des décisions injustes. On teste par groupe de population, avant et après la mise en service.
- **Explainability (XAI)** : pouvoir dire pourquoi. Attendu dès que la décision pèse sur une personne.
- **Human in the loop** : quelqu'un qui peut vraiment dire non, pas quelqu'un qui clique « OK ».
- **Automated decision-making** (décision sans humain) : le GDPR (RGPD) permet à la personne de demander une intervention humaine.
## Vendors (fournisseurs) d'IA
À demander : origine des training data (données d'entraînement), usage de **tes** données pour entraîner, lieu de traitement, tests de sécurité, préavis quand le modèle change, sortie du contrat.
! Interdire l'IA ne supprime pas le risque, il le cache. La bonne réponse : une policy (politique) d'usage, un outil approuvé, une formation.
= L'IA entre dans ton risk management existant. On ne crée pas un processus à part.
` });
DATA.plus["1.9b"] = { i: `
L'IA ajoute un **décideur qui se trompe avec assurance**. Un logiciel classique fait la même chose avec la même entrée. Un modèle donne une réponse **probable**, qu'il ne sait pas toujours justifier, et qui peut changer demain.
Trois questions résument la gouvernance. Qui répond quand le modèle se trompe ? La direction, comme pour tout le reste. À quoi sert-il, et que se passe-t-il s'il a tort ? Un filtre à spam et un refus de crédit ne se gèrent pas pareil. Qui l'a fabriqué, avec quelles données ? Tu achètes aussi les défauts du fournisseur.
Le danger le plus courant n'est pas le pirate, c'est le **shadow AI** : des salariés qui collent un contrat confidentiel dans un assistant grand public, sans que personne ne l'ait décidé.
`, x: `
- « Employees paste customer data into a public chatbot » → politique, outil approuvé, sensibilisation, DLP. Pas seulement bloquer.
- « Who is accountable for a decision made by an AI system? » → l'organisation et sa direction, jamais le modèle ni le fournisseur.
- « First step before deploying AI » → identifier l'usage et évaluer le risque.
- « The model rejects more women than men » → **algorithmic bias** (biais) : suspendre l'usage, corriger les données et le processus.
- « Certifiable standard for AI management » → ISO/IEC 42001. « Voluntary framework » → NIST AI RMF.
- « The vendor changes the model without notice » → clause au contrat, et nouveaux tests.
` };

placer(2, "2.4b", { id: "2.4c", o: ["2.4", "2.1"], t: "IA : données et modèles sont des actifs", en: "Protecting AI data and models", min: 6, c: `
## Ce qu'on classe et qu'on inventorie
| Actif | Risque | Protection |
| Training data | Données personnelles, empoisonnement | Provenance, droits d'accès, contrôle d'integrity |
| Model weights | Vol d'intellectual property | Encryption (chiffrement), accès très limité, export surveillé |
| Pretrained model | Piégé par un tiers | Source vérifiée, signature, analyse, sandbox (bac à sable) |
| Prompts et logs | Secrets collés par les utilisateurs | Masquage, durée courte, accès restreint |
| Vector database (RAG) | Montre un document à qui n'y a pas droit | Reprendre les droits du document d'origine |
## Garder des données saines
- **Provenance / lineage** : savoir d'où vient chaque jeu de données et qui l'a modifié.
- **Data poisoning** : peu d'exemples piégés suffisent à créer une porte dérobée. Parades : sources approuvées, empreintes, détection d'anomalies, jeu de test gardé à part.
## Protéger les personnes
| Technique | Idée |
| Minimization | Ne pas donner au modèle ce dont il n'a pas besoin |
| Masking / tokenization | Remplacer les identifiants avant l'entraînement |
| Differential privacy | Ajouter un bruit calculé : on ne peut pas isoler une personne dans le résultat |
| Federated learning | Le modèle voyage, les données restent sur place |
| Synthetic data | Données fabriquées qui gardent les statistiques |
## End of life (fin de vie)
Retirer un modèle, c'est détruire les poids, les copies, les index vectoriels et les logs. Effacer une donnée déjà apprise demande souvent de **retrain** (réentraîner) le modèle.
! Un fichier de modèle peut contenir du code exécutable. On le traite comme un programme reçu d'un inconnu.
= Le modèle prend la classification la plus haute des données qui l'ont entraîné.
` });
DATA.plus["2.4c"] = { i: `
Un modèle est un **résumé** de ce qu'on lui a montré. Si on lui a montré des dossiers médicaux, un peu de ces dossiers vit dedans.
Deux conséquences. Le modèle hérite de la **classification** des données qui l'ont nourri. Et on ne peut pas y effacer une personne comme on supprime une ligne dans une base. La décision se prend donc **avant** l'entraînement : a-t-on vraiment besoin de cette donnée ?
Les **poids** (weights) sont l'actif le plus étrange : des mois de calcul dans un fichier qu'on copie en quelques minutes. Qui les a possède le modèle.
`, x: `
- « Model trained on confidential records » → le modèle reçoit la **même classification** que ses données.
- « The assistant shows HR documents to everyone » → recherche sans contrôle d'accès par document.
- « Publish statistics without exposing individuals » → differential privacy.
- « Hospitals want a common model without sharing records » → federated learning.
- « A customer asks for erasure » → données sources, backups, et question du modèle. D'où l'intérêt de la **data minimization**.
- « Stolen weights » → vol d'**intellectual property**, et fuite possible de données.
` };

placer(3, "3.5b", { id: "3.5c", o: ["3.5", "3.7"], t: "IA : attaques et défenses", en: "Attacking and defending AI systems", min: 9, c: `
## Les attaques
| Attaque | Moment | Idée |
| Poisoning | Entraînement | Fausser ce que le modèle apprend |
| Backdoor | Entraînement | Un déclencheur secret change la réponse |
| Evasion | Utilisation | Une entrée modifiée trompe le modèle |
| Model extraction | Utilisation | Copier le modèle en l'interrogeant |
| Model inversion | Utilisation | Reconstruire des training data (données d'entraînement) |
| Membership inference | Utilisation | Savoir si une personne était dans les données |
| Direct prompt injection | Utilisation | L'utilisateur contourne les consignes (jailbreak) |
| Indirect prompt injection | Utilisation | L'ordre est caché dans un mail, une page, une image |
## OWASP Top 10 des applications LLM, édition 2026
Dans l'ordre : prompt injection, sensitive information disclosure, excessive agency, supply chain, data and model poisoning, unbounded consumption, misinformation, hidden context exposure, vector and embedding weaknesses, improper output handling.
- **Excessive agency** : trop d'outils, trop de droits, trop d'autonomie. Montée au 3e rang.
- **Unbounded consumption** : faire exploser la facture ou saturer le service.
- **Hidden context exposure** : ce qui est dans les consignes cachées finit par sortir. N'y mets jamais un secret.
- **Improper output handling** : la réponse du modèle est un **untrusted input** (entrée non fiable) pour le système suivant.
## Défendre en couches
- **Least privilege** (droits minimum) pour chaque outil, lecture seule par défaut.
- **Human approval** (validation humaine) avant un paiement, un envoi, une suppression.
- Input validation (validation des entrées) **et** des sorties, format strict, encodage.
- Séparation : clients cloisonnés, environnement isolé, sortie réseau filtrée.
- Limites de débit, de durée et de budget. Logs : consigne, outils appelés, résultat.
- **Secure enclave** (trusted execution environment) : protéger les poids et les données **pendant** le calcul.
## Cloud : qui fait quoi ?
| Service | À ta charge |
| Modèle appelé par API | Tes données, tes consignes, les droits des outils, l'usage |
| Modèle que tu héberges | Tout cela, plus le modèle, ses mises à jour, son isolement |
! Filtrer les consignes est utile, jamais suffisant. Si « filtrer les entrées » est face à « limiter les droits de l'assistant », la seconde réponse tient mieux.
= Suppose que le modèle sera trompé un jour. Conçois le reste pour que ça ne casse rien d'important.
` });
DATA.plus["3.5c"] = { i: `
Un assistant lit tout dans le **même canal** : tes consignes, la question du client et la page web qu'il consulte. Il ne sait pas avec certitude ce qui est un ordre et ce qui est une information. C'est la racine du **prompt injection**, et c'est pour ça qu'aucun filtre ne l'arrête à coup sûr.
Compare avec l'injection SQL. Là, on a une vraie solution : séparer la commande et la donnée. Avec un modèle de langage, cette séparation n'est pas garantie. L'architecte raisonne donc autrement : **le modèle sera trompé un jour. Que pourra-t-il casser ce jour-là ?** Moins il a de droits, moins c'est grave.
`, x: `
- « An email contains hidden instructions and the assistant obeys » → indirect prompt injection. Parade : droits limités, validation humaine.
- « Thousands of queries to copy the model » → model extraction : authentication, rate limiting, monitoring.
- « A sticker makes a car misread a road sign » → evasion.
- « The chatbot's answer is inserted into a web page » → **output encoding** (encoder la sortie).
- « Protect model weights while they are used in the cloud » → confidential computing.
- « An auditor cannot understand why the AI blocked a user » → explainability.
` };

placer(4, "4.1f", { id: "4.1g", o: ["4.1"], t: "IA : protéger les flux réseau", en: "Network security for AI", min: 4, c: `
## Chaque flux a son risque
| Flux | Risque | Réponse |
| Données vers l'entraînement | Interception, altération | TLS ou IPsec, empreintes, lien dédié |
| Entre nœuds de calcul | Réseau très rapide, parfois en clair | Segment isolé, mutual authentication |
| Utilisateur vers modèle | Abus, vol du modèle | Gateway (passerelle) d'API, authentication, rate limiting (limitation de débit) |
| Modèle vers internet et outils | Fuite de données, ordres cachés | Liste de destinations permises, proxy, logs |
| Inference at the edge | Appareil volé, lien instable | mTLS, modèle chiffré, mise à jour signée |
- **Micro-segmentation et zero trust** : séparer expérimentation, entraînement et production.
- **NDR** (network detection and response) : repère un volume, une destination ou un rythme inhabituel, même dans un flux chiffré.
- **Agent-to-agent communication** (agents qui se parlent) : authentifier chaque agent, protéger l'integrity des messages, refuser par défaut.
! Surveille surtout le trafic **sortant** d'un assistant : c'est par là que part la donnée.
= Un système d'IA est d'abord un système : segmentation, encryption (chiffrement), contrôle de sortie.
` });
DATA.plus["4.1g"] = { i: `
Un cluster d'entraînement ressemble à une usine : des dizaines de serveurs s'échangent sans arrêt de gros volumes, souvent sur un réseau à part, conçu pour la vitesse. La sécurité y est parfois oubliée parce qu'elle ralentit.
Le scénario classique : une interface de test exposée, sans mot de passe. L'attaquant y entre, le réseau est plat, et il arrive en deux sauts sur les données d'entraînement. L'architecte remet des murs entre les ateliers.
`, x: `
- « Isolate the AI training environment » → micro-segmentation.
- « Detect unusual traffic without decrypting it » → NDR, analyse des flux.
- « The AI assistant can reach any web site » → filtrer la sortie.
- « A model runs on thousands of cameras » → secure boot, encrypted model, mTLS.
` };

placer(5, "5.5", { id: "5.5b", o: ["5.5", "5.2"], t: "IA : l'identité des agents", en: "Identity for AI agents", min: 7, c: `
## Gérer une identité non humaine
| Étape | Pour un agent |
| Enregistrer | Un owner (propriétaire) humain, un but, une liste d'outils |
| Authentifier | Identité de charge de travail, certificat, token (jeton) court. Pas de clé dans le code |
| Autoriser | Least privilege (moindre privilège), par outil et par donnée |
| Déléguer | Token **au nom de** l'utilisateur, limité à la tâche (OAuth) |
| Tracer | Qui a demandé, quel agent, quel outil, quel résultat |
| Retirer | Révocation immédiate, revue périodique, date de fin |
- **Excessive agency** : un agent qui peut lire **et** envoyer **et** supprimer. On retire l'outil, pas seulement la consigne.
- **Confused deputy** : l'agent a plus de droits que celui qui lui parle, et agit pour lui. Parade : vérifier les droits de **l'utilisateur**, pas seulement ceux de l'agent.
- **Privilege escalation** : des agents se passent une tâche en gardant des droits hérités.
- **Just-in-time** et validation humaine pour les actions sensibles.
## L'IA au service de l'identité
- **Behavioral biometrics** : frappe, souris, démarche. Une authentication continue et discrète.
- **Adaptive authentication** : le contexte décide s'il faut une preuve de plus (step-up authentication).
- **Access review (revue des accès) assistée** : l'IA signale les droits anormaux, le métier (business) décide.
## L'IA contre l'identité
Avec les **deepfakes** de voix et de visage, un appel vidéo ne prouve plus l'identité. Rappel sur un numéro connu, double validation, **liveness detection** pour la vérification à distance, FIDO2 pour la connexion.
! Donner à l'agent le compte de l'utilisateur est la réponse piège : c'est simple, et ça détruit le least privilege et la traçabilité.
= Un agent = une identité, un owner, un but, une date de fin.
` });
DATA.plus["5.5b"] = { i: `
Un agent lit tes mails, réserve une salle, ouvre un ticket. Sous quel nom ? Si c'est **le tien**, les journaux diront que tu as tout fait, et l'agent a tous tes droits. Si c'est un compte partagé, personne ne sait qui a agi. La bonne réponse : l'agent a **sa propre identité**, et agit **pour ton compte** avec une part de tes droits, pour une durée courte.
C'est la suite logique des comptes de service. Une différence : un compte de service fait toujours la même chose, un agent **choisit**. On encadre donc aussi ce qu'il a le droit de décider seul.
`, x: `
- « Five agents share one API key » → une identité par agent, jetons courts.
- « The agent deleted production data » → retirer le droit de supprimer, exiger une validation.
- « The CEO's voice orders an urgent transfer » → vérifier par un second canal.
- « Typing rhythm » → behavioral biometrics.
- « A low-privilege user gets restricted data through the assistant » → confused deputy.
` };

placer(6, "6.2c", { id: "6.2d", o: ["6.2"], t: "IA : tester un système d'IA", en: "Testing AI systems", min: 6, c: `
## Ce qu'on teste
| Question | Test |
| Peut-on le détourner ? | AI red teaming : injections, jailbreaks, abus d'outils |
| Résiste-t-il à une entrée piégée ? | Robustness, evasion testing |
| Laisse-t-il fuir ? | Extraction, inversion, membership inference |
| Est-il juste ? | Exactitude et biais, par groupe |
| Reste-t-il bon ? | Suivi du drift après la mise en service |
- **AI red teaming** : on cherche à faire mal agir le **système entier**, pas seulement le modèle. Même préparation qu'un pentest : périmètre, autorisation, arrêt d'urgence.
- **MITRE ATLAS** : le pendant d'ATT&CK pour les attaques sur l'IA.
- **Output review** (auditer les sorties) : des échantillons relus par des humains, des cas difficiles rejoués à chaque version.
- **Regression testing** (non-régression) : changer de modèle ou de consigne est un changement. On rejoue tous les tests.
## L'IA pour tester
- Des outils trouvent et relient des failles (flaws) plus vite. Les attaquants aussi : le délai de correction devient critique.
- Priorisation : gravité (severity), exposition, exploitation connue, valeur de l'asset (actif).
- L'humain valide : un outil peut **inventer** une faille, ou en rater une.
! Un bon score sur un test public ne prouve rien sur **ton** usage, avec **tes** données et **tes** outils.
= On teste le système complet : modèle, consignes, données, outils, droits.
` });
DATA.plus["6.2d"] = { i: `
Tester un logiciel classique, c'est vérifier : 2 + 2 = 4, toujours. Tester un modèle, c'est **mesurer** : sur 1 000 essais, combien de fois se trompe-t-il, et de quelle façon ? La même question peut donner deux réponses.
On remplace donc « ça passe ou ça ne passe pas » par des seuils, des séries d'essais et une surveillance qui continue après la mise en service.
`, x: `
- « How to evaluate a chatbot before release? » → **red teaming** du système complet.
- « The vendor updated the model » → rejouer les tests.
- « Same prompt, different answers » → mesurer sur une série, fixer un **threshold** (seuil).
- « The AI scanner reports a flaw » → vérifier avant de corriger.
- « Knowledge base of techniques against AI » → MITRE ATLAS.
` };

placer(7, "7.7", { id: "7.7b", o: ["7.7", "7.2", "7.6"], t: "IA : opérations et incidents", en: "AI in security operations", min: 7, c: `
## Défendre avec l'IA
| Usage | Gain | Garde-fou |
| Corréler les alertes | Moins de fatigue | Garder l'accès aux données brutes |
| Résumer un incident | Analyste plus rapide | Vérifier les faits cités |
| SOAR avec IA | Réponse en secondes | Actions réversibles seules, le reste validé |
| UEBA, NDR | Voit l'inconnu | Période d'apprentissage, réglage |
## Surveiller l'IA elle-même
- **Model drift** : le monde change, le modèle non. La qualité baisse en silence. On suit des indicateurs et on réentraîne.
- Signaux d'attaque : rafale de requêtes, coût qui explose, outil appelé hors habitude, réponse qui cite les consignes cachées.
- À journaliser : version du modèle, consigne, outils, décision.
## Répondre à un incident d'IA
| Étape | Exemple |
| Detection | L'assistant a envoyé un fichier à une adresse inconnue |
| Mitigation | Couper ses outils, révoquer ses tokens (jetons) |
| Reporting | Direction (senior management), juridique, personnes concernées si données personnelles |
| Recovery | Revenir à une version saine du modèle, de l'index et de la mémoire |
| Remediation | Réduire les droits, nettoyer la source empoisonnée |
| Lessons learned | Ajouter l'attaque aux tests |
- **Kill switch** : un arrêt connu, testé, qui ne dépend pas de l'agent.
- **Degraded mode** (mode dégradé) : que fait-on si le vendor (fournisseur) d'IA est en panne ? C'est de la business continuity (continuité d'activité).
## L'attaquant aussi a l'IA
Phishing ciblé en masse, deepfakes, recherche de failles (flaws) automatisée. Réponses : MFA résistant au phishing, double validation des paiements, patches (correctifs) plus rapides, segmentation.
! Laisser l'IA **couper** seule un système critique peut faire plus de dégâts que l'attaque.
= Automatique quand c'est réversible, humain quand ça ne l'est pas.
` });
DATA.plus["7.7b"] = { i: `
Dans un SOC, l'IA a le rôle d'un stagiaire très rapide. Il lit 10 000 alertes en une minute, les regroupe, propose une histoire. Et il se trompe parfois avec beaucoup d'assurance. On lui confie le tri et la préparation. On garde la décision grave.
En face, l'attaquant a le même stagiaire. Ses mails n'ont plus de fautes, sa voix imite celle d'un directeur, et il exploite une faille publiée de plus en plus vite. Tes défenses doivent être plus **rapides**, pas seulement plus nombreuses.
`, x: `
- « The accuracy of the model falls slowly over months » → **model drift** : monitor, retrain (réentraîner).
- « The AI assistant leaked data, what NEXT? » → contenir : révoquer ses accès.
- « Reduce alert fatigue » → correlation, prioritization, tuning.
- « The AI recommends shutting down the payment server » → validation humaine.
- « Video call from the director, unusual request » → **verify through a second channel** (rappeler sur un numéro connu).
` };

placer(8, "8.2b", { id: "8.2c", o: ["8.2", "8.5"], t: "IA : développer avec, et sans se piéger", en: "Developing with AI", min: 7, c: `
## Risques du code généré
| Risque | Parade |
| Faille classique recopiée | SAST, DAST, revue humaine obligatoire |
| Hallucinated package : library (bibliothèque de code) inventée, qu'un attaquant publie ensuite | Dépôt interne approuvé, SCA, versions figées |
| Secret ou code confidentiel envoyé au service | Outil approuvé, secret scanning (détection de secrets), contrat |
| Licence ou origine floue | Policy (politique) claire, analyse des licences |
| Agent de code avec trop de droits | Sandbox (bac à sable), pas d'accès à la production, validation avant fusion |
| Ordre caché dans un dépôt ou un ticket | Traiter tout contenu lu comme non fiable |
## La chaîne d'un produit d'IA
- **Model supply chain** : modèle, données, libraries, pilotes. Un **AI-BOM** liste tout, comme le SBOM.
- Certains formats de modèle peuvent exécuter du code au chargement. Préférer un format sans code, vérifier la signature.
- **Model hijacking** : remplacer le modèle par un autre dans le registre. Registre protégé, empreinte vérifiée au déploiement.
- Dans le **CI/CD** : tests d'injection, de biais et de qualité, avec un threshold (seuil) qui bloque la livraison.
## Appeler un modèle depuis une application
- La réponse est de l'**untrusted data** (donnée non fiable) : vérifier le format, encoder, ne jamais l'exécuter directement.
- Limiter débit, longueur et coût.
- Les consignes cachées ne protègent rien : les contrôles sont dans le code.
- L'autorisation se vérifie côté serveur, pour l'utilisateur, à chaque outil.
! « The AI wrote it » n'enlève rien à la responsabilité : l'organisation qui livre le code en répond.
= Le code généré est du code tiers : même revue, mêmes tests, même inventaire.
` });
DATA.plus["8.2c"] = { i: `
Un assistant de code écrit comme un développeur pressé qui a lu tout internet, **y compris le mauvais code**. C'est souvent correct, parfois vulnérable, toujours sûr de soi. La règle ne change pas : un code dont personne ne connaît bien l'origine passe par la revue, les tests et la branche protégée, comme celui d'un nouveau collègue.
Le vrai changement, c'est le volume. On produit plus de code qu'on ne peut en relire. D'où des contrôles automatiques plus stricts, et des limites claires : quels projets, quelles données, quels outils.
`, x: `
- « Developers paste source code into a public assistant » → politique, outil approuvé, DLP.
- « The suggested library does not exist » → hallucination, et risque de paquet piégé.
- « The model's answer is run as a shell command » → improper output handling.
- « First control for AI-generated code » → **code review and testing**, comme tout code.
- « Track the components of an AI system » → AI-BOM.
` };

// Ce que le guide de l'ISC2 cite pour chaque domaine, avec nos intitulés. [domaine, points, leçon]
DATA.dossierIA = {
  date: "1er septembre 2026",
  source: "https://www.isc2.org/insights/2026/04/isc2-publishes-exam-guidance-ai",
  d: [
    [1, "1.9b", ["Modèles et LLM dans la gestion du risque", "Éthique et biais", "Décisions automatisées et droit", "Fournisseurs d'IA et origine des données"]],
    [2, "2.4c", ["Classer données d'entraînement, modèles et poids", "Empoisonnement", "Vie privée : confidentialité différentielle, masquage", "Cycle de vie, de la collecte à la destruction"]],
    [3, "3.5c", ["Enclaves pour le calcul", "Prompt injection et attaques adverses", "Responsabilité partagée dans le cloud", "IA explicable"]],
    [4, "4.1g", ["Transfert des données et des nœuds de calcul", "Micro-segmentation et zero trust", "Détection réseau assistée par l'IA", "Inférence en périphérie"]],
    [5, "5.5b", ["Identité des agents et comptes de service", "Moindre privilège, élévation de droits", "Biométrie comportementale, authentification adaptative"]],
    [6, "6.2d", ["Red teaming", "Évasion et extraction", "Audit des réponses", "Recherche de failles assistée par l'IA"]],
    [7, "7.7b", ["IA dans le SOAR, fatigue d'alerte", "Dérive du modèle", "Répondre à une attaque sur l'IA"]],
    [8, "8.2c", ["Code généré, bibliothèques inventées", "Tests de l'IA dans le CI/CD", "Chaîne d'approvisionnement des modèles", "Détournement de modèle"]]
  ]
};
}
