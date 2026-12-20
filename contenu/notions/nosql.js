COURS.registre.notion({
  id: 'nosql', titre: 'Les bases non relationnelles (NoSQL)', synonymes: ['NoSQL', 'base de documents', 'MongoDB', 'Redis', 'clé-valeur'],
  theme: 'donnees', niveau: 'intermédiaire', duree: '8 min', avant: ['base-de-donnees', 'json'],
  resume: 'Tu sauras qu’il existe d’autres bases que les tables SQL, et quand on les choisit.',
  html: String.raw`
<p>Les bases vues jusqu’ici rangent les données en <b>tables</b>, avec des colonnes fixes, et se lisent en SQL. On les dit <b>relationnelles</b>. D’autres bases fonctionnent autrement : on les regroupe sous le nom <b>NoSQL</b>, « pas seulement SQL ».</p>
<h2>Les familles les plus courantes</h2>
<table><tr><th>Famille</th><th>Range</th><th>Exemple</th></tr><tr><td>Documents</td><td>des objets proches du JSON, chacun avec ses propres champs</td><td>MongoDB</td></tr><tr><td>Clé-valeur</td><td>une valeur sous une clé, comme une immense <code>Map</code> (une boîte où chaque clé donne une valeur), souvent en mémoire</td><td>Redis</td></tr><tr><td>Graphes</td><td>des éléments et les liens entre eux</td><td>Neo4j</td></tr></table>
<h2>Un document</h2>
<pre>{
  "titre": "La Colline",
  "auteur": { "nom": "Léa Martin" },
  "genres": ["aventure", "jeunesse"]
}</pre>
<p>Tout est dans un seul objet : pas besoin de relier trois tables pour afficher le livre. Et un autre document peut avoir des champs en plus, sans changer de structure.</p>
<h2>Quand choisir quoi</h2>
<ul><li><b>SQL</b> reste le choix par défaut : des données bien rangées, des liens entre elles, des transactions sûres (plusieurs modifications faites ensemble, ou pas du tout). SQLite, PostgreSQL et MySQL en sont des exemples.</li><li><b>Documents</b> : des données de formes variées, lues d’un bloc.</li><li><b>Clé-valeur</b> : un cache, des sessions, des compteurs, tout ce qui doit répondre en une fraction de milliseconde.</li></ul>
<p>Beaucoup de sites utilisent les deux : une base SQL pour l’essentiel, et Redis comme cache.</p>`,
  ateliers: [
    { id: 'documents', type: 'javascript', titre: 'Chercher dans des documents', consigne: '<p>Une base de documents ressemble à une liste d’objets. Complète <code>parGenre</code> : elle renvoie le titre des livres dont la liste <code>genres</code> contient le genre demandé.</p>', indice: '<code>return livres.filter(l =&gt; l.genres.includes(genre)).map(l =&gt; l.titre);</code>', depart: 'const livres = [\n  { titre: "La Colline", genres: ["aventure", "jeunesse"] },\n  { titre: "Nuit claire", genres: ["policier"] },\n  { titre: "Le Phare", genres: ["aventure"] }\n];\n\nfunction parGenre(genre) {\n  return [];\n}\n\nconsole.log(parGenre("aventure"));', solution: 'const livres = [\n  { titre: "La Colline", genres: ["aventure", "jeunesse"] },\n  { titre: "Nuit claire", genres: ["policier"] },\n  { titre: "Le Phare", genres: ["aventure"] }\n];\n\nfunction parGenre(genre) {\n  return livres.filter(l => l.genres.includes(genre)).map(l => l.titre);\n}\n\nconsole.log(parGenre("aventure"));', attendu: { tests: [{ expression: 'parGenre("aventure")', vaut: ['La Colline', 'Le Phare'], message: 'Deux livres sont des aventures.' }, { expression: 'parGenre("policier")', vaut: ['Nuit claire'], message: 'Un seul policier.' }, { expression: 'parGenre("poésie")', vaut: [], message: 'Aucun livre de poésie : la liste est vide.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Choisir NoSQL parce que c’est à la mode.</b> Si les données sont liées entre elles, une base SQL est souvent plus simple et plus sûre.</li>
<li><b>Recopier la même information dans mille documents.</b> Le jour où elle change, il faut la corriger partout.</li></ul>`,
  questions: [
    { id: 'document', q: 'Que range une base de documents ?', choix: ['Des objets proches du JSON', 'Des tables à colonnes fixes', 'Des images seulement'], bonne: 0, explication: 'Chaque document peut avoir ses propres champs.' },
    { id: 'cle', q: 'À quoi sert souvent une base clé-valeur comme Redis ?', choix: ['À remplacer le HTML', 'À écrire des lettres', 'À garder un cache, des sessions, des compteurs'], bonne: 2, explication: 'Elle répond très vite, souvent depuis la mémoire.' },
    { id: 'choisir', q: 'Quel est le choix par défaut pour des données liées entre elles ?', choix: ['Une base de graphes', 'Une base SQL', 'Un fichier texte'], bonne: 1, explication: 'Les relations et les transactions sont son point fort.' }
  ],
  retenir: ['NoSQL regroupe les bases qui ne rangent pas tout en tables.', 'Documents pour des formes variées, clé-valeur pour la vitesse.', 'SQL reste le choix par défaut pour des données liées.']
});
