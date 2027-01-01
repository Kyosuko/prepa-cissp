// Domaine 3
DATA.cours[3] = [
{ id: "3.1", o: ["3.1"], t: "Principes de conception sécurisée", en: "Secure design principles", min: 9, c: `
| Principe | En clair |
| Threat modeling | Penser aux menaces dès le dessin |
| Least privilege | Juste les droits nécessaires |
| Defense in depth | Plusieurs couches différentes, en série |
| Secure defaults | Sûr dès la sortie du carton |
| Fail securely | En cas de panne, on reste protégé |
| Separation of duties | Pas de pouvoir complet pour une seule personne |
| Keep it simple and small | Moins de complexité, moins de failles (flaws) |
| Zero trust | Ne jamais faire confiance, toujours vérifier |
| Trust but verify | L'ancien modèle, à surveiller |
| Privacy by design | La privacy (vie privée) dès la conception, par défaut |
| Shared responsibility | Chacun sa part avec le cloud provider (fournisseur cloud) |
| SASE | Réseau et sécurité fusionnés dans le cloud (SD-WAN + SWG, CASB, FWaaS, ZTNA) |
## Fail secure ou fail safe ?
- **Fail secure / fail closed** : la panne bloque. Pour un firewall.
- **Fail safe / fail open** : la panne ouvre. Pour une **porte de secours**, car la vie humaine passe d'abord.
- **Fail soft** : on coupe le composant touché, le reste continue.
## Zero trust
Micro-segmentation, identité forte, évaluation à chaque accès. **Policy Decision Point** (décide) et **Policy Enforcement Point** (applique), selon NIST SP 800-207.
! « Security through obscurity » n'est jamais la bonne réponse. Principe de Kerckhoffs : tout peut être public, sauf la clé.
27 S'ajoutent rotation of duties et two-person integrity.
` },
{ id: "3.2", o: ["3.2"], t: "Modèles de sécurité", en: "Security models", min: 12, c: `
## Les quatre à connaître par cœur
| Modèle | Protège | Règles |
| Bell-LaPadula | Confidentiality | No read up (simple), no write down (star) |
| Biba | Integrity | No read down (simple), no write up (star) |
| Clark-Wilson | Integrity | Access triple : subject, program, object. Well-formed transactions, separation of duties |
| Brewer-Nash (Chinese Wall) | Conflict of interest (conflit d'intérêts) | Les accès changent selon ce que tu as déjà lu |
= **Simple** parle de lire, **star (*)** parle d'écrire. Biba est l'inverse exact de Bell-LaPadula.
- Bell-LaPadula, **strong star** : lecture et écriture seulement à son niveau.
- Clark-Wilson : **CDI** (donnée contrôlée), **UDI** (non contrôlée), **IVP** (vérifie), **TP** (transforme).
## Les autres
| Modèle | Idée |
| State machine | Le système part d'un état sûr et y reste à chaque transition |
| Information flow | Suit les flux entre niveaux. Base de Bell-LaPadula et Biba |
| Noninterference | Ce que fait le niveau haut ne se voit pas en bas. Contre les covert channels |
| Goguen-Meseguer | La théorie qui fonde la noninterference |
| Lipner | Confidentiality et integrity ensemble : combine Bell-LaPadula et Biba |
| Take-Grant | Graphe : take, grant, create, remove |
| Graham-Denning | 8 règles pour créer et supprimer sujets et objets |
| Harrison-Ruzzo-Ullman | Droits dans une matrice, étend Graham-Denning |
| Access control matrix | Lignes : sujets (capabilities). Colonnes : objets (ACL) |
| Sutherland | Integrity, en empêchant les interférences |
- Assembler deux systèmes sûrs : **cascading** (la sortie de l'un entre dans l'autre), **feedback** (aller-retour entre les deux), **hookup** (vers l'autre et vers l'extérieur).
## Covert channels (canaux cachés)
**Covert timing channel** : signal par le temps. **Covert storage channel** : signal par un espace partagé. Le timing est le plus difficile à détecter.
! Militaire et secret : Bell-LaPadula. Banque et exactitude des données : Clark-Wilson. Consultants chez deux clients concurrents : Brewer-Nash.
` },
{ id: "3.3", o: ["3.3", "3.4"], t: "Contrôles et capacités des systèmes", en: "Controls selection and security capabilities", min: 10, c: `
## Trusted computing base (base de confiance)
- **TCB** (Trusted Computing Base) : tout ce qui fait respecter la policy (politique), matériel, firmware, logiciel.
- **Security perimeter** : la frontière du TCB. On la traverse par un **trusted path**.
- **Reference monitor** : le concept qui contrôle chaque accès. **Security kernel** : sa mise en œuvre. Il doit être complet, isolé et vérifiable.
## Evaluation criteria (critères d'évaluation)
**Common Criteria (ISO 15408)** : **PP** (ce que veut le client), **ST** (ce que promet le vendeur), **TOE** (le produit testé).
| EAL | Niveau |
| 1 | Functionally tested |
| 2 | Structurally tested |
| 3 | Methodically tested and checked |
| 4 | Methodically designed, tested and reviewed |
| 5 | Semiformally designed and tested |
| 6 | Semiformally verified design and tested |
| 7 | Formally verified design and tested |
- L'EAL mesure l'**assurance** (la profondeur de l'évaluation), pas la quantité de sécurité.
- **Certification** : évaluation technique. **Accreditation / authorization (ATO)** : la direction (senior management) accepte officiellement.
## CPU and memory protection (processeur et mémoire)
| Mécanisme | Effet |
| Rings (0 à 3) | Kernel (noyau) en 0, utilisateur en 3 |
| Process isolation | Chaque processus a son espace mémoire |
| ASLR | Adresses aléatoires |
| DEP / NX | La zone de données ne s'exécute pas |
| TPM | Puce qui garde des clés et mesure le démarrage |
| HSM | Boîtier dédié, inviolable, pour gérer les clés |
| Secure enclave (TEE) | Zone isolée, même du système |
- **TPM** : **binding** (clé liée à la puce), **sealing** (déchiffre seulement si l'état mesuré est le bon), **attestation** (prouve l'état à distance).
- **Secure boot** refuse un code non signé. **Measured boot** enregistre ce qui a démarré.
27 Les HSM sont nommés dans le programme 2027.
` },
{ id: "3.5", o: ["3.5"], t: "Vulnérabilités des architectures", en: "Vulnerabilities of security architectures", min: 14, c: `
## Cloud
| Modèle | Le client gère | Le vendor (fournisseur) gère |
| IaaS | OS, applis, données, identités | Matériel, réseau physique, hyperviseur |
| PaaS | Applis, données, identités | + OS et runtime |
| SaaS | Données, identités, réglages | Presque tout |
= Quel que soit le modèle, le client reste responsable de **ses données et de ses accès**.
**Deployment models** (déploiement) : public, private, community, hybrid.
- Les 5 traits du cloud selon le NIST : **on-demand self-service** (tu te sers seul), **broad network access** (par le réseau, avec tout appareil), **resource pooling** (matériel partagé entre clients), **rapid elasticity** (grandit et rétrécit vite), **measured service** (on paie ce qu'on utilise).
- **Vertical scaling, scale up** : une machine plus puissante. **Horizontal scaling, scale out** : plus de machines.
- **Cloud broker** : un intermédiaire entre les clients et les fournisseurs. **Cloud auditor** : celui qui contrôle.
## Virtualisation et containers
- **Type 1 hypervisor** (bare metal) : sur le matériel, plus sûr. **Type 2 hypervisor** (hosted) : au-dessus d'un OS.
- Risques : **VM escape**, **VM sprawl** (machines oubliées), données dans les snapshots.
- **Container** : partage le kernel de l'hôte, isolation plus faible. Images signées et scannées, pas de root, registre privé.
- **Serverless / FaaS** : plus d'OS à gérer, mais droits trop larges et entrées non validées.
- **Microservices** : l'API est l'attack surface (surface d'attaque). API gateway, mTLS, rate limiting (limitation de débit).
## ICS, OT, IoT
- **SCADA** (longue distance), **DCS** (un site), **PLC** (automate). Protocoles sans sécurité à l'origine : **Modbus**, **DNP3**.
- Priorité en OT : **safety** (sécurité des personnes) et **availability** (disponibilité), puis integrity. Un scan actif ou un patch (correctif) non testé peut arrêter l'usine.
- Bonne réponse type : **segmentation** (modèle Purdue, DMZ industrielle), **data diode** (la donnée sort, rien n'entre), monitoring (surveillance) passif, accès distant contrôlé.
- **IoT** : passwords par défaut, pas de mise à jour. Changer les identifiants et isoler sur un VLAN.
## Databases (bases de données)
- **Aggregation** : assembler des infos anodines pour en obtenir une sensible.
- **Inference** : **déduire** l'info sensible.
- Parades : **polyinstantiation**, **partitioning** (cloisonnement), **noise** (bruit), **content-dependent control** (selon le contenu).
## Autres
- **Client-based** : applets, cache local, XSS. **Server-based** : contrôle des flux.
- **Distributed system** (système distribué) : confiance entre nœuds, encryption (chiffrement) partout. **Edge** : sites peu protégés physiquement.
- **TOCTOU / race condition** : l'état change entre la vérification et l'usage.
- **Emanations** : TEMPEST, **Faraday cage**, **white noise** (bruit blanc), **control zone**.
27 OT, systèmes autonomes, **adversarial AI** (tromper un modèle avec une entrée piégée) et **model poisoning** (corrompre les training data = données d'entraînement).
` },
{ id: "3.6", o: ["3.6"], t: "Cryptographie : symétrique et asymétrique", en: "Cryptographic solutions", min: 14, c: `
| | Symmetric | Asymmetric |
| Clés | Une shared key (clé partagée) | Public key et private key |
| Vitesse | Rapide | Lent |
| Force | Volume de données | Key exchange (échange de clé), signature |
| Faiblesse | Distribuer la clé | Coût de calcul |
| Nombre de clés | n(n−1)/2 | 2n |
= **Hybrid cryptography** : l'asymmetric échange une **session key**, le symmetric chiffre les données. C'est TLS.
## Symmetric (une clé partagée)
| Algo | Bloc | Clé | Statut |
| AES | 128 | 128, 192, 256 | Le standard |
| 3DES | 64 | 112 ou 168 | Abandonné |
| DES | 64 | 56 | Cassé |
| Blowfish | 64 | 32 à 448 | Ancien |
| Twofish | 128 | 128 à 256 | Sûr |
| RC4 | Stream | Variable | Cassé |
| ChaCha20 | Stream | 256 | Moderne |
Modes : **ECB** (motifs visibles, à éviter), **CBC** (chaîné, IV), **CTR** (parallèle), **GCM** (chiffre **et** authentifie).
## Asymmetric (deux clés)
- **RSA** : factorisation de grands nombres. **Diffie-Hellman** : key exchange, sans authentication, donc vulnérable au MITM. **ElGamal** : logarithme discret. **ECC** : même force avec des clés plus courtes, idéal mobile et IoT (256 bits ECC ≈ 3072 bits RSA).
## Qui utilise quelle clé ?
| But | Clé utilisée |
| Confidentiality | La **public key** du destinataire (recipient) |
| Signature | La **private key** de l'émetteur (sender), sur le hash |
| Vérifier la signature | Public key de l'émetteur |
## Hash
**One-way** (sens unique), **fixed length** (taille fixe), **collision resistant** (deux messages ne donnent pas le même hash). MD5 (128) et SHA-1 (160) : cassés. SHA-2, SHA-3 : bons. **Salt** : contre les rainbow tables. **HMAC** : hash + clé secrète.
## Post-quantum (post-quantique)
- **Shor** casse RSA, DH, ECC. **Grover** divise par deux la force du symétrique : passe à AES-256.
- Standards NIST d'août 2024 : **ML-KEM** (FIPS 203, key exchange), **ML-DSA** (FIPS 204) et **SLH-DSA** (FIPS 205) pour la signature.
- **Calendrier du NIST** (IR 8547, version finale du 27 octobre 2026) : RSA, ECC et Diffie-Hellman sont **deprecated** (dépréciés) après 2030 et **disallowed** (interdits) après 2035. **HQC** (secours de ML-KEM) et **FN-DSA** (futur FIPS 206) sont encore en préparation.
- Par où commencer : **cryptographic inventory** (où utilise-t-on la crypto ?), données à longue durée de vie d'abord, exigence (requirement) dans les achats.
- « Harvest now, decrypt later » : les données à longue durée de vie sont déjà exposées.
- **QKD** : distribuer une clé par la physique quantique. Une écoute se voit.
27 La cryptographie post-quantique est nommée dans le programme 2027.
` },
{ id: "3.6b", o: ["3.6"], t: "PKI et gestion des clés", en: "PKI and key management", min: 9, c: `
| Élément | Rôle |
| CA | Signe et émet les certificats |
| Root CA | Root of trust (racine de confiance), gardée **offline** (hors ligne) |
| Intermediate CA | Émet au quotidien, limite les dégâts |
| RA | Vérifie l'identité avant émission. Ne signe pas |
| CRL | Liste des certificats révoqués, téléchargée |
| OCSP | Vérification en temps réel. **Stapling** : le serveur fournit la réponse |
- Certificat **X.509** : la public key d'une entité, signée par la CA.
- **Vérifier** un certificat : signature de la CA, dates, nom, révocation.
- **Certificate pinning** : n'accepter qu'un certificat connu.
- Niveaux de vérification : **DV** (le domaine seulement), **OV** (l'organisation), **EV** (contrôle poussé).
- **Cryptoperiod** : la durée de vie prévue d'une clé. Ensuite, on la change.
- Formats : **DER** (binaire), **PEM** (texte, le plus courant), **PFX / P12** (peut contenir la private key : à protéger), **P7B** (texte, sans private key).
- **Digital Signature Standard, DSS** (FIPS 186-5) : trois algorithmes acceptés, **RSA**, **ECDSA**, **EdDSA**. L'ancien DSA ne sert plus à signer.
## Life cycle (cycle de vie) d'une clé
**Generation** (création), **distribution**, **storage** (stockage), **use** (usage), **rotation**, **revocation** (révocation), **destruction**.
- **Certificats TLS publics** : durée maximale de 200 jours depuis mars 2026, 100 jours à partir du 15 mars 2027, 47 jours en 2029. Le renouvellement à la main ne tient plus : on l'**automatise** et on inventorie.
- **Key escrow** : un tiers garde une copie. **Recovery agent** : peut la récupérer. **M of N** : il faut M personnes sur N.
- **Perfect forward secrecy** : la compromission (compromise) d'une clé à long terme ne déchiffre pas les anciennes sessions (DHE, ECDHE).
- Une clé se garde **séparée** des données, idéalement dans un HSM.
! Un collaborateur a perdu sa private key ? On **revoke** (révoque) d'abord le certificat, puis on en émet un nouveau.
! La private key de signature ne se met pas sous séquestre, sinon la nonrepudiation tombe.
` },
{ id: "3.7", o: ["3.7"], t: "Attaques cryptanalytiques", en: "Cryptanalytic attacks", min: 9, c: `
| Attaque | L'attaquant a |
| Ciphertext only | Seulement du chiffré. Le plus dur |
| Known plaintext | Des couples clair / chiffré |
| Chosen plaintext | Il fait chiffrer ce qu'il veut |
| Chosen ciphertext | Il fait déchiffrer ce qu'il veut |
| Frequency analysis | Les statistiques de la langue. Contre les substitutions simples |
| Brute force | Toutes les clés. Parade : clé plus longue |
| Birthday | Collisions de hash. Parade : hash plus long |
| Meet-in-the-middle | La double encryption (2DES) |
| Side-channel | Consommation, temps, rayonnement |
| Fault injection | Provoquer une erreur matérielle |
| Timing | Le temps de calcul révèle la clé |
| Implementation | Le défaut est dans le code, pas dans l'algorithme |
| Replay | Rejouer un message. Parade : horodatage, nonce, numéro de séquence |
| Man-in-the-middle | S'intercaler. Parade : mutual authentication, certificats |
| Pass the hash | Réutiliser le hash NTLM sans connaître le password |
## Kerberos
- **Golden ticket** : faux TGT, grâce au hash du compte **krbtgt**. Parade : changer ce password deux fois.
- **Silver ticket** : faux ticket pour **un service**, grâce au hash de ce service.
- **Pass the ticket** : réutiliser un ticket volé dans la mémoire. **Overpass the hash** : demander un vrai TGT avec un hash volé.
- **ASREPRoast** : viser les comptes sans **preauthentication**, puis casser la réponse offline.
- **Kerberoasting** : casser offline (hors ligne) le password d'un service account. Parade : passwords longs, comptes gérés (gMSA).
## Ransomware
Backups offline ou **immutable** (non modifiables), et testés, segmentation, EDR, least privilege (moindre privilège). Payer ne garantit rien et relève d'une décision de la direction (senior management) avec le juridique (legal).
= Rainbow table : on y répond par le **salt**. Brute force en ligne : par le verrouillage et le MFA.
` },
{ id: "3.8", o: ["3.8", "3.9"], t: "Sécurité physique des sites", en: "Site and facility design", min: 11, c: `
Ordre des contrôles : **deter, deny, detect, delay**, puis determine et decide.
**CPTED** : prévenir le crime par l'aménagement. Natural access control, natural surveillance, territorial reinforcement.
## Restricted areas (salles sensibles)
- Salle serveur : au centre du bâtiment, ni sous-sol (inondation) ni dernier étage (toit, incendie). Température 18 à 27 °C, humidité 40 à 60 %. Trop sec : **static electricity**. Trop humide : **condensation**, corrosion.
- **Positive pressure** : l'air sort quand on ouvre, la poussière n'entre pas.
- **Hot aisle / cold aisle** : une allée pour l'air froid, une pour l'air chaud, jamais mélangées.
- **Wiring closet** : verrouillé, sans stockage, un par étage à la verticale.
- **Evidence storage** : accès restreint, journalisé, chain of custody (chaîne de possession).
## Fire (feu)
| Classe US | Combustible | Extinction |
| A | Common combustibles : bois, papier | Water (eau) |
| B | Liquids (liquides) | CO2, foam (mousse), dry chemical (poudre) |
| C | Electrical (électrique) | Nonconductive : CO2, clean agent (gaz propre) |
| D | Metals (métaux) | Dry powder (poudre spéciale) |
| K | Kitchen (cuisine) | Wet chemical (agent alcalin) |
! Ce sont les classes **américaines**, celles de l'examen. En Europe, la classe C désigne les gaz et la classe F la cuisine.
| Réseau d'eau | Fonctionnement |
| Wet pipe | Toujours plein d'eau. Risque de fuite (leak) et de gel (freezing) |
| Dry pipe | Air sous pression, puis eau. Zones froides |
| Deluge | Grosses quantités. **Jamais** en salle serveur |
| Preaction | Deux déclencheurs. **Le meilleur choix** en salle informatique |
- **Detectors** : heat (chaleur), smoke (fumée), flame (flamme). **Aspirating** : le plus précoce. Halon interdit (couche d'ozone), remplacé par FM-200, Inergen, Argonite.
- Quatre stades : incipient, smoke, flame, heat. Plus tôt on détecte, moins ça coûte.
## Power (électricité)
| Terme | Sens |
| Fault / Blackout | Coupure courte / longue |
| Sag / Brownout | Baisse courte / longue |
| Spike / Surge | Hausse courte / longue |
**UPS** : prend le relais tout de suite, quelques minutes. **Generator** : prend la suite sur la durée.
- **Double-conversion UPS** : tout passe par la batterie en permanence, donc aucune coupure. **Line-interactive UPS** : la batterie n'intervient qu'en cas de panne.
! Une personne est dans la salle ? Le CO2 est mortel. La vie d'abord.
` },
{ id: "3.10", o: ["3.10"], t: "Cycle de vie des systèmes", en: "Information system lifecycle", min: 5, c: `
Ordre officiel :
- Stakeholders' needs and requirements
- Requirements analysis
- Architectural design
- Development / implementation
- Integration
- Verification and validation
- Transition / deployment
- Operations and maintenance
- Retirement / disposal
| Mot | Question |
| Verification | Construit-on le produit **correctement** ? (conforme aux specs) |
| Validation | Construit-on le **bon** produit ? (répond au besoin) |
! La sécurité entre **dès le premier point**. Si une question propose « au moment des exigences (requirements) », c'est presque toujours la bonne réponse.
- Au retrait : migration ou archivage des données, destruction des supports, retrait des accès, mise à jour de l'inventaire.
` }
];

