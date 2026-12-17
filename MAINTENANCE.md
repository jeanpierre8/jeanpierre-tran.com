# Maintenance du site

Mis en place le 18/11/2026 (review + PR `review-impl-t_b7321755`).

## Structure

- **Accueil** — Le dossier `orbital/` regroupe les styles de base, l’arrivée du vaisseau, la navigation, le trajet et le lever de soleil. Le fichier `orbital/journey.js` pilote le fil et son arrivée dans la rubrique Contact. Les scripts de langue, de menu et de contact restent à la racine. Le script de construction indique la liste exacte des modules actifs.
- **Autres pages** — Les sources historiques à la racine sont complétées par `orbital/details.css` et `orbital/details.js`. Les fichiers `assets/veil.webp`, `assets/atlas.webp` et `assets/dawn.webp` sont des images sources à conserver.
- **Bundles** — Les trois paires CSS et JS dans `assets/` sont générées avec csso et terser pour les bases, puis les modules de `orbital/` sont ajoutés tels quels pour préserver le GLSL et les animations. Les URL de ces modules sont relatives à `assets/`.
- **Polices** : `fonts/fonts.css` + woff2 auto-hébergés (subsets latin + latin-ext, `font-display: swap`). Plus aucun appel à Google Fonts.
- **Images héros** : `station-480/800/960/1200.webp` + `station-optimized.webp` (1944w), servies via `srcset`/`sizes`.

## Workflow de modification

1. Éditer les fichiers sources CSS/JS.
2. Régénérer les bundles : `./build-bundles.sh`
3. Mettre à jour le paramètre `?v=` de chaque fichier modifié dans les pages HTML. Pour les styles, prendre les huit premiers caractères de la commande `git hash-object assets/home.css` ou de son équivalent pour les autres pages. Pour les scripts, incrémenter le numéro de version.
4. Vérifier sur mobile et ordinateur avec `python3 -m http.server 8000`. Tester le glisser-déposer, le changement de langue, la navigation et la fin de page avec et sans réduction des animations.
5. À 360 px de large, ouvrir « Projets scolaires » depuis le parcours. Appuyer sur le texte « Retour au parcours » et vérifier que la section `#parcours` apparaît sous le menu. Refaire le trajet avec la flèche, puis en anglais. Un décor peut intercepter les appuis même si le lien fonctionne au clavier.
6. Commit + push sur `main` → GitHub Pages redéploie automatiquement.

Ne jamais éditer directement `assets/*.css|js` : ils sont écrasés par le build.

## Polices

Familles hébergées : DM Sans (400–700), Manrope (400–800), Space Mono (400/700), DM Mono, Inter.
Pour ajouter une graisse/famille : récupérer le woff2 via l'API Google Fonts css2 (avec un User-Agent Chrome), déposer dans `fonts/`, ajouter le bloc `@font-face` dans `fonts/fonts.css` avec `unicode-range`.

## Images

Pour régénérer les variantes de la station depuis `station-optimized.webp` :

```python
from PIL import Image
src = Image.open('station-optimized.webp')
for w in (480, 800, 960, 1200):
    h = int(src.height * w / src.width)
    src.resize((w, h), Image.LANCZOS).save(f'station-{w}.webp', 'WEBP', quality=80, method=6)
```

## Langue

`language.js` lit d’abord `?lang=fr` ou `?lang=en`, puis la préférence mémorisée dans `localStorage` (`portfolio-language`, français par défaut). Les liens entre pages transmettent explicitement la langue de l’onglet. Précédent et Suivant rétablissent la langue de la page. Les composants interactifs écoutent `portfolio:languagechange` pour traduire leurs libellés.

Les deux boutons FR et EN gardent leur position et une zone tactile d’au moins 44 × 44 px. Les fichiers `orbital/language-orbit.js` et `orbital/language-orbit.css` animent l’étoile lors d’un changement manuel de langue. Tester un aller-retour rapide, le retour arrière du navigateur et la réduction des animations.

## Vérifications sur mobile

Les styles et les interactions des trois cartes (`orbital/skill-cards.css` et `orbital/skill-cards.js`) font partie des fichiers initiaux de l’accueil. Les effets de `orbital/panorama.*` peuvent se charger plus tard. Tester le premier appui sur le signal de la carte 03 dès l’arrivée dans la section Compétences, puis après défilement, en portrait et en paysage.

Après reconstruction, lancer ces tests depuis la racine du dépôt avec Node.js 24 et une installation temporaire de jsdom.

```sh
deps=$(mktemp -d)
npm install --prefix "$deps" --no-save --no-package-lock --ignore-scripts jsdom@31.3.0
NODE_PATH="$deps/node_modules" node --test _tests/mobile.cjs
```

Les tests simulent les événements. Vérifier aussi le rendu dans un navigateur à 360 × 694 et à 844 × 390. Contrôler que le badge IVC laisse « ADB / CAN » lisible, que le retour au parcours réagit sur toute sa hauteur et que le tracé lumineux atteint chaque carte visible. Tester aussi le retour dès l’apparition du lien, pendant le fondu entre deux pages.

## SEO

- `robots.txt`, `sitemap.xml` : mettre à jour le sitemap à chaque ajout de page.
- Canonical + Open Graph/Twitter Card sur chaque page (image de partage : `og-image.jpg`, 1200×630).
- `404.html` : page d'erreur personnalisée servie automatiquement par GitHub Pages.

## Cache (Cloudflare)

Le site est derrière Cloudflare. Recommandé (dashboard Cloudflare → Caching → Cache Rules) :
- Règle assets statiques (`*.css`, `*.js`, `*.webp`, `*.jpg`, `*.png`, `*.woff2`, `*.pdf`, `*.ico`, `*.svg`) : Edge TTL long + **Browser TTL 1 an** (les `?v=` assurent l'invalidation).
- HTML : laisser en revalidation courte.
- Redirection 301 apex → www + HTTP → HTTPS en 301 (règles de redirection).
- GitHub Pages : « Enforce HTTPS » activé.
