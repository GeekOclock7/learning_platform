[Version française : README.md](README.md)

# Courses

Courses to understand computing through real projects, starting from zero. The exercises (terminal, JavaScript, SQL, web pages, Git, failures to fix) are done right in the page.

## Open the courses

1. On GitHub, click **Code**, then **Download ZIP**.
2. Extract the ZIP file: right-click, then **Extract All**. Do not open the courses from inside the ZIP.
3. In the extracted folder, double-click **index.html**.

There is nothing to install, no account to create, and the courses work offline. You need a recent version of Chrome, Edge, or Firefox.

## Language

The courses exist in English and in French. The **English** / **Français** button, in the top bar next to **Theme**, switches the language while keeping the same page and the same progress (progress is shared by both languages). On the first visit, the site picks French if the browser is set to French, English otherwise. The choice is kept in the browser; the address `index.html?lang=en` or `index.html?lang=fr` forces a language.

## Moving to a new version

Your progress is kept in your browser. To avoid losing it:

1. in the old version, open **My progress**, then **Export**;
2. download and open the new version;
3. in **My progress**, click **Import** and choose the file.

## Editing the courses

- `contenu/plan.js`: the order of the topics, concepts, and projects.
- `contenu/notions/`: one file per concept.
- `contenu/projets/`: one folder per project.
- `contenu/glossaire.js`: the definitions.
- `contenu/en/`: the English version, with exactly the same files and the same identifiers (`plan.js`, `glossaire.js`, `notions/`, `projets/`).
- `assets/langue.js` and `assets/langues/`: the translation of the interface, the simulated terminal, and the exercise feedback.

**Every piece of content must be written in both languages.** A concept, a chapter, a glossary word, or an exercise added in French must be added in English, with the same identifiers, the same correct answers, and the same flags. A new interface text is written in French with `C.T('…')` in the code, and its translation goes in `assets/langues/`. `node outils/verifier.js` rejects a file with no counterpart, different identifiers, French left in the English text, and an interface text with no translation.

With Node.js, these commands check that everything is in order. The last one plays the whole site in Edge and Firefox, in both languages:

```
node --test
node outils/verifier.js
node outils/essai.mjs
```

`node outils/verifier.js --langue en --fichier contenu/en/notions/port.js` checks (and plays) only the files you name.

SQL exercises use [sql.js](https://github.com/sql-js/sql.js), version 1.17.0, under the MIT license (see `assets/sqlite/LICENSE.txt`).

## License

The code (everything except `contenu/`) is under the MIT license: see [LICENSE](LICENSE). The courses (`contenu/`, in every language) are under the CC BY 4.0 license: see [contenu/LICENSE.md](contenu/LICENSE.md).
