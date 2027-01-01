// Expressions et petits mots qui changent le sens d'une question. Même format que le lexique, domaine 0.
DATA.lexique.push(...`
0|no longer|ne… plus|« Is no longer needed » : n'est plus nécessaire|not any longer
0|at least|au moins|Le minimum|
0|at most|au plus|Le maximum|
0|in order to|afin de|Annonce le but|
0|so that|pour que|Annonce le but|
0|rather than|plutôt que|La réponse va avec ce qui est avant|
0|instead of|au lieu de|Une chose en remplace une autre|
0|even if|même si|Le cas ne change rien à la suite|
0|even though|bien que|C'est vrai, mais la suite va contre|
0|as soon as|dès que|Tout de suite après|
0|as long as|tant que|La condition doit rester vraie|
0|as well as|ainsi que|Les deux ensemble|
0|as if|comme si|Une comparaison, pas la réalité|
0|such as|comme, par exemple|Annonce des exemples|
0|due to|à cause de|Annonce la cause|
0|according to|selon|Donne la source ou la règle|
0|based on|fondé sur|Le critère de décision|
0|prior to|avant|Comme BEFORE|
0|up to|jusqu'à|Une limite haute|
0|up to date|à jour|Le contraire : out of date, périmé|up-to-date
0|out of date|périmé|Trop vieux pour être fiable|outdated;out-of-date
0|over time|avec le temps|Cherche une solution durable|
0|in the meantime|en attendant|Cherche une mesure provisoire|
0|at the same time|en même temps|Deux choses ensemble|
0|at once|d'un coup, tout de suite|« All at once » : tout en une fois|
0|in place|en place|« Already in place » : déjà installé|
0|in writing|par écrit|Un risque s'accepte par écrit|
0|in charge of|chargé de|Qui fait la tâche|
0|on behalf of|au nom de|Agir pour quelqu'un d'autre|
0|responsible for|chargé de|Fait la tâche. La nuance avec accountable compte|
0|accountable for|qui répond de|Porte le résultat. Ne se délègue pas|
0|to belong to|appartenir à|Qui est le propriétaire|belong to;belongs to;belonging to
0|likely to|qui a des chances de|Une probabilité, pas une certitude|
0|unlikely to|qui a peu de chances de|Le contraire de likely|unlikely
0|supposed to|censé|Ce qui devrait se passer|
0|has yet to|n'a pas encore|« Has yet to be tested » : pas encore testé|have yet to;yet to
0|used to|servait à, avait l'habitude de|« Is used to » : sert à. « Used to be » : était avant|
0|able to|capable de|Peut le faire|
0|unable to|incapable de|Ne peut pas le faire|
0|allowed to|autorisé à|A le droit|
0|required to|obligé de|Une obligation|
0|about to|sur le point de|Va arriver très vite|
0|regardless of|quel que soit|Ce détail ne change rien|
0|in spite of|malgré|La suite arrive quand même|despite
0|whether or not|que ce soit le cas ou non|La réponse ne dépend pas de ça|
0|other than|autre que|Tout sauf ça|
0|each other|l'un l'autre|Une action dans les deux sens|one another
0|in case of|en cas de|Une situation possible|in the event of
0|in addition to|en plus de|S'ajoute au reste|in addition
0|as a result|par conséquent|Annonce l'effet|
0|in advance|à l'avance|Avant que ça arrive|
0|by mistake|par erreur|Sans mauvaise intention|by accident;accidentally
0|on purpose|exprès|Avec intention|deliberately;intentionally
0|by hand|à la main|Le contraire : automated|manually
0|in scope|dans le périmètre|Le contraire : out of scope|
0|out of scope|hors périmètre|On ne le teste pas, on n'y touche pas|
0|to carry out|réaliser|« Carry out a test » : faire un test|carry out;carried out;carries out
0|to set up|mettre en place|Installer, configurer|set up;sets up;setting up
0|to make sure|s'assurer que|Vérifier|make sure;makes sure
0|to turn off|éteindre, désactiver|Le contraire : turn on|turn off;turned off;turning off;switch off
0|to shut down|arrêter complètement|Une machine ou une activité|shut down;shuts down;shutting down
0|to log in|se connecter|S'identifier sur un système|log in;logs in;logged in;log on;logs on
0|to find out|découvrir|Apprendre une information|find out;finds out;found out
0|to look for|chercher|Essayer de trouver|look for;looks for;looking for;searches for
0|to back up|sauvegarder|Faire un backup|back up;backs up;backed up
0|to break into|entrer par effraction|Dans un bâtiment ou un système|break into;breaks into;broke into
0|to comply with|respecter une règle|Loi, contrat, policy|comply with;complies with
0|to rely on|compter sur|Dépendre de|rely on;relies on;relied on
0|to depend on|dépendre de|« It depends on » : ça dépend de|depend on;depends on
0|to deal with|traiter, gérer|S'occuper d'un problème|deal with;deals with
0|to result in|entraîner|La suite est la conséquence|result in;results in;resulted in
0|to lead to|mener à|La suite est la conséquence|lead to;leads to;led to
0|to hand over|remettre, transmettre|Donner à une autre équipe|hand over;handed over
0|to take over|reprendre, prendre le contrôle|Une société ou un compte|take over;takes over;took over
0|to roll out|déployer|Mettre en service peu à peu|roll out;rolled out
0|to sign off|valider officiellement|Donner son accord écrit|sign off;signs off;signed off
0|to keep track of|suivre|Garder une trace|keep track of
0|to throw away|jeter|Attention aux documents dans la poubelle|throw away;throws away;thrown away
0|to agree on|se mettre d'accord sur|Une décision commune|agree on;agreed on
0|to go down|tomber en panne, baisser|« The server went down » : le serveur est tombé|go down;goes down;went down
0|to be laid off|être licencié|Perdre son poste|laid off
0|help desk|service d'assistance|Cible fréquente du social engineering|helpdesk
0|end user|utilisateur final|Celui qui utilise le système|end users
0|hard disk|disque dur|Le stockage permanent de l'ordinateur|hard disks;hard drive;hard drives
0|hard copy|version papier|Un document imprimé|hard copies;printout;printouts
0|working hours|heures de travail|Un accès à 3 h du matin est suspect|business hours;office hours
0|point of view|point de vue|Prends celui du manager|
0|trade-off|compromis|On gagne d'un côté, on perd de l'autre|tradeoff
0|day-to-day|quotidien|Les tâches de tous les jours|
0|unless|sauf si|Change tout le sens de la phrase|
0|although|bien que|La suite va contre|though
0|whereas|alors que|Oppose deux choses|
0|however|cependant|La phrase change de direction|
0|therefore|donc|Annonce la conclusion|thus;hence;consequently
0|otherwise|sinon|Ce qui arrive dans le cas contraire|
0|whether|si… ou non|Une question à deux réponses|
0|until|jusqu'à ce que|Le moment où ça s'arrête|
0|once|une fois que, une fois|« Once approved » : une fois approuvé|
0|while|pendant que, alors que|Deux choses en même temps, ou opposées|
0|within|dans un délai de, à l'intérieur de|« Within 72 hours » : en moins de 72 heures|
0|without|sans|Il manque quelque chose|
0|either|l'un ou l'autre|Un seul des deux suffit|
0|neither|ni l'un ni l'autre|Aucun des deux|
0|both|les deux|Il faut les deux|
0|beyond|au-delà de|Dépasse la limite|
0|throughout|tout au long de|Du début à la fin|
0|among|parmi|Dans un groupe|
0|already|déjà|C'est fait : ne le choisis pas comme prochaine étape|
0|currently|en ce moment|Pas « couramment »|
0|recently|récemment|Il y a peu de temps|
0|frequently|souvent|Le contraire : rarely|often
0|rarely|rarement|Le contraire : frequently|seldom
0|afterwards|ensuite|Après l'événement|afterward
0|beforehand|au préalable|Avant l'événement|
0|further|supplémentaire, plus loin|« Further damage » : de nouveaux dégâts|
0|only|seulement|Un mot de limite : méfie-toi|
0|several|plusieurs|Plus de deux|
0|whose|dont|Le propriétaire de la chose|
`.trim().split("\n").map(l => { const [d, t, f, x, a] = l.split("|"); return { d: +d, t, f, x, a: a ? a.split(";") : [] }; }));

// Mots qui ont deux sens selon la phrase.
DATA.lexique.push(...`
1|owner|responsable, propriétaire|Celui qui décide et répond : data owner, risk owner, asset owner|owners
2|processor|processeur, ou sous-traitant|Matériel : la puce qui calcule. Privacy : celui qui traite les données pour le controller|processors
4|controller|contrôleur, ou responsable du traitement|Réseau, usine : l'appareil qui commande. Privacy : celui qui décide pourquoi on traite les données|controllers
5|vault|coffre|L'endroit protégé des secrets, des passwords ou des backups|vaults
8|escrow|dépôt chez un tiers|Key escrow : une clé. Software escrow : le code source|
7|monitoring|surveillance|Regarder ce qui se passe, sans arrêt|monitor;monitored;monitors
6|assessment|évaluation|Mesurer un risque ou une protection|assessments;assess;assesses;assessed;assessing
`.trim().split("\n").map(l => { const [d, t, f, x, a] = l.split("|"); return { d: +d, t, f, x, a: a ? a.split(";") : [] }; }));

// Traduction propre à chaque forme d'un terme : « encrypted » se lit « chiffré », pas « chiffrement ».
DATA.formes = "accountable:responsable, qui en répond;responsible:chargé de;executives:dirigeants;negligent:négligent;liable:responsable devant la loi;countermeasure:contre-mesure;countermeasures:contre-mesures;preventive:préventif, qui empêche;detective:détectif, qui repère;deterrent:dissuasif, qui décourage;mitigate:réduire;mitigates:réduit;mitigation:réduction;quantitative:chiffré, en nombres;qualitative:par niveaux, sans chiffres;cost-effective:rentable;spoofed:usurpé;tamper:altérer;tampered:altéré;disclosure:divulgation;disclose:divulguer;disclosed:divulgué;third-party:d'un tiers;supplier:fournisseur;suppliers:fournisseurs;outsource:sous-traiter;outsourced:sous-traité;terminated:licencié, terminé;breach:violation, fuite;breaches:violations, fuites;breached:violé, piraté;comply:respecter la règle;compliant:conforme;regulatory:réglementaire;litigation:procès;classification:classement;classified:classé;classify:classer;custodian:gardien technique;custodians:gardiens techniques;label:étiquette;labels:étiquettes;labeled:étiqueté;retention:conservation;dispose:se débarrasser de;sanitize:nettoyer un support;sanitized:nettoyé;remanence:restes de données;shred:broyer;anonymized:anonymisé;exfiltrate:faire sortir des données;embedded:embarqué, intégré;tenant:locataire, client du cloud;tenants:locataires, clients du cloud;multitenant:partagé entre clients;side-channel:par canal auxiliaire;encrypt:chiffrer;encrypts:chiffre;encrypted:chiffré;encrypting:en train de chiffrer;decrypt:déchiffrer;decrypted:déchiffré;cleartext:texte clair;symmetric:symétrique, une seule clé;asymmetric:asymétrique, deux clés;hashing:calcul d'empreinte;digest:empreinte;salted:salé;salting:ajout d'un sel;certificate:certificat;certificates:certificats;revoke:révoquer, retirer;revoked:révoqué, retiré;brute-force:par force brute;replay:rejeu;substitution:remplacement des lettres;transposition:mélange des lettres;quantum:quantique;post-quantum:qui résiste au quantique;fencing:clôture;locked:verrouillé;preaction:à double déclenchement;outage:panne, coupure;outages:pannes, coupures;blackout:coupure longue;surge:surtension longue;emanation:rayonnement;stateful:avec suivi des connexions;segmentation:découpage;segment:segment, morceau de réseau;segments:segments, morceaux de réseau;tunnel:tunnel;tunnels:tunnels;eavesdrop:écouter;sniffing:écoute du réseau;sniffer:outil d'écoute;poisoned:empoisonné;flood:inonder, inondation;floods:inonde;amplification:amplification;rogue:non autorisé, pirate;fiber:fibre;authenticate:s'authentifier;authenticated:authentifié;authenticates:authentifie;authorize:autoriser;authorized:autorisé;authorizes:autorise;federation:fédération, identité partagée;federated:fédéré, partagé;biometric:biométrique;provision:créer un accès;provisioned:créé, fourni;just-in-time:juste à temps;lockout:verrouillage;assess:évaluer;assesses:évalue;assessed:évalué;assessing:en train d'évaluer;auditor:auditeur;auditors:auditeurs;coverage:couverture;remediate:corriger la cause;sample:échantillon;contain:contenir, confiner;contained:contenu, confiné;recover:rétablir, récupérer;recovered:rétabli;forensic:d'enquête numérique;custody:garde;volatile:volatil, qui disparaît;whitelist:liste de ce qui est permis;blacklist:liste de ce qui est interdit;patched:corrigé;patching:application des correctifs;incremental:incrémental;differential:différentiel;redundant:redondant, en double;hot:chaud, prêt;warm:tiède, à moitié prêt;cold:froid, vide;tabletop:sur table;walkthrough:relecture à plusieurs;walk-through:relecture à plusieurs;parallel:en parallèle;monitor:surveiller, ou écran;monitored:surveillé;monitors:surveille, ou écrans;logging:journalisation;logged:enregistré;evacuate:évacuer;guard:garde;guards:gardes;requirement:exigence;pipeline:chaîne automatique;repository:dépôt;repositories:dépôts;off-the-shelf:tout prêt;injection:injection;deploy:déployer;deployed:déployé;deploys:déploie;biased:biaisé;exploited:exploité;exploits:exploite;exploit:exploiter, ou outil d'attaque;lifecycle:cycle de vie";
