// Approfondissement des leçons. i = pour bien comprendre (affiché avant), x = comment ça tombe à l'examen (affiché après).
DATA.plus = DATA.plus || {};
Object.assign(DATA.plus, {
"1.1": { i: `
La sécurité n'existe que pour protéger trois choses au départ : que l'information reste secrète, qu'elle reste juste, et qu'elle reste disponible. L'ISC2 y ajoute l'authenticity et la nonrepudiation, parce qu'une donnée peut être secrète et intacte, mais **fausse d'origine**.
Prends une ordonnance médicale. Confidentiality : le voisin ne la lit pas. Integrity : personne n'a changé la dose. Availability (disponibilité) : l'infirmier l'a quand il en a besoin. Authenticity : elle vient bien du médecin. Nonrepudiation : le médecin ne peut pas dire « ce n'est pas moi ».
Ces objectifs s'opposent parfois. Chiffrer très fort et exiger trois validations protège le secret, mais ralentit l'accès. À l'hôpital, l'availability prime souvent. À la banque, l'integrity. Dans l'armée, la confidentiality. **C'est le métier (business) qui fixe la priorité, pas toi.**
Le code d'éthique suit la même logique. L'ordre des canons te dit quoi faire quand deux devoirs se contredisent : le public, la loi, ton client, puis la profession.
`, x: `
- « Quel objectif est atteint ? » : cherche le mécanisme. Hash → integrity. Encryption → confidentiality. Redundancy → availability. Signature → nonrepudiation.
- « Un collègue certifié triche à l'examen » : tu le signales. Le silence viole le canon 4.
- « Ton client te demande de cacher une faille (flaw) dangereuse » : canon 1 avant canon 3.
- Le code de ton entreprise s'ajoute à celui de l'ISC2. En cas de conflit sur un point grave, celui de l'ISC2 reste ton engagement personnel.
` },
"1.3": { i: `
Gouverner, c'est décider **qui décide**. Le board (conseil d'administration) fixe le cap et répond de tout. Le RSSI traduit cette direction en programme. Les équipes exécutent. Quand une entreprise se fait attaquer, la première question d'un juge n'est pas « quel firewall aviez-vous ? » mais « la direction savait-elle, et qu'a-t-elle fait ? ».
C'est tout l'intérêt du couple diligence et care. Imagine un propriétaire d'immeuble. Faire inspecter l'ascenseur, c'est la **due diligence** : il se renseigne. Le faire réparer quand le rapport signale un câble usé, c'est la **due care** : il agit. S'il a le rapport et ne fait rien, il est négligent, et c'est pire que de ne pas savoir.
Un RSSI qui veut du budget ne parle pas de ports et de CVE. Il dit : « ce risque peut arrêter la facturation trois jours, soit 900 000 €, et le réduire coûte 60 000 € ». L'alignement métier, c'est exactement ça.
Les réorganisations sont des moments dangereux. Une **acquisition** t'apporte des failles (flaws) inconnues : on évalue avant de connecter. Une **divestiture** (cession) fait partir des données et des gens : on inventorie, on sépare les accès, on récupère les licences, on vérifie ce qui sort.
`, x: `
- « Who is ultimately responsible? » → senior management. « Who is responsible for day-to-day? » → custodian ou administrateur.
- « The BEST way to gain management support » → parler risque et business objectives (objectifs métier).
- « Company A is selling a division » → **identify the data and access** concernés d'abord, revoir les contrats, puis séparer.
- Le **CISO** devrait dépendre d'un niveau assez haut pour être indépendant de l'IT. Rattaché au CIO (DSI), il y a un **conflict of interest** possible.
- **Governance committee** (comité de gouvernance) : direction, métiers, IT, juridique, RH. Il arbitre et priorise.
` },
"1.4": { i: `
Tu n'as pas à devenir juriste. L'examen te demande de **reconnaître la situation** et d'appeler la bonne personne.
Trois questions suffisent dans la plupart des cas. De quel droit parle-t-on ? Si l'État punit, c'est pénal. Si une entreprise réclame de l'argent à une autre, c'est civil. Si une agence contrôle un secteur, c'est réglementaire. Qu'est-ce qu'on protège ? Un nom, une invention, un texte ou un secret : chaque chose a son outil. Où sont les personnes concernées ? C'est leur localisation, et non celle du serveur, qui déclenche le GDPR.
Un exemple qui réunit tout : une PME française met ses fichiers clients dans un cloud américain et sauvegarde en Inde. Elle est controller, le cloud est processor, l'Inde est un transfert hors UE. Il lui faut un contrat de sous-traitance, une base légale de transfert, et la capacité de répondre aux droits d'accès et d'effacement. En cas de fuite (breach), le processor prévient le controller **sans délai injustifié**, et c'est le controller qui notifie l'autorité sous 72 heures.
La privacy (vie privée) n'est pas la sécurité. Tu peux avoir une base parfaitement chiffrée et illégale, parce que tu n'avais pas le droit de collecter ces données.
`, x: `
- « Privacy » dans les choix : pense finalité, minimisation, consentement, droits des personnes.
- Un logiciel copié sans licence : violation de copyright, et l'entreprise est responsable aussi.
- Le code source est protégé par **copyright** dès sa création. L'algorithme peut l'être par **secret** ou patent selon le pays.
- « New privacy law » → gap analysis avec le juridique (legal).
- Compliance (conformité) ≠ sécurité. Être conforme est un minimum, pas un objectif.
- **DPIA** (analyse d'impact privacy) : à faire **avant** un traitement à risque élevé.
` },
"1.5": { i: `
Au début d'une investigation (enquête), tu ne sais presque jamais où elle va finir. Un fichier supprimé peut être une erreur, un licenciement ou un procès pénal. D'où la règle : **on part au niveau d'exigence (requirement) le plus haut**, parce qu'on peut toujours relâcher, jamais remonter.
Exemple. Un comptable est soupçonné de détournement. Si tu fouilles son poste toi-même, tu modifies les dates des fichiers et la preuve (evidence) devient contestable. Si tu fais une copie bit à bit, avec un hash, un témoin (witness) et un registre, la même preuve servira aux RH, au tribunal civil et au juge pénal.
Autre décision clé : **appeler ou non la police**. Avant l'appel, l'entreprise contrôle le rythme et la discrétion. Après, les enquêteurs peuvent saisir les serveurs, et l'affaire peut devenir publique. C'est un choix de direction (senior management) avec le juridique (legal). Certaines infractions doivent pourtant être signalées, la loi ne laisse alors pas le choix.
`, x: `
- « The investigator is an employee » : pas besoin de mandat (warrant) pour fouiller un poste de l'entreprise, **si** la policy a prévenu les salariés qu'il n'y a pas d'attente de privacy (vie privée).
- Si l'enquêteur agit **pour le compte de la police**, il hérite des mêmes contraintes qu'elle.
- « Litigation is expected » → legal hold immédiat.
- eDiscovery : on ne détruit rien, on ne trie pas soi-même ce qui « compte ».
` },
"1.6": { i: `
Pense à une ville. La **policy** (politique) : « la circulation doit être sûre ». Le **standard** : « 50 km/h en agglomération ». La **baseline** : « tout véhicule a des freins et des feux qui marchent ». La **procedure** (procédure) : « comment passer le contrôle technique ». La **guideline** : « évitez de conduire fatigué ».
Seule la dernière est un conseil. Tout le reste oblige.
Pourquoi séparer ? Parce que chaque document vieillit à son rythme. La policy tient des années, car elle ne cite aucune technologie. Le standard change quand AES-128 ne suffit plus. La procédure change à chaque mise à jour d'outil. Si tout est dans un seul document, la direction (senior management) doit resigner à chaque nouvelle version de Windows.
Une policy qui n'est pas **communiquée, acceptée et appliquée** ne vaut rien devant un tribunal. Si tout le monde l'ignore depuis des années sans conséquence, l'employeur aura du mal à sanctionner le premier qu'il attrape.
`, x: `
- « Which document should be approved by senior management? » → policy.
- « Which one gives step-by-step instructions? » → procedure.
- « Minimum level of security for all servers » → baseline.
- « What should happen when a business unit cannot meet a standard? » → exception documentée, approuvée, limitée dans le temps.
- Une policy se revoit au moins une fois par an et après un changement majeur.
` },
"1.7": { i: `
Imagine une clinique dont le logiciel de rendez-vous tombe. Pendant une heure, on prend des notes sur papier. Après quatre heures, on annule des consultations. Après deux jours, les patients vont ailleurs. L'impact **grandit avec le temps**, et pas de façon régulière. Le BIA sert à trouver ce point de rupture pour chaque activité.
Le BIA interroge les **métiers** (business), pas l'IT. L'IT sait que le serveur B héberge la base C. Seul le métier sait que sans elle, on ne peut pas payer les salaires vendredi.
Ensuite les chiffres s'enchaînent. Le métier donne le MTD : 24 heures. Il faut 6 heures pour ressaisir et vérifier : c'est le WRT. L'IT a donc 18 heures au maximum : c'est le RTO. On accepte de perdre une demi-journée de saisies : le RPO est de 12 heures, donc un backup (sauvegarde) au moins toutes les 12 heures.
On calcule aussi en argent : perte de chiffre d'affaires, pénalités, heures supplémentaires. Et ce qui ne se chiffre pas bien : réputation, sécurité des personnes, obligations légales.
`, x: `
- « First step after getting management approval for BCP » → BIA (ou définition du périmètre si elle est proposée).
- RTO plus petit que le temps réel de restauration : on change la **stratégie**, pas le chiffre.
- « Which one is NOT part of the BIA? » : choisir l'outil de backup. Le BIA mesure, il n'achète pas.
- Dépendance externe : le plan de ton vendor doit tenir **ton** RTO, et tu dois l'avoir testé avec lui.
- Le MTD est fixé par le métier. Le RTO doit toujours être **inférieur** au MTD.
` },
"1.8": { i: `
La plupart des contrôles de personnel visent un seul problème : **une personne seule ne doit pas pouvoir faire beaucoup de mal sans que ça se voie**.
Suis une fraude classique. Paul crée un faux vendor (fournisseur), valide ses factures et rapproche les comptes. La **separation of duties** (séparation des tâches) l'empêche : il faudrait un complice. S'il en trouve un, c'est la **collusion**. La **job rotation** (rotation des postes) et les **mandatory vacations** (congés obligatoires) la font apparaître, parce qu'un remplaçant tombe sur des écritures bizarres.
Deux moments concentrent les accidents. La **mutation** : on ajoute les nouveaux droits et on oublie de retirer les anciens. Le **départ** : on coupe trop tard, ou on oublie l'accès cloud, le VPN du contractor (prestataire), le shared account de l'équipe.
Pour les contractors, la règle est simple : ce que tu exiges d'un salarié, tu l'exiges d'eux, et tu l'écris au contrat. Background check (vérification des antécédents), NDA, formation, fin d'accès à la date prévue.
`, x: `
- « Employee gives two weeks notice, friendly departure » : l'accès peut continuer, réduit et surveillé. « Terminated for cause » : coupure au moment de l'annonce.
- « The BEST control to detect embezzlement » → mandatory vacation ou job rotation.
- « Two people must turn their keys » → dual control. « Each person knows half of the combination » → split knowledge.
- Background check : avant l'embauche, proportionné au poste, dans le cadre légal local. Pas pour tout le monde au même niveau.
- L'entretien de départ sert surtout à **rappeler les obligations** (NDA) et à récupérer le matériel.
` },
"1.9": { i: `
Tout le reste de la CISSP est une façon de gérer le risque. Prends le temps ici.
Un risque a besoin de deux ingrédients : une **threat** (menace) et une **vulnerability** (vulnérabilité). Une rivière à côté d'un datacenter est une threat. Un sous-sol non étanche est une vulnerability. Sans la rivière, le sous-sol ne craint rien. Sans le défaut, la rivière non plus.
Ensuite on mesure. En **qualitative** (avis, niveaux), on dit « probable, impact fort ». C'est rapide et ça suffit pour classer. En **quantitative** (argent), on calcule : si une inondation coûte 80 000 € et arrive tous les dix ans, elle « coûte » 8 000 € par an. Dépenser 12 000 € par an pour l'éviter n'a pas de sens, sauf si des vies ou la loi sont en jeu.
Dans la vraie vie, on fait **les deux** : qualitative pour trier 200 risques, quantitative pour les 10 qui demandent un budget.
Après les mesures, il reste toujours quelque chose : le **residual risk** (risque résiduel). La question n'est jamais « est-ce qu'il reste du risque ? » mais « est-ce qu'il en reste moins que ce que la direction (senior management) accepte ? ».
## Suivre et progresser
- **Control assessment** : vérifier que les contrôles sont en place, marchent et donnent le résultat voulu, pour la sécurité **et** la privacy (vie privée).
- **Continuous monitoring** : le risque change. On surveille les contrôles, l'environnement et les menaces (threats), avec des indicateurs (KRI).
- **Reporting** : interne (direction, métiers) et externe (régulateur, clients, investisseurs), adapté au lecteur.
- **Risk maturity model** : ad hoc, preliminary, defined, integrated, optimized. On vise à progresser d'un niveau, pas à être parfait.
- **Assurance cyber** : elle transfère le coût, avec des exclusions et des exigences (requirements) minimales (MFA, backups = sauvegardes). Elle ne répare pas la réputation.
`, x: `
- Calcul : écris AV, EF, ARO avant tout. Le piège est de donner le SLE à la place de l'ALE.
- « Risk that remains after controls » → residual. « Risk before any control » → inherent (ou total).
- « Which control type is a policy? » → administrative, directive. « A fence? » → physical, preventive et deterrent. « A log review? » → detective.
- « The cost of the control exceeds the ALE » → on ne l'installe pas, sauf obligation.
- Le RMF du NIST : retiens que **Categorize** vient avant **Select**, et **Assess** avant **Authorize**.
- **Security control assessment** et **risk assessment** : le premier regarde les contrôles, le second regarde les menaces, les failles (flaws) et l'impact.
` },
"1.10": { i: `
Modéliser les menaces (threats), c'est poser quatre questions à une équipe devant un schéma : **qu'est-ce qu'on construit ? qu'est-ce qui peut mal tourner ? qu'est-ce qu'on fait ? est-ce qu'on a bien travaillé ?**
On dessine d'abord les flux de données : le client, l'appli, la base, le contractor (prestataire) de paiement. Puis on trace les **trust boundaries**, les endroits où la donnée passe d'une zone de confiance à une autre. C'est là que se trouvent presque toutes les attaques intéressantes.
Sur chaque flux, STRIDE sert de pense-bête. Entre le navigateur et l'appli : peut-on se faire passer pour un autre (S) ? modifier le montant (T) ? nier la commande (R) ? lire la carte (I) ? saturer le service (D) ? devenir admin (E) ?
Tu obtiens une longue liste. DREAD ou une matrice de risque la classe. Tu traites les premières, et tu recommences quand l'architecture change.
`, x: `
- STRIDE vient de Microsoft et vise les **applications**. PASTA vise le **business risk** (risque métier).
- « Which should be done after identifying threats? » → les classer, puis choisir les réponses.
- « Reduction analysis » : décomposer le système en éléments : **trust boundaries**, **data flow paths** (flux), **input points** (entrées), **privileged operations**, posture.
- Deux approches : **proactive** (conception) et **reactive** (après coup, ex. pentest). La première gagne.
- **Attack tree** : la racine est le but de l'attaquant. **MITRE ATT&CK** : ce que les vrais attaquants font.
` },
"1.11": { i: `
Ton niveau de sécurité est celui de ton vendor (fournisseur) le plus faible. Les attaques récentes les plus coûteuses sont passées par là : une mise à jour légitime piégée chez le vendor, un contractor (prestataire) de climatisation avec un accès réseau, une library (bibliothèque de code) open source utilisée partout.
Il faut distinguer trois choses. Le produit est-il **authentique** ? C'est la question de la contrefaçon et de l'implant : on achète par des canaux officiels, on vérifie les scellés, on s'appuie sur une root of trust (racine de confiance) matérielle. Le vendor est-il **solide** ? C'est l'évaluation : rapports, questionnaires, visite, santé financière. Et si ça tourne mal, qu'est-ce que le **contrat** me donne ? Right to audit (droit d'audit), délai de notification, pénalités, sortie.
Tous les vendors ne méritent pas le même effort. Celui qui livre les plantes vertes et celui qui héberge ta paie ne se traitent pas pareil : on **classe par criticité**, puis on dose.
Pense aussi au quatrième rang : le sous-traitant de ton sous-traitant. Le contrat doit imposer que tes exigences (requirements) **descendent** la chaîne.
`, x: `
- « BEST way to verify a provider's controls » → audit indépendant (SOC 2 Type II) ou right to audit. Le questionnaire rempli par le vendor est le plus faible.
- « When should security requirements be defined? » → avant la sélection, dans l'appel d'offres.
- « Counterfeit hardware » → **authorized suppliers** (acheter par les canaux officiels), inspection à la réception.
- « A vendor will not allow an audit » → demander un rapport tiers, évaluer le risque, prévoir la sortie. La direction (senior management) décide.
- SLA : si ce n'est pas mesurable, ce n'est pas un SLA.
` },
"1.12": { i: `
On ne « sensibilise » pas pour cocher une case. On veut qu'un comptable, un vendredi à 18 h, devant un faux mail du PDG, **s'arrête et appelle**. C'est un changement de réflexe, et ça se travaille comme un sport : souvent, court, concret.
La formation annuelle d'une heure échoue parce qu'on l'oublie en deux semaines. Ce qui marche : des simulations régulières, un retour immédiat et bienveillant, un bouton simple pour signaler, et des relais dans les équipes (security champions).
Sanctionner celui qui clique est contre-productif. Il cliquera quand même un jour, mais il ne le dira plus. Or un signalement en cinq minutes vaut mieux qu'un silence de trois jours.
Le contenu suit l'actualité. Aujourd'hui : deepfakes vocaux qui imitent un dirigeant, textes parfaits écrits par l'IA, données internes collées dans un assistant public, QR codes piégés, arnaques aux crypto-monnaies.
## Technologies émergentes à connaître
- **IA générative** : fuite de données (breach) dans les requêtes, réponses fausses, biais. Il faut une policy (politique) d'usage.
- **Blockchain** : registre distribué, difficile à modifier. L'integrity est forte, la confidentiality ne l'est pas. Attaque des 51 %.
- **Crypto-monnaie** : paiement des rançons, minage clandestin (cryptojacking).
`, x: `
- « Which metric shows effectiveness? » → comportement : signalements, baisse des incidents.
- Awareness = **quoi**. Training = **comment**. Education = **pourquoi**.
- « Developers keep introducing SQL injection » → training en codage sécurisé, pas awareness générale.
- Réviser le contenu au moins chaque année et après tout incident ou changement technologique.
- « New employee » → **training before access** : on le forme avant de lui donner ses accès.
` },
"1.4b": { i: "", x: `
- « What should be done FIRST after discovering a breach? » → activer le plan de réponse, puis confirmer l'étendue. La notification suit, avec le juridique.
- Script kiddie, hacktivist, organized crime, nation state : l'énoncé te donne la motivation. Adapte la menace, pas ton jugement.
- Une donnée chiffrée volée **sans la clé** (encrypted data, key not stolen) n'impose souvent pas de prévenir les personnes. L'autorité, elle, peut devoir l'être.
` }
});
DATA.cours[1].splice(3, 0, { id: "1.4b", o: ["1.4"], t: "Cybercriminalité et violations de données", en: "Cybercrimes and data breaches", min: 7, c: `
L'ordinateur peut être la **cible** (intrusion, denial of service = déni de service), l'**outil** (fraude, faux mails) ou un simple **témoin** (witness, il contient la preuve = evidence).
## Threat actors (qui attaque et pourquoi)
| Acteur | Motivation | Trait |
| Script kiddie | Se montrer | Outils tout faits |
| Insider | Argent, colère, erreur | Déjà à l'intérieur, connaît les lieux |
| Hacktivist | Cause | Cherche la visibilité |
| Organized crime | Argent | Ransomware, fraude au virement |
| Nation state / APT | Espionnage, sabotage | Patient, très financé |
| Competitor | Avantage | Espionnage industriel |
## Quand une fuite (breach) arrive
- **Detect and confirm** (détecter, confirmer) : est-ce un événement, un incident ou une vraie violation ?
- **Contain** (contenir) et préserver l'**evidence** (la preuve).
- **Assess** (mesurer) : quelles données, combien de personnes, dans quels pays ?
- **Notify** (notifier) : chaque pays et chaque secteur a son délai. GDPR (RGPD) : 72 h pour l'autorité, et les personnes si le risque est élevé. L'Union européenne discute d'un passage à 96 h, mais ce n'est pas adopté fin 2026 : à l'examen, c'est **72 h**. Les contrats (clients, PCI) ont aussi les leurs.
- **Support the victims** (aider les victimes) : information claire, monitoring (surveillance), point de contact.
- **Fix the cause** (corriger la cause) et documenter, même quand on ne notifie pas.
## Pourquoi c'est difficile à poursuivre
Les attaquants sont ailleurs, les lois diffèrent, la preuve est volatile. La **Convention de Budapest** harmonise la coopération entre pays signataires.
= Prévenir trop tôt sans savoir fait paniquer. Prévenir trop tard coûte une amende et la confiance. Un plan écrit **avant** l'incident règle cette question.
` });
