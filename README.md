# Construis ton robot Arduino

Un guide en français, pour grands débutants, jusqu'à un robot Arduino qui évite les obstacles.

**Le site : https://chloeplanas34-creator.github.io/mon-robot/**

## Modifier le site

Les textes sont des fichiers Markdown dans `docs/`. Sur GitHub, ouvre un fichier, clique sur le crayon, modifie, puis valide. Le site se met à jour tout seul en quelques minutes.

| Dossier | Contenu |
| --- | --- |
| `docs/` | Les pages du site |
| `docs/etapes/` | Les 8 étapes. Objectif, durée et matériel sont en haut de chaque fichier |
| `docs/assets/atelier.js` | L'atelier virtuel |
| `docs/assets/photos/` | Les photos. Auteurs et licences : `docs/credits.md` |
| `arduino/` | Les programmes du robot, affichés automatiquement sur le site |
| `includes/schemas/` | Les schémas animés |
| `includes/bulles.md` | Les bulles d'aide des mots techniques |
| `wokwi/` | Le schéma pour le simulateur |

## Ajouter une photo

1. Dépose la photo dans `docs/assets/photos/`.
2. Dans la page, remplace la ligne `<div class="photo">…</div>` par :

   ```markdown
   ![Description de la photo](../assets/photos/ma-photo.jpg)
   ```

   Pour une page placée directement dans `docs/`, retire `../`.

## Voir le site sur son ordinateur

Avec Python installé :

```
pip install -r requirements.txt
mkdocs serve
```
