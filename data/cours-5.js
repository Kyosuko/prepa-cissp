// Domaine 5
DATA.cours[5] = [
{ id: "5.1", o: ["5.1"], t: "Contrôler l'accès aux actifs", en: "Control physical and logical access", min: 5, c: `
Un **subject** (utilisateur, processus) agit sur un **object** (fichier, système, salle). On contrôle l'accès à six choses : **information**, **systems**, **devices** (appareils), **facilities** (locaux), **applications**, **services**.
## La chaîne
| Étape | Question |
| Identification | Qui prétends-tu être ? |
| Authentication | Prouve-le |
| Authorization | Que peux-tu faire ? |
| Accounting / Auditing | Qu'as-tu fait ? |
= L'**accountability** repose sur une identification unique, une authentication solide et des logs. Un shared account la détruit.
- **Centralized** (centralisé) : une seule entité décide. Plus simple, single point of failure (point unique de panne). **Decentralized** (décentralisé) : plus souple, moins cohérent.
- **Need to know** : l'information nécessaire. **Least privilege** : les droits nécessaires. La clearance (habilitation) seule ne suffit pas.
- **Physical access** : badge, **access control vestibule** (sas, ex-mantrap), **turnstile** (tourniquet), **guard** (garde), contre le **tailgating** et le **piggybacking**.
` },
{ id: "5.2", o: ["5.2"], t: "Authentification et facteurs", en: "Identification and authentication strategy", min: 12, c: `
| Type | Facteur | Exemples |
| 1 | Something you know | Password, PIN |
| 2 | Something you have | Token, smart card, téléphone |
| 3 | Something you are | Fingerprint (empreinte), iris |
S'y ajoutent des attributs : somewhere you are, something you do.
= **MFA** : au moins deux **types différents**. Password + PIN, ce n'est pas du MFA.
## Tokens
- **Synchronous (TOTP)** : basé sur l'heure. **Asynchronous (challenge-response)** : défi puis réponse.
- **HOTP** : basé sur un compteur.
- **SMS** : faible, à cause du SIM swapping. **Push** : attention à la **MFA fatigue**, parade : number matching.
- **FIDO2 / passkeys** : private key dans l'appareil, liée au site. **Résiste au phishing**. C'est la réponse « passwordless ».
## Biometrics (biométrie)
| Erreur | Sens |
| FRR (Type I) | Refuse une personne légitime |
| FAR (Type II) | Accepte un imposteur. La plus grave |
| CER / EER | Point où FRR = FAR. **Plus il est bas, meilleur est le système** |
- Précision : iris et rétine très hauts. La rétine est intrusive et peut révéler un état de santé.
- Une empreinte volée ne se change pas : on protège le modèle (template).
## Passwords (NIST SP 800-63B)
La révision 4 date de juillet 2025. **15 caractères** au minimum si le password est seul, **8** s'il est accompagné d'un second factor. Contrôle contre les listes de passwords volés. **Pas** de règle de composition imposée, **pas** de changement périodique, changement en cas de compromission. Copier-coller autorisé. Questions secrètes interdites. Les **passkeys** synchronisées sont reconnues.
## Identity proofing (preuve d'identité)
**Registration** et **identity proofing** avant de créer le compte. Niveaux NIST : **IAL** (identité), **AAL** (authentication), **FAL** (fédération), de 1 à 3.
## Sessions
Expiration, verrouillage d'écran, token aléatoire, réauthentification pour une action sensible.
- **Credential management** : coffre de passwords, rotation, secrets des applications.
- **Just-in-time** : droit accordé à la demande et pour une durée courte.
` },
{ id: "5.3", o: ["5.3"], t: "Fédération et SSO", en: "Federated identity and single sign-on", min: 11, c: `
**SSO** : une connexion, plusieurs applications. Avantage : moins de passwords. Risque : un compte volé ouvre tout, donc MFA.
**Federation** : SSO **entre organisations**, par une relation de confiance.
| Protocole | Sert à | Format |
| SAML 2.0 | Authentication et attributs, web entreprise | Assertion XML |
| OAuth 2.0 | **Authorization** déléguée : une appli agit en ton nom | Access token |
| OpenID Connect | **Authentication**, posée sur OAuth 2.0 | ID token (JWT) |
| Kerberos | SSO interne | Tickets |
- **SAML** : **principal** (utilisateur), **IdP** (prouve l'identité), **SP / relying party** (rend le service).
- **Just-in-time provisioning** : le compte se crée tout seul à la première connexion fédérée.
- **Transitive trust** : A fait confiance à B, B à C, donc A à C. À limiter.
- **IDaaS** : identité fournie par le cloud. **Hybrid** : directory (annuaire) local synchronisé avec le cloud.
- **SCIM** : créer et supprimer les comptes automatiquement dans les applis.
- Noms à reconnaître : **SPML** (l'ancêtre de SCIM, en XML), **WS-Federation** (fédération du monde Microsoft), **SESAME** (proche de Kerberos, peu utilisé).
## Kerberos en 3 échanges
- **AS** : le client prouve son identité et reçoit un **TGT**.
- **TGS** : il présente le TGT et reçoit un **service ticket** (ticket de service).
- **Service** : il présente le ticket, l'accès s'ouvre.
**KDC** = AS + TGS. Symmetric encryption. Horloges synchronisées à 5 minutes près.
! Faiblesse de Kerberos : le KDC est un **single point of failure** (point unique de panne) et une cible de choix. Une horloge décalée bloque tout le monde.
! « Permettre à une appli d'accéder à mes photos sans lui donner mon password » : OAuth. « Me connecter avec mon compte Google » : OIDC.
` },
{ id: "5.4", o: ["5.4"], t: "Modèles d'autorisation", en: "Authorization mechanisms", min: 10, c: `
| Modèle | Qui décide | Indice dans la question |
| DAC | L'**owner** de l'object | ACL, « at the owner's discretion », souple |
| MAC | Le **système**, par labels | Labels, clearance, militaire, le plus strict |
| RBAC | Le **rôle** métier | Fonction, turnover élevé, groupes |
| Rule-based | Une **règle** valable pour tous | Firewall, horaires |
| ABAC | Des **attributs** (sujet, objet, contexte) | « If manager AND from office AND on managed device » |
| Risk-based | Un **score** calculé en direct | Comportement, lieu inhabituel, step-up |
= MAC : il faut la clearance **et** le need to know. **Compartmented** : cases séparées. **Hierarchical** : niveaux.
- **RBAC** évite le privilege creep : on change le rôle, les droits suivent. **Role explosion** : trop de rôles, signe qu'il faut passer à l'ABAC.
- **NDAC** : tout ce qui n'est pas DAC (MAC, RBAC, rule-based).
- **Capability table** : liée au sujet. **ACL** : liée à l'objet.
- **Constrained interface** : cacher ce qui n'est pas permis. **Content-dependent** : selon le contenu. **Context-dependent** : selon la situation.
## Policy decision and enforcement (décider, appliquer)
**PDP** : décide. **PEP** : applique. **PIP** : fournit les attributs. **PAP** : gère les règles. Langage : **XACML**.
! « Le plus facile à administrer dans une grande entreprise avec beaucoup de mouvements » : RBAC.
` },
{ id: "5.5", o: ["5.5"], t: "Cycle de vie des accès", en: "Identity and access provisioning lifecycle", min: 9, c: `
Trois moments : **provisioning**, **review**, **revocation**.
- **Provisioning** : demande validée par le manager et le data owner, droits minimum, automatisée si possible.
- **Transfer** (changement de poste) : retirer d'abord les anciens droits. Sinon : **privilege creep / authorization creep**.
- **Offboarding** (départ) : **disable** (désactiver) le compte tout de suite, **delete** (supprimer) après un délai (données, clés d'encryption = chiffrement, investigation = enquête).
## Access review (revue des accès)
Par l'**owner** (propriétaire) métier, régulière, plus fréquente pour les privileged accounts (comptes à privilèges). On cherche les droits en trop, les comptes dormants, les comptes orphelins.
## Service accounts
Pas de connexion interactive, droits minimum, secret long et changé automatiquement, owner nommé, usage surveillé.
## Privileges (privilèges)
- **PAM** : coffre, rotation, enregistrement de session, just-in-time.
- **sudo** plutôt qu'un root partagé : l'action reste attribuée à une personne.
- **Break-glass** : compte de secours, sous alarme, testé, password changé après usage.
- **Privilege escalation** : **vertical** (devenir admin) ou **horizontal** (prendre le compte d'un collègue).
! Un employé licencié pour faute : on coupe l'accès **avant ou pendant** l'annonce, jamais après.
! Supprimer un compte tout de suite peut faire perdre des fichiers chiffrés avec sa clé. On désactive d'abord.
27 Le programme 2027 détaille les quatre gestes : provisionner, contrôler, réviser, révoquer.
` },
{ id: "5.6", o: ["5.6"], t: "Systèmes AAA et attaques", en: "Authentication systems and attacks", min: 9, c: `
| | RADIUS | TACACS+ | Diameter |
| Transport | UDP 1812 / 1813 | TCP 49 | TCP ou SCTP 3868 |
| Chiffre | **Le password seulement** | Tout le contenu | TLS ou IPsec |
| AAA | Authn et authz ensemble | **Séparés** | Séparés |
| Usage | Wi-Fi, VPN | Administration des équipements | Opérateurs mobiles |
- **LDAP** : interroge un directory (annuaire). **Active Directory** : LDAP + Kerberos.
## Access attacks (attaques sur les accès)
| Attaque | Parade |
| Brute force | Account lockout (verrouillage), délai, MFA |
| Dictionary | Passwords longs, deny list |
| Password spraying | Un password, beaucoup de comptes. L'account lockout ne le voit pas |
| Credential stuffing | Identifiants volés ailleurs. MFA |
| Rainbow table | Salt, pepper |
| Pass the hash | Credential Guard, LAPS, pas d'admin partagé |
| Kerberoasting | Passwords de service longs, gMSA |
| Session hijacking | TLS, cookies Secure et HttpOnly, expiration |
| MFA fatigue | Number matching, FIDO2 |
| Phishing | FIDO2, awareness (sensibilisation) |
- **Salt** : valeur aléatoire stockée avec le hash. **Pepper** : valeur secrète stockée ailleurs. **Key stretching** : bcrypt, PBKDF2, Argon2.
- **Clipping level** : threshold (seuil) d'erreurs toléré au-delà duquel on alerte ou on bloque.
27 L'authentication sans password et le lien entre authentication et autorisation sont renforcés. Le poids du domaine monte à 13,6 %.
` }
];

