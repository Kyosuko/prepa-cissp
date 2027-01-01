Object.assign(DATA.plus, {
"2.1": { i: `
Classer, c'est répondre à une question de budget : **où est-ce que je mets mes meilleurs verrous ?** Tout protéger au niveau maximal coûte trop cher et paralyse. Ne rien distinguer laisse les bijoux avec les prospectus.
Prends un cabinet d'architectes. Les plaquettes sont publiques. Les plans en cours sont sensibles. L'offre financière d'un appel d'offres est confidentielle jusqu'à la remise, puis presque sans valeur. Tu vois deux choses : la valeur dépend du **métier** (business), et elle **change dans le temps**.
Qui peut le savoir ? Pas l'administrateur de fichiers. Le responsable de l'activité, le data owner. Son choix entraîne tout le reste : qui lit, comment on chiffre, combien de temps on garde, comment on détruit.
Un bon schéma a **trois ou quatre niveaux**, avec des exemples parlants. Au-delà, les gens hésitent et mettent tout en haut par prudence, ce qui revient à ne rien classer.
`, x: `
- « Who decides? » → owner. « Who implements? » → custodian. « Who must follow? » → tout le monde.
- « FIRST step of a classification program » → soutien de la direction (senior management) et policy, puis inventaire.
- Critères : valeur, âge, durée de vie utile, obligations légales, dommage en cas de fuite (breach).
- **Declassification** : fait partie du programme. Une donnée classée pour toujours coûte pour toujours.
- **Aggregation** : une donnée agrégée peut mériter un niveau **plus élevé** que ses éléments.
` },
"2.2": { i: `
Un label (étiquette) ne protège rien tout seul. Il dit à l'humain et à la machine **comment se comporter**. Sur un dossier papier, le tampon « Confidentiel » rappelle de ne pas le laisser à l'imprimante. Dans un fichier, la métadonnée dit à la DLP de bloquer l'envoi vers une adresse personnelle.
Le maillon faible, ce sont les copies. L'original est dans un coffre, mais il existe un backup (sauvegarde), une impression, une pièce jointe et une capture d'écran. **Chaque copie garde la classification de l'original.**
L'exigence (requirement) de manipulation se décrit par niveau : comment on stocke, comment on transmet, qui peut imprimer, comment on détruit. Un tableau d'une page suffit, et il évite cent questions.
`, x: `
- « Unlabeled media found » → traiter au plus haut niveau possible, puis identifier l'owner (propriétaire).
- « Moving data to a lower classified system » → interdit sans procédure officielle. Un effacement simple ne suffit pas.
- « Tapes lost in transit » : ce qui aurait évité le dégât, c'est l'**encryption**. Ce qui aurait permis de le savoir plus vite, c'est l'**inventory** (inventaire).
- L'écran d'un système doit aussi afficher le niveau, par exemple en bandeau ou fond d'écran.
` },
"2.3": { i: `
Demande à une entreprise combien de serveurs elle a. Si trois personnes donnent trois chiffres, tu as trouvé son premier problème de sécurité. Une machine oubliée ne reçoit pas de patch (correctif), n'envoie pas de logs et n'a pas d'owner (propriétaire). C'est là que l'attaquant s'installe.
L'inventaire doit couvrir le matériel, le logiciel, les données, les comptes et maintenant les services cloud. Il se construit en croisant les sources : scan réseau, directory (annuaire), achats, factures, NAC. Chaque ligne a un **owner** et une **date d'end of support** (fin de support).
L'end of support mérite un plan deux ans avant. Pourquoi ? Parce que le jour où le vendor (éditeur) arrête les patches, chaque nouvelle faille (flaw) reste ouverte pour toujours. Le système marche encore, et c'est ce qui trompe la direction (senior management). Ton travail est de traduire : « il marche, mais plus personne ne le répare ».
`, x: `
- « An asset has no owner » → en désigner un avant tout autre contrôle.
- « Unsupported but critical » → **replace** (remplacer). Sinon **isolate and monitor**, avec un risque accepté par écrit. Jamais « continuer comme avant ».
- **Extended support contract** (support prolongé, payant) : solution temporaire acceptable si elle est proposée.
- Approvisionner de façon sûre (**secure provisioning**) : image durcie, passwords par défaut changés, inscrit à l'inventaire **avant** la mise en service.
- Shadow IT : on comprend le besoin, on propose une solution approuvée. Bloquer sans alternative le fait revenir.
` },
"2.4": { i: `
Suis une fiche client de sa naissance à sa mort. **Collect** : un formulaire la crée. Avait-on besoin de la date de naissance ? **Store** : où, chiffrée comment ? **Use** : le support s'en sert. **Share** : on la donne au transporteur. **Maintain** : on la garde à jour. **Archive** : le contrat est fini. **Destroy** : elle disparaît. À chaque étape, un contrôle différent.
Deux erreurs reviennent sans cesse. Collecter trop, parce que « ça peut servir ». Garder trop, parce que personne n'ose supprimer. Les deux augmentent la quantité de données volées le jour où ça arrive.
Les rôles s'emboîtent. Le **owner** métier décide. Le **steward** veille au sens et à la qualité. Le **custodian** technique exécute. Au sens du GDPR, l'entreprise entière est **controller**, son hébergeur **processor**, le client **data subject**. Une même personne peut porter deux casquettes dans une petite structure, mais la question d'examen en vise toujours une.
`, x: `
- « Data maintenance » : garder la donnée exacte et utilisable pendant sa vie. Une donnée fausse est un problème d'integrity.
- « Data location » : inclut les backups, la reprise et le support à distance depuis un autre pays.
- « The retention period has ended, but there is a lawsuit » → on garde (legal hold).
- « BEST way to reduce breach impact » → ne pas avoir la donnée.
- Le data subject a des droits : accès, rectification, effacement, portabilité, opposition.
` },
"2.4b": { i: `
Quand tu « supprimes » un fichier, tu retires sa ligne dans le sommaire. Le chapitre est toujours dans le livre. Tant que personne n'écrit par-dessus, un outil gratuit le relit.
Le bon choix dépend de deux questions. **Quel support ?** Un aimant puissant détruit un disque magnétique ou une bande, mais ne fait rien à une puce flash. Un SSD déplace ses données en interne pour s'user moins vite, donc l'écrasement laisse des restes dans des zones que tu ne vois pas. **Où va le support ensuite ?** S'il reste chez toi, au même niveau, un clear peut suffire. S'il part chez un revendeur, il faut purge ou destroy.
Et dans le cloud ? Tu ne verras jamais le disque. La seule action qui dépend de toi, c'est d'avoir chiffré **dès le début**, avec une clé que tu contrôles. Le jour du départ, tu détruis la clé : les données, les copies et les backups (sauvegardes) deviennent du bruit.
`, x: `
- SSD + sortie de l'entreprise → destruction physique. Si « reuse » apparaît → cryptographic erase.
- Bandes magnétiques + réutilisation → le degaussing peut rendre une bande moderne inutilisable. Lis bien la question.
- « Optical disc » (CD, DVD) → **shredding** (broyage). Ni degaussing, ni overwriting.
- « Proof of destruction » → **certificate of destruction**, numéro de série, witness (témoin).
- Imprimantes multifonctions, téléphones, équipements réseau : ils contiennent aussi des données.
` },
"2.6": { i: `
Une donnée vit dans trois états, et l'attaquant choisit toujours le plus faible. Tu chiffres le disque (repos) et le réseau (transit), mais il lit la mémoire (usage) ou, plus simplement, il vole le compte d'un utilisateur autorisé. L'encryption (chiffrement) ne protège pas contre quelqu'un qui a **le droit** d'ouvrir.
D'où l'intérêt d'empiler : encryption, droits, DLP, et protection attachée au fichier.
Sur les techniques de réduction, garde cette image. **Masking** : poser un cache sur la donnée. **Tokenization** : la remplacer par un ticket de vestiaire, le manteau est ailleurs. **Pseudonymization** : donner un surnom, avec un carnet qui permet de retrouver le nom. **Anonymization** : brûler le carnet et vérifier que personne ne peut deviner.
L'anonymisation réelle est difficile. Un code postal, une date de naissance et un sexe suffisent souvent à retrouver quelqu'un.
Pour les contrôles, on part d'une **baseline** reconnue (NIST SP 800-53B, CIS, ISO 27002), on enlève ce qui ne concerne pas le système (scoping) et on ajuste le reste (tailoring). On documente chaque choix : un auditeur demandera pourquoi.
`, x: `
- « Developers need realistic data » → **data masking** ou **synthetic data**.
- « Protect a document after it leaves the company » → DRM / IRM.
- « Discover unsanctioned cloud apps » → CASB.
- « Protect data in use » → enclave, homomorphic encryption, least privilege (moindre privilège).
- « Which standard should be selected? » → celle qui correspond aux obligations légales, au secteur et au risque. Pas la plus longue.
- La DLP réseau ne voit pas le chiffré ni le poste hors du réseau : on ajoute l'agent.
` }
});
