Object.assign(DATA.plus, {
"6.1": { i: `
Tu as mis en place des contrôles. Comment sais-tu qu'ils marchent ? Tout ce domaine répond à cette question, avec trois niveaux de réponse.
Le **test** regarde un point précis : « cette porte se verrouille-t-elle ? ». L'**assessment** (évaluation) regarde l'ensemble : « ce bâtiment est-il bien protégé, et que faut-il améliorer ? ». L'**audit** s'adresse à quelqu'un d'autre : « voici la preuve (evidence), selon une norme, établie par une personne qui n'a rien à y gagner ».
La différence tient donc au **destinataire** et à l'**independence** (indépendance). Tu évalues pour toi. Tu fais auditer pour convaincre un client, un régulateur ou un actionnaire.
Une stratégie de test se construit comme un planning d'entretien. On ne révise pas une ambulance et un vélo au même rythme. On regarde l'importance du système, son exposition, la vitesse à laquelle il change, et ce que la loi exige.
Un test mal préparé est un incident. On fixe le périmètre, les horaires, les personnes à prévenir, ce qui est interdit, et qui peut tout arrêter.
`, x: `
- « Results will be given to a regulator » → audit indépendant.
- « BEST way to know if a control works » → **test it**, pas lire sa documentation.
- « Before testing » → written authorization et rules of engagement.
- « Auditor finds a problem with a system he designed » → conflit d'intérêts : changer d'auditeur.
- Dans le cloud : vérifier au contrat ce que tu as le **droit** de tester.
- Valider la stratégie : couvre-t-elle les assets (actifs) critiques, les exigences (requirements) légales, les changements ?
` },
"6.2": { i: `
Le scan et le penetration test (test d'intrusion) répondent à deux questions différentes. Le scan : « quelles serrures sont d'un modèle connu pour être fragile ? ». Le pentest : « est-ce que j'arrive à entrer, et jusqu'où ? ».
Un scan peut lister 2 000 failles (flaws). Un pentest peut n'en utiliser que trois, sans gravité (severity) prises une par une, mais qui enchaînées mènent au contrôleur de domaine. C'est pour ça qu'on a besoin des deux.
L'erreur de gestion la plus répandue est de corriger dans l'ordre du CVSS. Le CVSS te dit à quel point la faille est grave **en général**. Il ignore si le serveur est exposé, s'il porte la paie ou un écran d'affichage, et si des attaquants l'exploitent en ce moment. Le risque, c'est le croisement des quatre.
Et une faille n'est pas « traitée » quand l'équipe dit « c'est fait ». Elle l'est quand un nouveau test le confirme.
`, x: `
- « Reduce false positives » → scan authentifié.
- « Most dangerous result » → false negative.
- « The tester has no information » → black box. « Defenders not told » → double-blind.
- « What must the report contain? » → méthode, constats (findings), preuves (evidence), risque, recommandations.
- « Test crashed a production server » → arrêter, prévenir le contact, suivre les rules of engagement (règles d'engagement).
- « Continuous validation of defenses » → breach and attack simulation.
- Un pentest réussi sans faille trouvée ne prouve pas la sécurité : il prouve que **ce** testeur, dans **ce** temps, n'a pas trouvé.
` },
"6.2b": { i: `
Le logiciel se teste comme une voiture. On lit les plans (**SAST**), on la conduit (**DAST**), on met des capteurs dedans pendant l'essai (**IAST**), on vérifie les pièces achetées (**SCA**) et on lui fait subir n'importe quoi (**fuzzing**).
Aucune méthode ne suffit. SAST voit une clé écrite en dur dans le code, mais pas une mauvaise configuration du serveur. DAST voit la mauvaise configuration, mais ne sait pas te dire quelle ligne corriger. Une bonne équipe les place à des moments différents : SAST et SCA à chaque commit, DAST sur la version de test, pentest avant une grande mise en production.
Le **positive test** vérifie que ça marche. Le **negative test** vérifie que ça résiste. Un formulaire d'âge accepte 35 : positif. Il refuse −4, « abc », 10 000 caractères et une balise script : négatif. Les attaquants ne font que du négatif.
La couverture te dit ce que tu as exécuté, pas ce que tu as **vérifié**. On peut atteindre 100 % sans un seul contrôle utile.
`, x: `
- « No source code available » → DAST ou black box.
- « Find a flaw early, before running » → SAST.
- « Random input » → fuzzing. « After a change » → regression.
- « Most formal code review » → Fagan.
- « Think like an attacker » → misuse / abuse case.
- « Scripted transactions check availability » → synthetic monitoring.
- « Third-party library with known flaws » → SCA.
- Données de test : fictives ou masquées, jamais la production telle quelle.
` },
"6.3": { i: `
Un programme de sécurité produit une montagne de chiffres, et la plupart ne servent à rien. « 12 millions d'attaques bloquées » ne dit pas si tu vas mieux qu'hier.
Une bonne mesure répond à une question qu'un dirigeant se pose. « Combien de temps met-on à fermer un accès après un départ ? » « Quelle part des systèmes critiques a été restaurée pour de vrai cette année ? » « En combien de temps corrige-t-on une faille (flaw) exploitée ? »
Distingue le **rétroviseur** et le **pare-brise**. Le KPI est le rétroviseur : ce qu'on a fait. Le KRI est le pare-brise : ce qui arrive. Le nombre de systèmes en end of support (fin de support) qui monte chaque mois, c'est un mur au loin.
Les logs obéissent à la même règle. Tout garder sans regarder ne sert qu'à payer du stockage. On choisit quoi collecter selon les questions auxquelles on voudra répondre, y compris un an après, devant un juge. Et on les met **hors de portée** de celui qu'ils surveillent.
`, x: `
- « Evidence that backups work » → restauration testée.
- « Attackers deleted the logs » → envoi en temps réel vers un système distinct.
- « Management wants to know if training works » → comportement, pas présence.
- « Too many events » → clipping level, filtrage, corrélation.
- « Privacy concern in logs » → minimiser, masquer, limiter l'accès, durée de conservation.
- **Management review** : la direction revoit le programme à intervalles fixes et décide. Une exigence (requirement) d'ISO 27001.
- **Account management** : créations, modifications et suppressions doivent correspondre à des demandes approuvées.
` },
"6.4": { i: `
Un rapport qui n'est pas lu n'a jamais existé. Le même constat (finding) s'écrit donc de deux façons. Pour l'équipe : « serveur X, library (bibliothèque de code) Y, version Z, voici la preuve (evidence) et la correction ». Pour la direction (senior management) : « une personne extérieure peut lire les dossiers clients ; correction en deux semaines, 10 000 € ; en attendant, on coupe l'accès public ».
Que faire quand on ne peut pas corriger ? C'est fréquent et légitime. Mais ça s'appelle une **exception**, et une exception a cinq champs : le risque, la raison, le compensating control (mesure compensatoire), l'owner (propriétaire) qui signe, la date de fin. Sans date, ce n'est plus une exception, c'est la nouvelle règle.
Pour la **disclosure** (divulgation), imagine que tu découvres que toutes les serrures d'une marque s'ouvrent avec un trombone. Le publier ce soir arme les cambrioleurs. Te taire laisse les gens en danger. Tu préviens le fabricant, tu lui donnes un délai, puis tu publies.
`, x: `
- « Who accepts the risk? » → risk owner, côté métier.
- « What is the next step after remediation? » → retester.
- « Unfixed finding » → exception documentée et limitée.
- « Vendor does not answer the researcher » → relancer, passer par un coordinateur (CERT), publier après un délai raisonnable.
- « Report for executives » → business risk, tendance, décision attendue.
- Un false positive se documente aussi, pour ne pas le réexaminer chaque mois.
` },
"6.5": { i: `
Tu ne peux pas visiter le datacenter de chaque vendor (fournisseur), et lui ne peut pas recevoir 4 000 clients. Le rapport **SOC** résout le problème : un auditeur indépendant passe une fois, et tout le monde lit le résultat.
Trois questions permettent de choisir. **Quel sujet ?** Les comptes financiers : SOC 1. La sécurité : SOC 2 ou 3. **Quel niveau de détail ?** Détaillé, sous NDA (accord de confidentialité) : SOC 2. Une page publique : SOC 3. **Une photo ou un film ?** Type I : le jour J, les contrôles existaient. Type II : pendant 6 à 12 mois, ils ont fonctionné.
Lire un SOC 2, c'est aller droit à quatre endroits. Le **scope** (périmètre) : est-ce bien le service que j'achète ? La **period** (période) : est-ce récent ? Les **exceptions** : qu'est-ce qui n'a pas marché ? Et les **CUEC** : qu'est-ce que moi, client, je dois faire pour que tout ça tienne ?
`, x: `
- « Assurance over time » → Type II.
- « Report to publish on the website » → SOC 3.
- « Affects the customer's financial statements » → SOC 1.
- « Bridge letter » : courrier du vendor qui couvre l'intervalle entre la fin du rapport et aujourd'hui.
- « The first step of an audit » → les objectifs.
- « Internal audit reports to the CIO » → problème d'indépendance.
- ISO 27001 certifie un **management system** (système de management). SOC 2 atteste de **controls** (contrôles). L'un ne remplace pas l'autre.
` },
"6.2c": { i: "", x: `
- « Verify that systems match the approved configuration » → compliance check.
- « Which should be reviewed most often? » → **privileged accounts** et systèmes exposés.
- « Log review finds nothing for months » → vérifier que la collecte marche toujours.
- « Test detection continuously without waiting for the annual pentest » → BAS.
` }
});
DATA.cours[6].splice(3, 0, { id: "6.2c", o: ["6.2"], t: "Revue de journaux, conformité, simulation d'attaque", en: "Log reviews, compliance checks and BAS", min: 6, c: `
## Log review (revue des logs)
Quatre questions : les événements utiles sont-ils **collectés** ? arrivent-ils **complets et à l'heure** ? quelqu'un les **regarde**-t-il ? sont-ils **protégés** ?
- Échecs et réussites de connexion, changements de droits, actions d'administration, accès aux données sensibles, flux refusés.
- Une revue humaine régulière complète l'automatique : elle trouve ce qu'aucune règle n'avait prévu.
## Compliance checks (contrôles de conformité)
On compare le réel à une référence : baseline interne, CIS Benchmarks, exigence (requirement) légale. Automatisé avec **SCAP**. L'écart (gap) se corrige ou devient une exception.
! Un contrôle de compliance vérifie qu'une règle est suivie. Il ne dit pas si la règle est bonne.
## Breach and attack simulation (BAS)
Un outil rejoue en continu des techniques connues (souvent selon MITRE ATT&CK) et vérifie ce qui est bloqué, détecté ou raté.
| | Scan | Pentest | BAS |
| Question | Quelles failles (flaws) ? | Jusqu'où va-t-on ? | Mes défenses réagissent-elles ? |
| Rythme | Hebdomadaire | Annuel ou après changement | Continu |
| Humain | Peu | Beaucoup | Peu |
## Interface testing (interfaces à tester)
**User interface** (UI), **API**, **network interface**, **physical interface**. Les défauts se cachent aux jonctions : ce qu'un module croit que l'autre a déjà vérifié.
= Une détection qu'on ne teste jamais finit toujours par ne plus marcher.
` });
