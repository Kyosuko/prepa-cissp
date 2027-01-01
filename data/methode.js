// Partie méthode : quatre leçons à lire avant tout le reste. Même syntaxe que les cours.
DATA.methode = [
{ id: "0.1", o: [], t: "Penser comme l'ISC2", en: "The CISSP mindset", min: 12, c: `
La CISSP ne vérifie pas que tu sais configurer un firewall. Elle vérifie que tu prends la **bonne décision** quand plusieurs réponses sont techniquement justes. C'est pour ça que des experts techniques échouent : ils choisissent la réponse qu'ils feraient eux-mêmes, au clavier.
## Ton rôle à l'examen
Tu es un **conseiller du risque** qui parle à la direction (senior management). Tu n'es ni l'administrateur, ni le pompier.
| Réflexe de technicien | Réflexe CISSP |
| Je corrige tout de suite | J'évalue, puis je fais corriger selon un processus |
| J'achète l'outil | Je pars du besoin et du risque |
| Je décide | Je recommande, le risk owner (propriétaire du risque) décide |
| La sécurité maximale | La sécurité **adaptée** à la valeur de l'asset (actif) |
| Je bloque l'utilisateur | Je permets au métier (business) de travailler en sécurité |
## Les 10 règles qui départagent deux bonnes réponses
- **La vie humaine** passe avant tout, y compris avant les données et la preuve (evidence).
- **Comprendre avant d'agir** : évaluer, identifier, analyser viennent avant installer ou bloquer.
- **La direction** porte la responsabilité finale et accepte le risque.
- **La policy** (politique) vient avant la procédure, la procédure avant l'outil.
- **Tôt vaut mieux que tard** : la sécurité dès la conception.
- **Prévenir** vaut mieux que détecter, détecter vaut mieux que corriger, si le coût est raisonnable.
- **Un processus** vaut mieux qu'un héros : change management, même en urgence.
- **Le coût** d'une mesure ne dépasse jamais la valeur de ce qu'elle protège.
- **La root cause** (cause racine) plutôt que le symptôme, sauf si on te demande l'urgence.
- **La réponse qui englobe les autres** gagne souvent : « former à la policy » contient « lire la policy ».
= Quand tu hésites entre deux réponses, demande-toi : laquelle un directeur des risques prudent défendrait-il devant un tribunal ?
## Les réponses presque toujours fausses
- Celles qui contiennent « ignore », « wait », « blame » ou « fire ».
- Celles qui sautent une étape : restaurer avant de contenir, acheter avant d'évaluer.
- Celles qui font reposer la sécurité sur le secret d'un algorithme.
- Celles qui te donnent un pouvoir qui n'est pas le tien : accepter un risque, appeler la presse, licencier.
! « Toujours choisir la réponse managériale » est une règle trop simple. Si la question demande quel protocole chiffre un flux, la réponse est un protocole. Regarde d'abord **ce qu'on te demande**.
` },
{ id: "0.2", o: [], t: "Lire une question en 72 secondes", en: "Reading exam questions", min: 9, c: `
180 minutes pour 150 questions, ça fait 72 secondes par question. Si tu t'arrêtes à 100, tu avais 108 secondes. Vise **75 secondes de moyenne** : tu es à l'abri dans les deux cas.
## La méthode en 5 gestes
- **La dernière phrase d'abord.** C'est elle qui pose la question. Tu lis ensuite le scénario en sachant quoi chercher.
- **Le mot qui commande** : FIRST, NEXT, BEST, MOST, LEAST, NOT, PRIMARY. Dis-le dans ta tête.
- **Prédire** ta réponse avant de lire les choix. Si elle est dans la liste, c'est bon signe.
- **Éliminer deux réponses.** Il y en a presque toujours deux faibles : hors sujet, absolues, ou à la mauvaise étape.
- **Trancher entre les deux restantes** avec les règles de la leçon précédente.
## Les indices cachés dans l'énoncé
| Tu lis | Pense à |
| « legacy », « cannot be replaced » | Compensating control, isolation |
| « over time », « long term » | Solution durable, pas un coup de balai |
| « meantime », « until » | Mesure temporaire |
| « prosecute », « legal action » | Preuve, chain of custody (chaîne de possession) |
| « new regulation » | Gap analysis |
| « high turnover » | RBAC |
| « budget is limited » | Le meilleur rapport coût / risque |
| « ultimately responsible » | Direction (senior management), data owner |
| « employees », « users » | Awareness (sensibilisation) |
## Quand tu ne sais pas
Élimine ce que tu peux, choisis, **passe à la suite**. Tu ne peux pas revenir en arrière, donc y penser encore te coûte deux questions. Une question sur laquelle tu bloques est peut-être une des 25 qui ne comptent pas.
! Ne change pas les faits. Si l'énoncé ne dit pas que le budget manque, il ne manque pas. L'erreur la plus fréquente des profils expérimentés est d'ajouter leur propre contexte.
` },
{ id: "0.3", o: [], t: "Le test adaptatif et le jour J", en: "CAT strategy and exam day", min: 9, c: `
## Ce que l'algorithme fait
Après chaque réponse, il réestime ton niveau et choisit une question que tu as **environ une chance sur deux** de réussir. Conséquences :
- Tu vas trouver l'examen dur, du début à la fin. C'est le signe qu'il fonctionne, pas que tu échoues.
- Les premières questions sont plus faciles. Ne va pas trop vite pour autant : elles comptent.
- Le nombre de questions ne dit rien à lui seul. S'arrêter à 100 peut vouloir dire réussi **ou** échoué.
- L'examen est **compensatoire** : un domaine fort rattrape un domaine moyen. Un trou total, lui, coûte cher.
## Les trois fins possibles
| Règle | Quand |
| Confidence interval | À partir de 100 questions, dès que le résultat est sûr à 95 % |
| Maximum length | À 150 questions, ton niveau final décide |
| Run out of time | Temps écoulé : ton niveau décide, si tu as au moins 100 réponses. Sinon, échec |
! Moins de 100 réponses à la fin du temps : échec automatique. Surveille l'horloge à la question 50 (au moins 1 h 50 restantes) et à la question 100 (au moins 45 minutes).
## La veille
Pas de nouveau sujet. Relis les pièges, fais une mind map en mode rappel, prépare tes papiers, dors.
## Au centre d'examen
- Arrive 30 minutes en avance avec **deux pièces d'identité** conformes aux règles de Pearson VUE. Le nom doit être **exactement** celui de ton inscription. À moins de 15 minutes du début, tu es considéré en retard.
- Contrôle biométrique, casier, ardoise effaçable. Rien dans les poches.
- Tu as **3 minutes** pour lire et accepter le NDA (accord de confidentialité). Lis-le avant, sur le site de l'ISC2 : sans accord, pas d'examen.
- Les pauses sont permises, mais l'horloge continue. Prévois-en une courte vers la question 60 à 75 si ta concentration baisse.
## Si tu rates
Tu reçois ton niveau par domaine : below, near ou above proficiency. Tu peux repasser après 30 jours. Reprends les domaines below, pas tout le programme.
= Le résultat « réussi » est provisoire jusqu'à la fin de l'endossement.
` },
{ id: "0.4", o: [], t: "Après la réussite : devenir CISSP", en: "Endorsement and maintenance", min: 5, c: `
Réussir l'examen ne te donne pas encore le titre. Il reste l'**endossement**.
- **Expérience** : 5 ans cumulés à temps plein, dans au moins 2 des 8 domaines. Un diplôme en informatique (licence, master) **ou** une certification de la liste ISC2 enlève **un an, au maximum**, pas deux. Cette liste a été réduite le 1er avril 2026 : CEH, CISA, CRISC et OSCP n'y sont plus. Vérifie la tienne sur le site de l'ISC2 avant de compter dessus.
- **Endossement** : un certifié ISC2 en règle confirme ton expérience. Si tu n'en connais pas, l'ISC2 peut le faire.
- **Délai** : 9 mois après la réussite.
- **Contrôle** : une partie des dossiers est auditée. Garde des preuves (evidence) : contrats, attestations, fiches de poste.
- **Cotisation annuelle** (AMF) : 135 dollars pour un certifié, 50 pour un Associate.
- **Maintien** : cycle de 3 ans et **120 crédits CPE**, dont 90 au moins liés aux domaines de la certification (groupe A).
## Pas encore l'expérience ?
Tu deviens **Associate of ISC2** et tu as 6 ans pour l'obtenir. Tu ne peux pas écrire « CISSP » sur ton CV pendant ce temps : ce serait contraire au code d'éthique.
## Ton expérience compte déjà
Le conseil, l'avant-vente technique, l'architecture et le déploiement réseau ou sécurité peuvent entrer dans plusieurs domaines, surtout 1, 3, 4 et 7. Ce qui compte, c'est la **nature** de ton travail, pas l'intitulé du poste. Prépare la liste de tes missions par domaine dès maintenant : tu la rempliras de tête, et tes anciens managers sont encore joignables.
` }
];
