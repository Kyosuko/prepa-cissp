// Domaine 4
DATA.cours[4] = [
{ id: "4.1", o: ["4.1"], t: "OSI, TCP/IP et leurs attaques", en: "OSI and TCP/IP models", min: 11, c: `
| Couche | Unité | Exemples | Attaques typiques |
| 7 Application | Data | HTTP, DNS, SMTP, SNMP | Injection, phishing |
| 6 Presentation | Data | Encoding (encodage), encryption (chiffrement), compression | Attaques par compression |
| 5 Session | Data | NetBIOS, RPC, SMB | Session hijacking |
| 4 Transport | Segment / datagram | TCP, UDP, TLS (selon l'OSG) | SYN flood, scan de ports |
| 3 Network | Packet | IP, ICMP, IPsec, OSPF, BGP | Spoofing, Smurf, fragmentation |
| 2 Data Link | Frame | Ethernet, ARP, 802.1X, L2TP | ARP poisoning, MAC flooding, VLAN hopping |
| 1 Physical | Bits | Câble, fibre, radio, hub | Eavesdropping (écoute), coupure, jamming (brouillage) |
= Moyen mnémotechnique, de 7 à 1 : **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing.
TCP/IP en 4 couches : Application (5 à 7), Transport (4), Internet (3), Link (1 et 2).
## TCP et UDP
- TCP : SYN, SYN-ACK, ACK. Fermeture par FIN ou RST. Fiable.
- UDP : sans connexion, rapide. DNS, VoIP, SNMP.
- Ports : 0 à 1023 well-known, 1024 à 49151 registered, 49152 à 65535 dynamic.
| Port | Service |
| 22 | SSH, SFTP |
| 53 | DNS |
| 88 | Kerberos |
| 161 / 162 | SNMP (v3 seulement pour la sécurité) |
| 389 / 636 | LDAP / LDAPS |
| 443 | HTTPS |
| 1812 / 1813 | RADIUS |
| 49 | TACACS+ |
| 3389 | RDP |
## IPv6
128 bits, plus de broadcast (multicast et **anycast**), IPsec prévu dès la conception mais pas obligatoire à l'usage. Transition : dual stack, tunnel, NAT64.
! Un tunnel IPv6 non surveillé dans un réseau IPv4 est une porte de sortie invisible pour tes sondes.
` },
{ id: "4.1b", o: ["4.1"], t: "Segmentation, SDN et architectures modernes", en: "Segmentation, SDN, cloud networking", min: 11, c: `
| Segmentation | Moyens |
| Physical | Out-of-band, air gap (réseau débranché des autres) |
| Logical | VLAN, VPN, VRF, virtual domain (VDOM) |
| Micro-segmentation | Une policy par **workload** (charge de travail), firewall distribué, overlay (VXLAN) |
- **North-south** : entre l'extérieur et le datacenter. **East-west** : entre serveurs, là où se fait le lateral movement (mouvement latéral). La micro-segmentation vise l'east-west.
- **DMZ / screened subnet** : zone des serveurs exposés, entre deux filtrages.
## SDN
| Plan | Rôle |
| Management | Configurer |
| Control | Décider du chemin. Centralisé dans le contrôleur |
| Data | Transporter les paquets |
- Le **controller** (contrôleur) est le point critique : le protéger, le doubler, authentifier les API.
- **Northbound API** : du controller vers les applications. **Southbound API** : du controller vers les équipements.
- **NFV** : fonctions réseau virtualisées. **SD-WAN** : plusieurs liens pilotés de façon centralisée. **SASE** : SD-WAN et sécurité dans le cloud.
- **VPC** : réseau isolé chez un cloud provider (fournisseur cloud). **CDN** : contenu proche de l'utilisateur, absorbe aussi une partie des DDoS.
## Performance metrics (mesures)
**Bandwidth** (capacité), **throughput** (débit réel), **latency** (délai), **jitter** (variation du délai, critique en VoIP), **signal-to-noise ratio**.
## Switching (commutation)
**Store-and-forward** : vérifie toute la trame. **Cut-through** : plus rapide, sans contrôle complet.
## Converged protocols (protocoles convergents)
iSCSI, FCoE, VoIP, InfiniBand over Ethernet, **CXL**. On mélange stockage et réseau : il faut les séparer par VLAN et chiffrer.
**Multilayer protocols** : l'encryption (chiffrement) se place à plusieurs niveaux, mais un protocole peut aussi se cacher dans un autre (DNS tunneling).
27 La sécurité définie par logiciel rejoint l'architecture réseau dans le programme 2027.
` },
{ id: "4.1c", o: ["4.1"], t: "Sans-fil et mobile", en: "Wireless and cellular networks", min: 8, c: `
| Norme | Encryption (chiffrement) | Verdict |
| WEP | RC4, IV trop court | Cassé |
| WPA | TKIP (RC4) | Abandonné |
| WPA2 | AES-CCMP | Correct, faible face au dictionnaire en PSK |
| WPA3 | SAE (Dragonfly), GCMP-256 en Enterprise 192 bits | Recommandé |
- **WPA3-SAE** : résiste au dictionnaire offline et apporte la forward secrecy.
- **Enterprise** : 802.1X + EAP + RADIUS. Le plus fort : **EAP-TLS**, certificats des deux côtés. **PEAP** : tunnel TLS, certificat côté serveur seulement.
- **LEAP** et **WPS** : à désactiver.
## Wireless attacks (attaques)
| Attaque | Description |
| Evil twin | Faux point d'accès avec le même nom |
| Rogue AP | Point d'accès non autorisé sur ton réseau |
| Deauthentication, disassociation | Déconnecter pour capturer le handshake. Parade : 802.11w |
| Jamming | Brouillage |
| Bluejacking / Bluesnarfing / Bluebugging | Messages / vol de données / prise de contrôle |
- **Fat AP** : une borne autonome. **Thin AP** : une borne pilotée par un **wireless controller**.
- Bien placer les bornes : au centre, puissance réglée, **site survey**.
- Cacher le SSID et filtrer les MAC ne sont **pas** de vrais contrôles.
- **Zigbee** : domotique. **4G/5G** : mutual authentication, la 5G protège mieux l'identité de l'abonné. **Satellite** : forte latence, écoute possible, donc chiffrer.
- **Captive portal** : accepter les conditions avant l'accès.
` },
{ id: "4.1d", o: ["4.1"], t: "Protocoles sécurisés : IPsec, TLS, SSH", en: "Secure protocols", min: 11, c: `
## IPsec
| Élément | Rôle |
| AH | Integrity, authenticity. **Pas de confidentiality**. Incompatible avec le NAT |
| ESP | Confidentiality, integrity, authenticity |
| IKE / ISAKMP | Négocie et gère les clés |
| SA | Accord dans **un seul sens**. Il en faut deux pour dialoguer. Repérée par le SPI |
| Mode | Protège | Usage |
| Transport | La payload (charge utile), en-tête IP visible | Hôte à hôte |
| Tunnel | Le paquet entier | Site à site |
## TLS
- **TLS 1.3** : un aller-retour, forward secrecy obligatoire, RSA statique supprimé. SSL et TLS 1.0 / 1.1 : à désactiver.
- **mTLS** : les deux côtés présentent un certificat.
- L'inspection TLS par un proxy demande une CA interne et pose des questions de privacy (vie privée).
## Autres
| Besoin | Réponse |
| Administration à distance | SSH v2, jamais Telnet |
| Transfert de fichiers | SFTP ou FTPS |
| Directory (annuaire) | LDAPS |
| DNS | **DNSSEC** : authenticity et integrity, pas la confidentiality. DoH / DoT : confidentiality |
| Voix | **SRTP** pour le média, SIPS pour la signalisation |
| Email | S/MIME ou PGP pour le contenu. **SPF** (serveurs autorisés), **DKIM** (signature), **DMARC** (policy = politique et rapports) |
## Remote access (accès distant)
PAP (en clair), **CHAP** (défi, jamais le password), **EAP** (extensible). **VPN split tunnel** : une partie du trafic évite le contrôle. **Full tunnel** : tout passe par l'entreprise.
! DNSSEC ne chiffre rien. AH non plus. Deux pièges classiques.
` },
{ id: "4.2", o: ["4.2"], t: "Composants réseau", en: "Secure network components", min: 9, c: `
## Firewall
| Type | Regarde |
| Packet filter (stateless) | En-têtes, couche 3 et 4 |
| Stateful inspection | L'état des connexions |
| Circuit-level | La session, couche 5 (SOCKS) |
| Application proxy | Le contenu, couche 7 |
| NGFW | Application, utilisateur, IPS, TLS |
| UTM | Tout en un : firewall, IPS, antimalware, filtrage web. Simple, mais single point of failure |
| WAF | Trafic HTTP vers une application web |
- **Implicit deny** en dernière règle. Règles précises en haut, revue régulière.
- **Bastion host** : durci et exposé. **Jump server** : point d'entrée unique pour l'administration.
## Transmission media (câbles)
| Média | Point clé |
| UTP | Bon marché, sensible aux interférences, facile à écouter |
| STP | Shielded (blindé) |
| Fiber optic (fibre) | Longue distance, pas d'interférences, **la plus difficile à écouter** |
| Coaxial | Ancien, résistant |
**Attenuation** : perte du signal avec la distance. **Crosstalk** : diaphonie. **EMI / RFI** : interférences.
## NAC
Vérifie l'**identity and health** (identité et état) du poste avant l'accès. **Preadmission** ou **postadmission**. **Agent** ou **agentless**. 802.1X en est la brique d'authentication. Poste non conforme : réseau de quarantaine.
## Endpoint
Antimalware, firewall local, encryption (chiffrement), EDR, allow listing, patches (correctifs). Le poste est souvent le **maillon faible**, surtout chez soi.
## Operation of hardware (exploitation)
**Redundant power** (alimentation redondante), **support contract** (contrat de support), **spare parts** (pièces de rechange), configuration sauvegardée, équipement sous **warranty** (garantie).
! Un proxy masque l'adresse interne et filtre. Un NAT masque, mais n'est pas un contrôle de sécurité à lui seul.
` },
{ id: "4.3", o: ["4.3"], t: "Canaux de communication", en: "Secure communication channels", min: 7, c: `
- **VoIP** : VLAN voix séparé, SRTP, authentication SIP, contre **vishing**, **toll fraud**, écoute, **SPIT**.
- **PBX** : changer les codes par défaut, désactiver la télémaintenance inutile, surveiller les appels internationaux (**phreaking**).
- **Video conferencing, collaboration** (visio) : authentication, salle d'attente, enregistrement maîtrisé, mises à jour.
- **Remote work, telecommuting** (télétravail) : VPN ou **ZTNA**, MFA, poste géré, policy (politique) signée.
| VPN | ZTNA |
| Donne accès au réseau | Donne accès à une application |
| Confiance après connexion | Vérifie à chaque accès |
| Lateral movement (mouvement latéral) possible | Ressources invisibles par défaut |
- **VDI** (virtual desktop infrastructure) : le bureau tourne dans le datacenter, rien ne reste sur le poste.
- **Remote administration** (administration à distance) : MFA, jump server, logging (journalisation), réseau dédié.
- **Backhaul, satellite** : chiffrer, prévoir la latence, avoir un second chemin.
- **Third-party connectivity** (opérateurs, mainteneurs) : accès ouvert à la demande, limité, tracé, prévu au contrat (ISA, MOU).
## Network attacks (attaques à reconnaître)
| Attaque | Mécanisme |
| Smurf | ICMP echo en broadcast, source usurpée |
| Fraggle | Pareil en UDP |
| SYN flood | Connexions à moitié ouvertes. Parade : SYN cookies |
| Teardrop | Fragments qui se chevauchent |
| DNS poisoning | Fausse réponse en cache. Parade : DNSSEC |
| ARP poisoning | Fausse association IP / MAC. Parade : dynamic ARP inspection |
| DDoS par amplification | Petite requête, grosse réponse (DNS, NTP) |
| Pharming | Envoyer vers un faux site, en trafiquant le DNS ou le **hosts file** du poste |
| Domain hijacking | Voler le nom de domaine chez le registrar. Parade : MFA, auto-renew |
| Homograph attack | Une adresse avec des lettres qui se ressemblent, prises dans un autre alphabet |
| TCP reset attack | Couper une connexion avec un faux paquet RST |
= DDoS : la meilleure défense est en amont, chez l'opérateur ou un service de scrubbing.
` }
];

