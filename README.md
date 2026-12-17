[English version: README.en.md](README.en.md)

# Cours

Des cours pour comprendre l'informatique à partir de vrais projets, en partant de zéro. Les exercices (terminal, JavaScript, SQL, pages web, Git, pannes à résoudre) se font directement dans la page.

## Ouvrir les cours

1. Sur GitHub, clique sur **Code**, puis **Download ZIP**.
2. Extrais le fichier ZIP : clic droit, puis **Extraire tout**. N'ouvre pas les cours depuis l'intérieur du ZIP.
3. Dans le dossier extrait, double-clique sur **index.html**.

Il n'y a rien à installer, aucun compte à créer, et les cours fonctionnent sans connexion. Il faut une version récente de Chrome, Edge ou Firefox.

## Langue

Les cours existent en français et en anglais. Le bouton **English** / **Français**, dans la barre du haut à côté de **Thème**, change de langue en gardant la même page et la même progression (elle est commune aux deux langues). Au premier passage, le site choisit le français si le navigateur est en français, l'anglais sinon. Le choix est gardé dans le navigateur ; l'adresse `index.html?lang=en` ou `index.html?lang=fr` force une langue.

## Passer à une nouvelle version

Ta progression est gardée dans ton navigateur. Pour ne pas la perdre :

1. dans l'ancienne version, ouvre **Ma progression**, puis **Exporter** ;
2. télécharge et ouvre la nouvelle version ;
3. dans **Ma progression**, clique sur **Importer** et choisis le fichier.

## Pour modifier les cours

- `contenu/plan.js` : l'ordre des thèmes, des notions et des projets.
- `contenu/notions/` : un fichier par notion.
- `contenu/projets/` : un dossier par projet.
- `contenu/glossaire.js` : les définitions.
- `contenu/en/` : la version anglaise, avec exactement les mêmes fichiers et les mêmes identifiants (`plan.js`, `glossaire.js`, `notions/`, `projets/`).
- `assets/langue.js` et `assets/langues/` : la traduction de l'interface, du terminal simulé et des corrections.

**Chaque contenu s'écrit dans les deux langues.** Une notion, un chapitre, un mot du glossaire ou un exercice ajouté en français doit être ajouté en anglais, avec les mêmes identifiants, les mêmes bonnes réponses et les mêmes drapeaux. Un nouveau texte de l'interface s'écrit en français avec `C.T('…')` dans le code, puis sa traduction va dans `assets/langues/`. `node outils/verifier.js` refuse un fichier sans équivalent, des identifiants différents, du français oublié dans l'anglais et un texte d'interface sans traduction.

Avec Node.js, ces commandes vérifient que tout est en ordre. La dernière joue tout le site dans Edge et Firefox :

```
node --test
node outils/verifier.js
node outils/essai.mjs
```

`node outils/verifier.js --langue en --fichier contenu/en/notions/port.js` ne contrôle (et ne joue) que les fichiers indiqués.

Les exercices SQL utilisent [sql.js](https://github.com/sql-js/sql.js), version 1.17.0, sous licence MIT (voir `assets/sqlite/LICENSE.txt`).

## Licence

Le code (tout sauf `contenu/`) est sous licence MIT : voir [LICENSE](LICENSE). Les cours (`contenu/`, dans toutes les langues) sont sous licence CC BY 4.0 : voir [contenu/LICENSE.md](contenu/LICENSE.md).
