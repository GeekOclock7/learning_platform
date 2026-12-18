COURS.registre.notion({
  id: 'pagination', titre: 'Découper une longue liste en pages', synonymes: ['pagination', 'page suivante', 'limit offset', 'rest'],
  theme: 'web', niveau: 'intermédiaire', duree: '7 min', avant: ['api', 'sql-trier'],
  resume: 'Tu sauras demander une longue liste morceau par morceau, sans rien oublier.',
  html: String.raw`
<p>Une recherche trouve 10 000 résultats. Les envoyer d’un coup serait lent pour le serveur, pour le réseau et pour l’écran. On les découpe en <b>pages</b>, par exemple de 50.</p>
<h2>Avec SQL</h2>
<pre>SELECT * FROM annonces ORDER BY id LIMIT 50 OFFSET 100;</pre>
<p><code>LIMIT</code> fixe la taille de la page, <code>OFFSET</code> le nombre de lignes à sauter. Cette ligne donne donc la troisième page. Sans <code>ORDER BY</code>, l’ordre n’est pas garanti, et une ligne pourrait apparaître deux fois.</p>
<h2>Avec une API</h2>
<p>Une API organisée autour d’adresses claires, comme <code>/api/annonces</code>, est souvent appelée <b>REST</b>. Elle renvoie une page et dit comment avoir la suivante :</p>
<pre>{ "resultats": [ … ], "total": 10000, "suivante": "/api/annonces?page=4" }</pre>
<div class="analogie"><p>Un annuaire épais ne se lit pas d’un coup : on tourne les pages, et chaque page dit où commence la suivante.</p></div>
<h2>Les listes qui bougent</h2>
<p>Si des éléments arrivent pendant que tu lis, un décalage par numéro peut sauter ou répéter une ligne. On note alors le <b>dernier élément vu</b>, et on demande « ceux qui viennent après ». C’est plus fiable pour les longues listes.</p>`,
  ateliers: [
    { id: 'page', type: 'sql', titre: 'La deuxième page', consigne: '<p>Les pages font <b>2</b> lignes. Affiche le <b>titre</b> des livres de la <b>deuxième</b> page, rangés par <code>id</code>.</p>', indice: '<code>SELECT titre FROM livres ORDER BY id LIMIT 2 OFFSET 2;</code>', base: 'CREATE TABLE livres (id INTEGER PRIMARY KEY, titre TEXT); INSERT INTO livres VALUES (1,\'Le Phare\'),(2,\'La Colline\'),(3,\'Nuit claire\'),(4,\'Le Jardin\'),(5,\'La Tempête\');', depart: 'SELECT titre FROM livres;', solution: 'SELECT titre FROM livres ORDER BY id LIMIT 2 OFFSET 2;', attendu: { resultat: [['Nuit claire'], ['Le Jardin']] } }
  ],
  pieges: String.raw`<ul><li><b>Oublier l’ordre.</b> Sans tri fixe, deux pages peuvent se chevaucher.</li>
<li><b>Demander toutes les pages d’un coup.</b> Tu retrouves le problème de départ, et peut-être une limite du service.</li></ul>`,
  questions: [
    { id: 'pourquoi', q: 'Pourquoi découper en pages ?', choix: ['Pour ne pas tout envoyer d’un coup', 'Pour cacher des données', 'Pour aller plus lentement'], bonne: 0, explication: 'Chaque demande reste légère.' },
    { id: 'offset', q: 'Avec des pages de 20, quel <code>OFFSET</code> pour la page 3 ?', choix: ['20', '40', '60'], bonne: 1, explication: 'On saute les deux premières pages : 2 × 20.' },
    { id: 'suivante', q: 'Comment ne pas rater d’éléments dans une liste qui change ?', choix: ['Recharger tout', 'Demander les éléments après le dernier vu', 'Lire au hasard'], bonne: 1, explication: 'Un repère fixe vaut mieux qu’un numéro de ligne.' }
  ],
  retenir: ['Une longue liste se lit page par page.', '<code>LIMIT</code> et <code>OFFSET</code>, toujours avec <code>ORDER BY</code>.', 'Pour une liste qui bouge, repars du dernier élément vu.']
});
