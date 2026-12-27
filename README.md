# Pocket Finance

Site pédagogique en français sur les banques, la monnaie, les prix, le budget, l'épargne et les marchés. Le projet utilise HTML, CSS et JavaScript simples : aucun framework ni étape de compilation n'est nécessaire.
Un site qui porte sur la finance de façon simple et facile a comprendre .


## Lancer le site sur Windows

1. Ouvrir PowerShell dans le dossier du projet.
2. Démarrer un serveur local avec `py -m http.server 4173`.
   Si `py` n'est pas disponible, essayer `python -m http.server 4173`.
3. Ouvrir `http://localhost:4173/` dans un navigateur.
4. Arrêter le serveur avec `Ctrl+C`.

## Pages et fichiers

- `index.html` : accueil et accès aux rubriques.
- `articles/` : catalogue thématique et trois articles de base.
- `pages/apprendre.html` : parcours et leçons.
- `pages/actualites.html` : décryptages sans chiffres non vérifiés.
- `pages/commencer.html` : parcours de lecture local, sans compte.
- `pages/explorer.html` : notions et liens vers les organismes officiels.
- `pages/outils.html` : calculateurs fondés sur les valeurs saisies.
- `pages/ressource.html` et `js/resources.js` : gabarit réutilisable des leçons et articles détaillés.
- `pages/a-propos.html` et `404.html` : pages complémentaires.
- `css/style.css` : palette, polices, espacements et mises en page.
- `js/` : menu, parcours personnalisé, contenus et calculateurs.
- `assets/` : icônes favicon du site.
- Le dossier des maquettes est omis de cette archive de publication ; il ne fait pas fonctionner le site.

## Ajouter une ressource au catalogue

1. Dans `js/resources.js`, ajouter un objet à la liste `resources`.
2. Lui donner un `slug` unique, une catégorie, un titre, une introduction, des définitions et des sections.
3. Définir les termes techniques avant de les utiliser dans l'explication.
4. Ajouter une carte ou ligne dans `articles/index.html` avec un lien comme `../pages/ressource.html?ressource=mon-slug`.
5. Pour une page HTML indépendante, copier une page existante, conserver `lang="fr"` et utiliser des chemins relatifs.

## Vérifier les contenus

- Ne pas inventer de statistiques, de citations ou de sources.
- Vérifier chaque chiffre daté dans sa publication originale, avec sa période et sa définition. Tant qu'il n'est pas vérifié, l'omettre ou le marquer `[À VÉRIFIER]`.
- Les nombres de la méthode 50 / 30 / 20 sont présentés comme un repère budgétaire facultatif, pas comme une statistique ou une règle universelle.
- Les calculateurs montrent uniquement les conséquences mathématiques des hypothèses saisies ; ce ne sont ni des prévisions ni des conseils.
- Ajouter la mention : « Contenu pédagogique uniquement — ne constitue pas un conseil financier. »
- (https://pocket-finance-github-upload-favicon-loal01s2f-nes-nes.vercel.app)

