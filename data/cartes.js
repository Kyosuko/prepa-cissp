// Mind maps des 8 domaines : le terme de l'examen en anglais, puis son sens en français.
DATA.mind[1] = `1. Risk
 Ethics
  Protect society : la société d'abord
  Act honorably : honnête et légal
  Serve principals : employeur, client
  Advance the profession : le métier
 5 pillars
  Confidentiality
  Integrity
  Availability
  Authenticity
  Nonrepudiation : ne pas pouvoir nier
 Governance
  Business alignment : servir le métier
  Accountability : senior management
  Due diligence : savoir
  Due care : agir
  Frameworks
   ISO 27001 / 27002
   NIST CSF 2.0
   COBIT
   SABSA
 Documents
  Policy : l'intention
  Standard : obligatoire, précis
  Baseline : le minimum
  Procedure : pas à pas
  Guideline : un conseil
 Law
  Criminal / Civil / Regulatory
  Common law / Civil law systems
  Intellectual property
   Copyright : vie + 70 ans
   Trademark : nom, logo
   Patent : 20 ans, publié
   Trade secret : gardé secret
  Privacy
   GDPR : 72 h
   Controller / Processor
 Risk
  Threat : danger
  Vulnerability : faiblesse
  Quantitative
   SLE = AV × EF
   ALE = SLE × ARO
   Value of a safeguard
  Qualitative
   Risk matrix
   Delphi technique
  Treatment
   Mitigate : réduire
   Transfer : assurance
   Avoid : arrêter
   Accept : par écrit
  NIST RMF : 7 étapes
 Business continuity
  BIA : le critique d'abord
  MTD ≥ RTO + WRT
  RPO : données perdues
 Personnel
  Separation of duties
  Job rotation
  Mandatory vacation : détecte
  Termination : couper les accès
 Threat modeling
  STRIDE : trouver
  DREAD : prioriser
  PASTA : 7 étapes
 Social engineering
  Phishing / Vishing / Smishing
  Pretexting : une fausse histoire
  BEC : faux virement
  Tailgating : suivre quelqu'un
 Supply chain
  SBOM : liste des composants
  Root of trust
  SOC 2 Type II
 AI
  NIST AI RMF
  ISO 42001
  Algorithmic bias : biais
  Shadow AI : IA non déclarée`;
DATA.mind[2] = `2. Assets
 Classify
  Top Secret / Secret / Confidential
  Private sector labels
  Decided by the owner
  Sensitivity ≠ criticality
 Handle
  Marking : lisible par l'humain
  Labeling : lisible par le système
  No label : niveau le plus haut
 Inventory
  Tangible / intangible
  CMDB
  Shadow IT : non déclaré
  EOL : fin de vente
  EOS : end of support
   Replace : remplacer
   Isolate : isoler
   Accept in writing
 Data roles
  Owner : décide
  Custodian : applique
  Steward : qualité
  Controller : pourquoi, comment
  Processor : pour le controller
  Subject : la personne
 Data life cycle
  Collect : collecter
  Store : stocker
  Use : utiliser
  Share : partager
  Archive : archiver
  Destroy : détruire
 Data remanence
  Clear : résiste au logiciel
  Purge : résiste au laboratoire
  Destroy : support détruit
  SSD : no degaussing
  Cloud : crypto-shredding
 Data states
  At rest : AES
  In transit : TLS
  In use : secure enclave
 Protection
  DLP : bloque ce qui sort
  DRM : suit le fichier
  CASB : entre toi et le cloud
  Tokenization
  Pseudonymization : réversible
  Anonymization : irréversible
 Baselines
  Scoping : retirer
  Tailoring : ajuster
 AI
  Model weights = asset
  Provenance : origine des données
  Differential privacy`;
DATA.mind[3] = `3. Architecture
 Design principles
  Least privilege : moindre privilège
  Defense in depth : plusieurs couches
  Secure defaults
  Fail secure / fail safe
  Zero trust
   PDP : décide
   PEP : applique
  Privacy by design
 Security models
  Bell-LaPadula : confidentiality
   No read up
   No write down
  Biba : integrity
   No read down
   No write up
  Clark-Wilson : transactions
  Brewer-Nash : conflicts of interest
 Trust
  TCB
  Reference monitor
  Common Criteria
   PP : besoin du client
   ST : promesse du vendor
   EAL 1 to 7
  TPM : une puce
  HSM : un boîtier
 Computer basics
  RAM : volatile
  ROM : nonvolatile
  Rings 0 to 3
  Process isolation
 Architectures
  Cloud
   IaaS
   PaaS
   SaaS
  Containers
  Serverless
  ICS / OT : safety, availability
  IoT
  Databases : aggregation, inference
 Cryptography
  Symmetric
   AES
   n(n−1)/2 keys
  Asymmetric
   RSA
   ECC
   Diffie-Hellman
  Hash : SHA-2, SHA-3
  Digital signature : private key
  Modes
   ECB : à éviter
   CBC : chaîné
   CTR : compteur
   GCM : + authenticity
  Post-quantum
   ML-KEM
   ML-DSA
 PKI
  CA : signe
  RA : vérifie l'identité
  CRL / OCSP : revocation
  Forward secrecy
 Attacks
  Birthday : collisions
  Side-channel : temps, énergie
  Golden ticket : krbtgt
  Pass the hash
 Physical security
  CPTED
  Deter, deny, detect, delay
  Preaction sprinkler
  Fire classes A B C D K
  UPS, then generator
 AI
  Prompt injection
  Evasion
  Extraction / inversion
  Secure enclave`;
DATA.mind[4] = `4. Network
 OSI model
  7 Application
  6 Presentation
  5 Session
  4 Transport : segment
  3 Network : packet
  2 Data Link : frame
  1 Physical : bits
 Topologies
  Star : un centre
  Ring : token
  Bus : un seul câble
  Mesh : plusieurs chemins
 Segmentation
  Physical : air gap
  Logical : VLAN, VRF
  Micro : east-west
 SDN
  Management plane
  Control plane
  Data plane
  Controller : point critique
 Wireless
  WPA2 : AES-CCMP
  WPA3 : SAE
  802.1X + EAP-TLS
  Evil twin / rogue AP
 IPsec
  AH : no confidentiality
  ESP : chiffre
  Transport mode : host to host
  Tunnel mode : site to site
  SA : un seul sens
 Protocols
  TLS 1.3
  SSH
  DNSSEC : integrity
  DoH / DoT : confidentiality
  SPF / DKIM / DMARC
  SRTP : voix chiffrée
 Components
  Stateless firewall
  Stateful firewall
  Proxy
  NGFW
  WAF
  NAC : identity + health
  Fiber : dure à écouter
 Remote access
  VPN : tout le réseau
  ZTNA : une application
  PAP : en clair
  CHAP : challenge
 Attacks
  SYN flood
  ARP poisoning
  DNS poisoning
  Smurf / Fraggle
  Amplification
 AI
  Micro-segmentation
  NDR
  Egress filtering : la sortie`;
DATA.mind[5] = `5. IAM
 Access steps
  Identification : je dis qui je suis
  Authentication : je le prouve
  Authorization : mes droits
  Accounting : on enregistre
 Factors
  Type 1 : something you know
  Type 2 : something you have
  Type 3 : something you are
  MFA : 2 types différents
  FIDO2 : phishing-resistant
 Tokens
  Synchronous : l'heure
  Asynchronous : challenge
 Biometrics
  FRR : type I, refuse à tort
  FAR : type II, accepte à tort
  CER : le plus bas possible
  One-to-one : authentication
  One-to-many : identification
 Federation
  SAML : XML assertion
  OAuth : authorization
  OIDC : authentication
  Kerberos
   AS : gives the TGT
   TGS : service ticket
   KDC : single point of failure
 Access control models
  DAC : owner
  MAC : labels
  RBAC : role
  Rule-based : une règle pour tous
  ABAC : attributes
  Risk-based : score
 Zero trust
  PDP : décide
  PEP : applique
 Access life cycle
  Provisioning : créer
  Transfer : retirer avant d'ajouter
  Access review : par l'owner
  Offboarding : disable first
 Privileges
  PAM
  Just-in-time
  Break-glass : urgence
  Service accounts
 AAA
  RADIUS : UDP
  TACACS+ : TCP, tout chiffré
  Diameter : mobile
 Attacks
  Password spraying
  Credential stuffing
  Rainbow table : salt
  Pass the hash
 AI
  Agent identity
  Confused deputy
  Deepfake : 2e canal`;
DATA.mind[6] = `6. Testing
 Strategy
  Test : un contrôle
  Assessment : vue d'ensemble
  Audit : independent
  Written authorization first
 Vulnerabilities
  Scan : trouve
  Pentest : exploite
  Credentialed scan
  False negative : le pire
  SCAP
   CVE : identifiant
   CVSS : severity
   CPE : produit
   OVAL : test
 Penetration test
  Planning
  Discovery
  Attack
  Reporting
  Black / gray / white box
  Red / blue / purple / white team
 Software testing
  SAST : le code
  DAST : l'appli en marche
  IAST : de l'intérieur
  Fuzzing : entrées bizarres
  Fagan inspection : 6 étapes
  Regression testing
  Misuse case : penser attaquant
  Synthetic transactions : actif
  RUM : passif
 Data
  KPI : performance passée
  KRI : risque à venir
  Logs : NTP, SIEM, WORM
  Backup verification
 Reporting
  Remediation : corriger
  Written exception
  Coordinated disclosure
 SOC reports
  SOC 1 : financial reporting
  SOC 2 : security, NDA
  SOC 3 : public
  Type I : design
  Type II : effectiveness
 AI
  AI red teaming
  MITRE ATLAS
  Regression testing`;
DATA.mind[7] = `7. Operations
 Evidence
  Relevant, material, competent
  Chain of custody
  Order of volatility
   Registers, cache
   RAM
   Disk
   Archives
  Bit-by-bit copy + hash
 Monitoring
  SIEM : corrèle
  SOAR : automatise
  UEBA : comportement
  EDR / XDR
  IDS : alerte
  IPS : bloque
 Incident management
  1 Detection : repérer
  2 Response : activer l'équipe
  3 Mitigation : contenir
  4 Reporting : informer
  5 Recovery : relancer
  6 Remediation : root cause
  7 Lessons learned : améliorer
 Change management
  Request : demander
  Review the impact
  Approve or reject : CAB
  Test
  Implement : + rollback plan
  Document
 Patch management
  Evaluate : concerné ?
  Test
  Approve
  Deploy
  Verify
 Recovery
  Full / Differential / Incremental
  RAID ≠ backup
  Cold site : semaines
  Warm site : jours
  Hot site : heures
  RTO → le site
  RPO → le backup
  Trusted recovery
 DRP tests
  Read-through
  Tabletop
  Simulation
  Parallel
  Full interruption
 Malware
  Virus : a besoin d'une action
  Worm : se propage seul
  Trojan : déguisé
  Rootkit : rebuild
  Logic bomb : une condition
  Salami attack : centimes
 Physical security
  8 ft fence : retarde
  Guards : jugement
  Fail safe : la vie d'abord
 AI
  Model drift
  Kill switch
  Reversible = automatic`;
DATA.mind[8] = `8. Software
 Methods
  Waterfall : étape par étape
  Spiral : guidé par le risque
  Agile : sprints
  DevSecOps : shift left
  IPT : tout le monde ensemble
 Maturity
  CMM : 5 levels
   Initial
   Repeatable
   Defined
   Managed
   Optimizing
  SAMM : OWASP
  BSIMM : observation
  IDEAL
 Ecosystem
  Libraries : SCA, SBOM
  Repository : protected branches
  CI/CD : secrets in a vault
  Memory-safe languages
 Databases
  ACID
  Primary / foreign key
  Aggregation : assembler
  Inference : déduire
  Polyinstantiation
  Rollback : tout annuler
 Object-oriented
  Class / object
  Inheritance : héritage
  Encapsulation : intérieur caché
  Polymorphism
  High cohesion, low coupling
 Evaluate
  Verification : specs
  Validation : besoin
  Certification, accreditation
 Acquired software
  COTS : tout prêt
  Open source
  Software escrow
  Code signing
 Attacks
  SQLi : parameterized query
  XSS : output encoding
  CSRF : anti-CSRF token
  Overflow : bounds checking
  TOCTOU : lock
 Secure coding
  Server-side validation
  Allow list
  Neutral error messages
  Fail secure
 AI
  Generated code : code review
  Hallucinated package
  AI-BOM`;
