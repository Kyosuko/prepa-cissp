// Ce que la comparaison avec le dossier CISSP de l'élève a ajouté : notions classiques absentes de l'appli. Textes originaux.
{
const apres = (d, id, l) => DATA.cours[d].splice(DATA.cours[d].findIndex(x => x.id === id) + 1, 0, l);
apres(1, "1.4b", { id: "1.4c", o: ["1.4"], t: "Lois américaines, licences et systèmes de droit", en: "US laws, licensing and legal systems", min: 8, c: `
## US laws (les lois américaines qui tombent encore)
| Law | En une phrase |
| Privacy Act (1974) | Limite ce que les **agences fédérales** gardent sur les citoyens. Pas les entreprises |
| ECPA (1986) | Interdit d'intercepter ou de lire des communications électroniques |
| CALEA (1994) | Oblige les opérateurs à permettre l'écoute, **sur ordre d'un juge** |
| Economic Espionage Act (1996) | Punit le vol de **trade secrets** |
| HITECH (2009) | Renforce HIPAA : breach notification, et le **business associate** devient responsable lui aussi |
| USA PATRIOT Act (2001) | Élargit les pouvoirs de surveillance de l'État |
| FISMA | Oblige les agences fédérales à avoir un programme de sécurité. Le NIST écrit les règles |
## Legal systems (systèmes de droit)
| Legal system | Principe |
| Common law | Les décisions passées des juges font la règle (États-Unis, Royaume-Uni) |
| Civil law | La règle est écrite dans un code (France, Allemagne) |
| Religious law | La règle vient d'un texte religieux |
| Mixed law | Un mélange des précédents |
! **Civil law** a deux sens. Dans un procès américain : un litige entre deux parties, par opposition à **criminal law**. Entre pays : le droit écrit, à la française. Lis la phrase pour savoir lequel.
## Software licenses (licences de logiciel)
| License | Ce qu'elle dit |
| Perpetual | Payée une fois, utilisable sans limite de temps |
| Subscription | Payée par mois ou par an |
| Enterprise license agreement (ELA) | Un seul contrat pour toute l'entreprise |
| Concurrent use | Un nombre maximum d'utilisateurs en même temps |
| EULA | Le contrat que l'utilisateur accepte avant d'installer |
| Open source | Code ouvert, mais avec des règles. Une licence **copyleft** (la GPL par exemple) peut t'obliger à publier ton propre code dérivé |
- **Software piracy** : installer plus de copies que le nombre payé. L'entreprise est responsable. Parade : asset inventory, contrôle automatique des licences, policy claire.
` });
apres(1, "1.9", { id: "1.9c", o: ["1.9"], t: "Le vocabulaire du risque, suite", en: "Risk terminology and asset valuation", min: 8, c: `
## Qui, par où, quoi
| Term | Sens |
| Threat agent / threat actor | Celui qui agit : un pirate, un employé, une crue |
| Threat vector | Le chemin emprunté : e-mail, clé USB, Wi-Fi |
| Threat event | Ce qui se produit : un vol, une panne |
| Exploit | Le moyen concret d'utiliser une vulnerability |
| Exposure | Être à la portée de la menace |
| Breach | La menace a réussi |
= Lis la chaîne dans l'ordre : un **threat agent** utilise une **vulnerability**, l'**asset** subit un dégât, un **safeguard** coupe la chaîne.
## Avant et après les mesures
- **Inherent risk** : le risque brut, avant toute mesure.
- **Residual risk** : ce qui reste après les mesures.
- **Control risk** : le risque créé par la mesure elle-même. Exemple : un firewall en coupure qui tombe en panne.
- **Risk deterrence** : décourager, avec des audits, des caméras, des sanctions annoncées.
## Asset valuation (donner une valeur à un asset)
**Asset valuation** : prix d'achat, coût de remplacement, temps perdu, réputation, valeur pour un concurrent. On cherche ce que l'asset vaut **pour l'entreprise**, pas son prix comptable.
## Convaincre
- **Risk matrix** ou **heat map** : likelihood en face d'impact, en couleurs.
- **Business case** : pourquoi dépenser. **ROI** (return on investment) : ce que la dépense rapporte ou évite.
- **Top-down approach** : le senior management lance et soutient. **Bottom-up approach** : l'IT avance seule, sans budget ni autorité.
! « Which approach is MOST likely to succeed? » : **top-down**. La question revient sous beaucoup de formes.
` });
apres(1, "1.12", { id: "1.12b", o: ["1.12"], t: "Social engineering : les leviers et les attaques", en: "Social engineering principles and attacks", min: 8, c: `
## The seven principles (les sept leviers)
| Principle | Ce que l'attaquant te fait penser |
| Authority | « C'est le directeur, j'obéis » |
| Intimidation | « Si je refuse, j'aurai des ennuis » |
| Consensus / social proof | « Tous mes collègues l'ont déjà fait » |
| Scarcity | « Il n'en reste qu'un » |
| Familiarity / liking | « Je le connais, il est sympa » |
| Trust | « Il m'a aidé la semaine dernière » |
| Urgency | « Je n'ai pas le temps de vérifier » |
## Les attaques
| Attack | Mécanisme |
| Phishing, spear phishing, whaling | Mail de masse, mail ciblé, mail qui vise un dirigeant |
| Business email compromise (BEC) | Faux mail d'un chef ou d'un vendor pour obtenir un virement |
| Vishing, smishing | Par téléphone, par SMS |
| Pretexting | Une histoire inventée pour obtenir une information |
| Baiting | Un appât : la clé USB « Salaires 2027 » oubliée sur le parking |
| Shoulder surfing | Lire par-dessus l'épaule |
| Dumpster diving | Fouiller les poubelles. Parade : shredding |
| Typosquatting / URL hijacking | Un nom de site avec une faute de frappe |
| Hoax | Une fausse alerte qui pousse à faire une bêtise |
| Doxing | Rassembler et publier la vie privée de quelqu'un |
| Eliciting information | Te faire parler sans que tu t'en rendes compte |
= La parade est double : une **procedure** (rappeler sur un numéro connu, double validation) et de l'**awareness**.
! La question décrit une scène et demande le nom. Cherche le **canal** (téléphone, SMS, poubelle) ou le **levier** (chef, urgence, rareté).
` });
apres(3, "3.3", { id: "3.3b", o: ["3.4"], t: "Processeur, mémoire et système d'exploitation", en: "CPU, memory and operating system security", min: 11, c: `
## Faire plusieurs choses à la fois
| Term | Sens |
| Multitasking | Un système gère plusieurs tâches |
| Multithreading | Plusieurs fils dans un même processus |
| Multicore | Plusieurs cœurs dans une puce |
| SMP (symmetric multiprocessing) | Plusieurs processeurs partagent le même système et la même mémoire |
| AMP (asymmetric multiprocessing) | Chaque processeur a son propre système ou sa propre tâche |
## Process states (états d'un processus)
**Ready** : il attend son tour. **Running** (ou **problem state**) : il s'exécute. **Waiting** : il attend une ressource. **Supervisory** : il fait une action privilégiée. **Stopped** : il est fini.
- **User mode** : droits limités. **Kernel mode** (privileged mode) : tous les droits.
## Memory (la mémoire)
| Memory | Trait |
| Registers, cache | Dans le processeur ou tout près. La plus rapide |
| RAM | Volatile : tout disparaît sans courant |
| ROM | Écrite en usine, non modifiable |
| PROM | Écrite une seule fois |
| EPROM | Effacée aux ultraviolets |
| EEPROM / flash | Effacée électriquement : SSD, clé USB, firmware |
| Virtual memory | Un morceau de disque qui sert de RAM en plus (swap, page file) |
- **Primary storage** : la RAM. **Secondary storage** : disque, SSD, bande.
- **Volatile** : perdu sans courant. **Nonvolatile** : conservé.
- **BIOS / UEFI** : le firmware qui lance la machine. **Phlashing** : une fausse mise à jour qui le détruit ou le piège.
## Séparer pour protéger
| Mechanism | Effet |
| Process isolation | Chaque processus a sa zone de mémoire, garantie par le système |
| Hardware segmentation | La même séparation, mais physique |
| Layering | Des niveaux qui ne se parlent que par une interface |
| Abstraction | On donne les droits à un groupe, sans regarder chaque détail |
| Data hiding | La donnée est placée là où le sujet ne la voit pas |
## Old evaluation criteria (anciens critères)
| TCSEC (Orange Book) | Niveau |
| A1 | Verified protection |
| B1, B2, B3 | Mandatory protection : avec des labels |
| C1, C2 | Discretionary protection |
| D | Minimal protection |
- Le **TCSEC** regarde surtout la confidentiality. L'**ITSEC** européen sépare les fonctions (F) et l'assurance (E0 à E6). Les **Common Criteria** ont remplacé les deux.
## Emanations (ce qui fuit par les ondes)
**Emanations** : un écran ou un câble rayonne et peut être écouté. **TEMPEST** : le programme qui étudie ce rayonnement et ses parades. **Faraday cage** : enveloppe métallique qui bloque les ondes. **Van Eck phreaking** : lire un écran à distance grâce à ces ondes. **White noise** : bruit qui noie le signal. **Control zone** : zone protégée par ces deux moyens.
` });
apres(3, "3.6", { id: "3.6c", o: ["3.6"], t: "Chiffres anciens, modes et vocabulaire crypto", en: "Classic ciphers, cipher modes and crypto terms", min: 11, c: `
## Les deux gestes de base
| Cipher | Principe | Exemple |
| Substitution | On remplace chaque lettre | Caesar, ROT13 |
| Polyalphabetic substitution | Plusieurs alphabets, selon une clé | Vigenère |
| Transposition | On mélange l'ordre des lettres | Colonnes |
| Running key (book cipher) | La clé est un long texte | Une page de livre |
| One-time pad | Clé aléatoire, aussi longue que le message, utilisée **une seule fois** | Le seul incassable |
- **Frequency analysis** : compter les lettres casse la substitution simple.
## Le vocabulaire
| Term | Sens |
| Plaintext / ciphertext | Texte clair / texte chiffré |
| Key space | Toutes les clés possibles : une clé de n bits donne 2 puissance n clés |
| Work factor | Le temps et l'argent pour casser. Il doit dépasser la valeur du secret |
| Confusion | On ne voit plus le lien entre la clé et le résultat |
| Diffusion | Un seul bit change, et presque tout le résultat change |
| IV / nonce | Valeur à usage unique : deux messages identiques donnent deux résultats différents |
| One-way function | Facile dans un sens, impossible dans l'autre : le hash |
| Key clustering | Deux clés différentes donnent le même ciphertext |
| Zero-knowledge proof | Prouver qu'on connaît un secret sans le montrer |
| M of N control | Il faut M personnes parmi N pour agir |
## Stream ou block
**Stream cipher** : bit après bit (RC4, ChaCha20). **Block cipher** : bloc par bloc (AES).
| Mode | À retenir |
| ECB | Même bloc, même résultat. À éviter |
| CBC | Chaque bloc dépend du précédent. Une erreur se propage |
| CFB | Comme CBC, mais en flux. Une erreur se propage |
| OFB | En flux. Une erreur **ne** se propage **pas** |
| CTR | Un compteur. Rapide, en parallèle, pas de propagation |
| GCM, CCM | Encryption **et** authenticity en même temps |
## Autour
- **Steganography** : cacher un message dans une image ou un son. **Watermark** : marquer un fichier pour prouver d'où il vient.
- **Link encryption** : tout est chiffré sur un lien, en-têtes compris. **End-to-end encryption** : le contenu est chiffré du départ à l'arrivée, les en-têtes restent lisibles.
- **S/MIME** et **PGP** : mail chiffré et signé.
- **XOR** : deux bits différents donnent 1, deux bits pareils donnent 0. C'est la base des stream ciphers et du one-time pad.
- Noms à reconnaître comme anciens : IDEA, Skipjack, RC5, RC6, CAST, RIPEMD, HAVAL, MD2, MD4.
= Le seul système incassable : le **one-time pad**, si la clé est vraiment aléatoire, aussi longue que le message, gardée secrète et jamais réutilisée.
` });
apres(3, "3.8", { id: "3.8b", o: ["3.9"], t: "Locaux, serrures, alarmes : le détail", en: "Facility rooms, locks and alarms", min: 8, c: `
## Les locaux techniques
| Room | Rôle |
| Entrance facility / demarcation point | Là où le câble de l'opérateur entre dans le bâtiment |
| Equipment room | Le local principal du bâtiment |
| Backbone distribution system | Les liaisons entre les étages |
| Wiring closet / telecommunications room | L'armoire d'un étage |
| MDF / IDF | Le répartiteur principal / celui d'un étage |
## Entrer
| Control | À retenir |
| Turnstile | Une personne à la fois |
| Access control vestibule (mantrap) | Deux portes jamais ouvertes ensemble. Bloque le tailgating |
| Combination lock | Un code partagé : à changer quand quelqu'un part |
| Electronic access control lock | Lecteur, aimant et capteur de porte |
| Smart card | La puce calcule : difficile à copier |
| Magnetic stripe card | Facile à copier |
| Proximity card | Lue à distance, sans contact |
- **Skimming** : un faux lecteur posé sur le vrai copie la carte.
- **Lock picking** et **bumping** : ouvrir une serrure sans la clé, sans laisser beaucoup de traces.
## Voir et alerter
- **CCTV** : dissuade si on voit la caméra, détecte si quelqu'un regarde, prouve si on enregistre. **PTZ** : elle tourne et zoome.
| Alarm | Effet |
| Deterrent alarm | Complique l'intrusion : ferme des portes, verrouille |
| Repellent alarm | Fait fuir : sirène, lumière |
| Notification alarm | Silencieuse : prévient les gardes et enregistre |
- **Local alarm** : on l'entend sur place. **Central station** : une société surveille à distance. **Auxiliary station** : prévient la police ou les pompiers.
- **Secondary verification** : deux capteurs doivent réagir avant d'appeler, pour limiter les false positives.
## Climat de la salle serveur
| Source | Température | Humidité |
| Valeurs classiques, les plus citées | 18 à 27 °C | 40 à 60 % |
| Official Study Guide, 10e édition | 15 à 32 °C | 20 à 80 % |
! Les livres ne donnent pas les mêmes chiffres. Retiens la logique : trop sec, **static electricity** (décharges). Trop humide, **condensation** et corrosion.
` });
apres(4, "4.1", { id: "4.1h", o: ["4.1"], t: "Topologies, WAN et radio : les bases", en: "Topologies, WAN and wireless basics", min: 11, c: `
## Topologies
| Topology | Trait |
| Bus | Un seul câble. S'il casse, tout s'arrête |
| Ring | Un anneau. Un **token** donne le droit de parler |
| Star | Tout passe par un équipement central, qui devient un single point of failure |
| Mesh | Chacun relié à plusieurs autres. Le plus résistant, le plus cher |
## Media access (partager le câble ou l'air)
| Method | Principe |
| CSMA/CD | Ethernet ancien : on écoute, on détecte la collision, on recommence |
| CSMA/CA | Wi-Fi : on évite la collision |
| Token passing | On parle quand on a le jeton |
| Polling | Un maître interroge chacun à son tour |
- **Simplex** : un seul sens. **Half-duplex** : chacun son tour. **Full-duplex** : les deux en même temps.
- **Baseband** : un signal à la fois (Ethernet). **Broadband** : plusieurs signaux ensemble (DSL, câble).
- **Collision domain** : coupé par un switch. **Broadcast domain** : coupé par un router ou un VLAN.
- **Broadcast storm** : une boucle entre switches, et les broadcasts tournent sans fin. Parade : **Spanning Tree Protocol** (STP).
## Circuit ou paquet
| Circuit switching | Packet switching |
| Un chemin réservé, comme l'ancien téléphone | Le message est découpé, chaque paquet trouve sa route |
| Délai constant | Délai variable |
- **Virtual circuit** : un chemin logique dans un réseau à paquets. **PVC** : permanent. **SVC** : créé à la demande.
- **Leased line** : ligne dédiée, toujours ouverte. **DSL**, **cable** : accès internet. **SONET / SDH** : fibre des opérateurs.
- **X.25**, **Frame Relay**, **ATM** : anciens. **MPLS** : les paquets suivent des labels. **SD-WAN** : le logiciel choisit le meilleur lien.
- **PPP** : liaison point à point. Authentication par **PAP** (en clair, à éviter), **CHAP** (challenge), **EAP** (extensible).
## Radio
| Term | Sens |
| FHSS | Saute d'une fréquence à l'autre, une seule à la fois |
| DSSS | Étale le signal sur plusieurs fréquences en même temps |
| OFDM | Beaucoup de petites porteuses serrées : le Wi-Fi moderne |
| SSID / BSSID / ESSID | Le nom du réseau / l'adresse MAC de la borne / le même nom sur plusieurs bornes |
- **Infrastructure mode** : on passe par une borne. **Ad hoc mode** : les appareils se parlent directement.
- **NFC** : quelques centimètres (paiement). **RFID** : étiquettes lues à distance.
- **Omnidirectional antenna** : dans toutes les directions. **Directional antenna** (Yagi, panel, parabolic) : dans une seule.
## Routing protocols (protocoles de routage)
**Distance vector** (RIP) : compte les sauts. **Link state** (OSPF, IS-IS) : connaît la carte du réseau. **Path vector** (BGP) : entre opérateurs.
= Peu de questions portent sur ces technologies anciennes, mais leurs noms servent de fausses réponses. Savoir les reconnaître suffit à les éliminer.
` });
apres(5, "5.2", { id: "5.2b", o: ["5.2"], t: "Les facteurs dans le détail", en: "Authentication factors in detail", min: 7, c: `
## Something you know
- **Password**, **PIN**, **passphrase** : une phrase, plus longue et plus facile à retenir.
- **Cognitive password** : une question personnelle (« le nom de ton premier chien »). À éviter : la réponse se trouve souvent en ligne.
- **Static password** : toujours le même. **One-time password (OTP)** : ne sert qu'une fois.
## Something you have
| Object | Fonctionnement |
| Synchronous token | L'heure est la même des deux côtés. Le code change toutes les 30 à 60 secondes |
| Asynchronous token | Pas d'heure : un défi puis une réponse, ou un compteur |
| Smart card | Une puce avec un certificat et un PIN. **CAC / PIV** : les cartes de l'État américain |
| Memory card | Ne fait que stocker. Facile à copier |
## Something you are
| Physiological | Behavioral |
| Fingerprint, iris, retina, face, palm vein, hand geometry | Signature dynamics, keystroke dynamics, gait (la démarche) |
- La **voice** est rangée d'un côté ou de l'autre selon les livres.
- **Enrollment** : la première capture. **Template** : le modèle gardé. **Throughput** : combien de personnes par minute.
- **One-to-one** : tu dis qui tu es, on vérifie (**authentication**). **One-to-many** : on te cherche parmi tous (**identification**).
## Administrer les accès
| Centralized administration | Decentralized administration |
| Un seul endroit décide | Chaque site décide |
| Cohérent, facile à contrôler | Souple, mais les règles divergent |
| Risque : single point of failure | Risque : oublis |
- **Onboarding** : on crée les accès à l'arrivée. **Offboarding** : on les coupe au départ. Entre les deux, une **access review** régulière.
! Deux codes ne font pas du MFA. **PIN + password** : deux fois « something you know ». **Smart card + PIN** : c'est du MFA.
` });
apres(7, "7.7", { id: "7.7c", o: ["7.7"], t: "Attaques et malware, la suite", en: "More attack types and malware", min: 9, c: `
## Denial of service, DoS (déni de service)
| Attack | Mécanisme |
| Ping flood | Une pluie de pings |
| Ping of death | Un ping trop gros, qui plante la machine |
| LAND | Source et destination identiques : la machine se répond à elle-même |
| SYN flood | Des milliers de connexions à moitié ouvertes |
| DRDoS (reflected) | On écrit à des tiers au nom de la victime. Leurs réponses la noient |
## Virus
| Type | Trait |
| File infector | S'attache à un programme |
| Boot sector / MBR virus | Se charge avant le système |
| Macro virus | Vit dans un document Office |
| Service injection | Se glisse dans un processus de confiance |
| Companion virus | Porte presque le même nom qu'un vrai programme |
| Multipartite | Se propage par plusieurs moyens |
| Stealth | Trompe le système pour cacher ses modifications |
| Encrypted virus | Change de clé à chaque copie |
- **RAT** (remote access Trojan) : prise de contrôle à distance. **Spyware** : espionne. **Adware** : affiche de la publicité. **Keylogger** : enregistre les frappes.
- **Command and control (C2)** : le serveur qui donne les ordres à un **botnet**. Le couper arrête l'attaque.
## Fraudes discrètes
- **Salami attack** : voler des centimes, des milliers de fois.
- **Data diddling** : modifier un peu la donnée, avant ou pendant la saisie.
- **Grudge attack** : la vengeance d'un ancien employé. **Thrill attack** : pour le défi.
## Regarder et tromper
- **Slack space** : la fin d'un bloc de disque non remplie. Des restes d'anciens fichiers y dorment, utiles en **forensics**.
- **Pseudo-flaw** : une fausse faille laissée exprès pour repérer l'intrus.
- **Honeytoken** : un faux fichier ou un faux compte. Personne n'a de raison d'y toucher, donc un seul accès suffit pour alerter. **Darknet** : des adresses vides et surveillées.
- **Warning banner** : le message qui prévient que l'usage est surveillé. Il ôte l'excuse « je ne savais pas ».
` });
apres(7, "7.10", { id: "7.10b", o: ["7.10"], t: "Rotation des bandes, reprise sûre, catastrophes", en: "Tape rotation, trusted recovery and disasters", min: 8, c: `
## Tape rotation (faire tourner les bandes)
- **Grandfather-father-son (GFS)** : une bande par jour (son), par semaine (father), par mois (grandfather).
- **Tower of Hanoi** : une rotation plus complexe, qui garde des copies anciennes avec peu de bandes.
- **Six cartridge weekly backup** : simple, pour une petite structure.
## Trusted recovery
Après une panne, le système doit revenir **aussi sûr qu'avant**. Un système qui redémarre sans ses contrôles est une porte ouverte.
| Type | Sens |
| Manual recovery | Un administrateur doit intervenir |
| Automated recovery | Le système se répare seul, pour au moins un type de panne |
| Automated recovery without undue loss | Il se répare seul **et** protège les données |
| Function recovery | Il ramène seul une fonction à un état sûr |
## Disasters (les catastrophes)
| Natural disaster | Human-made disaster |
| Earthquake, flood, storm, fire, pandemic | Power outage, theft, strike, terrorism, software failure |
- **100-year flood plain** : 1 % de risque d'inondation **chaque année**. Cela peut arriver deux ans de suite.
- **Strike** : une grève fait partie du plan, comme une pandémie. Il manque des gens, pas des machines.
## Autres accords et moyens
- **Mutual assistance agreement (MAA)** : deux entreprises promettent de s'aider. Peu cher, difficile à faire respecter, et une même catastrophe peut toucher les deux.
- **Service bureau** : une société loue ses machines.
- **PACE plan** : primary, alternate, contingency, emergency. Quatre moyens de communiquer, prévus à l'avance.
- **Hot spare** : le disque de secours déjà branché. **Hot swap** : on change le disque sans éteindre.
= Question sur l'ordre : on protège les **personnes**, on limite les dégâts, puis on relance les fonctions les plus critiques.
` });
apres(8, "8.2", { id: "8.2d", o: ["8.2"], t: "Bases de données, objets et projets : le vocabulaire", en: "Databases, objects and project tools", min: 10, c: `
## Data models (modèles de données)
| Model | Forme |
| Hierarchical | Un arbre : un parent, plusieurs enfants |
| Distributed | Les données sont sur plusieurs sites, vues comme une seule base |
| Relational | Des tables. **Row** = **tuple**, **column** = **attribute** |
| Object-oriented | Des objets, avec données et code ensemble |
- **DBMS / RDBMS** : le logiciel qui gère la base.
- **DDL** : crée la structure (CREATE). **DML** : manipule les données (SELECT, INSERT).
- **Transaction** : **commit** valide tout, **rollback** annule tout.
- **ODBC** : le traducteur entre l'application et la base.
- **Data warehouse** : l'entrepôt qui rassemble plusieurs bases. **Data mining** : y chercher des tendances.
## Deviner ce qui est caché
| Problem | Mécanisme |
| Aggregation | **Assembler** des faits peu sensibles, qui deviennent sensibles ensemble |
| Inference | **Déduire** ce qu'on n'a pas le droit de voir |
Parades : **polyinstantiation**, **views**, noise and perturbation, limites sur les requêtes, need to know.
## Object-oriented programming, OOP (programmation objet)
| Term | Sens |
| Class / object | Le moule / la pièce qui en sort |
| Method / message | Ce que l'objet sait faire / la demande qu'il reçoit |
| Inheritance | L'enfant reprend les méthodes du parent |
| Polymorphism | Le même message, un comportement différent |
| Encapsulation | L'intérieur est caché, on passe par l'interface |
| High cohesion, low coupling | Chaque module fait une chose, et dépend peu des autres |
## Appels à distance
**RPC**, **CORBA**, **DCOM** : anciens. **SOAP** : messages XML. **REST** : HTTP simple. **SOA** : des services réutilisables. **Applet**, **ActiveX** : du **mobile code**, téléchargé puis exécuté chez l'utilisateur, à bloquer ou isoler.
## IA d'avant
**Expert system** : une **knowledge base** (règles « si, alors ») et un **inference engine** qui les applique. **Neural network** : apprend par des poids, difficile à expliquer.
- **Supervised learning** : apprendre avec des exemples déjà étiquetés (« ceci est un spam »). **Unsupervised learning** : la machine trouve seule des groupes, sans étiquette.
## Suivre un projet
- **Gantt chart** : des barres dans le temps, pour voir l'enchaînement. **PERT** : estime la durée avec trois cas, optimiste, probable, pessimiste.
- Générations de langage : **1GL** machine, **2GL** assembly, **3GL** (C, Java), **4GL** proche du langage humain (SQL), **5GL** visuel ou à base de contraintes.
` });

Object.assign(DATA.plus, {
"1.4c": { i: `
Tu n'as pas à devenir spécialiste du droit américain. L'examen veut savoir si tu **reconnais le nom** et le but de la loi. La CISSP est née aux États-Unis, et ses livres citent ces lois à chaque édition.
Retiens une question par loi : à qui s'applique-t-elle ? Aux agences de l'État (Privacy Act, FISMA), aux opérateurs télécom (CALEA), à la santé (HIPAA, HITECH), ou à tout le monde (ECPA, Economic Espionage Act).
`, x: `
- « Applies only to federal agencies » → Privacy Act, ou FISMA si on parle de sécurité.
- « Wiretap with a court order » → CALEA.
- « Stole a formula for a foreign company » → Economic Espionage Act.
- « A business associate had a breach » → HITECH.
- « Previous court decisions » → common law. « Written code » → civil law.
` },
"1.9c": { i: `
Beaucoup de questions de risque sont en fait des questions de **vocabulaire**. On te raconte une histoire, et on te demande quel mot décrit une partie de l'histoire.
Prends un serveur sans patch. Le serveur est l'**asset**. Le patch manquant est la **vulnerability**. Le pirate est le **threat agent**. Son mail piégé est le **threat vector**. Le code qu'il utilise est l'**exploit**. Les données volées, c'est la **breach**. Le firewall que tu ajoutes est le **safeguard**. Et ce qui peut encore arriver malgré tout, c'est le **residual risk**.
Refais cet exercice avec une maison, une voiture, ton téléphone. Quand les huit mots viennent seuls, ces questions deviennent des points gratuits.
`, x: `
- « An unlocked door » → vulnerability. « The burglar » → threat agent. « The jewels » → asset.
- « Risk before any control » → inherent risk. « After controls » → residual risk.
- « The new control created another risk » → control risk.
- « MOST important factor when valuing an asset » → sa valeur pour l'entreprise.
` },
"1.12b": { i: `
Un pirate qui vise un firewall doit trouver une faille technique. Un pirate qui vise une personne n'a besoin que d'une émotion : la peur, l'envie d'aider, la peur de rater quelque chose. C'est moins cher et ça marche mieux.
Imagine un appel, vendredi à 17 h 50 : « Ici le cabinet du directeur, il est dans l'avion, il faut ce virement avant 18 h ou on perd le contrat. » En une phrase : **authority**, **urgency**, **intimidation**. Un outil ne voit rien. Une **procedure** simple, rappeler sur le numéro de l'annuaire, arrête tout.
`, x: `
- « The caller claims to be the CEO » → authority. « Only two left » → scarcity. « Everyone in your team already did » → consensus.
- « Targets a senior executive » → whaling. « Uses text messages » → smishing.
- « BEST defense against social engineering » → awareness training.
- « Trash » → dumpster diving, donc shredding.
- « USB drive found in the parking lot » → baiting. On ne la branche pas, on la remet à la sécurité.
` },
"3.3b": { i: `
Un ordinateur ne fait qu'une chose : exécuter des instructions rangées en mémoire. Toute la sécurité du système consiste à empêcher un programme de **lire la mémoire du voisin** et de se faire passer pour le système.
Pense à un immeuble de bureaux. Chaque société a son étage et son badge : c'est le **process isolation**. Le gardien, seul, a le passe-partout : c'est le **kernel mode**. Si un visiteur réussit à prendre le passe, tous les étages sont ouverts : c'est une **privilege escalation**.
La mémoire garde aussi des traces. La RAM s'efface sans courant, donc un enquêteur la copie **avant** d'éteindre. Le swap, lui, est sur le disque : des passwords peuvent y rester longtemps.
`, x: `
- « Lost when power is removed » → volatile, donc RAM.
- « Uses disk space as memory » → virtual memory.
- « The process waits for its turn » → ready. « Waits for the printer » → waiting.
- « Mandatory protection, labels » → niveau B du TCSEC.
- « Blocks electromagnetic signals » → Faraday cage. « Hides them in noise » → white noise.
- « Physical separation of memory » → hardware segmentation. « Separation done by the OS » → process isolation.
` },
"3.6c": { i: `
Tous les algorithmes modernes, AES compris, répètent les deux gestes d'il y a deux mille ans : **remplacer** et **mélanger**. Remplacer crée la **confusion**. Mélanger crée la **diffusion**. On recommence dix, douze, quatorze fois, et plus rien n'est reconnaissable.
Le mode, lui, répond à une autre question : que fait-on quand le message dépasse un bloc ? Avec **ECB**, on chiffre chaque bloc de la même façon. Une image chiffrée ainsi montre encore sa silhouette, parce que deux zones de même couleur donnent le même résultat. Les autres modes ajoutent quelque chose qui change à chaque bloc : le bloc d'avant (CBC) ou un compteur (CTR).
`, x: `
- « Letters are rearranged » → transposition. « Replaced » → substitution.
- « Unbreakable » → one-time pad, si les quatre conditions sont réunies.
- « Same plaintext gives the same ciphertext » → ECB.
- « Errors do not propagate » → OFB ou CTR.
- « Confidentiality and authenticity in one mode » → GCM.
- « Hide the fact that a message exists » → steganography.
- « Three of the five administrators » → M of N control.
` },
"3.8b": { i: `
La sécurité physique se raisonne comme un oignon. Chaque couche doit **ralentir** assez longtemps pour que la suivante **réagisse**. Une alarme sans personne pour venir ne sert qu'à faire du bruit.
Pour chaque équipement, demande-toi son vrai métier. Une clôture basse **décourage**. Une serrure **retarde**. Une caméra **détecte**, et encore, si quelqu'un regarde. Un garde **juge**. L'examen adore proposer un bon équipement qui fait un autre métier que celui demandé.
`, x: `
- « Prevent tailgating » → access control vestibule, ou turnstile avec un garde.
- « Silent alarm » → notification. « Siren » → repellent.
- « Where the provider's line enters the building » → demarcation point.
- « Too dry » → static electricity. « Too humid » → condensation.
- « Employee leaves and knew the code » → **change the combination**.
` },
"4.1h": { i: `
Ces notions décrivent des réseaux que tu croises rarement, mais elles expliquent ceux d'aujourd'hui. Ton Wi-Fi utilise encore CSMA/CA, car deux radios ne peuvent pas parler en même temps. Ton Ethernet n'a presque plus de collisions, car un switch donne à chacun son propre câble.
La différence entre circuit et paquet est la plus utile. Un appel téléphonique d'autrefois réservait une ligne : qualité constante, ligne occupée même pendant les silences. Internet découpe tout : rien n'est réservé, mais le délai varie. La **QoS** existe pour réparer ce défaut quand on transporte de la voix.
`, x: `
- « If the central device fails » → star. « Most fault tolerant » → full mesh.
- « Dedicated path » → circuit switching. « Logical path that is always available » → PVC.
- « Password sent in clear text » → PAP. « Challenge and response » → CHAP.
- « One frequency at a time » → FHSS. « Several at the same time » → DSSS.
- « Splits broadcast domains » → router ou VLAN. « Splits collision domains » → switch.
` },
"5.2b": { i: `
Un facteur n'est fort que s'il est **difficile à voler et facile à remplacer**. Un password se vole sans que tu le saches. Une carte volée se remarque vite. Un visage ne se vole pas facilement, mais il ne se change jamais.
C'est pour ça qu'on combine deux types : le voleur doit réussir deux attaques différentes. Deux passwords ne demandent qu'un seul mail de phishing.
`, x: `
- « The code changes every 30 seconds » → synchronous token.
- « Mother's maiden name » → cognitive password, donc faible.
- « The way the user types » → keystroke dynamics, behavioral.
- « Searches the whole database » → one-to-many, identification.
- « Which one is multifactor? » → vérifie que les **types** sont différents, pas que les objets sont deux.
` },
"7.7c": { i: `
L'examen ne te demande pas de démonter un virus. Il te donne une phrase et veut le nom. Cherche ce qui rend le cas **unique** : il se propage seul (worm), il vit dans un document (macro), il se charge avant le système (boot sector), il utilise plusieurs portes (multipartite).
Pour les dénis de service, pose une seule question : est-ce un **volume** (noyer) ou une **anomalie** (un paquet bizarre qui plante) ? SYN flood et ping flood noient. Ping of death, LAND et teardrop plantent. Une machine à jour ne craint plus les seconds.
`, x: `
- « Small amounts from many accounts » → salami attack.
- « Changes the data before it is entered » → data diddling.
- « Same source and destination address » → LAND.
- « Third parties answer the victim » → reflected DoS. Parade : filtrer les adresses usurpées à la sortie (egress filtering).
- « Infects by the network and by files » → multipartite.
- « Deleted file fragments at the end of a cluster » → slack space.
` },
"7.10b": { i: `
Une restauration réussie ne veut pas dire un système sûr. Imagine un firewall qui redémarre après une coupure et charge sa configuration d'usine : le réseau marche, tout est ouvert. Le **trusted recovery** pose la bonne question : au redémarrage, les contrôles sont-ils revenus **avant** les utilisateurs ?
Pour les bandes, l'idée est de pouvoir remonter loin sans tout garder. Un malware peut dormir trois semaines. Si tu n'as que les sept derniers jours, toutes tes copies sont infectées. Le schéma **grandfather-father-son** garde des jours, des semaines et des mois.
`, x: `
- « Daily, weekly and monthly tapes » → grandfather-father-son.
- « An administrator must bring the system back to a secure state » → manual recovery.
- « 100-year flood plain » → 1 % par an, pas une fois par siècle.
- « Both companies are in the same city » → le mutual assistance agreement ne protège pas d'une crue.
- « Replace the disk without shutting down » → hot swap.
` },
"8.2d": { i: `
La sécurité d'une base tient en une idée : ce qu'une personne a le droit de **voir** n'est pas toujours ce qu'elle peut **comprendre**. Un commandant n'a pas accès aux missions, mais il voit qu'on commande trois cents repas à l'aéroport cette nuit. Il a **déduit** la mission : c'est l'**inference**.
L'**aggregation** est voisine : chaque information seule est banale, mais la pile complète est secrète. Les repas, les camions et les horaires, mis ensemble, racontent tout.
Pour les objets, garde l'image du moule. La **class** est le moule à gâteau, l'**object** est le gâteau. L'**encapsulation**, c'est le glaçage : tu manges sans voir la recette.
`, x: `
- « Combines low-level facts » → aggregation. « Deduces » → inference.
- « Different versions of the same record for different clearances » → polyinstantiation.
- « Undo an incomplete transaction » → rollback.
- « Rules and an inference engine » → expert system.
- « Bars on a timeline » → Gantt. « Three estimates of duration » → PERT.
- « A subclass uses the methods of its parent » → inheritance.
` }
});
}
