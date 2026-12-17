COURS.registre.notion({
  id: 'base-de-donnees', titre: 'Les bases de données', synonymes: ['bdd', 'table', 'sqlite', 'clé primaire'],
  theme: 'donnees', niveau: 'débutant', duree: '9 min', avant: ['programme', 'fichier-dossier'],
  resume: 'Tu sauras à quoi sert une base de données et comment les informations y sont rangées.',
  html: String.raw`
<p>Un programme perd tout ce qu’il a en mémoire quand il s’arrête. Pour garder des milliers d’informations et les retrouver vite, on utilise une <b>base de données</b>.</p>
<p>Elle range les informations dans des <b>tables</b>. Une table ressemble à une feuille de tableur :</p>
<table><tr><th>id</th><th>titre</th><th>auteur</th><th>pages</th></tr><tr><td>1</td><td>Le Petit Prince</td><td>Saint-Exupéry</td><td>96</td></tr><tr><td>2</td><td>Germinal</td><td>Zola</td><td>592</td></tr></table>
<ul><li>une <b>colonne</b> est une sorte d’information : le titre, le nombre de pages ;</li><li>une <b>ligne</b> est un élément complet : un livre.</li></ul>
<div class="analogie"><p>Un bibliothécaire ne te laisse pas fouiller les rayons. Tu lui demandes « les livres de Zola », et il te les apporte. La base de données est ce bibliothécaire : elle range, cherche et répond.</p></div>
<h2>La clé primaire</h2>
<p>Deux livres peuvent avoir le même titre. Pour ne jamais les confondre, chaque ligne reçoit un numéro unique, souvent nommé <code>id</code>. On l’appelle la <b>clé primaire</b>.</p>
<h2>Pourquoi pas un simple fichier ?</h2>
<ul><li>Elle retrouve une ligne parmi des millions sans tout lire.</li><li>Elle peut refuser une erreur, par exemple un livre sans titre.</li><li>Plusieurs programmes peuvent s’en servir sans abîmer les données.</li></ul>
<h2>Deux familles</h2>
<p>Certaines bases sont des programmes à part, qui tournent en permanence, comme <b>PostgreSQL</b> ou <b>MySQL</b>. <b>SQLite</b> est plus simple : toute la base tient dans un seul fichier. Elle convient très bien à une petite application.</p>
<p>On parle à toutes ces bases avec le même langage, ou presque : <b>SQL</b>. Essaie ta première demande.</p>`,
  ateliers: [{ id: 'premiere', type: 'sql', titre: 'Ta première question à une base',
    consigne: '<p>La commande ci-dessous veut dire « montre toutes les colonnes de la table <code>films</code> ». Change le nom de la table pour voir les <b>livres</b>.</p>',
    indice: 'Remplace le mot <code>films</code> par <code>livres</code>, et garde le reste.',
    base: "CREATE TABLE livres (id INTEGER PRIMARY KEY, titre TEXT, pages INTEGER); INSERT INTO livres VALUES (1,'Le Petit Prince',96),(2,'Germinal',592); CREATE TABLE films (id INTEGER PRIMARY KEY, titre TEXT); INSERT INTO films VALUES (1,'Amélie');",
    depart: 'SELECT * FROM films;', solution: 'SELECT * FROM livres;', attendu: { resultat: [[1, 'Le Petit Prince', 96], [2, 'Germinal', 592]] }, bravo: 'C’est un vrai moteur de base de données qui vient de te répondre.' }],
  pieges: String.raw`<ul><li><b>Vide n’est pas zéro.</b> Une case sans valeur contient <code>NULL</code>, qui veut dire « inconnu ». Ce n’est ni 0 ni un texte vide.</li>
<li><b>Copier le fichier d’une base en cours d’utilisation</b> peut donner une copie abîmée. Il faut passer par un outil de sauvegarde.</li></ul>`,
  questions: [
    { id: 'ligne', q: 'Dans une table de clients, que représente une ligne ?', choix: ['Un client', 'Le nom de tous les clients', 'Une table'], bonne: 0, explication: 'Une ligne est un élément complet. « Le nom » serait une colonne.' },
    { id: 'cle', q: 'À quoi sert la clé primaire ?', choix: ['À chiffrer la table', 'À identifier chaque ligne sans confusion', 'À trier par ordre alphabétique'], bonne: 1, explication: 'Deux clients peuvent s’appeler Martin, mais leur numéro est différent.' },
    { id: 'sqlite', q: 'Avec SQLite, toute la base peut tenir dans un seul fichier.', vf: true, explication: 'C’est ce qui la rend simple à utiliser pour une petite application.' }
  ],
  retenir: ['Une base range les informations dans des tables, faites de lignes et de colonnes.', 'La clé primaire identifie chaque ligne.', 'On l’interroge avec le langage SQL.']
});
