# 2 Cool 2 Die

Bienvenue sur le site de lecture en ligne du manga **2 Cool 2 Die**. Vous pouvez y parcourir les chapitres et lire les pages directement depuis votre navigateur.

➡️ **[Lire 2 Cool 2 Die](https://benymoh.github.io/)**

## Comment lire

Choisissez un chapitre sur la page d’accueil, puis avancez ou reculez avec les boutons du lecteur. Pour rejoindre directement une page, indiquez son numéro dans le champ « Aller à ». Vous pouvez aussi cliquer sur une page, utiliser les flèches du clavier ou faire glisser votre doigt sur un écran tactile.

## Contenu du site

- `index.html` contient le lecteur.
- `chapters.json` répertorie les chapitres et l’ordre de leurs pages.
- `audios/ost.json` associe les pistes audio à leur passage : `debut` et `fin` contiennent chacun un `chapitre` et une `page` (numérotation à partir de 1). La page de fin est incluse ; la piste s’arrête quand on passe à la suivante. Le bouton apparaît à la page de début et reste disponible pendant la plage. L’audio n’est chargé qu’après le clic.
- `config/generate-manifest.js` génère `chapters.json` depuis les dossiers de chapitres (`node config/generate-manifest.js`).
- `config/` contient aussi la configuration Jekyll (`--config config/_config.yml`), le manifeste de l’application web et les variantes d’icône générées depuis `2c2d_logo.png`.
- `pages/` contient les images du manga.
- `wiki/` contient le wiki, sa recherche et les fiches des personnages et des pouvoirs.

## Wiki

Les fiches du wiki sont réparties par catégorie : `wiki/personnages.json`, `wiki/pouvoirs.json` et `wiki/lieux.json`. Chaque fichier contient une liste de fiches. Chaque fiche doit avoir un `id` unique dans sa catégorie, un `nom`, un `resume` et une liste `sections` :

```json
{
  "id": "nom-de-la-fiche",
  "nom": "Nom de la fiche",
  "resume": "Une courte présentation.",
  "tags": ["mot-cle"],
  "spoiler": false,
  "image": "images/personnages/nom-de-la-fiche.webp",
  "illustrations": [
    {
      "label": "Forme normale",
      "image": "images/personnages/nom-de-la-fiche.webp",
      "imageAlt": "Description de l’image",
      "description": "Légende de cette illustration.",
      "spoiler": false
    }
  ],
  "informations": [
    { "label": "Origine", "valeur": "Lieu ou catégorie" },
    { "label": "Statut", "valeur": "Vivant", "spoiler": true }
  ],
  "sections": [
    { "titre": "Description", "texte": "Le contenu de cette section." }
  ]
}
```

Les `tags`, `spoiler`, `image`, `imageAlt`, `imageCaption`, `illustrations` et `informations` sont facultatifs. Mets `"spoiler": true` sur la fiche pour flouter son image dans les résultats. Pour proposer plusieurs visuels dans la fiche individuelle, ajoute une liste `illustrations` : chaque entrée doit comporter un `label`, un chemin `image` et une `description`, et peut avoir son propre `imageAlt` et `spoiler`. Le lecteur choisit le visuel avec les boutons au-dessus de l’image ; un spoiler doit être révélé séparément pour chaque illustration. Quand `illustrations` est présent, la première entrée est affichée par défaut. Les champs racine `image`, `imageAlt` et `imageCaption` continuent de servir à l’aperçu dans la recherche. Tu peux aussi mettre `"spoiler": true` sur une entrée de `informations` pour en masquer uniquement la valeur ; le lecteur clique sur « SPOILER » pour l’afficher. Range les images selon leur catégorie dans `wiki/images/personnages/`, `wiki/images/pouvoirs/` ou `wiki/images/lieux/` et indique leur chemin relatif à `wiki/` dans le JSON. `informations` alimente l’encadré latéral. Les tags servent à la recherche. Les fiches sont accessibles depuis la recherche du wiki.
