Object.assign(DATA.plus, {
"7.1": { i: `
Une preuve (evidence) numérique a un défaut : elle est facile à modifier et difficile à montrer. Toute la méthode sert à pouvoir dire au juge : « voici exactement ce qui était sur ce disque, et personne n'y a touché depuis ».
Suis le geste. Tu arrives devant un PC allumé. Tu photographies l'écran et les branchements. Tu captures la **mémoire**, parce qu'elle disparaîtra. Tu débranches le réseau. Tu copies le disque **bit à bit**, avec un bloqueur d'écriture. Tu calcules l'empreinte de l'original et de la copie : elles sont identiques. Tu ranges l'original sous scellé et tu travailles sur la copie. À chaque main qui touche l'objet, une ligne : qui, quand, pourquoi.
Oublie une ligne, et l'avocat adverse demandera : « entre mardi et jeudi, qui avait le disque ? ». Sans réponse, la preuve tombe.
Les cas modernes ajoutent des difficultés. Un téléphone peut être effacé à distance : on l'isole. Un cloud ne te donne pas ses disques : tout dépend du **contrat**. Un disque chiffré éteint devient illisible : raison de plus pour capturer la mémoire avant.
`, x: `
- « Computer is on » → **capture memory first**. « Computer is off » → **leave it off**.
- « Prove integrity of the copy » → hash.
- « Evidence admissible » → relevant, material, competent.
- « Log files as evidence » → recevables s'ils sont produits dans l'activité **normale** (business records exception).
- « Investigator works on the original » → **mistake** : on travaille sur la copie.
- « First responder is not trained » → ne rien toucher, **secure the scene**, appeler un expert.
- « Encourage someone to commit a crime » → entrapment.
- Rapport : des faits, la méthode, les limites. Pas d'opinion sur la culpabilité.
` },
"7.2": { i: `
Surveiller, c'est chercher un comportement bizarre dans une foule. Deux méthodes. La première a des **photos** de voleurs connus : c'est la signature. Très sûre d'elle, mais aveugle au voleur sans dossier. La seconde connaît les **habitudes** du quartier : c'est l'anomalie. Elle voit l'inconnu, mais aussi le facteur remplaçant.
Un SOC mûr combine les deux, et passe surtout du temps à faire du **tuning** (régler les alertes). Un système qui sonne 5 000 fois par jour ne protège personne : à la 200e fausse alerte, l'analyste ne lit plus.
Place les sigles sur une chaîne. Les équipements produisent des logs. Le **SIEM** les rassemble et fait des liens. L'**UEBA** remarque que la comptable télécharge 40 Go la nuit. L'**EDR** voit le processus suspect sur son poste. Le **XDR** relie le mail, le poste et le cloud. Le **SOAR** isole le poste sans attendre qu'un humain se réveille.
Pense aussi à ce qui **sort**. Beaucoup d'attaques passent la porte d'entrée sans bruit et se trahissent à la sortie : gros volumes, destinations rares, requêtes DNS étranges.
`, x: `
- « Automate the response » → SOAR. « Correlate logs » → SIEM. « Behavior of users » → UEBA. « Endpoint » → EDR.
- « Unknown attack » → **anomaly-based / behavior-based** detection.
- « Encrypted traffic is invisible to the network sensor » → HIDS, EDR ou inspection TLS.
- « Alert fatigue » → tuning et prioritization.
- « Proactive search » → threat hunting.
- « Share threat data between organizations » → STIX / TAXII, ISAC.
- « IPS blocks legitimate traffic » → passer en détection, régler, réactiver.
- Continuous monitoring : définir la stratégie, établir les mesures, collecter, analyser, répondre, ajuster.
` },
"7.3": { i: `
Deux questions, deux processus. « **Dans quel état** doit être ce serveur ? » : configuration management. « **Comment** a-t-on le droit de le modifier ? » : change management (gestion des changements).
La baseline est la photo de référence. Sans elle, on ne peut pas dire qu'un réglage a bougé, ni reconstruire à l'identique après un incident. Avec l'infrastructure as code, cette photo devient un fichier : versionné, relu, déployé en minutes.
Le changement, lui, n'est pas de la bureaucratie. C'est une liste de questions qu'on regrette toujours de ne pas s'être posées. Qui est touché ? Qu'est-ce qui dépend de ça ? Quelle conséquence sur la **sécurité** ? Et si ça rate, comment on revient ?
L'examen aime le cas suivant : un ingénieur compétent corrige un problème réel, tard le soir, sans prévenir. Tout le monde le remercie. Il a pourtant tort. La prochaine fois, son changement ouvrira une brèche, et personne ne saura pourquoi.
`, x: `
- « Unauthorized change caused an outage » → renforcer le change management.
- « What reviews changes? » → CAB (change advisory board).
- « Emergency » → **emergency change** : approuvé vite, documenté après.
- « A change made security worse » → la **security impact analysis** a manqué.
- « Rebuild a server exactly » → baseline / image de référence.
- « Settings slowly differ from the standard » → configuration drift.
- Après le changement : vérifier, mettre à jour la documentation, la CMDB **et** les plans de reprise.
` },
"7.4": { i: `
Ces principes reviennent dans tous les domaines, mais ici ils deviennent **quotidiens**. Il ne suffit pas d'écrire « least privilege (moindre privilège) » dans une policy (politique). Il faut qu'un administrateur se connecte le matin avec un compte ordinaire, demande une élévation pour une tâche, l'obtienne pour une heure, et que l'action soit enregistrée.
Les supports méritent la même attention. Une bande de backup (sauvegarde) contient **toute l'entreprise** dans une boîte qui tient dans une poche. Elle s'use, elle craint la chaleur, elle se perd dans un taxi. On la chiffre, on l'inventorie, on compte ses cycles, on la détruit avec un témoin (witness).
Pour les appareils personnels, le vrai sujet n'est pas technique. C'est : que se passe-t-il quand la personne **part** ? Si l'entreprise peut effacer tout le téléphone, elle effacera un jour des photos de famille. D'où le container séparé et la policy signée **avant**.
`, x: `
- « One person can do everything » → separation of duties.
- « Protect admin accounts » → PAM, MFA, postes dédiés.
- « Expected life of a non-repairable item » → MTTF.
- « Provider missed the agreed level » → SLA et ses pénalités.
- « Lost personal phone with company email » → effacement sélectif du container.
- « Tapes sent to a storage company » → encryption, registre, transporteur vérifié.
- « Two people required to access the vault » → two-person control.
` },
"7.6": { i: `
En pleine crise, on ne réfléchit pas, on exécute ce qu'on a répété. C'est pour ça que l'ordre des étapes est autant demandé.
Pense à un hôpital. Le patient arrive : on **constate** (detection). On appelle l'équipe et on évalue (response). On arrête l'hémorragie (mitigation). On prévient la famille et le chef de service (reporting). On soigne et il remarche (recovery). On traite la **cause**, l'hypertension qui a tout provoqué (remediation). Puis on se réunit pour faire mieux la prochaine fois (lessons learned).
Le tableau que tout le monde confond : la **mitigation** arrête le mal **maintenant**. La **remediation** empêche qu'il **revienne**. Isoler le poste, c'est de la mitigation. Corriger la configuration qui a permis l'infection sur tous les postes, c'est de la remediation.
La phase qu'on oublie est celle d'avant : la **preparation** (préparation). Équipe nommée, numéros à jour, contrats avec des experts, backups (sauvegardes) testés, exercice fait. Une entreprise qui découvre son plan pendant l'attaque n'a pas de plan.
`, x: `
- « What should be done FIRST? » → **confirm the incident**. « NEXT, after confirming? » → **contain it**.
- « Restore from backup » avant d'avoir contenu → faux.
- « Fix the root cause » → remediation.
- « Who decides to notify customers? » → **senior management with legal**.
- « Team uses compromised email » → **out-of-band communication** (un autre canal).
- « Blame the employee » → jamais.
- « Incident reveals that logs were missing » → lessons learned, puis action suivie.
- Les thresholds (seuils) de gravité (severity) sont définis **avant** : qui prévenir, dans quel délai.
` },
"7.7": { i: `
Un outil de protection a deux limites : ce qu'il ne connaît pas et ce qu'il bloque à tort. La **deny list** ne connaît que le mal passé. L'**allow list** ne connaît que le bien autorisé. La seconde est bien plus forte, mais elle demande de savoir exactement ce que chaque poste doit exécuter. Parfait pour une caisse, un automate ou une borne, pénible pour un développeur.
Le **honeypot** est l'un des rares outils presque sans false positives : personne n'a de raison d'y aller, donc toute visite est suspecte. Il faut l'isoler, sinon il devient un tremplin.
Sur les malwares, ne récite pas des définitions, regarde **comment ça se propage et comment ça se cache**. Le ver marche seul. Le virus a besoin que tu ouvres. Le Trojan horse (cheval de Troie) a besoin que tu le veuilles. Le rootkit ment au système lui-même : quand tu demandes « y a-t-il un intrus ? », c'est lui qui répond non. D'où la réinstallation.
Et l'IA ? Elle trie vite et repère des motifs invisibles. Mais un attaquant qui sait comment elle apprend peut l'habituer lentement à son comportement.
`, x: `
- « Kiosk », « point of sale » → allow listing.
- « Suspicious attachment » → sandbox.
- « Spreads without user action » → worm. « Triggers on a date » → logic bomb. « Hides from the OS » → rootkit.
- « Lives only in memory » → fileless : EDR et monitoring (surveillance) de PowerShell.
- « Outsourced SOC missed the attack » → tu restes accountable.
- « Break the kill chain as early as possible » → delivery, avant exploitation.
- Un NGFW ne remplace ni le WAF ni l'EDR : chacun voit autre chose.
` },
"7.8": { i: `
Tu ne corrigeras jamais tout. L'enjeu est de corriger **ce qui compte, avant l'attaquant**.
Chaque faille (flaw) se classe en quatre questions. Est-ce qu'elle me concerne ? Est-elle atteignable depuis l'extérieur ? Qu'y a-t-il derrière ? Est-elle exploitée aujourd'hui ? Une faille « critique » sur un serveur coupé du réseau attendra. Une faille « moyenne » exploitée en masse sur ton VPN n'attend pas ce soir.
Installer un patch (correctif) sans test a déjà arrêté des entreprises entières plus sûrement qu'un pirate. Ne pas l'installer aussi. Le compromis : un groupe pilote, puis des vagues, avec un rollback (retour arrière) prêt. En urgence, on raccourcit chaque étape, on n'en supprime aucune.
Quand le patch n'existe pas, tu n'es pas sans défense : règle de WAF ou d'IPS (**virtual patching**), fonction désactivée, accès restreint, monitoring (surveillance) renforcé.
`, x: `
- « Patch released, what NEXT? » → évaluer si on est concerné, puis tester.
- « Patch installed on all servers, what NEXT? » → vérifier.
- « Patch broke an application » → rollback, compensating control, analyse.
- « No patch available » → compensating control.
- « Legacy system cannot be patched » → isoler, accepter par écrit, planifier.
- « Prioritize 500 vulnerabilities » → risque, pas CVSS seul.
- Un scan sans suite donne une fausse impression de sécurité.
` },
"7.10": { i: `
Tout part de deux chiffres donnés par le métier (business). « Combien de travail je peux perdre ? » : c'est le **RPO**, il choisit le backup (sauvegarde). « Combien de temps je peux attendre ? » : c'est le **RTO**, il choisit le site. Plus ces chiffres sont petits, plus la facture monte.
Une banque en ligne : RPO de quelques secondes, donc réplication en temps réel. RTO de quelques minutes, donc site miroir. Un service d'archives : RPO d'un jour, RTO d'une semaine, donc bandes et site froid.
Pour les backups, retiens l'effort. Le **full** copie tout : long à faire, simple à restaurer. L'**incremental** ne prend que les nouveautés du jour : très court, mais le jour du drame il faut rejouer **chaque** jour. Le **differential** grossit jusqu'au prochain full, mais deux jeux suffisent.
Le ransomware a changé la règle du jeu. L'attaquant cherche les backups **avant** de chiffrer. Une copie accessible depuis le réseau n'est plus un backup. Il en faut une offline (hors ligne) ou immuable, et un essai de restauration récent.
Et le RAID ? Il protège d'une panne de disque. Il recopie aussi fidèlement ton erreur, ton virus et ton effacement.
`, x: `
- « RTO of one hour » → hot. « Several days acceptable » → warm. « Several weeks » → cold.
- « Fastest backup each night » → incremental. « Fastest restore with few sets » → differential (ou full).
- « Two disks can fail » → RAID 6.
- « Real-time copy » → mirroring. « Transaction logs » → journaling. « Batches » → vaulting.
- « Ransomware » → copie immuable ou offline.
- « Mutual aid agreement » → le moins fiable : capacité, distance, confidentiality, difficile à imposer.
- Le recovery site doit être assez loin pour ne pas subir **le même** disaster (sinistre).
- **Clustering** : fault tolerance (tolérance aux pannes). **QoS** : priorité quand la capacité manque.
` },
"7.11": { i: `
Le disaster recovery plan (plan de reprise) vit trois moments. **Avant** : on l'écrit, on forme, on teste. **Pendant** : on met les gens à l'abri, on déclare, on bascule, on communique. **Après** : on revient, on apprend.
Le retour est contre-intuitif, donc souvent demandé. Pour **partir** vers le recovery site (site de secours), on relance d'abord le plus critique. Pour **revenir** au site réparé, on commence par le moins critique. Pourquoi ? Parce que le bâtiment remis en état n'a pas encore fait ses preuves (evidence). On ne lui confie pas la salle de marché le premier matin.
Les tests montent en réalisme et en risque. Relire. En parler autour d'une table. Jouer la scène. Faire tourner les deux sites. Couper le vrai. On ne passe au suivant que quand le précédent est propre. Une coupure réelle ratée est un disaster (sinistre) que tu as provoqué.
La **communication** fait partie du plan. Employés, clients, vendors (fournisseurs), régulateurs, presse. Un porte-parole, des messages préparés, un moyen de joindre tout le monde **sans** le système en panne.
`, x: `
- « Which test has the least impact? » → read-through. « Most realistic? » → full interruption.
- « Test without stopping production, with real processing » → parallel.
- « Who can declare a disaster? » → la personne désignée dans le plan.
- « Move back first » → **the least critical functions**.
- « Plan was written three years ago » → **review at least once a year** et après chaque changement.
- « Staff do not know their role » → **training and exercises**.
- « The plan is stored only on the file server » → copies offsite et offline (hors ligne).
- **BC exercise** : implique les métiers (business), pas seulement l'IT.
` },
"7.14": { i: `
Ici, l'asset (actif) le plus précieux n'est ni le serveur ni la donnée : ce sont **les gens**. Dès qu'une question met une personne en danger, tu as déjà ta réponse.
Pour les locaux, la logique est la même que pour le réseau : plusieurs couches, et chacune gagne du temps. Une clôture de 2,40 m avec barbelés n'arrête pas quelqu'un de décidé. Elle le **retarde** assez pour que la caméra le voie et que le garde arrive. Un contrôle sans réaction derrière ne vaut rien.
Le garde est le seul contrôle qui **juge**. Il voit que ce livreur n'a pas l'air d'un livreur. Mais il coûte cher, se fatigue et se fait attendrir.
Hors des murs, d'autres risques. En voyage : ordinateur fouillé à la frontière, Wi-Fi d'hôtel, vol. Sous la contrainte : quelqu'un force ton collègue à ouvrir. Le **duress code** (code de contrainte) ouvre la porte **et** appelle la police.
`, x: `
- « Exercise judgment » → **security guard** (garde).
- « Vehicle attack » → bollards.
- « Follow an employee without consent » → tailgating. « With consent » → piggybacking.
- « Forced to open » → duress code.
- « Executive travels abroad » → appareil propre, données minimum, VPN, vérification au retour.
- « Emergency exit » → s'ouvre vers l'extérieur, fail safe, avec alarme.
- « Most common physical control » → l'éclairage pour dissuader, les serrures pour bloquer.
- **Visitors** : visitor log (registre), badge visible, **escort** (accompagnement).
` },
"7.6b": { i: "", x: `
- Une question qui raconte une longue histoire te demande en général **une seule étape**. Repère où en est l'équipe, puis donne la suivante.
- « Backups are also encrypted » → la leçon est l'immuabilité, pas la fréquence.
- « Pay the ransom? » → décision du **senior management with legal**, jamais du technicien, et sans garantie.
- « Same attack returns two weeks later » → la remediation a manqué.
` }
});
DATA.cours[7].splice(DATA.cours[7].findIndex(l => l.id === "7.6") + 1, 0, { id: "7.6b", o: ["7.6"], t: "Cas complet : un ransomware, du premier signe au bilan", en: "Case study: ransomware incident", min: 9, c: `
Lis cette histoire deux fois. Elle relie les domaines 1, 2, 5, 6 et 7.
## Vendredi, 17 h 40. Detection
Le support reçoit trois appels : des fichiers ne s'ouvrent plus. L'EDR signale un processus inhabituel sur deux postes. L'analyste **vérifie** : oui, c'est de l'encryption (chiffrement) en cours. Ce n'est plus un événement, c'est un incident.
## 17 h 55. Response
Il active le plan. Le responsable d'incident prend la main. L'équipe passe sur une messagerie **séparée**, car celle de l'entreprise est peut-être lue.
## 18 h 05. Mitigation
On isole les postes **du réseau, sans les éteindre**. On coupe les partages de fichiers et on désactive le compte utilisé par l'attaquant. On capture la mémoire de deux machines.
! Le directeur commercial veut qu'on restaure tout de suite. Non : tant que l'intrus est là, on lui redonnerait des fichiers à chiffrer.
## 19 h 30. Reporting
La direction (senior management) et le juridique (legal) sont informés. Des données personnelles ont-elles été copiées ? On ne sait pas encore. L'horloge des **72 heures** du GDPR part du moment où on en prend connaissance. L'assureur est prévenu, comme le contrat l'exige.
## Samedi. Recovery
Les backups (sauvegardes) en ligne sont chiffrés aussi. Heureusement, une copie **immuable** existe. On reconstruit les serveurs depuis des images saines, on restaure dans l'ordre du **BIA** : la paie, puis la facturation, puis le reste. On surveille de près.
## Semaine suivante. Remediation
La root cause (cause racine) : un compte de contractor (prestataire) sans MFA, avec des droits trop larges. On ajoute le MFA, on limite les accès tiers, on segmente les serveurs de fichiers, on change les passwords à privilèges.
## Deux semaines après. Lessons learned
Sans chercher de coupable. Ce qui a marché : l'EDR, la copie immuable. Ce qui a manqué : le MFA des tiers, un numéro d'astreinte à jour. Chaque action a un responsable et une date.
| Ce qui les a sauvés | Domaine |
| BIA et priorités claires | 1 |
| Copie immuable testée | 7 |
| Plan répété en exercice | 7 |
| Ce qui les a perdus | Domaine |
| Compte tiers sans MFA | 5 |
| Vendor (fournisseur) mal suivi | 1 |
| Réseau trop plat | 4 |
` });
