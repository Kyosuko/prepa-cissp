Object.assign(DATA.plus, {
"3.1": { i: `
Ces principes répondent à une seule idée : **quelque chose va échouer**. Un employé se trompera, une serrure cassera, un code aura un défaut. Une bonne conception fait que cet échec reste petit.
Regarde une banque. Le guichetier n'a pas la clé du coffre (least privilege = moindre privilège). Il faut deux personnes pour l'ouvrir (two-person integrity). La porte se verrouille si le courant tombe (fail secure), mais l'issue de secours s'ouvre (fail safe). Il y a une caméra, un garde, une alarme et un coffre (defense in depth = défense en profondeur). La nouvelle agence arrive déjà réglée au plus strict (secure defaults).
Le **zero trust** pousse l'idée plus loin. L'ancien modèle ressemble à un château : un fossé, et une fois dedans on circule. Mais les utilisateurs sont chez eux, les applis dans le cloud, et l'attaquant entre avec un password volé. Alors on contrôle à **chaque porte**, à chaque passage, selon qui tu es, avec quel appareil et ce que tu demandes.
La **shared responsibility** (responsabilité partagée) est un autre piège du cloud : le vendor (fournisseur) sécurise le cloud, toi tu sécurises **ce que tu mets dedans**. La plupart des fuites (breaches) cloud viennent d'un mauvais réglage du client.
`, x: `
- « Simplest design is easier to verify » → keep it simple (economy of mechanism).
- « If one control fails, another one protects » → defense in depth. Des couches **différentes**, pas deux fois la même.
- « New system arrives with all ports closed » → secure defaults.
- « Never trust, always verify » → zero trust. Il ne supprime pas le périmètre, il ne s'y fie plus.
- Privacy by design : 7 principes, dont « proactif », « par défaut », « de bout en bout ».
- **SASE** : la bonne réponse quand on parle d'utilisateurs partout, de cloud et de contrôle unifié.
` },
"3.2": { i: `
Un modèle est une règle de jeu écrite de façon si précise qu'on peut **prouver** qu'elle tient. À l'examen, on te donne une situation et tu dois reconnaître la règle.
**Bell-LaPadula** pense comme l'armée : le danger, c'est la fuite (disclosure). Tu ne lis pas plus haut que ton niveau. Et tu n'écris pas plus bas, sinon un général distrait pourrait recopier un secret dans une note publique.
**Biba** pense comme un hôpital ou une usine : le danger, c'est la contamination. Tu ne lis pas une source moins fiable que toi, parce qu'elle te ferait faire une erreur. Et tu n'écris pas dans une source plus fiable, parce que tu pourrais l'abîmer.
**Clark-Wilson** pense comme une banque. Personne ne touche au solde directement. On passe par un programme qui vérifie, et il faut deux personnes. C'est le monde réel de la comptabilité.
**Brewer-Nash** pense comme un cabinet de conseil. Au début, tu peux tout voir. Dès que tu ouvres le dossier de Pepsi, celui de Coca se ferme.
`, x: `
- « Simple » = lire. « Star » = écrire. « Read down allowed, write up allowed » → Bell-LaPadula.
- « Prevents unauthorized users **and** authorized users from making improper changes » → Clark-Wilson. Biba ne traite que le premier but de l'integrity.
- « Access changes dynamically » → Brewer-Nash.
- « A subject at a high level must not affect what a low level sees » → noninterference.
- « Rights can be passed from one subject to another » → take-grant.
- Bell-LaPadula ne dit rien de l'integrity, ni des covert channels, ni de la gestion des droits.
- **Lattice** : chaque sujet a une borne basse et une borne haute. Base des modèles à niveaux.
` },
"3.3": { i: `
Comment choisir un contrôle ? On part des **requirements** (exigences : loi, risque, métier), on regarde ce que le système sait faire, puis on compare le coût, l'effet et la gêne. Un contrôle a deux qualités : il fait ce qu'il promet (**functionality**) et on peut en avoir la preuve (evidence, **assurance**). Les Critères Communs mesurent surtout la seconde.
Pour la base de confiance, imagine un videur de boîte de nuit. Le **reference monitor** est l'idée : « toute entrée passe par un contrôle ». Le **security kernel** est le videur lui-même. Il doit être impossible à contourner, impossible à corrompre et assez simple pour qu'on puisse vérifier son travail. Le **TCB** est tout ce dont dépend sa fiabilité : la porte, la liste, la lumière.
Au démarrage d'un ordinateur, la question est « qui surveille le surveillant ? ». Le **TPM** mesure chaque étape. Si le chargeur a été modifié, l'empreinte change et la clé du disque ne sort pas. Le **HSM** répond à un autre besoin : garder les clés de toute une entreprise dans un boîtier qui efface tout si on tente de l'ouvrir.
`, x: `
- « A key is released only if the system state is trusted » → TPM sealing.
- « Where should a CA store its root key? » → HSM, offline (hors ligne).
- « The evaluated product » → TOE. « Vendor claims » → security target. « Customer needs » → protection profile.
- « Management accepts the system » → accreditation / authorization. Elle a une durée et se renouvelle.
- Un produit EAL4 mal configuré est moins sûr qu'un EAL2 bien géré.
- **Memory protection** : sépare les processus. Sans elle, une appli lit la mémoire d'une autre.
- **Restricted interface** (interface limitée selon les droits), **fault tolerance** (tolérance aux pannes), **hardware encryption** (chiffrement matériel) sont aussi des « security capabilities ».
` },
"3.5": { i: `
Chaque architecture a **sa** faiblesse typique, et l'examen te demande de la nommer.
Dans le **cloud**, c'est la confusion sur « qui fait quoi ». En IaaS, tu loues un appartement vide : la serrure est à toi. En SaaS, tu loues une chambre d'hôtel : il te reste à ne pas donner ta clé. Un stockage ouvert à tout Internet est presque toujours l'erreur du client.
Dans la **virtualisation**, c'est la cloison. Si un attaquant passe de la machine à l'hyperviseur, il a tout l'immeuble. Avec les **containers**, la cloison est encore plus fine, puisque le kernel (noyau) est commun.
En **industriel**, c'est l'âge et la fragilité. Un automate de 2004 n'a pas de password et plante si on le scanne. Le remplacer arrête l'usine. Alors on l'entoure : zones, filtrage, accès distant surveillé, écoute passive.
Dans les **databases** (bases de données), c'est l'inference (déduction). Tu caches le salaire du directeur, mais tu laisses faire « moyenne des salaires de la direction (senior management) », avec et sans lui. L'attaquant soustrait.
`, x: `
- « Who patches the OS? » : IaaS → client. PaaS et SaaS → vendor.
- « VMs created and forgotten » → sprawl. « Guest attacks host » → escape.
- « Safety and availability first » → OT / ICS.
- « Default credentials » → IoT. Réponse : changer, isoler, mettre à jour, ou ne pas acheter.
- « An API is abused » → authentication, autorisation, rate limiting, gateway (passerelle).
- « Combine low-level facts » → aggregation. « Deduce » → inference.
- Container : une image vulnérable se **reconstruit**, elle ne se corrige pas en place.
` },
"3.6": { i: `
Commence par le problème à résoudre. Alice veut écrire à Bob sans qu'Ève lise. Avec une clé **symmetric** (symétrique : la même des deux côtés), il faut d'abord donner la clé à Bob sans qu'Ève la voie. C'est le problème vieux de 3 000 ans de la distribution des clés.
L'**asymmetric cryptography** (deux clés différentes) le résout. Bob publie un cadenas ouvert (sa public key) et garde la seule clé qui l'ouvre (sa private key). N'importe qui peut fermer, lui seul peut ouvrir. Mais c'est lent, environ mille fois plus. Alors on combine : l'asymmetric transporte une petite clé symmetric, qui chiffre tout le reste. **C'est exactement ce que fait ton navigateur.**
La signature inverse le geste. Alice chiffre l'empreinte du message avec sa clé **privée**. Tout le monde peut vérifier avec sa public key, mais elle seule a pu le faire. Résultat : integrity, authenticity, nonrepudiation. Et aucune confidentiality, puisque tout le monde peut lire.
Le **hash** est une empreinte digitale : on reconnaît, on ne reconstruit pas. Une virgule change et tout change.
## Le life cycle (cycle de vie) cryptographique
Un algorithme naît, est éprouvé, vieillit, puis tombe. On choisit donc des standards publics, on garde la possibilité d'en changer (**crypto agility**), et on planifie la retraite de ce qui s'affaiblit : longueur des clés, fin de SHA-1, migration post-quantique.
`, x: `
- Repère le verbe : « confidential » → public key du destinataire. « prove who sent it » → private key de l'émetteur.
- Les deux à la fois : signer avec sa private key, **puis** chiffrer avec la public key du destinataire.
- « Fast encryption of large files » → AES. « Exchange a key over an insecure network » → Diffie-Hellman ou RSA.
- « Low power device » → ECC.
- « Same plaintext gives same ciphertext » → ECB, à éviter.
- « Encrypt and authenticate at once » → AES-GCM.
- **IV / nonce** : valeur unique qui évite les motifs. Réutilisée, elle casse la sécurité.
- **One-time pad** : incassable si la clé est aléatoire, aussi longue que le message, utilisée une seule fois et secrète.
- Substitution = **confusion**. Transposition = **diffusion**.
- **Steganography** : cacher l'existence du message. Ce n'est pas de l'encryption (chiffrement).
` },
"3.6b": { i: `
La public key règle un problème et en crée un autre : comment savoir que **cette** public key est bien celle de ta banque ? Ève peut publier la sienne en disant « je suis la banque ».
Le certificat est la réponse. C'est une carte d'identité : un nom, une public key, une date, et le tampon d'une autorité que tout le monde reconnaît. Ton navigateur connaît une centaine d'autorités et remonte la chaîne jusqu'à l'une d'elles.
La racine est si précieuse qu'on la garde **éteinte dans un coffre**. Elle ne sert qu'à signer des autorités intermédiaires. Si l'une d'elles est compromise, on la révoque sans détruire toute la confiance.
Une clé se gère comme une clé de maison. Qui l'a ? Combien de doubles ? Que faire si on la perd ? Quand change-t-on la serrure ? La plupart des échecs de cryptographie viennent de là, pas des mathématiques : une clé laissée dans le code, jamais changée, ou sauvegardée à côté des données.
`, x: `
- « The private key was stolen » → révoquer, puis réémettre avec une **nouvelle** paire.
- « Real-time revocation check » → OCSP. « Large list, may be outdated » → CRL.
- « User lost the key and data is encrypted » → key recovery / escrow, prévu à l'avance.
- « No single person should be able to recover the key » → M of N, split knowledge.
- « Past sessions stay safe even if the server key leaks » → forward secrecy.
- **Expired** (expiré) ≠ **revoked** (révoqué). Les deux se refusent.
- **Web of trust** (PGP) : pas d'autorité centrale, les utilisateurs se portent garants entre eux.
` },
"3.7": { i: `
L'attaquant cherche rarement à casser les mathématiques. Il cherche **un raccourci** : une clé mal choisie, un message rejoué, un bruit électrique, un utilisateur pressé.
Classe les attaques par ce que l'attaquant possède. Il n'a que du chiffré ? Il lui faut des statistiques ou de la brute force. Il a aussi le texte clair correspondant ? Il peut chercher la clé. Il peut faire chiffrer ce qu'il veut ? Il a encore plus d'informations. Plus il choisit, plus l'attaque est puissante.
D'autres attaques évitent complètement l'algorithme. La **side-channel** écoute la carte à puce : elle consomme un peu plus pour un 1 que pour un 0. Le **pass the hash** ne cherche pas le password : Windows accepte l'empreinte, donc l'empreinte suffit. Le **golden ticket** fabrique un faux passeport avec le tampon officiel volé.
Enfin, le **ransomware** retourne la cryptographie contre toi. L'algorithme est solide, il n'y a rien à casser. Ta seule bonne carte est un backup (sauvegarde) qu'il n'a pas pu atteindre, et que tu as déjà testé.
`, x: `
- « Attacker has pairs of plaintext and ciphertext » → known plaintext. « chooses » → chosen.
- « Two different inputs give the same hash » → collision, birthday attack.
- « Power consumption », « timing », « electromagnetic » → side-channel.
- « Captured and sent again » → replay. Parade : nonce, horodatage.
- « 2DES » → meet-in-the-middle.
- « krbtgt » → golden ticket. « Service account hash » → silver ticket.
- Meilleure parade à la brute force : allonger la clé. Chaque bit **double** le travail.
- Ransomware : isoler, préserver, évaluer, restaurer depuis une copie saine. Payer est une décision de direction.
` },
"3.8": { i: `
Un attaquant qui touche ta machine a déjà presque gagné. Il débranche le disque, branche une clé, redémarre sur son système. C'est pourquoi l'examen consacre autant de place aux murs, aux portes et au feu.
Raisonne en cercles, de la rue jusqu'au serveur. Dehors, on **décourage** : éclairage, clôture, allées dégagées. À l'entrée, on **filtre** : accueil, badge, sas. Dans les couloirs, on **détecte**. Devant la salle, on **retarde**. Chaque cercle donne du temps à la réaction.
Le lieu compte avant même la construction : zone inondable, aéroport voisin, criminalité, distance des secours. Un bâtiment discret, sans enseigne « Datacenter », vaut mieux qu'une forteresse affichée.
Le feu suit une logique de vies puis de matériel. On détecte tôt, on évacue, on coupe, on éteint. L'eau abîme les serveurs, mais elle est sans danger pour les gens. Le gaz protège les serveurs, mais certains asphyxient.
## Lieux à protéger
- **Wiring closets / IDF** : fermés, sans stockage, surveillés. Un branchement discret y donne tout le réseau.
- **Media storage** : température et humidité stables, coffre ignifugé pour supports, registre des sorties.
- **Restricted areas** : visiteurs accompagnés, bureau propre, écran orienté.
- **Environnement** : séisme, inondation, tempête, mais aussi grève, émeute, coupure volontaire.
`, x: `
- « Which comes FIRST? » → la sécurité des personnes, puis le confinement.
- « Best suppression for a staffed data center » → preaction, ou gaz propre sans danger pour l'homme.
- « Dropped ceiling », « raised floor » : le mur doit aller **from slab to slab** (de la dalle du sol à celle du plafond), sinon on passe par-dessus.
- « Data center location » → **center of the building**, étage du milieu.
- « Power problem lasting days » → générateur. « A few minutes » → UPS.
- **Glass** : tempered (trempé), laminated (feuilleté), wired (armé). **Locks** : key, combination, electronic, biometric.
- **MTTR et MTBF** guident le choix des équipements de secours.
` },
"3.10": { i: `
Un système vit des années. L'erreur classique est de ne penser à sa sécurité que le jour de la mise en service, comme on poserait une alarme sur une maison déjà construite sans portes.
À chaque étape, une question de sécurité. **Needs** (besoins) : quelles obligations, quelles données ? **Requirements** (exigences) : quels contrôles, mesurables comment ? **Design** (conception) : quelles threats (menaces) ? **Development** (réalisation) : qui a accès au code ? **Integration** : que se passe-t-il aux frontières ? **Verification and validation** : conforme, et utile ? **Deployment** (déploiement) : qui autorise ? **Operations** (exploitation) : qui surveille et corrige ? **Retirement** (retrait) : où vont les données ?
Le retrait est l'étape la plus oubliée. On éteint le serveur, mais la base reste sur la baie, le service account reste actif et la règle du firewall reste ouverte. Trois ans plus tard, quelqu'un la trouve.
`, x: `
- « When should security be considered? » → **from the first phase** (dès le début), puis à chaque étape.
- « Built according to specifications » → verification. « Solves the customer's problem » → validation.
- « A system is retired. What should be done FIRST? » → **identify, migrate or archive the data** selon la retention policy, avant de détruire.
- **Stakeholders** : ceux qui utilisent, paient, exploitent, contrôlent ou subissent. Les oublier fait échouer la validation.
` }
});
DATA.cours[3].splice(DATA.cours[3].findIndex(l => l.id === "3.5") + 1, 0, { id: "3.5b", o: ["3.5"], t: "Embarqué, distribué, edge, HPC, IA", en: "Embedded, distributed, HPC, edge and AI systems", min: 9, c: `
Le programme cite chacune de ces architectures. Une question peut n'en demander que la faiblesse.
| Architecture | Faiblesse typique | Réponse |
| Embedded | Firmware rarement mis à jour, accès physique | Secure boot (démarrage sécurisé), mise à jour signée, segmentation |
| Distributed / peer-to-peer | Confiance entre nœuds, surface large | Mutual authentication, encryption (chiffrement), contrôle local |
| Edge / fog | Sites petits, peu gardés, liens instables | Encryption au repos, remote wipe (effacement à distance), gestion centralisée |
| High-performance computing | Partage entre équipes, performance avant sécurité | Isoler les projets, contrôler l'ordonnanceur, réseau séparé |
| Grid | Machines de volontaires non maîtrisées | Ne pas y envoyer de données sensibles, vérifier les résultats |
| Microservices | Beaucoup d'échanges internes | mTLS, API gateway, identité par service |
| Client-based | Le client est chez l'attaquant | Ne rien lui confier d'important, valider côté serveur |
| Server-based | Cible concentrée | Hardening (durcissement), monitoring, load balancing |
| Cryptographic systems | Mauvais key management (gestion des clés), vieux algorithmes | Standards publics, HSM, rotation |
| Mobile | Perte, applis douteuses | MDM, container, encryption |
## Embedded and real-time systems (embarqué, temps réel)
**RTOS** : système temps réel, chez qui la réponse à temps passe avant tout. **SoC** : tout sur une puce. **FPGA** : circuit reprogrammable, donc configuration à protéger. Souvent, on ne peut ni installer d'agent ni redémarrer.
## Artificial intelligence (IA)
| Attaque | Quand | Effet |
| Data / model poisoning | Entraînement | Le modèle apprend faux |
| Evasion (adversarial example) | Utilisation | Une entrée piégée trompe le modèle |
| Model inversion | Utilisation | On retrouve des training data (données d'entraînement) |
| Model extraction | Utilisation | On copie le modèle en l'interrogeant |
| Prompt injection | Utilisation | Une consigne cachée détourne l'assistant |
Parades : provenance des données, tests adverses, input validation (validation des entrées) et des sorties, least privilege (moindre privilège) pour ce que l'IA peut déclencher, **human in the loop** (humain dans la boucle) pour les décisions importantes.
27 Les systèmes autonomes, l'adversarial AI et le model poisoning sont cités dans le programme 2027.
= Question « quel est le plus grand risque ? » sur un système qu'on ne peut pas corriger : l'exposition. Donc réponse : isoler.
` });
DATA.plus["3.5b"] = { i: "", x: `
- « The device cannot be patched » → segmentation et surveillance, pas « installer un antivirus ».
- « Edge location stolen » → **encryption at rest** et **remote wipe**.
- « Service-to-service authentication » → mTLS ou jetons signés de courte durée.
- « Training data came from an untrusted source » → poisoning.
- « AI makes hiring decisions » → biais, transparence, revue humaine : c'est aussi une question d'éthique et de droit.
` };
