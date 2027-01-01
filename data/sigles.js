// Sigles de l'examen : domaine|sigle|forme longue|explication en français
DATA.sigles = `
1|ISC2|International Information System Security Certification Consortium|L'organisme de la CISSP
1|ISO|International Organization for Standardization|Publie ISO 27001 et 27002
1|NIST|National Institute of Standards and Technology|Publie les guides SP 800 et les FIPS
1|CSF|Cybersecurity Framework|Govern, Identify, Protect, Detect, Respond, Recover
1|RMF|Risk Management Framework|Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor
1|COBIT|Control Objectives for Information and Related Technology|Gouvernance de l'IT
1|SABSA|Sherwood Applied Business Security Architecture|Architecture guidée par le métier
1|TOGAF|The Open Group Architecture Framework|Architecture d'entreprise
1|ITIL|Information Technology Infrastructure Library|Bonnes pratiques de service IT
1|PCI DSS|Payment Card Industry Data Security Standard|Règles des cartes bancaires, par contrat
1|GDPR|General Data Protection Regulation|Le RGPD : 72 heures pour notifier
1|HIPAA|Health Insurance Portability and Accountability Act|Données de santé, États-Unis
1|HITECH|Health Information Technology for Economic and Clinical Health Act|Renforce HIPAA
1|GLBA|Gramm-Leach-Bliley Act|Données des clients des banques
1|SOX|Sarbanes-Oxley Act|Comptes des sociétés cotées
1|FERPA|Family Educational Rights and Privacy Act|Dossiers scolaires
1|COPPA|Children's Online Privacy Protection Act|Enfants de moins de 13 ans
1|CCPA|California Consumer Privacy Act|Vie privée en Californie
1|CFAA|Computer Fraud and Abuse Act|Intrusion informatique
1|DMCA|Digital Millennium Copyright Act|Contournement des protections de copyright
1|ECPA|Electronic Communications Privacy Act|Interdit d'intercepter les communications
1|CALEA|Communications Assistance for Law Enforcement Act|Écoute possible sur ordre d'un juge
1|FISMA|Federal Information Security Management Act|Sécurité des agences fédérales
1|FedRAMP|Federal Risk and Authorization Management Program|Cloud pour l'État américain
1|ITAR|International Traffic in Arms Regulations|Export de matériel militaire
1|EAR|Export Administration Regulations|Export de biens à double usage
1|CEO|Chief Executive Officer|Le directeur général
1|CIO|Chief Information Officer|Le directeur informatique
1|CISO|Chief Information Security Officer|Le responsable de la sécurité
1|HR|Human Resources|Les ressources humaines
1|STRIDE|Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege|Trouver les menaces
1|DREAD|Damage, Reproducibility, Exploitability, Affected users, Discoverability|Noter les menaces
1|PASTA|Process for Attack Simulation and Threat Analysis|7 étapes, centré sur le risque
1|VAST|Visual, Agile and Simple Threat modeling|Threat modeling à grande échelle
1|MITRE ATT&CK|Adversarial Tactics, Techniques and Common Knowledge|Catalogue des techniques d'attaque
1|OCTAVE|Operationally Critical Threat, Asset and Vulnerability Evaluation|Auto-évaluation des risques
1|FAIR|Factor Analysis of Information Risk|Risque chiffré
1|ROI|Return on Investment|Ce que la dépense rapporte
1|MOU|Memorandum of Understanding|Une intention, peu contraignante
1|MSA|Master Service Agreement|Le contrat cadre
1|ISA|Interconnection Security Agreement|Relier deux réseaux proprement
1|OLA|Operational Level Agreement|Entre équipes internes
2|SSD|Solid State Drive|Disque sans pièce mobile. Degaussing inutile
2|HDD|Hard Disk Drive|Disque magnétique
2|USB|Universal Serial Bus|Clé, port, câble
2|IRM|Information Rights Management|Droits attachés au document
3|AES|Advanced Encryption Standard|Symmetric, bloc de 128 bits, le standard
3|DES|Data Encryption Standard|Clé de 56 bits, cassé
3|3DES|Triple DES|Trois passes de DES, abandonné
3|RSA|Rivest, Shamir, Adleman|Asymmetric : factorisation de grands nombres
3|ECC|Elliptic Curve Cryptography|Asymmetric, clés courtes : mobile et IoT
3|DH|Diffie-Hellman|Se mettre d'accord sur une clé
3|DSA|Digital Signature Algorithm|Signature seulement
3|ECDSA|Elliptic Curve Digital Signature Algorithm|Signature sur courbes elliptiques
3|SHA|Secure Hash Algorithm|SHA-1 cassé. SHA-2 et SHA-3 bons
3|MD5|Message Digest 5|Hash de 128 bits, cassé
3|MAC|Message Authentication Code (domaine 3) ou Media Access Control (domaine 4) ou Mandatory Access Control (domaine 5)|Trois sens : lis la phrase
3|HMAC|Hash-based Message Authentication Code|Hash + clé partagée. Pas de nonrepudiation
3|ECB|Electronic Codebook|Mode à éviter : motifs visibles
3|CBC|Cipher Block Chaining|Chaque bloc dépend du précédent
3|CFB|Cipher Feedback|Mode en flux, l'erreur se propage
3|OFB|Output Feedback|Mode en flux, l'erreur ne se propage pas
3|CTR|Counter mode|Un compteur, rapide, en parallèle
3|GCM|Galois/Counter Mode|Encryption et authenticity
3|PKI|Public Key Infrastructure|Tout ce qui gère les certificats
3|RA|Registration Authority|Vérifie l'identité avant la CA
3|CSR|Certificate Signing Request|La demande de certificat
3|CRL|Certificate Revocation List|Liste des certificats annulés
3|OCSP|Online Certificate Status Protocol|Vérifier un certificat en direct
3|PGP|Pretty Good Privacy|Mail chiffré et signé
3|QKD|Quantum Key Distribution|Distribuer une clé par la physique
3|ML-KEM|Module-Lattice Key Encapsulation Mechanism|Échange de clé post-quantique (FIPS 203)
3|ML-DSA|Module-Lattice Digital Signature Algorithm|Signature post-quantique (FIPS 204)
3|RAM|Random Access Memory|Volatile
3|ROM|Read-Only Memory|Non modifiable
3|EEPROM|Electrically Erasable Programmable Read-Only Memory|Effacée électriquement
3|CPU|Central Processing Unit|Le processeur
3|ASLR|Address Space Layout Randomization|Adresses au hasard, contre le buffer overflow
3|DEP|Data Execution Prevention|Une donnée ne s'exécute pas
3|TEE|Trusted Execution Environment|Zone protégée du processeur
3|PLC|Programmable Logic Controller|Automate industriel
3|DCS|Distributed Control System|Pilotage d'une usine
3|OT|Operational Technology|L'informatique industrielle
3|IoT|Internet of Things|Objets connectés
3|IaaS|Infrastructure as a Service|Tu gères le système et au-dessus
3|PaaS|Platform as a Service|Tu gères le code et les données
3|SaaS|Software as a Service|Tu gères les données et les comptes
3|FaaS|Function as a Service|Des fonctions courtes
3|PP|Protection Profile|Ce que veut le client (Common Criteria)
3|ST|Security Target|Ce que promet le vendeur
3|TOE|Target of Evaluation|Le produit testé
3|TCSEC|Trusted Computer System Evaluation Criteria|L'Orange Book : D, C, B, A
3|CCTV|Closed-Circuit Television|La vidéosurveillance
3|EMI|Electromagnetic Interference|Parasites
4|OSI|Open Systems Interconnection|Le modèle en 7 couches
4|TCP|Transmission Control Protocol|Fiable : SYN, SYN-ACK, ACK
4|UDP|User Datagram Protocol|Rapide, sans garantie
4|IP|Internet Protocol|Les adresses, couche 3
4|ICMP|Internet Control Message Protocol|Ping et messages d'erreur
4|ARP|Address Resolution Protocol|IP vers MAC
4|DNS|Domain Name System|Nom vers IP
4|DNSSEC|DNS Security Extensions|Réponses DNS signées
4|DHCP|Dynamic Host Configuration Protocol|Donne une adresse IP
4|NTP|Network Time Protocol|L'heure commune
4|SNMP|Simple Network Management Protocol|Superviser. Version 3 seulement
4|HTTPS|Hypertext Transfer Protocol Secure|HTTP dans TLS
4|TLS|Transport Layer Security|Protège une session
4|SSH|Secure Shell|Administration chiffrée, port 22
4|IPsec|Internet Protocol Security|VPN au niveau IP
4|AH|Authentication Header|Integrity et origine, sans encryption
4|ESP|Encapsulating Security Payload|Encryption du contenu
4|IKE|Internet Key Exchange|Négocie les clés d'IPsec
4|WEP|Wired Equivalent Privacy|Wi-Fi cassé
4|WPA|Wi-Fi Protected Access|WPA2 correct, WPA3 recommandé
4|EAP|Extensible Authentication Protocol|EAP-TLS : le plus fort
4|PEAP|Protected EAP|Tunnel TLS, certificat du serveur seulement
4|PAP|Password Authentication Protocol|Password en clair
4|CHAP|Challenge Handshake Authentication Protocol|Défi et réponse
4|SSID|Service Set Identifier|Le nom du réseau Wi-Fi
4|VoIP|Voice over Internet Protocol|Téléphone par IP
4|SIP|Session Initiation Protocol|Ouvre l'appel
4|SRTP|Secure Real-time Transport Protocol|Voix chiffrée
4|PBX|Private Branch Exchange|Le standard téléphonique
4|MPLS|Multiprotocol Label Switching|Des labels dans le réseau de l'opérateur
4|SD-WAN|Software-Defined Wide Area Network|Le logiciel choisit le lien
4|SASE|Secure Access Service Edge|Réseau et sécurité dans le cloud
4|BGP|Border Gateway Protocol|Routage entre opérateurs
4|OSPF|Open Shortest Path First|Link state, à l'intérieur
4|RIP|Routing Information Protocol|Distance vector, 15 sauts
4|WAF|Web Application Firewall|Filtre HTTP
4|NGFW|Next-Generation Firewall|Voit l'application et l'utilisateur
4|SPF|Sender Policy Framework|Serveurs autorisés à envoyer
4|DKIM|DomainKeys Identified Mail|Signe le mail
4|DMARC|Domain-based Message Authentication, Reporting and Conformance|Dit quoi faire si SPF ou DKIM échoue
4|CDN|Content Delivery Network|Copies proches des utilisateurs
4|VPC|Virtual Private Cloud|Réseau privé dans le cloud
5|IAM|Identity and Access Management|Identités et droits
5|AAA|Authentication, Authorization, Accounting|Qui, quoi, trace
5|OTP|One-Time Password|Code à usage unique
5|TOTP|Time-based One-Time Password|Basé sur l'heure
5|HOTP|HMAC-based One-Time Password|Basé sur un compteur
5|PIN|Personal Identification Number|Code court
5|PAM|Privileged Access Management|Coffre et contrôle des comptes admin
5|LDAP|Lightweight Directory Access Protocol|Interroger l'annuaire
5|SAML|Security Assertion Markup Language|SSO entre entreprises, en XML
5|OAuth|Open Authorization|Délègue un droit, sans prouver l'identité
5|OIDC|OpenID Connect|Ajoute l'identité à OAuth
5|FIDO2|Fast Identity Online 2|Résiste au phishing
5|KDC|Key Distribution Center|Le cœur de Kerberos
5|TGT|Ticket Granting Ticket|Le premier ticket de Kerberos
5|TGS|Ticket Granting Service|Donne les tickets de service
5|RADIUS|Remote Authentication Dial-In User Service|AAA, UDP, chiffre le password seul
5|TACACS+|Terminal Access Controller Access Control System Plus|AAA, TCP, chiffre tout
5|XACML|eXtensible Access Control Markup Language|Langage des règles ABAC
5|PDP|Policy Decision Point|Décide
5|PEP|Policy Enforcement Point|Applique
5|IAL|Identity Assurance Level|Solidité de la preuve d'identité
5|AAL|Authenticator Assurance Level|Solidité de l'authentication
6|CVE|Common Vulnerabilities and Exposures|Le numéro d'une faille
6|CVSS|Common Vulnerability Scoring System|Note de gravité, 0 à 10
6|SCAP|Security Content Automation Protocol|Le langage commun des scanners
6|IAST|Interactive Application Security Testing|Un agent dans l'application
6|RASP|Runtime Application Self-Protection|Bloque en production
6|SCA|Software Composition Analysis|Cherche les composants vulnérables
6|SOC|System and Organization Controls (rapport) ou Security Operations Center (équipe)|Deux sens : lis la phrase
6|BAS|Breach and Attack Simulation|Attaques automatiques en continu
7|MTTR|Mean Time To Repair|Temps moyen de réparation
7|MTBF|Mean Time Between Failures|Entre deux pannes, élément réparable
7|MTTF|Mean Time To Failure|Durée de vie, élément non réparable
7|UEBA|User and Entity Behavior Analytics|Repère un comportement inhabituel
7|MDR|Managed Detection and Response|Détection confiée à un tiers
7|MSSP|Managed Security Service Provider|Sécurité confiée à un tiers
7|APT|Advanced Persistent Threat|Attaquant patient et financé
7|IOC|Indicator of Compromise|Une trace d'attaque
7|CMDB|Configuration Management Database|La liste des éléments et de leurs liens
7|CAB|Change Advisory Board|Approuve les changements
7|RAID|Redundant Array of Independent Disks|Disques redondants. Ce n'est pas un backup
7|BYOD|Bring Your Own Device|L'appareil est à l'employé
7|MDM|Mobile Device Management|Gérer les mobiles
7|C2|Command and Control|Le serveur qui donne les ordres
8|OWASP|Open Worldwide Application Security Project|Le Top 10 des failles web
8|SSDF|Secure Software Development Framework|NIST SP 800-218
8|SQL|Structured Query Language|Le langage des bases de données
8|XML|eXtensible Markup Language|Format de données à balises
8|SOAP|Simple Object Access Protocol|Services web en XML
8|REST|Representational State Transfer|Services web en HTTP
8|SSRF|Server-Side Request Forgery|Le serveur appelle une adresse à ta place
8|DBMS|Database Management System|Le logiciel de la base
8|IDE|Integrated Development Environment|L'outil du développeur
8|LLM|Large Language Model|Le modèle derrière un assistant
1|COSO|Committee of Sponsoring Organizations|Contrôle interne, fraude financière
1|PIA|Privacy Impact Assessment|Étude d'impact sur la vie privée
2|SED|Self-Encrypting Drive|Le disque se chiffre tout seul
2|TDE|Transparent Data Encryption|La base de données chiffre ses fichiers
3|DSS|Digital Signature Standard|FIPS 186-5 : RSA, ECDSA, EdDSA. Aussi « PCI DSS », pour les cartes
3|PFX|Personal Information Exchange|Certificate avec sa private key
4|IGMP|Internet Group Management Protocol|Gère les groupes multicast
4|PSTN|Public Switched Telephone Network|Le téléphone classique
6|STAR|Security, Trust, Assurance and Risk|Le registre des fournisseurs cloud de la CSA
7|UEM|Unified Endpoint Management|Gère tous les appareils
8|GOTS|Government Off-The-Shelf|Logiciel fait par ou pour l'État
8|JAD|Joint Application Development|Ateliers avec les utilisateurs
1|ISMS|Information Security Management System|Le système de management de la sécurité (ISO 27001)
1|PDCA|Plan, Do, Check, Act|La boucle d'amélioration
1|NCA|Non-Compete Agreement|Clause de non-concurrence
3|DNP3|Distributed Network Protocol 3|Protocole industriel, sans sécurité à l'origine
3|XOR|Exclusive OR|Deux bits différents donnent 1
4|UTM|Unified Threat Management|Plusieurs protections dans un seul boîtier
4|VDI|Virtual Desktop Infrastructure|Le bureau tourne dans le datacenter
4|STP|Spanning Tree Protocol|Évite les boucles. Aussi « Shielded Twisted Pair », un câble blindé
7|FIM|File Integrity Monitoring|Alerte si un fichier change. Aussi « Federated Identity Management »
`.trim().split("\n").map(l => { const [d, t, f, x] = l.split("|"); return { d: +d, t, f, x, a: [], s: 1 }; });
