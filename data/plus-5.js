Object.assign(DATA.plus, {
"5.1": { i: `
Contrôler l'accès, c'est répondre à une phrase : **qui peut faire quoi, sur quoi, dans quelles conditions, et comment je le prouve ?**
À l'aéroport, tu montres ton passeport : identification. L'agent compare la photo : authentication. Ton billet dit vol 212, siège 14 : autorisation. Le scan du billet enregistre ton passage : accounting. Et si quelqu'un disparaît, on sait qui était à bord : accountability.
Supprime un maillon et tout tombe. Avec un compte « admin » partagé par cinq personnes, l'authentication marche, l'autorisation aussi, mais tu ne sauras **jamais** qui a effacé la base.
Le physique et le logique se tiennent. Un badge désactivé dans le directory (annuaire) mais encore actif sur la porte laisse entrer. Un compte supprimé mais un double de clé dans un tiroir aussi. Les bonnes entreprises les gèrent dans un seul processus d'arrivée et de départ.
`, x: `
- « Which is required for accountability? » → identification unique + authentication + logging (journalisation).
- « User has clearance but not need to know » → refus.
- « Prevent tailgating » → sas. « Detect » → caméra. « Discourage » → panneau, garde visible.
- Accès à un **service** ou une **API** : c'est aussi un accès, avec une identité de machine.
- **Default deny** : ce qui n'est pas accordé est refusé.
` },
"5.2": { i: `
Un password est une information. Une information se copie, se devine, se partage et se vole sans que tu t'en rendes compte. C'est pour ça que le second factor doit être **d'une autre nature** : quelque chose qu'on ne peut pas te prendre à distance.
Mais tous les seconds facteurs ne se valent pas. Un code par SMS peut être détourné par un échange de carte SIM. Un code d'application peut être demandé par un faux site, qui le rejoue dans la seconde. Une notification peut être approuvée par fatigue, à 3 heures du matin. Une clé **FIDO2** signe pour **un nom de domaine précis** : sur le faux site, elle ne répond pas. C'est toute la différence.
En biométrie, il faut choisir son erreur. Tu règles la sensibilité : plus stricte, elle refuse des gens légitimes (FRR monte). Plus souple, elle laisse passer des imposteurs (FAR monte). Une centrale nucléaire accepte les refus. Un parc d'attractions accepte quelques fraudeurs. Pour **comparer deux produits**, on regarde le CER.
Avant tout ça, il y a une étape qu'on oublie : vérifier que la personne est la bonne **avant** de créer le compte. Le meilleur MFA du monde, remis à un imposteur, protège l'imposteur.
## Identités qui ne sont pas des personnes
Machines, applications, containers, objets connectés : ils sont souvent dix fois plus nombreux que les humains. Certificats, tokens (jetons) courts, identités gérées, jamais un password écrit dans un fichier.
`, x: `
- « Phishing-resistant » → FIDO2 / passkeys, carte à puce avec certificat.
- « PIN + password » → un seul facteur. « Smart card + PIN » → deux.
- « Compare two biometric systems » → CER le plus bas.
- « High security » → réduire FAR. « Convenience » → réduire FRR.
- « Verify identity before issuing credentials » → identity proofing.
- « Session stays open on a shared computer » → **session timeout**, **screen lock**, logout.
- « Admin rights only when needed » → just-in-time.
- Changement forcé tous les 30 jours : le NIST ne le recommande plus. On change en cas de compromission.
` },
"5.3": { i: `
La fédération repose sur un mot : **confiance**. L'appli dit : « je ne vérifie pas moi-même qui tu es, je fais confiance à ton entreprise pour me le dire ».
Suis une connexion. Tu ouvres l'outil de notes de frais. Il ne connaît pas ton password et ne veut pas le connaître. Il te renvoie vers la page de connexion de ton employeur. Tu t'authentifies là-bas, avec ton MFA. Ton employeur te donne une **signed assertion** (assertion signée) : « c'est bien Nadia, elle est manager ». L'outil vérifie la signature et ouvre.
Trois avantages : un seul password, un seul endroit où couper l'accès, aucun password chez le vendor (fournisseur). Un inconvénient : si le compte ou le vendor d'identité tombe, **tout** tombe.
La confusion classique se règle avec une image. **OAuth** donne une clé de voiturier : elle démarre la voiture mais n'ouvre pas le coffre, et ne dit pas qui tu es. **OIDC** ajoute une carte d'identité à cette clé. **SAML** fait la même chose que l'ensemble, en XML, surtout en entreprise.
`, x: `
- « XML-based », « enterprise web SSO » → SAML.
- « Delegated authorization », « third-party app » → OAuth 2.0.
- « Mobile app login », « ID token », « JWT » → OIDC.
- « Tickets », « internal domain », « clock » → Kerberos.
- « Identity provider is down » → single point of failure : redundancy, comptes de secours.
- « Automatic account creation and removal in SaaS » → SCIM.
- Cloud, on-premises (sur site) ou hybrid : la question porte sur l'endroit où vit l'identité **de référence**.
- « The contract with a partner ends » → **remove the trust relationship**, pas seulement les comptes.
` },
"5.4": { i: `
Pour choisir un modèle, demande-toi **qui tient le stylo**.
L'owner (propriétaire) du fichier ? DAC. C'est ton dossier partagé : tu donnes accès à qui tu veux. Souple, mais ta secrétaire peut le repartager sans que personne ne le sache.
Le système, sans discussion possible ? MAC. Un document a un label (étiquette), tu as une clearance (habilitation), la machine compare. Même le directeur ne peut pas faire d'exception. Rigide, réservé au militaire et au renseignement.
Le poste que tu occupes ? RBAC. Tu deviens infirmière, tu reçois les droits d'infirmière. Tu changes de service, tu changes de rôle. C'est le meilleur rapport simplicité / sécurité pour une entreprise.
Un ensemble de conditions ? ABAC. « Médecin, dans l'hôpital, sur un poste géré, pour un patient de son service ». Très précis, plus difficile à concevoir et à auditer.
Un calcul du moment ? Risk-based. Même personne, même password, mais depuis un pays inhabituel à 4 h du matin : on demande une preuve de plus (step-up authentication).
Dans la réalité, on les combine. Une grande entreprise fait du RBAC pour 90 % des droits et de l'ABAC pour les cas sensibles.
`, x: `
- « At the discretion of the owner » → DAC. « Labels » → MAC. « Job function » → RBAC. « Attributes / policy » → ABAC.
- « Same rule for everyone » → rule-based.
- « Easiest to manage with high turnover » → RBAC.
- « Too many roles » → role explosion, donc **ABAC** (attributs).
- « Which model is the most restrictive? » → MAC.
- « The button is hidden if the user has no right » → constrained interface.
- PDP décide, PEP applique. Le PEP est au plus près de la ressource.
` },
"5.5": { i: `
La plupart des accès excessifs ne viennent pas d'une attaque, mais d'un **oubli**. Quelqu'un a changé de service, un projet est fini, un contractor (prestataire) est parti, et personne n'a refermé.
Vois les accès comme des clés de bureau. À l'arrivée, on remet les bonnes, contre signature du responsable. À la mutation, on reprend les anciennes **avant** de donner les nouvelles. Tous les six mois, on demande à chaque chef : « ces douze personnes ont-elles encore besoin de cette clé ? ». Au départ, on récupère tout le jour même.
La revue est le point faible. Si on envoie 800 lignes à un manager, il approuve tout sans lire. Une bonne revue est courte, ciblée sur les droits sensibles, et **présume le retrait** sans réponse.
Les service accounts méritent une attention à part : puissants, anciens, partagés, jamais changés, et personne n'ose y toucher de peur de casser. C'est la cible préférée d'un attaquant.
`, x: `
- « User still has access from a previous role » → privilege creep : revue et retrait.
- « Who should approve access? » → data owner (et manager), pas l'IT.
- « First action on termination for cause » → désactiver les accès, en même temps que l'annonce.
- « Disable or delete? » → **disable first**.
- « Shared root password » → comptes nominatifs + sudo ou PAM.
- « Dormant accounts » → **automatic disabling** après un délai.
- **Vertical escalation** : plus de droits. **Horizontal escalation** : les droits d'un autre, au même niveau.
- **Emergency access** : prévu, scellé, surveillé, revu après usage.
` },
"5.6": { i: `
Un serveur AAA est un guichet unique. Le routeur, la borne Wi-Fi et le VPN ne connaissent pas les utilisateurs. Ils demandent au guichet : « je laisse entrer ? ». On gère les comptes à un seul endroit, et on garde la trace.
RADIUS et TACACS+ font le même métier avec deux tempéraments. **RADIUS** est fait pour laisser entrer des milliers d'utilisateurs : rapide, UDP, mais il ne cache que le password. **TACACS+** est fait pour contrôler des administrateurs : TCP, tout est chiffré, et on peut dire « Paul a le droit de regarder la configuration, pas de la modifier ».
Côté attaques, suis le raisonnement de l'attaquant. Beaucoup d'essais sur **un** compte ? Verrouillé. Alors un essai sur **beaucoup** de comptes : c'est le spraying, et le verrouillage ne voit rien. Il a une liste volée ailleurs ? C'est le stuffing. Il a volé la base des passwords ? Il casse les empreintes chez lui, et là seuls comptent le sel et la lenteur de l'algorithme.
Chaque parade répond à **une** attaque. L'examen te demande d'associer les bonnes.
`, x: `
- « Stolen password database » → sel + fonction lente. « Reused passwords » → MFA.
- « Many accounts, few attempts each » → spraying. Détection par le nombre d'échecs **global**, tous comptes ensemble.
- « Device administration with per-command control » → TACACS+.
- « Replace the hash without knowing the password » → pass the hash.
- « Session cookie stolen » → TLS, HttpOnly, Secure, expiration courte.
- « Unlimited login attempts » → verrouillage progressif, MFA, alerte.
- Verrouiller trop vite permet un denial of service (déni de service) : l'attaquant bloque tout le monde.
- **LDAP** interroge le directory. **LDAPS** (636) le fait chiffré.
` }
});
