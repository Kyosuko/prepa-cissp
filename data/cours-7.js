// Domaine 7
DATA.cours[7] = [
{ id: "7.1", o: ["7.1"], t: "Enquêtes et preuves numériques", en: "Investigations and digital forensics", min: 11, c: `
## Evidence (la preuve)
Pour être recevable (admissible), elle doit être **relevant** (utile), **material** (liée à l'affaire) et **competent** (obtenue légalement).
| Type | Exemple |
| Real | L'objet lui-même : disque, arme |
| Documentary | Logs, contrats. Doivent être authentifiés |
| Testimonial | Le témoin (witness) |
| Demonstrative | Schéma qui aide à comprendre |
- **Direct evidence** : un témoin raconte ce qu'il a vu. **Circumstantial evidence** : elle suggère, sans prouver seule. **Corroborative evidence** : elle appuie une autre preuve. **Secondary evidence** : une copie. **Expert opinion** : l'avis d'un spécialiste.
- **Best evidence rule** : l'original plutôt que la copie. **Parol evidence rule** : le contrat écrit prime sur l'accord oral. **Hearsay** : ouï-dire, en principe exclu, sauf documents produits dans l'activité normale.
- **Chain of custody** : qui, quoi, quand, où, pourquoi, à chaque transfert. Une rupture suffit à faire tomber la preuve.
## Forensic process (démarche)
Identification, preservation, collection, examination, analysis, presentation.
- On travaille sur une **bit-by-bit copy**, ou **forensic image** (copie bit à bit), avec un **write blocker**. Un **hash** avant et après prouve l'integrity.
= **Order of volatility** (ordre de volatilité) : registers and cache, routing table, ARP, processes and RAM, temporary files, disk, remote logs, archives.
- Artefacts : mémoire, disque, réseau, mobile (sac de **Faraday** pour éviter le remote wipe = effacement à distance), cloud (dépend du vendor = fournisseur).
- **Locard** : tout contact laisse une trace. **MOM** : motive, opportunity, means.
- **Search warrant** (mandat de perquisition) : la police en a besoin, sauf accord du propriétaire ou **exigent circumstances** (urgence : la preuve va disparaître). **Subpoena** : ordre de remettre des documents.
- **Interview** : recueillir. **Interrogation** : obtenir un aveu. **Entrapment** : provoquer un crime, illégal. **Enticement** : rendre la cible attirante (honeypot), légal.
! Machine allumée : on capture la **RAM avant** d'éteindre. Sinon la preuve disparaît.
` },
{ id: "7.2", o: ["7.2"], t: "Journaliser et surveiller", en: "Logging and monitoring", min: 9, c: `
| Outil | Rôle |
| SIEM | Centralise, corrèle, alerte |
| SOAR | Automatise la réponse avec des playbooks |
| UEBA | Repère un comportement anormal d'utilisateur ou de machine |
| EDR | Détecte et répond sur le poste |
| XDR | Relie poste, réseau, mail, cloud |
| NDR | Analyse le réseau |
| Détection | Force | Limite |
| Signature / knowledge-based | Peu de false positives | Rate le zero-day |
| Anomaly / behavior-based | Voit l'inconnu | False positives, demande un apprentissage |
- **IDS** : alerte, en dérivation (il regarde une copie). **IPS** : bloque, **inline** (en coupure, sur le chemin). Un false positive d'IPS coupe un service.
- **HIDS** : voit un hôte et le trafic déchiffré. **NIDS** : voit le réseau, aveugle au chiffré.
- **Egress monitoring** : ce qui sort. DLP, DNS, volumes, stéganographie.
- **Threat intelligence** : stratégique, opérationnelle, tactique. Échange : **STIX** (format) et **TAXII** (transport). **Threat hunting** : on suppose l'intrus déjà là et on le cherche. **IoC** : trace technique.
- **Continuous monitoring** : ajuster les règles (**tuning**) pour éviter la fatigue d'alerte.
! Première chose à vérifier quand des logs ne se corrèlent pas : l'horloge (**NTP**).
27 SOAR, EDR et XDR sont nommés dans le programme 2027.
` },
{ id: "7.3", o: ["7.3", "7.9"], t: "Configuration et changements", en: "Configuration and change management", min: 8, c: `
## Configuration management (configuration)
**Baseline** : point de départ sûr. **Golden image** (image de référence, déjà durcie), infrastructure as code, détection de dérive (**drift**).
Étapes : **identification**, **control** (contrôler), **status accounting** (tracer l'état), **audit**.
## Change management (gestion des changements)
- **Request** : demander
- **Review the impact** : évaluer l'impact, sécurité comprise
- **Approve or reject** : le **CAB** décide
- **Test** : tester
- **Schedule and implement** : planifier et déployer, avec un **rollback plan**, ou **backout plan** (plan de retour arrière)
- **Document** : documenter et mettre à jour la CMDB
| Type | Règle |
| Standard | Pré-approuvé, faible risque |
| Normal | Passe par le CAB |
| Emergency | Approuvé vite (ECAB), documenté **après** |
= Un changement non autorisé est la cause la plus banale de panne et de faille (flaw). Le but est d'éviter les effets non voulus.
! « Après un changement, la sécurité a baissé. Qu'est-ce qui a manqué ? » : la **security impact analysis** (analyse d'impact sécurité).
! Une urgence ne supprime jamais la documentation. Elle la décale.
` },
{ id: "7.4", o: ["7.4", "7.5"], t: "Principes d'exploitation et supports", en: "Foundational concepts and resource protection", min: 7, c: `
- **Need to know / least privilege**, **separation of duties**, **job rotation**, **two-person control**.
- **PAM** : coffre, session enregistrée, droits temporaires.
- **SLA** : exigence (requirement) mesurable avec pénalité. **OLA** : entre équipes internes. **UC** : avec un sous-traitant.
## Media management (gérer les supports)
- Étiqueter, inventorier, chiffrer, stocker au bon climat, compter les cycles d'usage, détruire avec preuve (evidence).
- **MTTF** : durée de vie moyenne d'un élément **non réparable** (bande, disque). **MTBF** : temps entre deux pannes d'un élément réparable. **MTTR** : temps moyen de réparation.
- Availability (disponibilité) = MTBF / (MTBF + MTTR).
- **Bandes** : LTO chiffré, transport tracé. **USB** : bloqué par défaut. **Mobile** : MDM, encryption (chiffrement), remote wipe (effacement à distance).
- **Chiffrer** au repos (AES) et en transit (TLS, IPsec).
## Personal devices (appareils personnels)
| Modèle | Sens |
| BYOD | L'appareil est à l'employé |
| COPE | À l'entreprise, usage perso toléré |
| CYOD | Choisi dans une liste |
| COBO | Usage pro seulement |
- **MDM** : gère les téléphones. **UEM** : gère tous les appareils, ordinateurs compris.
- **Geofencing** : une règle change selon le lieu. **Geotagging** : la position est écrite dans la photo.
- **Rooting / jailbreaking** : casser les limites du téléphone. **Sideloading** : installer une appli hors du magasin officiel. À détecter et à interdire.
- **BYOD** : policy signée, **containerization** (le travail dans un espace séparé), **selective wipe** (effacement sélectif), règles en cas d'investigation (enquête) et au départ.
` },
{ id: "7.6", o: ["7.6"], t: "Gérer un incident", en: "Incident management", min: 11, c: `
**Event** : tout ce qui arrive. **Incident** : ce qui met la sécurité en danger. **Breach** : accès à des données confirmé.
| Étape ISC2 | But |
| 1. Detection | Repérer et confirmer |
| 2. Response | Activer l'équipe (CSIRT), évaluer |
| 3. Mitigation | **Contenir** |
| 4. Reporting | Informer la direction (senior management), le régulateur, les clients |
| 5. Recovery | Revenir à la normale |
| 6. Remediation | Traiter la **root cause** (cause racine) |
| 7. Lessons learned | Améliorer |
= À retenir : **D**etection, **R**esponse, **M**itigation, **R**eporting, **R**ecovery, **R**emediation, **L**essons learned. « DRMRRRL ».
- Version NIST SP 800-61 (rev. 2) : Preparation ; Detection and analysis ; Containment, eradication and recovery ; Post-incident activity. La révision 3 aligne la réponse sur le CSF 2.0.
- **Mitigation** arrête l'hémorragie. **Remediation** empêche que ça recommence.
- Isoler le poste **du réseau**, sans l'éteindre, pour garder la mémoire.
- **Communication** : un canal hors du réseau compromis, un porte-parole unique, le juridique (legal) prévenu.
- **GDPR** (RGPD) : 72 h pour l'autorité, et les personnes si le risque est élevé.
- **Playbook** : quoi faire pour un type d'incident. **Runbook** : les gestes techniques, un par un, souvent automatisés.
- **Lessons learned** : vite, en général sous deux semaines, sans chercher un coupable. Les actions vont dans le plan.
! Que faire en **premier** ? Confirmer que c'est un incident. Puis contenir. La restauration ne vient **qu'après** le confinement.
! Préserver la preuve (evidence) et contenir s'opposent parfois. Si une vie est en jeu, elle passe avant tout.
` },
{ id: "7.7", o: ["7.7"], t: "Mesures de détection et de prévention", en: "Detection and preventative measures", min: 9, c: `
| Mesure | Point clé |
| Allow list | Seul l'autorisé s'exécute. Plus sûr, plus lourd |
| Deny list | On bloque le connu. Facile à contourner |
| Sandbox | Exécuter à part pour observer |
| Honeypot / honeynet | Leurre. **Enticement** permis, entrapment non |
| Padded cell | L'IDS y déplace l'intrus sans qu'il le voie |
| Antimalware | Signature-based, heuristic, behavior-based |
| MSSP / MDR | Sécurité déléguée. L'accountability reste chez toi |
| IA et ML | Trier et repérer. Attention aux biais et aux entrées piégées |
## Malware
| Type | Signe |
| Virus | A besoin d'un hôte et d'une action |
| Worm | Se propage **seul** |
| Trojan | Déguisé |
| Logic bomb | Se déclenche sur une condition |
| Rootkit | Se cache au plus profond |
| Polymorphic | Change d'apparence |
| Metamorphic | Se réécrit |
| Fileless | Vit en mémoire (PowerShell, WMI) |
| Botnet | Machines pilotées à distance |
| Ransomware | Chiffre, puis fait du chantage : payer ou voir ses données publiées |
Rootkit confirmé ? On **réinstalle** depuis une source saine, on ne nettoie pas.
- **File integrity monitoring** (FIM) : alerte quand un fichier système change. **DNS sinkhole** : les noms malveillants mènent à une adresse sans issue.
- **Zero-day** : faille (flaw) sans patch (correctif). Defense in depth (défense en profondeur), segmentation, comportemental.
- **APT** : patient, financé, discret.
- **Living off the land** : l'attaquant utilise les outils déjà présents, comme PowerShell. Rien à télécharger, donc peu d'alertes. **Drive-by download** : infecté en visitant un site.
- **Beaconing** : une machine infectée appelle son chef à intervalles réguliers. C'est souvent ce bruit régulier qui la trahit.
- **Kill chain** : reconnaissance, weaponization, delivery, exploitation, installation, command and control, actions on objectives.
` },
{ id: "7.8", o: ["7.8"], t: "Correctifs et vulnérabilités", en: "Patch and vulnerability management", min: 6, c: `
## Patches
**Evaluate** (évaluer), **test** (tester), **approve** (approuver), **deploy** (déployer), **verify** (vérifier).
- On teste sur un environnement proche de la production. On déploie par vagues. On garde un rollback.
- Pas de patch possible ? **Virtual patching** (IPS, WAF), isolement, compensating control (contrôle compensatoire), exception écrite.
## Vulnerabilities
**Discover** (découvrir), **validate** (valider), **prioritize** (prioriser), **remediate** (corriger), **verify** (vérifier), **report** (rapporter).
- **Priority** (priorité) = gravité (severity, CVSS) × exposition × valeur de l'asset (actif) × exploitation réelle (catalogue **KEV** de la CISA, score **EPSS**).
- Une base **CVE** décrit la faille. La **NVD** ajoute la note.
! Une faille critique sort et le patch existe. Étape suivante ? **Vérifier que tu es concerné** et évaluer le risque, puis tester. Pas installer partout tout de suite.
! Patch d'urgence : il passe quand même par le change management (gestion des changements), en procédure accélérée.
` },
{ id: "7.10", o: ["7.10"], t: "Stratégies de reprise", en: "Recovery strategies", min: 12, c: `
## Backups
| Type | Copie | Archive bit | Restauration |
| Full | Tout | Remis à zéro | 1 jeu |
| Differential | Tout depuis le dernier **full** | Inchangé | Full + dernier differential |
| Incremental | Depuis le dernier backup | Remis à zéro | Full + **tous** les incremental |
= **Incremental** : rapide à faire, long à restaurer. **Differential** : l'inverse.
- Règle **3-2-1** : 3 copies, 2 supports, 1 offsite (hors site). Ajoute une copie **offline** (débranchée) ou **immutable** (qu'on ne peut plus modifier) contre les ransomwares.
- **Electronic vaulting** : envoi en lots. **Remote journaling** : logs de transactions. **Remote mirroring** : temps réel, le plus cher.
## RAID
| Niveau | Principe | Tolère |
| 0 | Striping | Rien |
| 1 | Mirroring (miroir) | 1 disque |
| 5 | Striping with parity (parité répartie), 3 disques min. | 1 disque |
| 6 | Double parity, 4 min. | 2 disques |
| 10 | Mirroring + striping, 4 min. | 1 par paire |
Le RAID donne l'availability (disponibilité). Ce **n'est pas** un backup.
## Recovery sites (sites de secours)
| Site | Contenu | Délai | Coût |
| Cold | Local, courant, clim | Semaines | Faible |
| Warm | + matériel, données pas à jour | Jours | Moyen |
| Hot | Tout, données presque à jour | Minutes à heures | Élevé |
| Redundant / mirrored | En parallèle | Quasi nul | Très élevé |
| Reciprocal agreement | Accord d'entraide | Incertain | Faible, difficile à faire respecter |
| Mobile / Cloud (DRaaS) | Flexible | Selon contrat | Variable |
- **Failover cluster** : active / passive ou active / active. **Load balancing**. **QoS** : priorité au trafic vital.
! C'est le **RTO** qui choisit le site. C'est le **RPO** qui choisit le backup.
27 Backups immuables, warm sites et indicateurs de reprise sont cités dans le programme 2027.
` },
{ id: "7.11", o: ["7.11", "7.12", "7.13"], t: "Plan de reprise et tests", en: "Disaster recovery and BC exercises", min: 9, c: `
## Pendant un disaster
- 1. **People first** (les personnes à l'abri)
- 2. **Activate the plan**
- 3. **Assess the damage** (évaluer les dégâts)
- 4. **Communicate**
- 5. **Recover** (relancer)
- 6. **Restore** (revenir au site d'origine)
- 7. **Lessons learned**
- Seules les personnes désignées **déclarent** le disaster.
- **Recovery team** : relance sur le recovery site. **Salvage team** : remet en état le site principal.
- On **reprend** (recovery) les fonctions les plus critiques d'abord. On **revient** (restoration) sur le site d'origine en commençant par les **moins** critiques.
## DRP tests (du plus léger au plus risqué)
| Test | Ce qu'on fait |
| Read-through / checklist | Chacun relit sa partie |
| Tabletop / structured walk-through | Réunion, on déroule un scénario |
| Simulation | On joue la réponse, sans toucher à la production |
| Parallel | Le recovery site tourne **en plus** du principal |
| Full interruption | On **coupe** le principal. Le plus parlant, le plus risqué |
= Parallel : la production continue. Full interruption : elle s'arrête, donc accord de la direction (senior management) obligatoire.
- Réviser le plan au moins une fois par an **et** après chaque changement important ou exercice.
- **Communication** : employés, clients, régulateur, médias. Listes à jour, canal de secours, porte-parole unique.
- Copies du plan **offsite** (hors site), versions périmées détruites.
- Un plan, plusieurs documents : **executive summary** (pour la direction), **department-specific plans**, **technical guides** (pour l'IT), **checklists** (pour chaque équipier), **full copies** (pour l'équipe clé).
! Un plan jamais testé n'est pas un plan. C'est la réponse à beaucoup de questions sur le DRP.
` },
{ id: "7.14", o: ["7.14", "7.15"], t: "Sécurité physique et des personnes", en: "Physical security and personnel safety", min: 8, c: `
## Perimeter (périmètre)
| Clôture | Effet |
| 1 m à 1,20 m (3-4 ft) | Décourage le passant |
| 1,80 m à 2,10 m (6-7 ft) | Difficile à escalader |
| 2,40 m (8 ft) + barbelés | Retarde un intrus décidé |
- **PIDAS** : clôture équipée de capteurs. **Bollards** : arrêtent les véhicules. **Lighting** (éclairage) : le contrôle dissuasif le plus courant, 2 foot-candles à 8 ft de haut.
- **Cameras** : detective, et deterrent (dissuasives) si elles sont visibles. **Guards** (gardes) : les seuls à exercer un **jugement**, mais chers. **Guard dogs** (chiens) : deterrent, risque juridique.
## Internal controls (intérieur)
**Badge**, **access control vestibule** (sas), **turnstile** (tourniquet), **locks** (serrures), **sensors** (capteurs). **Tailgating** : suivre sans autorisation. **Piggybacking** : avec l'accord de la personne.
| Capteur | Détecte |
| Infrared | La chaleur |
| Wave pattern / microwave | Une onde perturbée |
| Capacitance | Un champ électrique, objet précis |
| Photoelectric | Un faisceau coupé |
## Personnel safety (les personnes)
- **Travel** (voyage) : appareil propre, VPN, pas de données sensibles, chargeur personnel, prudence à la frontière.
- **Duress** : mot de code ou bouton pour signaler une contrainte.
- **Emergency management** : évacuation, point de rassemblement, comptage.
- **Insider threat**, réseaux sociaux, **2FA fatigue** : au programme de l'awareness (sensibilisation).
! Porte de secours : elle s'ouvre toujours vers la sortie en cas de coupure (**fail safe**).
` }
];

