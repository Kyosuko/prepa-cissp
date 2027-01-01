// Lexique de l'examen. Une ligne : domaine|terme anglais|sens français|explication courte|autres formes séparées par ;
DATA.lexique = `
1|CIA triad|les trois piliers|Confidentiality, integrity, availability|
1|confidentiality|confidentialité|Seules les personnes autorisées lisent|
1|integrity|intégrité|Rien n'est modifié sans autorisation|
1|availability|disponibilité|C'est accessible quand on en a besoin|
1|authenticity|authenticité|Ça vient vraiment de qui le prétend|
1|nonrepudiation|non-répudiation|L'auteur ne peut pas nier son action|non-repudiation
1|accountability|le fait de répondre de|Répondre du résultat. Ne se délègue jamais|accountable
1|responsibility|responsabilité de faire|Exécuter la tâche. Se délègue|responsible
1|governance|gouvernance|Qui décide, et qui répond de quoi|
1|senior management|direction générale|Signe la policy, accepte le risque, répond de tout|upper management;executive management;senior leadership;executives
1|board of directors|conseil d'administration|Au-dessus de la direction, fixe le cap|
1|stakeholder|partie prenante|Toute personne concernée par la décision|stakeholders
1|due diligence|se renseigner avant|Étudier les risques avant de décider|
1|due care|agir avec prudence|Faire ce qu'une personne prudente ferait|
1|negligence|négligence|Ne pas avoir fait ce qu'il fallait|negligent
1|liability|responsabilité juridique|Devoir réparer devant la loi|liable
1|policy|politique|Ce que veut la direction : court, obligatoire, sans technique|policies;security policy
1|standard|norme, ou habituel|Document : exigence précise et obligatoire. Adjectif : ordinaire|standards
1|baseline|niveau minimum|Réglage minimum obligatoire pour un type de système|baselines
1|procedure|procédure|Les étapes, une par une|procedures
1|guideline|recommandation|Un conseil, pas une obligation|guidelines
1|acceptable use policy|charte d'utilisation|Ce que l'utilisateur a le droit de faire|AUP
1|framework|cadre de référence|Un modèle pour organiser la sécurité|frameworks
1|safeguard|mesure de protection|Réduit le risque avant l'incident|safeguards;countermeasure;countermeasures
1|security control|mesure de sécurité|Faux ami : « control » veut dire mesure, pas vérification|security controls
1|compensating control|mesure de remplacement|Remplace celle qu'on ne peut pas mettre|compensating controls
1|preventive control|mesure qui empêche|Bloque avant que ça arrive|preventive controls;preventive
1|detective control|mesure qui repère|Signale pendant ou après|detective controls;detective
1|corrective control|mesure qui répare|Remet en ordre après|corrective controls
1|deterrent control|mesure qui décourage|Fait renoncer l'attaquant|deterrent controls;deterrent
1|directive control|mesure qui ordonne|Une policy, un panneau|directive controls
1|recovery control|mesure qui restaure|Ramène au fonctionnement normal|recovery controls
1|administrative control|mesure d'organisation|Règles, formation, embauche|administrative controls
1|technical control|mesure technique|Firewall, encryption, droits|technical controls;logical control;logical controls
1|physical control|mesure physique|Porte, garde, clôture|physical controls
1|asset|actif, bien|Tout ce qui a de la valeur|assets
1|threat|menace|Ce qui peut causer un dégât|threats
1|threat actor|auteur de la menace|Celui qui agit|threat actors;threat agent
1|threat vector|chemin d'attaque|Par où passe l'attaque|threat vectors;attack vector
1|vulnerability|vulnérabilité, faiblesse|Ce que la menace peut exploiter|vulnerabilities
1|exposure|exposition|Être à la portée de la menace|
1|likelihood|probabilité|La chance que ça arrive|
1|inherent risk|risque brut|Avant toute mesure|
1|residual risk|risque restant|Ce qui reste après les mesures|
1|risk appetite|goût du risque|Ce qu'on veut bien prendre|
1|risk tolerance|écart accepté|La marge autour de l'appetite|
1|risk assessment|évaluation des risques|Identifier, analyser, classer|
1|risk analysis|analyse de risque|Mesurer probabilité et impact|
1|risk management|gestion des risques|Le cycle complet, du repérage au suivi|
1|risk register|registre des risques|La liste suivie, avec un responsable par risque|
1|risk owner|responsable du risque|Celui qui décide et qui signe|risk owners
1|risk mitigation|réduction du risque|Mettre une mesure pour le diminuer|mitigate;mitigates;mitigation
1|risk transfer|transfert du risque|Assurance ou sous-traitance|transfer the risk;risk transference
1|risk avoidance|éviter le risque|Renoncer à l'activité|avoid the risk
1|risk acceptance|accepter le risque|Une décision écrite de la direction|accept the risk;accepts the risk
1|risk deterrence|décourager|Audits, caméras, sanctions annoncées|
1|risk matrix|matrice des risques|Probabilité en face d'impact|heat map
1|quantitative analysis|analyse chiffrée|En argent : SLE, ALE|quantitative
1|qualitative analysis|analyse par avis|Faible, moyen, élevé|qualitative
1|single loss expectancy|perte pour un incident|SLE = valeur × part détruite|SLE
1|annualized loss expectancy|perte par an|ALE = SLE × ARO|ALE
1|annualized rate of occurrence|nombre de fois par an|Une fois tous les 10 ans : 0,1|ARO
1|exposure factor|part détruite|En pourcentage de la valeur|EF
1|cost-benefit analysis|analyse coût et bénéfice|La mesure vaut-elle son prix ?|cost-effective
1|business impact analysis|analyse d'impact|Ce qui est critique, et en combien de temps|BIA
1|maximum tolerable downtime|arrêt maximal supportable|Fixé par le métier|MTD;MTPD
1|recovery time objective|délai pour redémarrer|Choisit le site de secours|RTO
1|recovery point objective|données qu'on accepte de perdre|Choisit la fréquence des backups|RPO
1|work recovery time|temps de vérification|Entre le redémarrage et le travail réel|WRT
1|business continuity plan|plan de continuité|Garder le métier en vie|BCP;business continuity
1|threat modeling|modélisation des menaces|Penser aux attaques dès le dessin|
1|spoofing|usurpation|Se faire passer pour un autre|spoofed
1|tampering|altération|Modifier sans droit|tamper;tampered
1|repudiation|nier|Dire « ce n'est pas moi »|
1|information disclosure|divulgation|Une donnée est vue par la mauvaise personne|disclosure;disclose;disclosed
1|denial of service|déni de service|Rendre indisponible|DoS;DDoS
1|elevation of privilege|gain de droits|Obtenir plus de droits que prévu|
1|supply chain|chaîne d'approvisionnement|Tous ceux dont ton produit dépend|
1|third party|tiers|Une entreprise extérieure|third parties;third-party
1|vendor|fournisseur, éditeur|Celui qui vend le produit|vendors;supplier;suppliers
1|contractor|prestataire|Travaille pour toi sans être salarié|contractors
1|outsourcing|sous-traitance|Confier le travail, pas l'accountability|outsource;outsourced
1|service level agreement|accord de niveau de service|Des chiffres et des pénalités|SLA
1|nondisclosure agreement|accord de confidentialité|Interdit de révéler|NDA
1|right to audit|droit d'audit|À écrire dans le contrat|
1|social engineering|manipulation des gens|Tromper une personne plutôt qu'une machine|
1|phishing|hameçonnage|Faux mail de masse|
1|spear phishing|hameçonnage ciblé|Un mail écrit pour toi|
1|whaling|hameçonnage d'un dirigeant|Vise le PDG ou le directeur financier|
1|vishing|hameçonnage par téléphone|V comme voice|
1|smishing|hameçonnage par SMS|SMS + phishing|
1|business email compromise|faux ordre par mail|Se fait passer pour un chef pour un virement|BEC
1|pretexting|histoire inventée|Un faux rôle pour obtenir une information|
1|tailgating|suivre sans autorisation|Entrer derrière quelqu'un, à son insu|
1|piggybacking|entrer avec son accord|La personne tient la porte|
1|dumpster diving|fouiller les poubelles|Parade : shredding|
1|shoulder surfing|regarder par-dessus l'épaule|Parade : filtre d'écran|
1|baiting|appât|Clé USB abandonnée|
1|watering hole|site piégé que la cible visite|On piège l'endroit où elle va boire|
1|typosquatting|nom de site avec une faute|gogle au lieu de google|
1|hoax|canular|Fausse alerte|
1|awareness|sensibilisation|Changer le comportement de tous|awareness training
1|training|formation, ou entraînement|Pour les gens : apprendre à faire. Pour une IA : apprendre avec des données|
1|separation of duties|séparation des tâches|Personne ne fait tout seul une opération sensible|segregation of duties;SoD
1|job rotation|rotation des postes|Détecte la fraude, réduit la dépendance|
1|mandatory vacation|congés obligatoires|Un remplaçant voit les anomalies|mandatory vacations
1|collusion|complicité|Deux personnes s'entendent pour frauder|
1|background check|vérification du passé|Avant l'embauche|background checks
1|onboarding|arrivée|Créer les accès, faire signer|
1|offboarding|départ|Couper les accès, récupérer le matériel|
1|termination|licenciement, fin de contrat|On coupe les accès au même moment|terminated
1|insider|personne de l'intérieur|Connaît déjà les lieux|insider threat;insiders
1|intellectual property|propriété intellectuelle|Patent, trademark, copyright, trade secret|
1|patent|brevet|Une invention, 20 ans, publiée|patents
1|trademark|marque|Un nom, un logo|trademarks
1|copyright|droit d'auteur|Un texte, du code|
1|trade secret|secret d'affaires|Tant qu'il reste secret|trade secrets
1|privacy|vie privée|Le droit de contrôler ses données|
1|personally identifiable information|données personnelles|Permettent d'identifier quelqu'un|PII;personal data
1|protected health information|données de santé|Protégées par HIPAA|PHI
1|data breach|fuite de données|Une violation confirmée|breach;breaches;breached
1|compliance|conformité|Respecter les règles|comply;compliant
1|regulation|réglementation|Règle imposée par l'État|regulations;regulatory
1|lawsuit|procès|Une action en justice|litigation
1|burden of proof|niveau de preuve exigé|Pénal : plus haut que civil|
1|beyond a reasonable doubt|au-delà du doute raisonnable|Le niveau du pénal|
1|preponderance of the evidence|plus probable que non|Le niveau du civil|
1|code of ethics|code d'éthique|Les quatre canons de l'ISC2|
1|gap analysis|analyse d'écart|Où on est, où on devrait être|
1|merger|fusion|Évaluer la cible avant de connecter|mergers
1|divestiture|cession|Séparer données et accès avant de vendre|
1|tactical plan|plan à un an|Entre strategic et operational|
2|data classification|classement des données|Selon la valeur et la sensibilité|classification;classified;classify
2|data owner|responsable de la donnée|Classe et décide qui accède|asset owner
2|data custodian|gardien technique|Applique : backups, droits|custodian;custodians
2|data steward|garant de la qualité|Le sens et l'exactitude des données|
2|data controller|responsable du traitement|Décide pourquoi et comment|
2|data processor|sous-traitant|Traite pour un autre|
2|data subject|personne concernée|Celle que les données décrivent|data subjects
2|data at rest|donnée stockée|AES|at rest
2|data in transit|donnée qui circule|TLS, IPsec|in transit;data in motion
2|data in use|donnée en mémoire|La plus dure à protéger|in use
2|marking|marquage lisible|Pour l'humain|
2|labeling|étiquetage système|Pour la machine|label;labels;labeled
2|data retention|durée de conservation|Aussi longtemps que nécessaire, pas plus|retention
2|disposal|mise au rebut|Détruire proprement en fin de vie|dispose
2|sanitization|nettoyage d'un support|Clear, purge ou destroy|sanitize;sanitized;media sanitization
2|data remanence|restes de données|Ce qui survit à l'effacement|remanence
2|clearing|effacement simple|Résiste aux outils ordinaires|
2|purging|effacement fort|Résiste même au laboratoire|
2|degaussing|démagnétisation|Inutile sur un SSD|degausser
2|shredding|broyage|Papier, disque|shred
2|cryptographic erase|effacement par la clé|On détruit la clé|crypto-shredding;crypto-erase
2|scoping|choisir ce qui s'applique|Retirer ce qui ne concerne pas|
2|tailoring|adapter|Ajuster les contrôles restants|
2|data loss prevention|anti-fuite|Repère et bloque une donnée sensible qui sort|DLP
2|digital rights management|droits attachés au fichier|Suivent le fichier partout|DRM
2|CASB|contrôle entre utilisateur et cloud|Découvre le shadow IT|cloud access security broker
2|shadow IT|outils non approuvés|L'IT ne sait pas qu'ils existent|
2|tokenization|remplacer par un jeton|Sans lien mathématique|
2|masking|masquage|Cacher une partie à l'écran|data masking
2|anonymization|anonymisation|Irréversible|anonymized
2|pseudonymization|pseudonymisation|Réversible avec une table|
2|data minimization|collecter le minimum|Ce qu'on n'a pas ne fuit pas|
2|end of life|fin de vente|Le produit n'est plus vendu|EOL
2|end of support|fin de support|Plus de patch|EOS
2|inventory|inventaire|On ne protège pas ce qu'on ignore|
2|asset management|gestion des actifs|De l'achat au rebut|
2|exfiltration|vol par la sortie|Faire sortir des données|exfiltrate
2|removable media|support amovible|USB, disque externe|
3|defense in depth|défense en profondeur|Plusieurs couches différentes|layered security
3|least privilege|moindre privilège|Juste les droits nécessaires|
3|secure defaults|sûr par défaut|Rien d'ouvert sans décision|
3|fail secure|panne qui bloque|Pour un firewall|fail closed;fail securely
3|fail safe|panne qui ouvre|Pour une porte de secours|fail open
3|zero trust|ne jamais faire confiance d'office|Vérifier à chaque accès|
3|privacy by design|vie privée dès la conception|Pas ajoutée à la fin|
3|shared responsibility|responsabilité partagée|Fournisseur et client, chacun sa part|
3|trusted computing base|base de confiance|Tout ce qui fait respecter la policy|TCB
3|reference monitor|gardien de chaque accès|Le concept|
3|security kernel|noyau de sécurité|La mise en œuvre du reference monitor|
3|covert channel|canal caché|Faire passer une information en douce|covert channels
3|state machine model|modèle à états|Toujours dans un état sûr|
3|lattice|treillis|Des niveaux ordonnés, haut et bas|
3|common criteria|critères communs|Évaluation internationale : EAL 1 à 7|
3|evaluation assurance level|niveau d'assurance|Profondeur de l'évaluation|EAL
3|trusted platform module|puce de confiance|Garde des clés, mesure le démarrage|TPM
3|hardware security module|boîtier à clés|Dédié et inviolable|HSM
3|secure boot|démarrage sécurisé|Refuse un code non signé|
3|root of trust|racine de confiance|Le premier maillon, gravé dans la puce|
3|process isolation|séparation des processus|Chacun sa mémoire|
3|virtual memory|mémoire sur disque|Peut garder des secrets|
3|firmware|micrologiciel|Le logiciel dans le matériel|
3|embedded system|système embarqué|Un ordinateur dans un objet|embedded systems;embedded
3|industrial control system|système industriel|Usine, eau, énergie|ICS;industrial control systems
3|SCADA|supervision à distance|Sites industriels éloignés|
3|air gap|réseau isolé|Aucun lien avec l'extérieur|air-gapped
3|virtualization|virtualisation|Plusieurs machines sur une seule|virtual machine;virtual machines
3|hypervisor|hyperviseur|Gère les machines virtuelles|
3|VM escape|évasion de machine virtuelle|Sortir vers l'hôte|
3|container|conteneur|Partage le noyau de l'hôte|containers
3|serverless|sans serveur à gérer|Des fonctions courtes|
3|multitenancy|plusieurs clients, même matériel|Le cloud public|tenant;tenants;multitenant
3|elasticity|élasticité|S'adapte à la demande|
3|side-channel attack|attaque indirecte|Mesure le temps, la chaleur, le courant|side channel;side-channel
3|encryption|chiffrement|Rendre illisible sans la clé|encrypt;encrypts;encrypted;encrypting
3|decryption|déchiffrement|Retrouver le texte clair|decrypt;decrypted
3|plaintext|texte clair|Avant l'encryption|clear text;cleartext
3|ciphertext|texte chiffré|Après l'encryption|
3|cipher|algorithme de chiffrement|Block ou stream|ciphers
3|symmetric key|clé unique partagée|Rapide. Difficile à distribuer|symmetric encryption;symmetric;symmetric algorithm
3|asymmetric cryptography|deux clés, publique et privée|Lent. Échange et signature|asymmetric encryption;asymmetric;asymmetric algorithm
3|public key|clé publique|On la donne à tous|
3|private key|clé privée|On ne la donne jamais|
3|session key|clé de session|Ne sert qu'une fois|
3|hash|empreinte|Sens unique, taille fixe|hashes;hashing;hash function;message digest;digest
3|salt|sel|Valeur aléatoire ajoutée avant le hash|salted;salting
3|nonce|valeur à usage unique|Empêche le replay|
3|initialization vector|vecteur d'initialisation|Évite deux résultats identiques|IV
3|digital signature|signature numérique|Hash chiffré avec la clé privée|digital signatures;digitally signed
3|digital certificate|certificat numérique|Lie une clé publique à une identité|certificate;certificates
3|certificate authority|autorité de certification|Signe et émet les certificats|CA
3|revocation|révocation|Annuler avant la fin : CRL, OCSP|revoke;revoked
3|key management|gestion des clés|De la création à la destruction|
3|key escrow|clé déposée chez un tiers|Pour la récupérer si besoin|
3|key exchange|échange de clé|Diffie-Hellman|
3|forward secrecy|secret du passé|Une clé volée n'ouvre pas les anciennes sessions|perfect forward secrecy;PFS
3|brute force|essayer toutes les clés|Parade : longueur|brute-force
3|birthday attack|attaque des anniversaires|Trouver deux messages au même hash|
3|rainbow table|table de hash prêts|Le salt la rend inutile|rainbow tables
3|replay attack|rejeu|Renvoyer un message capturé|replay
3|man-in-the-middle|intercepteur entre deux|Lit et modifie|man in the middle;on-path attack;on-path
3|pass the hash|se connecter avec le hash|Sans connaître le password|
3|steganography|cacher dans une image|On cache l'existence du message|
3|one-time pad|masque jetable|Incassable si utilisé une seule fois|
3|work factor|effort pour casser|Temps et argent|
3|key space|toutes les clés possibles|2 puissance n|
3|substitution cipher|remplacer les lettres|Caesar|substitution
3|transposition cipher|mélanger les lettres|L'ordre change|transposition
3|M of N control|quorum|3 personnes sur 5|
3|quantum computing|calcul quantique|Menace RSA et ECC|quantum;post-quantum
3|CPTED|prévention par l'aménagement|Le lieu décourage le crime|
3|access control vestibule|sas|Deux portes, une personne|mantrap
3|turnstile|tourniquet|Une personne à la fois|turnstiles
3|bollard|borne anti-véhicule|Arrête une voiture|bollards
3|fence|clôture|Plus elle est haute, plus elle retarde|fences;fencing
3|lock|serrure, verrou|Retarde|locks;locked
3|sprinkler|extinction par eau|Wet pipe, dry pipe, preaction, deluge|sprinklers
3|wet pipe|tuyau plein d'eau|Risque de fuite et de gel|
3|dry pipe|tuyau plein d'air|Pour les zones froides|
3|preaction system|double déclenchement|Le meilleur choix en salle serveur|preaction
3|fire suppression|extinction du feu|Eau, gaz, poudre|
3|smoke detector|détecteur de fumée|Réagit avant la flamme|smoke detectors
3|uninterruptible power supply|onduleur|Prend le relais quelques minutes|UPS
3|generator|groupe électrogène|Prend la suite, sur la durée|generators
3|power outage|coupure de courant|Blackout : longue|outage;outages;blackout
3|brownout|baisse de tension longue|Sag : baisse courte|
3|power surge|surtension longue|Spike : surtension courte|surge
3|HVAC|chauffage et climatisation|Température et humidité|
3|wiring closet|armoire réseau d'étage|Fermée à clé|
3|Faraday cage|cage de Faraday|Bloque les ondes|
3|emanations|rayonnements|Peuvent être écoutés. TEMPEST|emanation;TEMPEST
4|firewall|pare-feu|Filtre le trafic|firewalls
4|stateful inspection|suivi des connexions|Sait si la réponse a été demandée|stateful
4|implicit deny|tout refuser par défaut|Dernière règle du firewall|default deny
4|router|routeur|Relie des réseaux, couche 3|routers
4|switch|commutateur, ou changer|Réseau : relie les machines, couche 2. Verbe : passer à autre chose|switches
4|gateway|passerelle|Relie deux mondes différents|gateways
4|proxy|intermédiaire|Parle à ta place|proxies
4|DMZ|zone tampon|Entre internet et l'interne|screened subnet;demilitarized zone
4|bastion host|machine exposée et durcie|En première ligne|
4|jump server|rebond d'administration|Un seul point d'entrée|jump box
4|network segmentation|découpage du réseau|Limite la propagation|segmentation;segment;segments
4|micro-segmentation|découpage très fin|Une règle par machine|microsegmentation
4|lateral movement|déplacement interne|L'attaquant passe de machine en machine|
4|east-west traffic|trafic interne|Entre serveurs|east-west
4|north-south traffic|trafic entrant et sortant|Avec l'extérieur|north-south
4|VLAN|réseau local virtuel|Sépare sans câble|VLANs
4|VPN|réseau privé virtuel|Un tunnel chiffré|VPNs
4|split tunneling|tunnel partiel|Une partie du trafic évite le VPN|split tunnel
4|tunneling|encapsulation|Un paquet dans un paquet|tunnel;tunnels
4|network address translation|traduction d'adresses|Cache les adresses internes|NAT
4|packet|paquet|L'unité de la couche 3|packets
4|frame|trame|L'unité de la couche 2|frames
4|bandwidth|bande passante|La capacité du lien|
4|throughput|débit réel|Ce qui passe vraiment|
4|latency|latence|Le délai|
4|jitter|gigue|La variation du délai|
4|eavesdropping|écoute|Parade : encryption|eavesdrop;sniffing;sniffer
4|poisoning|empoisonnement|Fausse entrée dans une table|poisoned
4|flooding|inondation|Noyer sous le trafic|flood;floods
4|jamming|brouillage|Bloquer les ondes|
4|amplification attack|attaque par amplification|Petite question, grosse réponse|amplification
4|rogue access point|borne non autorisée|Branchée sans permission|rogue;rogue device
4|evil twin|faux point d'accès|Même nom que le vrai|
4|access point|borne Wi-Fi|Le point d'entrée sans fil|access points
4|network access control|contrôle d'entrée au réseau|Vérifie le poste avant de l'admettre|NAC
4|software-defined networking|réseau piloté par logiciel|Le contrôle est séparé des données|SDN
4|control plane|plan de contrôle|Décide où va le trafic|
4|data plane|plan de données|Transporte le trafic|
4|zero trust network access|accès à une application|Et non au réseau entier|ZTNA
4|twisted pair|paire torsadée|Le câble réseau courant|
4|fiber optic|fibre optique|Longue distance, dure à écouter|fiber
4|attenuation|perte de signal|Avec la distance|
4|crosstalk|diaphonie|Un câble gêne son voisin|
4|topology|forme du réseau|Star, ring, bus, mesh|topologies
4|load balancing|répartition de charge|Partager le travail|load balancer
4|quality of service|priorité au trafic vital|Voix avant téléchargement|QoS
4|endpoint|poste, appareil|PC, téléphone, serveur|endpoints
4|remote access|accès à distance|MFA obligatoire|
4|wireless|sans fil|Wi-Fi, Bluetooth|
5|access control|contrôle d'accès|Qui peut faire quoi|access controls
5|subject|sujet|Celui qui demande : personne, programme|subjects
5|object|objet|Ce qu'on veut atteindre : fichier, base|objects
5|identification|dire qui on est|Un nom d'utilisateur|
5|authentication|prouver qui on est|Password, carte, empreinte|authenticate;authenticated;authenticates
5|authorization|ce qu'on a le droit de faire|Après l'authentication|authorize;authorized;authorizes
5|accounting|traçabilité, ou comptabilité|AAA : enregistrer qui a fait quoi. Dans une société : le service des comptes|
5|multifactor authentication|plusieurs types de preuve|Au moins deux types différents|MFA;two-factor authentication;2FA
5|single sign-on|connexion unique|Un seul login pour tout|SSO
5|federated identity|identité partagée|Entre organisations|federation;federated
5|identity provider|fournisseur d'identité|Celui qui vérifie|IdP
5|service provider|fournisseur de service|Celui qui fait confiance à l'IdP|relying party
5|credential|identifiant|Login, password, carte|credentials
5|passphrase|phrase de passe|Longue et facile à retenir|passphrases
5|token|jeton|Un objet ou un code|tokens
5|smart card|carte à puce|Avec un PIN, c'est du MFA|smart cards
5|biometrics|biométrie|Quelque chose que tu es|biometric
5|false rejection rate|taux de refus à tort|Type I|FRR;false reject
5|false acceptance rate|taux d'imposteurs acceptés|Type II, le plus grave|FAR;false accept
5|crossover error rate|point d'égalité des erreurs|Plus il est bas, mieux c'est|CER;EER
5|discretionary access control|le propriétaire décide|ACL, souple|DAC
5|mandatory access control|le système décide|Labels et clearance|
5|role-based access control|droits selon le poste|On change de rôle, les droits suivent|RBAC
5|attribute-based access control|droits selon le contexte|Qui, où, quand, avec quoi|ABAC
5|access control list|liste des droits|Attachée à l'objet|ACL;ACLs
5|clearance|habilitation|Niveau de confiance d'une personne|clearances
5|need to know|besoin d'en connaître|En plus de l'habilitation|need-to-know
5|provisioning|création des accès|À l'arrivée|provision;provisioned
5|deprovisioning|retrait des accès|Au départ, tout de suite|
5|access review|revue des accès|Vérifier que chaque droit sert encore|access reviews;user access review
5|privilege creep|accumulation de droits|On change de poste, on garde tout|authorization creep
5|privileged account|compte à hauts droits|Administrateur, root|privileged accounts;privileged access;privileged user
5|service account|compte de service|Utilisé par un programme|service accounts
5|just-in-time access|droit temporaire|Donné au moment utile|just-in-time
5|account lockout|verrouillage de compte|Après plusieurs erreurs|lockout;locked out
5|session hijacking|vol de session|Prendre la place après le login|
5|credential stuffing|identifiants volés ailleurs|Essayés partout|
5|password spraying|un password, beaucoup de comptes|Évite le lockout|
5|dictionary attack|attaque par dictionnaire|Une liste de mots courants|
5|identity proofing|preuve d'identité|Avant de créer le compte|
5|password manager|coffre de passwords|Un password par site|
5|passwordless|sans password|Passkey, FIDO2|passkey;passkeys
6|security assessment|évaluation de sécurité|Regarder si ça marche|
6|audit|audit|Prouver à un tiers|audits;auditor;auditors
6|penetration test|test d'intrusion|On exploite vraiment|penetration testing;penetration tests;penetration tester;pentest
6|vulnerability scan|scan de failles|Automatique, failles connues|vulnerability scanning;vulnerability scanner;vulnerability scans
6|vulnerability assessment|évaluation des failles|Trouver et classer|
6|false positive|fausse alerte|On crie au loup|false positives
6|false negative|attaque ratée|Le plus dangereux|false negatives
6|credentialed scan|scan avec un compte|Plus précis|authenticated scan
6|rules of engagement|règles du test|Quoi, quand, comment, qui prévenir|
6|black box|testeur sans information|Comme un attaquant|unknown environment
6|white box|testeur avec tout|Plan, code, comptes|known environment
6|code review|relecture de code|Avant la production|peer review
6|static analysis|lire le code sans l'exécuter|SAST|SAST
6|dynamic analysis|tester l'application en marche|DAST|DAST
6|fuzzing|entrées absurdes|Pour faire planter|fuzz testing;fuzz
6|regression testing|test de non-régression|Rien n'a cassé après le changement|regression test
6|misuse case|cas d'abus|Penser comme l'attaquant|abuse case;misuse cases
6|test coverage|part du code testée|Testé / possible|coverage
6|synthetic transaction|fausse opération automatique|Surveillance active|synthetic transactions
6|key performance indicator|indicateur de performance|Regarde le passé|KPI
6|key risk indicator|indicateur de risque|Annonce l'avenir|KRI
6|finding|constat d'audit|Ce que l'auditeur a trouvé|findings
6|remediation|correction de la cause|Pour que ça ne revienne pas|remediate
6|log review|relecture des logs|Sans relecture, un log ne sert à rien|log reviews
6|SOC 2|rapport sur la sécurité d'un prestataire|Type II : sur une période|SOC 2 Type II
6|attestation|déclaration vérifiée|Par un auditeur|
6|sampling|échantillonnage|On en vérifie une partie|sample
6|responsible disclosure|divulgation responsable|On prévient l'éditeur d'abord|coordinated disclosure
7|event|événement|Quelque chose s'est passé|events
7|incident|incident|Un événement qui fait du mal|incidents
7|incident response|réponse à incident|Un plan, une équipe|
7|containment|confinement|Empêcher que ça s'étende|contain;contained
7|eradication|suppression de la menace|Enlever toute trace|
7|recovery|reprise|Remettre en service|recover;recovered
7|root cause|cause racine|Le vrai pourquoi|root cause analysis
7|lessons learned|leçons tirées|La dernière étape|
7|forensics|analyse de preuves numériques|Pour comprendre et prouver|digital forensics;forensic
7|evidence|preuve|Faux ami : pas « évidence »|
7|admissible|recevable|Relevant, material, competent|
7|chain of custody|chaîne de possession|Qui a tenu la preuve, et quand|custody
7|order of volatility|ordre de volatilité|D'abord ce qui disparaît vite|volatile
7|write blocker|bloqueur d'écriture|Lire sans modifier|
7|legal hold|gel juridique|On ne détruit plus rien|litigation hold
7|eDiscovery|recherche de documents pour un procès|Trouver et produire|e-discovery;electronic discovery
7|hearsay|ouï-dire|En principe refusé|
7|entrapment|provoquer un crime|Illégal|
7|enticement|attirer|Légal, comme un honeypot|
7|SIEM|centralise et corrèle les logs|Rapproche les événements|
7|SOAR|réponse automatique|Enchaîne les actions|
7|EDR|protection du poste|Voit et isole|XDR
7|threat intelligence|renseignement sur les menaces|Qui attaque, comment|threat feed;threat feeds
7|threat hunting|chasse aux menaces|Chercher sans alerte|
7|intrusion detection system|détection d'intrusion|Regarde et alerte|IDS
7|intrusion prevention system|prévention d'intrusion|Regarde et bloque|IPS
7|honeypot|leurre|Attire l'attaquant pour l'observer|honeypots
7|sandbox|zone isolée|Exécuter sans danger|sandboxing
7|allow list|liste de ce qui est permis|Tout le reste est refusé|allow listing;whitelist
7|deny list|liste de ce qui est interdit|Tout le reste passe|deny listing;blacklist
7|malware|logiciel malveillant|Virus, worm, Trojan|malicious code;malicious software
7|worm|ver|Se propage seul|worms
7|Trojan|cheval de Troie|A l'air utile|Trojan horse
7|ransomware|rançongiciel|Chiffre et réclame de l'argent|
7|logic bomb|bombe logique|Attend une condition|
7|rootkit|outil qui se cache dans le système|On réinstalle|
7|backdoor|porte dérobée|Un accès caché|backdoors
7|zero-day|faille sans patch|Personne n'a de correctif|zero day
7|patch|correctif|Évaluer, tester, approuver, déployer|patches;patched;patching;patch management
7|change management|gestion des changements|Demande, impact, test, accord|change control
7|configuration management|gestion de configuration|L'état connu et voulu|
7|rollback|retour arrière|Revenir à la version d'avant|roll back
7|backup|sauvegarde|Une copie qu'on sait restaurer|backups
7|full backup|sauvegarde complète|Tout|full backups
7|incremental backup|sauvegarde incrémentale|Depuis le dernier backup|incremental
7|differential backup|sauvegarde différentielle|Depuis le dernier full|differential
7|offsite|hors du site|Loin de la même catastrophe|off-site
7|failover|bascule|Le secours prend la main|
7|redundancy|redondance|Deux au lieu d'un|redundant
7|fault tolerance|tolérance aux pannes|Continue malgré la panne|fault tolerant
7|single point of failure|point unique de panne|S'il tombe, tout tombe|
7|hot site|site prêt|Minutes ou heures|hot
7|warm site|site à moitié prêt|Jours|warm
7|cold site|site vide|Semaines|cold
7|reciprocal agreement|accord d'entraide|Peu fiable|mutual assistance agreement
7|disaster recovery plan|plan de reprise|Remettre l'IT debout|DRP;disaster recovery
7|disaster|sinistre|Plus grave qu'un incident|disasters
7|tabletop exercise|exercice sur table|On discute un scénario|tabletop;walk-through;walkthrough
7|parallel test|test en parallèle|Le secours tourne en plus|parallel
7|full interruption test|coupure réelle du site|Le plus risqué|full interruption
7|continuous monitoring|surveillance continue|Sans attendre l'audit|
7|log|journal|La trace de ce qui s'est passé|logs;logging;logged
7|threshold|seuil|Au-delà, on alerte|thresholds;clipping level
7|two-person integrity|toujours deux personnes|Personne ne reste seul|two-person control
7|life safety|protection des vies|Toujours la première réponse|human life;human safety;personnel safety
7|evacuation|évacuation|Avant tout le reste|evacuate
7|duress|contrainte|Un code secret pour appeler à l'aide|
7|security guard|garde|Le seul à savoir juger|guard;guards
7|motion detector|détecteur de mouvement|Infrarouge, ondes|motion detectors
8|software development life cycle|cycle de développement|De l'idée au retrait|SDLC
8|requirements|exigences|Ce que le système doit faire|requirement;security requirements
8|waterfall|en cascade|Une étape après l'autre|
8|agile|agile|Livraisons courtes, client proche|
8|DevSecOps|sécurité dans le DevOps|Contrôles automatiques|
8|CI/CD|intégration et livraison continues|Une chaîne automatique|continuous integration;pipeline
8|code repository|dépôt de code|MFA, branches protégées|repository;code repositories;repositories
8|library|bibliothèque de code|Faux ami : pas « librairie »|libraries;third-party library
8|open source|code ouvert|À vérifier aussi|open-source
8|commercial off-the-shelf|logiciel du commerce|Prêt à l'emploi|COTS;off-the-shelf
8|software escrow|code déposé chez un tiers|Si l'éditeur disparaît|source code escrow
8|software bill of materials|liste des composants|Pour savoir vite si on est touché|SBOM
8|input validation|contrôle des entrées|Côté serveur|
8|output encoding|encodage de sortie|La parade contre le XSS|
8|parameterized query|requête paramétrée|La parade contre l'injection SQL|parameterized queries;prepared statement;prepared statements
8|SQL injection|injection SQL|L'entrée devient une commande|injection
8|cross-site scripting|script exécuté chez la victime|XSS|XSS
8|cross-site request forgery|action à l'insu de l'utilisateur|Parade : jeton anti-CSRF|CSRF
8|buffer overflow|débordement de mémoire|Écrire hors de sa zone|buffer overflows
8|race condition|course entre deux actions|Vérifié, puis changé avant l'usage|TOCTOU;race conditions
8|privilege escalation|gain de droits|Utilisateur vers administrateur|
8|hard-coded|écrit dans le code|Un password dans le code : interdit|hard-coded password;hard-coded credentials
8|primary key|clé primaire|Identifie chaque ligne|
8|foreign key|clé étrangère|Relie deux tables|
8|referential integrity|intégrité des liens|Pas de lien vers rien|
8|concurrency|accès simultané|Deux personnes, même donnée|
8|inference|déduction|Deviner ce qui est interdit|
8|aggregation|assemblage|Des petits faits qui deviennent secrets|
8|polyinstantiation|plusieurs versions|Une par niveau d'habilitation|
8|maturity model|modèle de maturité|De 1, improvisé, à 5, optimisé|CMM;CMMI;SAMM
8|user acceptance testing|recette|Le métier valide|UAT;acceptance testing
8|accreditation|accord officiel de la direction|Après la certification technique|
8|certification|vérification technique|Avant l'accreditation|
8|authorization to operate|autorisation d'exploiter|La direction accepte le risque|ATO
8|application programming interface|interface entre programmes|À authentifier et limiter|API;APIs
8|rate limiting|limite de requêtes|Contre l'abus et la force brute|rate limit
8|memory-safe language|langage sûr pour la mémoire|Rust, Go, Java|memory-safe
8|deployment|mise en service|Passer en production|deploy;deployed;deploys
8|production|environnement réel|Celui des vrais utilisateurs|production environment
8|prompt injection|consigne cachée pour l'IA|L'assistant obéit au texte piégé|
8|training data|données d'entraînement|Ce que le modèle a appris|
8|artificial intelligence|intelligence artificielle|À gouverner comme le reste|AI
8|machine learning|apprentissage automatique|Apprend à partir d'exemples|
8|bias|biais|Le modèle se trompe toujours du même côté|biased
1|business|le métier, l'entreprise|Ce que l'entreprise fait pour vivre|business unit;business units;business need;business needs;business requirements;business objectives;business goals;business owner;business function
1|severity|gravité|À quel point ça fait mal|
1|flaw|défaut, faille|Une erreur qu'on peut exploiter|flaws
1|exploit|utiliser une faille|Le code ou l'action qui en profite|exploits;exploited
2|life cycle|cycle de vie|De la création à la destruction|lifecycle;life-cycle
3|kernel|noyau du système|Le cœur, avec tous les droits|
5|directory|annuaire|LDAP, Active Directory|directories
7|remote wipe|effacement à distance|Pour un téléphone perdu|
7|payload|charge utile|La partie nuisible de l'attaque|payloads
7|downtime|temps d'arrêt|Le système ne répond plus|
8|source code|code source|Le texte écrit par le développeur|
8|bounds checking|contrôle des limites|La parade au buffer overflow|
8|secret scanning|recherche de secrets dans le code|Avant qu'ils soient publiés|
1|DAD triad|l'inverse de la CIA triad|Disclosure, alteration, destruction|
1|alteration|modification|Le contraire de l'integrity|
1|direct identifier|donnée qui nomme quelqu'un|Nom, numéro officiel|direct identifiers
1|indirect identifier|donnée qui désigne en se combinant|Date de naissance, code postal|indirect identifiers
1|privacy impact assessment|étude d'impact sur la vie privée|À faire avant de lancer le projet|data protection impact assessment
1|enterprise architecture|plan de toute l'entreprise|TOGAF, Zachman|
3|on-demand self-service|se servir seul|Créer un serveur sans appeler personne|
3|resource pooling|matériel partagé entre clients|Le principe du cloud public|
3|measured service|on paie ce qu'on utilise|Comme l'électricité|
3|vertical scaling|une machine plus puissante|Scale up|scale up;scaling up
3|horizontal scaling|plus de machines|Scale out|scale out;scaling out
3|cloud broker|intermédiaire du cloud|Entre les clients et les fournisseurs|
3|Van Eck phreaking|lire un écran par ses ondes|Parade : Faraday cage|
3|skimming|copie de carte par un faux lecteur|Sur un distributeur ou une porte|skimmer
4|pharming|envoi vers un faux site|Par le DNS ou le hosts file|
4|domain hijacking|vol de nom de domaine|Parade : MFA chez le registrar|
4|homograph attack|adresse avec des lettres trompeuses|Des caractères d'un autre alphabet|
4|wireless controller|chef des bornes Wi-Fi|Pilote les thin AP|
6|banner grabbing|lire la bannière d'un service|Donne le produit et sa version|
6|fingerprinting|deviner le système à distance|Par ses réponses sur le réseau|
6|smoke test|test rapide des fonctions de base|Avant d'aller plus loin|smoke testing
7|direct evidence|preuve directe|Le témoin raconte ce qu'il a vu|
7|circumstantial evidence|preuve indirecte|Elle suggère, sans prouver seule|
7|corroborative evidence|preuve qui en appuie une autre|Jamais seule|
7|secondary evidence|copie d'un document|Moins forte que l'original|
7|honeytoken|faux fichier ou faux compte|Un accès suffit pour alerter|honeytokens
7|living off the land|attaquer avec les outils déjà là|PowerShell, par exemple|
7|drive-by download|infection en visitant un site|Sans rien cliquer|drive-by
7|beaconing|appels réguliers vers l'attaquant|Trahit une machine infectée|beacon
7|geofencing|règle selon le lieu|L'appli se ferme hors du pays|
7|geotagging|position écrite dans la photo|Peut révéler un lieu secret|
7|jailbreaking|casser les limites du téléphone|Sur Android : rooting|rooting;jailbroken;rooted
7|sideloading|installer hors du magasin officiel|Appli non vérifiée|
7|containerization|espace de travail séparé|Le pro et le perso ne se mélangent pas|
7|executive summary|résumé pour la direction|Une vue d'ensemble, sans technique|
8|blind SQL injection|injection SQL à l'aveugle|On devine par vrai ou faux, ou par le temps|
8|file inclusion|faire exécuter un fichier|Local ou remote|
8|clickjacking|clic détourné|Un bouton invisible sur un vrai bouton|
8|supervised learning|apprendre avec des exemples étiquetés|« Ceci est un spam »|
8|unsupervised learning|apprendre sans étiquettes|La machine trouve des groupes|
1|job description|fiche de poste|La première étape d'une embauche|job descriptions
1|non-compete agreement|clause de non-concurrence|Ne pas aller chez un concurrent, si la loi le permet|
1|cross-training|former quelqu'un au travail d'un autre|Personne n'est irremplaçable|
1|succession planning|préparer les remplaçants|Pour les postes clés|
2|data sovereignty|la donnée suit la loi du pays|Où sont tes backups ?|
3|data diode|passage à sens unique|La donnée sort, rien n'entre|
3|cryptoperiod|durée de vie d'une clé|Ensuite, on la change|
3|hot aisle|allée chaude|Et cold aisle, l'allée froide|cold aisle
4|broadcast storm|tempête de broadcasts|Une boucle réseau. Parade : Spanning Tree|
4|traffic analysis|deviner sans lire|Qui parle à qui, quand, combien|
4|traffic padding|faux trafic de remplissage|Cache le vrai rythme des échanges|
5|just-in-time provisioning|compte créé à la première connexion|Dans une fédération|
7|search warrant|mandat de perquisition|Signé par un juge|warrant;warrants
7|exigent circumstances|situation d'urgence|La preuve va disparaître : on agit sans warrant|
7|subpoena|ordre de fournir des documents|Vient d'un tribunal|
7|golden image|image système de référence|Déjà durcie, prête à copier|golden images
7|file integrity monitoring|surveillance des fichiers système|Alerte si un fichier change|
7|DNS sinkhole|adresse sans issue|Coupe l'appel du malware vers son chef|sinkhole
7|playbook|plan pour un type d'incident|Quoi faire, dans quel ordre|playbooks
7|runbook|gestes techniques pas à pas|Souvent automatisé|runbooks
`.trim().split("\n").map(l => { const [d, t, f, x, a] = l.split("|"); return { d: +d, t, f, x, a: a ? a.split(";") : [] }; });
