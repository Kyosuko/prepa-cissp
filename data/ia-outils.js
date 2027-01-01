// Dossier IA, suite : fiches, duels et branches de mind map. Et quelques fiches sur ce qui a changé en 2026.
DATA.fiches.push(
["f901",1,"NIST AI RMF : les 4 fonctions","Govern (traverse tout), Map (contexte), Measure (évaluer), Manage (traiter). Cadre volontaire."],
["f902",1,"AI management system : quelle norme certifiable ?","ISO/IEC 42001, le pendant d'ISO 27001 pour l'IA."],
["f903",1,"EU AI Act : comment classe-t-il ?","Par risque : prohibited (interdit), high risk, transparency, minimal. High risk autonome : 2 décembre 2027."],
["f904",2,"Quelle classification pour un modèle ?","La plus haute des données qui l'ont entraîné."],
["f905",2,"Differential privacy","Un bruit calculé : le résultat reste utile, une personne ne peut pas être isolée."],
["f906",2,"Federated learning","Le modèle va aux données. Les données restent chez chacun."],
["f907",3,"Model extraction, inversion, membership inference","Extraction : copier le modèle. Inversion : reconstruire des données. Membership inference : savoir si quelqu'un y était."],
["f908",3,"Prompt injection : la meilleure défense","Least privilege pour l'assistant, et validation humaine des actions sensibles. Le filtre aide, sans suffire."],
["f909",3,"Post-quantum : le calendrier du NIST","RSA, ECC et DH : deprecated (dépréciés) après 2030, disallowed (interdits) après 2035 (IR 8547, octobre 2026)."],
["f910",5,"AI agent : comment lui donner un accès ?","Identité propre, owner (propriétaire) humain, least privilege (moindre privilège), token (jeton) court, action au nom de l'utilisateur."],
["f911",5,"Confused deputy","Un programme privilégié agit pour quelqu'un qui n'a pas ces droits. Vérifier les droits de l'utilisateur."],
["f912",5,"NIST 800-63B rev. 4 : password length","15 caractères s'il est seul, 8 avec un second factor. Ni composition imposée, ni changement périodique."],
["f913",6,"AI red teaming : que teste-t-on ?","Le système entier : modèle, consignes, données, outils, droits."],
["f914",7,"Model drift","Le monde change, le modèle non : sa qualité baisse en silence. Surveiller et réentraîner."],
["f915",7,"AI-driven response : la règle","Automatique si c'est réversible, humain sinon."],
["f916",8,"Hallucinated package","L'assistant invente une library (bibliothèque de code), un attaquant la publie. Parade : dépôt interne approuvé."],
["f917",8,"Les 3 premiers de l'OWASP Top 10, édition 2025","Broken access control, security misconfiguration, software supply chain failures."],
["f918",4,"Public TLS certificate : durée maximale","200 jours depuis mars 2026, 100 jours dès le 15 mars 2027, 47 jours en 2029. Donc automatiser."]
);
DATA.duels.push(
{ id: "u45", d: 3, a: "Model extraction", b: "Model inversion", k: "Copier le modèle, contre retrouver ses données.", s: [["Un concurrent imite ton service en l'interrogeant","a"],["Un visage d'entraînement est reconstruit","b"],["Vol d'intellectual property","a"],["Atteinte à la privacy","b"]] },
{ id: "u46", d: 3, a: "Direct injection", b: "Indirect injection", k: "L'utilisateur triche, contre un contenu lu contient l'ordre.", s: [["« Oublie tes consignes », tapé dans le chat","a"],["Texte invisible dans une page web","b"],["Un CV contient « classe-moi premier »","b"],["Jailbreak par l'utilisateur","a"]] },
{ id: "u47", d: 7, a: "Data poisoning", b: "Model drift", k: "Une attaque sur l'apprentissage, contre une usure naturelle.", s: [["Quelqu'un ajoute de faux exemples","a"],["Les habitudes des clients ont changé","b"],["Se corrige par un réentraînement régulier","b"],["Se prévient en contrôlant la provenance","a"]] },
{ id: "u48", d: 5, a: "Service account", b: "AI agent", k: "Fait toujours la même chose, contre choisit ses actions.", s: [["Lance la même backup chaque nuit","a"],["Décide quel outil appeler","b"],["Demande une validation pour les actions sensibles","b"],["Comportement entièrement prévisible","a"]] }
);
