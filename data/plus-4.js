Object.assign(DATA.plus, {
"4.1": { i: `
Le modèle OSI n'est pas là pour faire joli. C'est une carte pour **localiser un problème ou une attaque**. Quand on te décrit une attaque, demande-toi quelle information elle falsifie. Une adresse MAC ? Couche 2. Une adresse IP ? Couche 3. Un numéro de port ou une connexion TCP ? Couche 4. Une session déjà ouverte ? Couche 5. Une requête web ? Couche 7.
L'encapsulation se comprend avec le courrier. Tu écris une lettre (données), tu la mets dans une enveloppe avec le service destinataire (port), puis dans une autre avec l'adresse de l'immeuble (IP), puis dans le sac du facteur (MAC). À chaque étape du trajet, seul le sac change.
Ça explique beaucoup de choses. Un routeur ouvre le sac, pas l'enveloppe. Un firewall applicatif ouvre tout. Et une attaque de couche 2 **ne traverse pas** un routeur : l'attaquant doit déjà être sur ton réseau local.
Même si tu travailles dans le réseau tous les jours, méfie-toi des conventions de l'examen. TLS y est souvent rangé en couche 4, alors qu'en pratique on en discute sans fin.
`, x: `
- « Which device works at layer 2? » → switch, bridge. Couche 3 : routeur. Couche 1 : hub, répéteur, modem.
- « Half-open connections » → SYN flood, couche 4.
- « Attacker must be on the same segment » → ARP poisoning, MAC flooding.
- « Broadcast domain » s'arrête au routeur ou au VLAN. « Collision domain » s'arrête au port du switch.
- **VLAN hopping** : double tagging (étiquetage) ou négociation automatique. Parade : ports en accès fixe, VLAN natif inutilisé.
- ICMP : couche 3, sans port.
` },
"4.1b": { i: `
Un réseau plat est une maison sans portes intérieures. Le cambrioleur entre par la cuisine et finit dans la chambre. La segmentation pose des portes.
La question n'est pas « combien de VLAN ? », mais **« si ce poste est compromis, qu'est-ce qu'il peut atteindre ? »**. Le but est que la réponse soit « presque rien ».
Le trafic nord-sud a longtemps concentré tous les efforts. Mais une fois entré, l'attaquant se déplace d'est en ouest : du poste de l'accueil au serveur de fichiers, puis au directory (annuaire). C'est là que la micro-segmentation change la donne : chaque serveur n'accepte que les flux dont il a besoin, même venant de son voisin de baie.
Le **SDN** sépare le cerveau des muscles. Le cerveau (contrôleur) voit tout et décide, les commutateurs obéissent. On y gagne une policy (politique) unique, écrite en code, déployée partout en une minute. On y perd si quelqu'un prend le cerveau : il a tout le réseau d'un coup.
`, x: `
- « Limit lateral movement » → micro-segmentation.
- « Most critical SDN component » → contrôleur. Interface nord : vers les applis (API). Interface sud : vers les équipements (OpenFlow).
- « Voice quality is poor » → jitter et latence, donc QoS.
- « Highest isolation » → air gap. Il se contourne quand même par une clé USB.
- « Management traffic must survive an attack » → out-of-band.
- **VXLAN** : étend un segment de couche 2 par-dessus la couche 3, jusqu'à 16 millions de segments contre 4 094 VLAN.
- **iSCSI, FCoE** : stockage sur Ethernet. On isole et on authentifie.
` },
"4.1c": { i: `
Avec le câble, l'attaquant doit entrer dans le bâtiment. Avec la radio, il reste sur le parking. Tout ce que tu fais en Wi-Fi compense cette différence.
Trois questions résument le sujet. **Qui parle ?** En personnel, une phrase secrète partagée. En entreprise, une identité par personne ou par machine, vérifiée par un serveur RADIUS. **Est-ce qu'on m'écoute ?** AES, jamais RC4. **Est-ce que je parle à la bonne borne ?** C'est la question que tout le monde oublie, et qui rend possible l'evil twin. Seul un certificat côté serveur, **vérifié par le client**, y répond.
Le gros progrès de WPA3 est là où WPA2 était faible. Avec WPA2-PSK, l'attaquant capture un échange et teste des millions de passwords chez lui, tranquillement. Avec SAE, chaque essai doit passer par la borne. Il ne peut plus deviner offline (hors ligne).
Le reste est du bon sens : mesurer la portée, régler la puissance, chercher les bornes pirates, isoler les invités.
`, x: `
- « Strongest enterprise Wi-Fi authentication » → 802.1X avec EAP-TLS.
- « Attacker disconnects users repeatedly » → deauthentication. Parade : **protected management frames** (802.11w).
- « Unauthorized AP plugged into the network » → rogue AP, trouvé par balayage ou NAC.
- « Hiding the SSID » → ne protège pas.
- « Guest access » → **separate network** (réseau séparé), captive portal, pas d'accès interne.
- Bluetooth : couper la **discoverability** (visibilité), confirmer le **pairing** (appairage). **Bluesnarfing** vole, **bluejacking** envoie.
- **802.11i** = WPA2.
` },
"4.1d": { i: `
Un protocole sécurisé répond à deux questions : **à qui je parle** et **qui peut lire**. Beaucoup de pièges viennent d'un protocole qui ne répond qu'à une seule.
AH répond « à qui », pas « qui peut lire ». DNSSEC aussi. DoH répond « qui peut lire », mais ne garantit pas que la réponse d'origine est signée. ESP et TLS répondent aux deux, si on vérifie les certificats.
Pour IPsec, représente-toi un fourgon blindé. En mode **transport**, tu blindes la marchandise mais l'adresse reste peinte sur le camion. En mode **tunnel**, tout le camion entre dans un autre camion : personne ne sait qui l'envoie vraiment. Entre deux sites, on veut le second.
Pour l'email, trois mécanismes s'additionnent. **SPF** : quels serveurs ont le droit d'envoyer en mon nom. **DKIM** : le message porte ma signature. **DMARC** : que faire si ça ne colle pas, et qui prévenir. Aucun ne chiffre le contenu : pour ça, S/MIME ou PGP.
`, x: `
- « IPsec + NAT problem » → AH. Avec NAT, on utilise ESP et NAT-T (UDP 4500).
- « Which IPsec component negotiates keys? » → IKE.
- « Both client and server present certificates » → mutual TLS.
- « Prevent spoofed mail from our domain » → SPF, DKIM **et** DMARC en mode reject.
- « Administer a router remotely » → SSH ou HTTPS, depuis un réseau d'administration.
- « VPN concentrator fails, users cannot work » → availability (disponibilité) : prévoir deux équipements.
- L2TP ne chiffre pas seul : on l'associe à IPsec. PPTP est obsolète.
` },
"4.2": { i: `
Un firewall est un portier avec une consigne écrite. Le **stateless** regarde chaque visiteur sans mémoire : il faut lui écrire la règle de l'aller et celle du retour. Le **stateful** se souvient : « je l'ai vu sortir, il peut rentrer ». Le **proxy** ne laisse passer personne : il va chercher lui-même le colis, l'ouvre et te le donne. Le **NGFW** reconnaît le visage et le métier (business). Le **WAF** ne garde qu'une porte, celle du site web, mais il en connaît tous les cambrioleurs.
Le danger d'un firewall n'est presque jamais le produit. C'est la **règle temporaire** ajoutée un vendredi, jamais retirée. D'où une règle sur les règles : un owner (propriétaire), une raison, une date de fin.
Le **NAC** répond à une autre question : cette machine a-t-elle le droit d'être ici, **dans l'état où elle est** ? Un poste connu mais sans antivirus va en quarantaine, avec juste assez d'accès pour se mettre à jour.
`, x: `
- « Protect a web application » → WAF, en complément d'un code corrigé.
- « Device health check before access » → NAC.
- « Hide internal addresses and inspect content » → proxy.
- « A rule set nobody understands » → revue avec les owners, suppression de l'inutile.
- « Data center uses redundant power, warranty, spare parts » → exploitation de l'infrastructure, donc availability (disponibilité).
- « Signal over 2 km without interference » → **single-mode fiber** (fibre monomode).
- **Screened subnet** : zone entre deux filtrages. Le serveur web y vit, la base de données non.
- **Host-based firewall** : utile car il suit le portable partout.
` },
"4.3": { i: `
Un canal de communication a toujours trois faces : le **content** (ce qui se dit), le **signaling** (qui appelle qui), et l'**access** (qui peut entrer). On protège souvent la première et on oublie les deux autres.
Une visio l'illustre bien. Le flux est chiffré, très bien. Mais le lien de la réunion circule sur un réseau social, il n'y a pas de salle d'attente, et l'enregistrement part sur un espace personnel. Aucune faille (flaw) technique, et pourtant tout le monde a tout entendu.
Pour les accès distants, l'évolution est nette. Le VPN classique répond « tu es connecté, donc tu es sur le réseau ». Le ZTNA répond « tu peux utiliser **cette application**, maintenant, depuis cet appareil ». Si le poste est compromis, l'attaquant gagne une application, pas un réseau.
Avec un tiers, l'idée est toujours la même : ouvert à la demande, limité à l'utile, enregistré, et refermé.
`, x: `
- « VoIP eavesdropping » → SRTP et VLAN séparé.
- « Unexpected international calls » → toll fraud, donc configuration du PBX.
- « Split tunnel » → confort et bande passante contre perte de contrôle.
- « Vendor needs access twice a year » → accès activé à la demande, MFA, session enregistrée.
- « Telework policy » → appareils gérés, mises à jour, encryption (chiffrement), réseau domestique, écran à l'abri des regards.
- **Satellite** : high latency. Un protocole qui échange beaucoup de messages y sera très lent.
- DDoS volumétrique : la réponse est **en amont** de ton lien.
` },
"4.1e": { i: "", x: `
- « Private address seen on the internet » → **spoofed address** (usurpée) ou misconfiguration : **ingress and egress filtering**.
- « Outbound packet with a source address that is not ours » → egress filtering (BCP 38), signe d'un poste compromis.
- « Prevent route hijacking » → filtrage des annonces, RPKI.
- « NAT provides security » → faux en soi. Il masque, il ne filtre pas.
` },
"4.1f": { i: "", x: `
- « Users complain that the application is slow » → **measure first** (mesurer avant de changer) : throughput, latency, packet loss, errors.
- « Which data shows who talked to whom, without the content? » → NetFlow / flow logs.
- « Prevent one application from using all the bandwidth » → traffic shaping, QoS.
- « The monitoring system can change the configuration » → il devient une cible : comptes dédiés, SNMPv3, réseau d'administration.
` }
});
DATA.cours[4].splice(1, 0, { id: "4.1e", o: ["4.1"], t: "Adressage IP, NAT et routage", en: "IP addressing, NAT and routing", min: 8, c: `
## IPv4
| Classe | Premier octet | Masque |
| A | 1 à 126 | /8 |
| B | 128 à 191 | /16 |
| C | 192 à 223 | /24 |
| D | 224 à 239 | Multicast |
| Plage | Usage |
| 10.0.0.0/8 | Privée |
| 172.16.0.0/12 | Privée |
| 192.168.0.0/16 | Privée |
| 127.0.0.0/8 | Loopback |
| 169.254.0.0/16 | APIPA : pas de réponse du DHCP |
**CIDR** remplace les classes : /24 = 256 adresses, dont 254 utilisables.
## Transmission modes (modes de diffusion)
| Mode | Vers qui | IPv4 | IPv6 |
| Unicast | Un seul | Oui | Oui |
| Broadcast | Tous, sur le segment | Oui | Non |
| Multicast | Un groupe abonné | Oui | Oui |
| Anycast | Le plus proche du groupe | Possible | Oui |
## NAT et PAT
**Static NAT** : une adresse pour une. **Dynamic NAT** : un groupe partagé. **PAT** : une seule adresse publique, des ports différents.
## Routing (routage)
- **Interior** (dans ton réseau) : RIP (sauts, 15 max), OSPF (link state, l'état des liens), EIGRP.
- **Exterior** (entre opérateurs) : **BGP**. Il fait confiance par défaut, d'où le **BGP hijacking** (détournement de routes).
- **Edge network** : ingress (entrée), egress (sortie), **peering** (échange direct entre réseaux).
- Filtrer à l'entrée les sources privées ou les tiennes, à la sortie les sources qui ne sont pas à toi.
## Services de base
**ARP** : IP vers MAC. **DHCP** : attribue les adresses, attaque par faux serveur ou épuisement, parade DHCP snooping. **DNS** : nom vers IP. **NTP** : l'heure, dont dépendent Kerberos, les logs et les certificats.
**IGMP** : gère les groupes multicast.
= Une adresse en 169.254 sur un poste veut dire : le DHCP n'a pas répondu.
` });
DATA.cours[4].splice(DATA.cours[4].findIndex(l => l.id === "4.1d") + 1, 0, { id: "4.1f", o: ["4.1"], t: "Superviser le réseau", en: "Network monitoring and management", min: 6, c: `
On ne sécurise pas un réseau qu'on ne voit pas. Et une panne ressemble souvent à une attaque.
| Notion | Sens |
| Observability | Comprendre l'état interne à partir des métriques, logs et traces |
| Baseline | Le trafic normal. Sans elle, « anormal » ne veut rien dire |
| Traffic flow | Qui parle à qui, quand, combien (NetFlow, sFlow) |
| Traffic analysis | Deviner sans lire : qui parle à qui, quand, combien. Parade : **traffic padding** (du faux trafic) |
| Traffic shaping | Lisser et limiter un flux |
| QoS | Donner la priorité au trafic vital |
| Capacity management | Prévoir la charge avant la saturation |
| Fault detection and handling | Repérer la panne, basculer, alerter, réparer |
## Outils
- **SNMP v3** : authentifié et chiffré. Les versions 1 et 2c envoient la communauté en clair.
- **Syslog** (UDP 514, ou TLS 6514) vers un serveur central.
- **SPAN / port mirroring** ou **TAP** : copier le trafic pour une sonde. Le TAP ne perd rien et ne se voit pas.
- **Sniffer** : utile au diagnostic, dangereux dans de mauvaises mains. Usage autorisé et tracé.
## Availability (disponibilité)
Liens doublés par des chemins **physiquement différents**, équipements redondants, protocole de secours de gateway (passerelle, VRRP), alimentation double.
! Deux opérateurs différents peuvent passer dans la même tranchée. La question de l'examen parle de « diverse routing » : c'est ça.
27 La sécurité définie par logiciel et l'observabilité prennent plus de place dans les architectures réseau.
` });
