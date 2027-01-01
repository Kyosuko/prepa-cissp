// Domaine 2
DATA.cours[2] = [
{ id: "2.1", o: ["2.1"], t: "Classer les données et les actifs", en: "Identify and classify information and assets", min: 8, c: `
On classe pour **dépenser au bon endroit** : la protection suit la valeur et la sensibilité.
| Gouvernement US | Secteur privé (exemple) | Dommage si divulgation |
| Top Secret | Confidential / Proprietary | Exceptionally grave |
| Secret | Private | Serious |
| Confidential | Sensitive | Damage |
| Unclassified | Public | Aucun ou faible |
- **SBU / CUI** : non classifié mais sensible.
- **PII** : identifie une personne. **PHI** : donnée de santé. **Proprietary** : avantage concurrentiel.
## Qui décide
Le **data owner** choisit la classification selon la policy (politique). Le custodian l'applique.
## L'ordre logique
- 1. **Inventory** (inventorier)
- 2. **Assign an owner** (nommer un propriétaire)
- 3. **Classify** (classer)
- 4. **Label** (marquer)
- 5. **Protect** (protéger)
- 6. **Review** (réviser)
- 7. **Declassify or destroy** (déclassifier ou détruire)
- La classification d'un **actif** (serveur, disque) suit la donnée la plus sensible qu'il contient.
- **Data sensitivity** : dégât si divulguée. **Criticality** : dégât si indisponible. Une donnée publique peut être très critique.
! La classification dépend de la valeur, de la sensibilité et des obligations légales. Pas de la taille du fichier ni de l'endroit où il est stocké.
` },
{ id: "2.2", o: ["2.2"], t: "Manipuler et marquer", en: "Information and asset handling requirements", min: 5, c: `
- **Marking** (label lisible par un humain) et **labeling** (métadonnée lue par le système). Un label permet à la DLP d'agir.
- Un support **sans label** se traite au niveau le plus élevé du système d'où il vient, jusqu'à vérification.
- On ne « descend » pas un support : un disque Top Secret ne devient pas un disque Unclassified après un simple effacement. On le détruit ou on applique la procédure officielle.
- **Storage** (stockage) : encryption (chiffrement), coffre, contrôle de température et d'humidité pour les bandes.
- **Transport** : encryption, bordereau, traçabilité.
- **Backups** : même classification que l'original.
! Le premier contrôle qui manque quand un support se perd, c'est souvent l'encryption. Mais la première **étape** du programme, c'est l'inventaire.
27 Le programme 2027 distingue la manipulation des assets (actifs) physiques et numériques.
` },
{ id: "2.3", o: ["2.3", "2.5"], t: "Inventaire, gestion et fin de vie", en: "Secure provisioning, asset management, EOL / EOS", min: 7, c: `
= On ne protège pas ce qu'on ne connaît pas. L'inventaire est le premier contrôle de tous les cadres.
- **Tangible** : serveurs, postes, bâtiments. **Intangible** : données, patents (brevets), réputation, logiciels.
- **CMDB** : base des éléments de configuration et de leurs liens.
- Découverte : scan réseau, agents, NAC, labels (étiquettes) RFID, facturation (utile pour trouver le **shadow IT**).
- **Software licensing** (licences) : l'inventaire logiciel évite l'illégalité et repère les logiciels non autorisés.
## End of life (fin de vie)
| Sigle | Sens |
| EOL (end of life) | Le fabricant arrête de vendre ou produire |
| EOS / EOSL (end of support) | Plus de patch ni de support |
Que faire d'un système en end of support encore vital ? Dans l'ordre : **replace** (le remplacer). Si c'est impossible, **isolate** (l'isoler : segmentation, virtual patching), **monitor** (le surveiller), **accept the risk in writing** (accepter le risque par écrit) et planifier la sortie.
! L'asset management (gestion des actifs) couvre tout le cycle : planifier, acquérir, déployer, exploiter, retirer.
27 Policies (politiques) d'asset management, rétention et disposal (mise au rebut) sont regroupés et renforcés. Le poids du domaine passe de 10 % à 12 %.
` },
{ id: "2.4", o: ["2.4"], t: "Cycle de vie et rôles de la donnée", en: "Manage the data lifecycle", min: 9, c: `
## Data life cycle (le cycle)
**Collect** (collecter), **store** (stocker), **use** (utiliser), **share** (partager), **archive** (archiver), **destroy** (détruire). On classe la donnée **dès la création**.
## Data roles (les rôles)
| Rôle | Fait quoi |
| Data owner | Dirigeant métier. Classe, fixe les règles d'accès, porte la responsabilité |
| Asset / system owner | Responsable du système qui héberge la donnée |
| Business / mission owner | Responsable du business process |
| Data steward | Qualité et sens de la donnée |
| Data custodian | Technique : backups (sauvegardes), droits, integrity |
| Data controller | GDPR (RGPD) : décide pourquoi et comment |
| Data processor | GDPR : traite pour le controller |
| Data subject | La personne concernée |
## Collection and retention (collecte et conservation)
- **Data minimization** (minimisation) : la donnée la plus facile à protéger est celle qu'on ne collecte pas.
- **Data location** et **data sovereignty** : la donnée suit la loi du pays où elle est stockée, backups compris.
- **Retention** : garder aussi longtemps que la loi ou le métier (business) l'exige, **pas plus**. Garder trop augmente le risque et le coût d'un procès.
- Un **legal hold** suspend toute destruction.
! Le custodian ne décide jamais de la classification ni des droits. Il exécute la décision de l'owner.
` },
{ id: "2.4b", o: ["2.4", "2.6"], t: "Rémanence et destruction", en: "Data remanence and destruction", min: 8, c: `
**Remanence** : ce qui reste après l'effacement.
| Méthode (NIST SP 800-88) | Résiste à | Exemple |
| Clear | Outils logiciels standards | Overwriting (écrasement), factory reset |
| Purge | Laboratoire | Degaussing, cryptographic erase, block erase |
| Destroy | Tout : support inutilisable | Shredding (broyage), incineration, disintegration |
- **Erase / delete** : retire juste le lien vers le fichier. Ce n'est pas une destruction.
- **Degaussing** : champ magnétique. Marche sur disques magnétiques et bandes. **Sans effet sur un SSD** ou un disque optique.
- **SSD** : l'écrasement laisse des restes à cause du wear leveling. Meilleure réponse : **physical destruction** (destruction physique), ou cryptographic erase si le disque était chiffré depuis le début.
- **Crypto-shredding** : détruire la clé. C'est **la** réponse pour le cloud, où tu n'as pas accès au disque.
- **Certificate of destruction** : la preuve que c'est fait, avec le numéro de série.
! Support qui reste dans l'entreprise au même niveau : clear peut suffire. Support qui **sort** de ton contrôle : purge ou destroy.
27 La destruction sécurisée des supports est citée explicitement dans le programme 2027.
` },
{ id: "2.6", o: ["2.6"], t: "États de la donnée et protections", en: "Data security controls and compliance", min: 9, c: `
| État | Protection |
| At rest | Encryption disque, base, fichier (AES-256), droits d'accès |
| In transit | TLS, IPsec, SSH, SFTP |
| In use | Enclave (confidential computing), droits fins, effacement mémoire, homomorphic encryption |
- **SED** (self-encrypting drive) : le disque se chiffre tout seul. **TDE** (transparent data encryption) : la base chiffre ses fichiers, sans changer l'application.
- **End-to-end encryption** : seuls l'émetteur et le destinataire lisent. **Link encryption** : tout est chiffré sur le lien, en-têtes compris, mais déchiffré à chaque nœud.
## Scoping et tailoring
- **Scoping** : retirer de la baseline les contrôles qui ne s'appliquent pas.
- **Tailoring** : ajuster ceux qui restent (paramètres, compensating controls = contrôles compensatoires, ajouts).
## Les outils
| Outil | Rôle |
| DLP | Repère et bloque la fuite de données (data leak, exfiltration). Réseau, poste ou cloud |
| DRM / IRM | La protection voyage avec le fichier : lecture, impression, expiration |
| CASB | Contrôle entre l'utilisateur et le cloud, découvre le shadow IT |
| Watermarking | Tracer l'origine d'une fuite |
## De-identification (rendre la donnée moins sensible)
| Technique | Réversible |
| Pseudonymization | Oui, avec la table de correspondance. Reste une donnée personnelle |
| Tokenization | Oui, via le coffre de tokens (jetons). Très utilisée pour les cartes |
| Anonymization | Non. Sort du champ du GDPR (RGPD) si elle est vraiment irréversible |
| Masking | Selon la méthode : statique (non) ou dynamique |
! Pseudonymiser ne fait **pas** sortir du GDPR. Anonymiser, oui.
27 CNAPP (Cloud-Native Application Protection Platform) : une plateforme qui réunit posture cloud, protection des charges et gestion des droits.
` }
];

