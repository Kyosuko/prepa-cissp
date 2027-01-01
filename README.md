# Ma prépa CISSP

Appli de révision pour l'examen CISSP : cours en français avec les termes de l'examen en anglais, plus de 740 questions en anglais avec correction, examen blanc adaptatif, fiches, mots-clés et planning.

Adresse : https://kyosuko.github.io/prepa-cissp/

Outil personnel, sans lien avec l'ISC2 ni avec un organisme de formation. Questions et leçons originales, à recouper avec un guide officiel. CISSP et ISC2 sont des marques de l'ISC2.

## Comment ça marche

| Fichier | Rôle |
|---|---|
| `index.html`, `app.css`, `js/` | L'appli |
| `data/` | Les cours, les questions et le lexique |
| `js/web.js` | Comptes, sauvegarde en ligne, IA et installation |
| `config.js` | Le projet Firebase utilisé. Ces valeurs ne sont pas secrètes |
| `sw.js` | Ouvre l'appli sans connexion et gère les mises à jour |
| `manifest.webmanifest`, `icones/` | Nom et icône sur l'écran d'accueil |

- **Hébergement** : GitHub Pages.
- **Comptes et sauvegarde** : le projet Firebase de « Suivi des œuvres ». Chaque personne a son compte. Sa progression est rangée dans `data/users/<son compte>/cissp-…`, un espace que les règles Firestore réservent à son propriétaire.
- **IA** : sans clé, les questions s'ouvrent dans Claude. Avec une clé Claude ou Groq, saisie dans les réglages, les réponses arrivent dans l'appli. Chaque clé est liée au compte qui l'a ajoutée. Elle est chiffrée avec un secret tiré de son mot de passe, puis rangée dans son espace privé. Elle n'est jamais dans ce dépôt.

## Mettre à jour

Après avoir changé un fichier, change aussi `VERSION` au début de `sw.js` : c'est ce qui fait partir la mise à jour sur les téléphones déjà installés.

Ne mets jamais de clé d'IA, de mot de passe ou de copie de progression dans ce dépôt : il est public.
