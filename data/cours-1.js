// Domaine 1. Syntaxe des leçons : "## " sous-titre, "- " puce, "| " tableau, "! " piège, "= " à retenir, "27 " nouveauté 2027.
DATA.cours[1] = [
{ id: "1.1", o: ["1.1", "1.2"], t: "Éthique et les 5 piliers", en: "Professional ethics and security concepts", min: 8, c: `
## ISC2 Code of Ethics (code d'éthique)
Quatre canons, **dans cet ordre de priorité**. Si deux canons entrent en conflit, le premier de la liste gagne.
| Canon | En clair |
| 1. Protect society, the common good, necessary public trust and confidence, and the infrastructure | La société passe avant ton client |
| 2. Act honorably, honestly, justly, responsibly, and legally | Honnêteté et légalité |
| 3. Provide diligent and competent service to principals | Servir correctement ton employeur ou client |
| 4. Advance and protect the profession | Faire honneur au métier |
! Une plainte éthique se dépose par écrit. Pour les canons 1 et 2, n'importe qui peut la déposer. Pour le 3, seul le « principal » (employeur, client). Pour le 4, un autre professionnel certifié ou agréé.
## The 5 pillars (les 5 piliers)
- **Confidentiality** : seuls les autorisés lisent. Contraire : disclosure.
- **Integrity** : pas de modification non autorisée. Contraire : alteration.
- **Availability** : accessible quand il faut. Contraire : destruction ou denial.
- **Authenticity** : l'information vient bien de qui elle prétend.
- **Nonrepudiation** : l'auteur ne peut pas nier. Ça demande integrity **et** authenticity, donc une digital signature.
- **DAD triad** : le contraire de la CIA triad. **Disclosure** (divulgation), **alteration** (modification), **destruction**.
= L'encryption (chiffrement) donne la confidentiality. Le hash donne l'integrity. La signature donne integrity, authenticity et nonrepudiation. Un HMAC donne integrity et authenticity, mais pas la nonrepudiation, car la clé est partagée.
27 L'éthique de l'IA entre au programme : biais, transparence, responsabilité humaine sur les décisions automatisées.
` },
{ id: "1.3", o: ["1.3"], t: "Gouvernance de la sécurité", en: "Security governance principles", min: 10, c: `
La sécurité existe pour **soutenir le métier** (business). Une bonne réponse CISSP commence presque toujours par les objectifs de l'organisation, pas par l'outil.
## Roles and responsibilities (qui fait quoi)
| Rôle | Responsabilité |
| Board / Senior management | Porte la responsabilité finale (**accountable**), signe la policy (politique), accepte le risque |
| CISO / Security manager | Conçoit et pilote le programme, conseille la direction |
| Data owner | Classe la donnée, décide qui y accède |
| Custodian | Applique les protections au quotidien (backups = sauvegardes, droits) |
| Auditor | Vérifie de façon indépendante |
| User | Respecte la policy |
= On peut déléguer la **responsibility** (faire). On ne délègue jamais l'**accountability** (répondre de).
## Due diligence et due care
- **Due diligence** : se renseigner, établir le plan, connaître ses risques. C'est savoir.
- **Due care** : agir comme une personne prudente le ferait. C'est faire.
- Manquer de due care, c'est de la **negligence**.
! Un audit régulier du vendor (fournisseur) avant signature : due diligence. Appliquer le patch (correctif) connu : due care.
## Plans
- **Strategic** : environ 5 ans, aligné sur la mission.
- **Tactical** : environ 1 an, projets et budget.
- **Operational** : court terme, tâches et procédures.
## Frameworks (cadres à reconnaître)
| Cadre | À quoi il sert |
| ISO/IEC 27001 | Exigences d'un **ISMS** (système de management de la sécurité), certifiable. Cycle **PDCA** : plan, do, check, act |
| ISO/IEC 27002 | Guide de mise en œuvre des contrôles |
| NIST CSF 2.0 | Govern, Identify, Protect, Detect, Respond, Recover |
| NIST SP 800-53 | Catalogue de contrôles (secteur public US) |
| COBIT | Gouvernance de l'IT, lien métier et IT |
| SABSA | Architecture de sécurité pilotée par le métier |
| TOGAF, Zachman | Enterprise architecture : décrire toute l'entreprise avant de construire |
| COSO | Contrôle interne et lutte contre la fraude financière |
| CIS Controls | Une liste courte de mesures à faire en premier |
| PCI DSS | Obligation **contractuelle** pour les cartes de paiement |
| FedRAMP | Autorisation des services cloud du gouvernement US |
! En cas de fusion ou d'acquisition, la première étape sécurité est le risk assessment (évaluation des risques) de la cible, avant toute interconnexion.
` },
{ id: "1.4", o: ["1.4"], t: "Droit, propriété intellectuelle, vie privée", en: "Legal, regulatory and compliance issues", min: 12, c: `
## Types of law (familles de droit)
| Type | But | Burden of proof (niveau de preuve) |
| Criminal | Punir une atteinte à la société | Beyond a reasonable doubt |
| Civil | Réparer un dommage entre parties | Preponderance of the evidence |
| Administrative / Regulatory | Faire respecter les règles d'une agence | Variable |
## Intellectual property
| Protection | Couvre | Durée |
| Copyright | Expression d'une idée (code, texte) | Vie de l'auteur + 70 ans |
| Trademark | Nom, logo, slogan | 10 ans, renouvelable sans limite |
| Patent | Invention nouvelle, utile, non évidente | 20 ans depuis le dépôt |
| Trade secret | Information gardée secrète | Tant que le secret tient |
! Le patent (brevet) oblige à **publier** l'invention. Le trade secret (secret d'affaires) oblige à la **protéger activement** (NDA, accès restreint). Sans effort de protection, il tombe.
## Licensing (licences)
**Contractual** (contrat négocié), **shrink-wrap** (acceptée en ouvrant l'emballage), **click-through** (acceptée en cliquant), **cloud services agreement**.
## Privacy
- **GDPR** (RGPD) : s'applique aussi aux entreprises hors UE dès qu'elles ciblent ou suivent des personnes situées dans l'UE. Notification à l'autorité sous **72 heures** après avoir pris connaissance de la violation.
- **Controller** : décide pourquoi et comment. **Processor** : traite pour le compte du controller.
- **Transborder data flow** (transfert entre pays) : **adequacy decision** (décision d'adéquation), **standard contractual clauses** (clauses types), **binding corporate rules**.
- **Data localization** : certains pays imposent un stockage local.
- **CCPA** (Californie), **PIPL** (Chine), **POPIA** (Afrique du Sud).
- **Direct identifiers** : le nom, un numéro officiel. **Indirect identifiers** : date de naissance + code postal, qui suffisent souvent à deux. **Online identifiers** : adresse IP, cookie.
- **PIA / DPIA** (privacy impact assessment) : étudier l'impact sur la vie privée **avant** de lancer le projet.
- **OECD principles** (OCDE) : collection limitation (collecter peu), data quality, purpose specification (dire le but), use limitation, security safeguards, openness (transparence), individual participation, accountability.
| Loi US | Domaine |
| HIPAA | Santé |
| GLBA | Finance |
| SOX | Comptes des sociétés cotées |
| FERPA | Dossiers scolaires |
| COPPA | Enfants de moins de 13 ans |
| CFAA | Intrusion informatique |
| DMCA | Contournement des protections de copyright |
## Import / export
- **ITAR** : matériel militaire. **EAR** : biens à double usage. **Wassenaar** : accord international qui couvre aussi la crypto.
= Face à une question juridique, la bonne réponse est souvent « consulter le service juridique », pas décider seul.
` },
{ id: "1.5", o: ["1.5"], t: "Types d'enquêtes", en: "Investigation types", min: 5, c: `
| Type | Qui la mène | Preuve attendue | Résultat |
| Administrative | L'entreprise | La plus souple | Sanction interne |
| Civil | Avocats, parties | Preponderance of the evidence | Damages (dommages et intérêts) |
| Criminal | Forces de l'ordre | Beyond a reasonable doubt | Amende, prison |
| Regulatory | Agence | Selon l'agence | Sanction, amende |
| Industry standards | Organisme (ex. PCI) | Contractuel | Perte d'agrément |
- L'investigation **operational** cherche la cause d'une panne. Exigence de preuve faible, objectif : rétablir le service.
- **eDiscovery** : retrouver et produire des documents électroniques pour un procès. Dès qu'un litige est prévisible, on applique un **legal hold** qui suspend la destruction, même si la policy (politique) de rétention dit de détruire.
! Tu ne sais pas encore si l'affaire ira au pénal ? Conduis l'investigation avec le niveau d'exigence **le plus élevé**, sinon la preuve sera irrecevable (inadmissible).
! Appeler la police fait perdre le contrôle de l'investigation. C'est la direction, avec le juridique, qui décide.
` },
{ id: "1.6", o: ["1.6"], t: "Politiques, standards, procédures", en: "Security policy, standards, procedures and guidelines", min: 6, c: `
| Document | Dit quoi | Obligatoire |
| Policy | Le but et l'intention de la direction. Haut niveau, sans technologie | Oui |
| Standard | L'exigence (requirement) précise et uniforme (ex. AES-256) | Oui |
| Baseline | Le niveau minimum de sécurité d'un système | Oui |
| Procedure | Le pas à pas | Oui |
| Guideline | Un conseil, une recommandation | **Non** |
- **Organizational policy** : la policy chapeau. **Issue-specific** : un sujet (messagerie, BYOD). **System-specific** : un système.
- **AUP** (acceptable use policy) : ce que l'utilisateur peut faire. Il la signe.
= Du général au précis : policy, standard, baseline, guideline, procedure. Sans soutien de la direction, rien ne tient.
! « Quelle est la PREMIÈRE étape d'un programme de sécurité ? » : obtenir le **senior management support** (soutien de la direction), puis écrire la policy.
` },
{ id: "1.7", o: ["1.7"], t: "Continuité : BIA et délais", en: "Business continuity requirements", min: 10, c: `
## Le BIA d'abord
La **Business Impact Analysis** identifie les fonctions critiques, l'impact d'un arrêt dans le temps, et les dépendances. Toute la stratégie de reprise en découle.
## Recovery metrics (les sigles)
| Sigle | Question | Exemple |
| MTD / MTPD | Combien de temps avant des dégâts irréversibles ? | 24 h |
| RTO | En combien de temps le système doit revenir ? | 8 h |
| WRT | Combien de temps pour vérifier les données et relancer le métier ? | 6 h |
| RPO | Combien de données peut-on perdre ? | 1 h |
= **RTO + WRT ≤ MTD**. Le RPO regarde en arrière et dicte la fréquence des backups. Le RTO regarde devant et dicte le type de recovery site (site de secours).
## BCP et DRP
- **BCP** : garder les business functions (fonctions métier) en vie pendant la crise. Vision métier.
- **DRP** : remettre l'IT debout après le disaster (sinistre). C'est une partie du BCP.
- **COOP** : continuité des opérations, terme du secteur public US.
## BCP steps (les étapes, NIST SP 800-34)
- 1. **Policy** (politique)
- 2. **BIA**
- 3. **Preventive controls** (contrôles préventifs)
- 4. **Recovery strategies** (stratégies de reprise)
- 5. **Plan**
- 6. **Testing and training** (tests et formation)
- 7. **Maintenance**
## External dependencies (dépendances externes)
Vendors, énergie, télécoms, cloud. Le SLA doit coller à tes RTO, et le vendor (fournisseur) doit prouver ses propres tests.
! La vie humaine passe avant tout. Dans une question avec incendie ou évacuation, la réponse qui protège les personnes gagne toujours.
! Le BCP est validé par la **direction**, pas par l'IT.
` },
{ id: "1.8", o: ["1.8"], t: "Sécurité du personnel", en: "Personnel security policies", min: 6, c: `
## Life cycle (cycle de vie)
- **Avant** : **job description** (fiche de poste), niveau de sensibilité, background check proportionné et légal, références.
- **Onboarding** (à l'arrivée) : NDA, AUP, **non-compete agreement** (non-concurrence) si la loi le permet, awareness (sensibilisation), droits minimum.
- **Transfer** (en mutation) : retirer les anciens droits avant d'ajouter les nouveaux, pour éviter le **privilege creep**.
- **Termination, offboarding** (au départ) : couper les accès **au moment** où la personne l'apprend, exit interview (entretien de sortie), rappel du NDA, récupération du matériel.
## Controls against internal fraud (fraude interne)
| Contrôle | Effet |
| Separation of duties | Une personne seule ne peut pas aller au bout d'une fraude |
| Job rotation | Détecte et décourage, réduit la dépendance à une personne |
| Mandatory vacation | **Détecte** : un remplaçant voit les anomalies |
| Dual control | Deux personnes en même temps |
| Split knowledge | Chacun n'a qu'une moitié du secret |
| Cross-training, succession planning | Une autre personne sait faire le travail le jour où il le faut |
| Least privilege / need to know | Limite les dégâts |
! La separation of duties se contourne par la **collusion**. La rotation et les congés obligatoires aident à la détecter.
## Third parties (tiers)
Contractors et consultants : mêmes exigences (requirements), écrites au contrat, accès limité dans le temps, sortie contrôlée.
27 « Rotation of duties » et « two-person integrity » apparaissent en toutes lettres dans le programme 2027.
` },
{ id: "1.9", o: ["1.9"], t: "Gestion des risques", en: "Risk management concepts", min: 16, c: `
## Vocabulaire
**Asset** (ce qui a de la valeur), **threat** (danger potentiel), **vulnerability** (faiblesse), **exposure**, **risk** (probabilité = likelihood × impact), **safeguard** (ce qui réduit), **residual risk** (ce qui reste).
= Total risk = threats × vulnerabilities × asset value. Residual risk = total risk − **controls gap**, la part que tes mesures couvrent.
## Quantitative analysis (en argent)
| Formule | Lecture |
| SLE = AV × EF | Perte pour **un** incident |
| ALE = SLE × ARO | Perte **par an** |
| Valeur d'une mesure = ALE avant − ALE après − coût annuel | Positive : la mesure est rentable |
Exemple : un serveur vaut 200 000 €, un incendie en détruit 40 % (EF), un incendie tous les 10 ans (ARO 0,1). SLE = 80 000 €. ALE = 8 000 €. Une mesure à 12 000 € par an n'est pas rentable.
## Qualitative analysis (en niveaux)
Matrice **likelihood and impact** (probabilité et impact), **expert opinion** (avis d'experts), **Delphi technique** (méthode Delphi : anonyme, plusieurs tours jusqu'au consensus). Plus rapide, mais subjectif.
## Risk treatment (traiter le risque)
| Réponse | Exemple |
| Mitigate / reduce | Installer un contrôle |
| Transfer / share | Assurance cyber, sous-traitance |
| Avoid | Arrêter l'activité |
| Accept | Décision **écrite** de la direction |
! « Ignorer » le risque n'est jamais une réponse valable. Et transférer ne transfère pas l'accountability.
## Control types (types de contrôles)
| Fonction | Exemple |
| Directive | Policy (politique), panneau |
| Deterrent | Avertissement, caméra visible |
| Preventive | Verrou, firewall, encryption (chiffrement) |
| Detective | Logs, IDS, audit |
| Corrective | Antivirus qui met en quarantaine, IPS |
| Recovery | Backup, recovery site (site de secours) |
| Compensating | Alternative quand le contrôle prévu est impossible |
Trois catégories : **administrative**, **technical/logical**, **physical**.
## Risk frameworks (cadres de risque)
- **NIST RMF** (SP 800-37) : Prepare, Categorize, Select, Implement, Assess, Authorize, Monitor.
- **NIST SP 800-30** : guide de risk assessment (évaluation des risques). **ISO 31000** : management du risque, tout domaine. **ISO 27005** : risque en sécurité de l'information. **FAIR** : quantitatif. **OCTAVE** : auto-évaluation par l'organisation.
## Vocabulaire de la direction
**Risk appetite** : ce qu'on veut bien prendre. **Risk tolerance** : la variation acceptée autour. **Risk capacity** : ce qu'on peut encaisser. **Risk register** : la liste suivie, avec un owner (propriétaire) par risque.
= Une mesure ne coûte jamais plus que l'asset (actif) qu'elle protège. Et c'est la direction qui accepte, pas toi.
` },
{ id: "1.10", o: ["1.10"], t: "Modélisation des menaces", en: "Threat modeling", min: 8, c: `
Trois portes d'entrée : **focused on assets** (les actifs), **focused on attackers** (les attaquants), **focused on software** (le logiciel).
## STRIDE (Microsoft)
| Menace | Propriété violée |
| Spoofing | Authenticity |
| Tampering | Integrity |
| Repudiation | Nonrepudiation |
| Information disclosure | Confidentiality |
| Denial of service | Availability |
| Elevation of privilege | Authorization |
## Les autres
- **PASTA** : 7 étapes, centrée sur le risque et le métier (business).
- **DREAD** : note une threat (menace) (Damage, Reproducibility, Exploitability, Affected users, Discoverability). Sert à **prioriser**, pas à trouver.
- **VAST** : pensée pour l'Agile et le passage à l'échelle.
- **Trike** : approche par le risque acceptable. **Attack trees** : l'objectif de l'attaquant à la racine, les chemins dans les branches.
- **MITRE ATT&CK** : catalogue réel des tactiques et techniques.
## Méthode
Schéma des flux de données, repérage des **trust boundaries**, recherche des menaces, priorisation, réduction, validation.
= Le meilleur moment : dès la **design phase** (conception). Corriger là coûte le moins cher. On recommence à chaque changement important.
` },
{ id: "1.11", o: ["1.11"], t: "Chaîne d'approvisionnement", en: "Supply chain risk management", min: 7, c: `
## Les risques
Produit falsifié, contrefaçon, implant matériel, mise à jour piégée, dépendance open source compromise, sous-traitant du sous-traitant.
## Les réponses
- **Avant** : évaluation du tiers, questionnaires, rapport SOC 2 Type II, exigences minimales au contrat, right to audit.
- **Pendant** : continuous monitoring (surveillance continue), SLA, notification d'incident, access review (revue des accès).
- **À la fin** : restitution et destruction des données, retrait des accès.
| Moyen technique | Rôle |
| Silicon root of trust | Point de confiance gravé dans la puce, base du secure boot (démarrage sécurisé) |
| PUF (physically unclonable function) | Empreinte unique de la puce, impossible à copier |
| SBOM | Liste des composants logiciels, pour savoir vite si tu es touché |
- **SLA** : niveau de service mesurable. **OLA** : engagement interne. **MSA** : contrat cadre. **MOU** : intention, peu contraignante. **ISA** : exigences d'interconnexion.
! Certifié ne veut pas dire sûr. Lis le **scope** (périmètre) et les **exceptions** du rapport SOC.
27 Le risque de réputation lié aux vendors est cité dans le programme 2027.
` },
{ id: "1.12", o: ["1.12"], t: "Sensibilisation et formation", en: "Awareness, education and training", min: 5, c: `
| Niveau | But | Pour qui |
| Awareness | Changer le comportement | Tout le monde |
| Training | Apprendre à faire | Selon le métier (business) |
| Education | Comprendre en profondeur | Spécialistes |
- Techniques : simulations de phishing, **security champions** dans les équipes, gamification, rappels courts et fréquents.
- **Social engineering** : phishing, spear phishing, whaling, vishing, smishing, pretexting, tailgating, watering hole. Leviers : autorité, urgence, rareté, familiarité, preuve sociale.
- **Mesurer** : taux de clic **et** taux de signalement, incidents, résultats dans la durée. Une feuille de présence ne prouve rien.
! La meilleure parade au social engineering (ingénierie sociale) est l'awareness (sensibilisation), pas un outil.
27 Le programme 2027 insiste sur la mesure d'efficacité et l'implication des parties prenantes.
` }
];

