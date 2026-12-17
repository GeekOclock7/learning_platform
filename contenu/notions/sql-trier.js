COURS.registre.notion({
  id: 'sql-trier', titre: 'Trier, compter et résumer', synonymes: ['order by', 'count', 'limit', 'avg'],
  theme: 'donnees', niveau: 'débutant', duree: '9 min', avant: ['sql-lire'],
  resume: 'Tu sauras obtenir un classement, un total ou une moyenne sans calculer à la main.',
  html: String.raw`
<h2>Trier</h2>
<pre>SELECT nom, prix FROM jeux
ORDER BY prix DESC
LIMIT 3;</pre>
<ul><li><code>ORDER BY prix</code> range du plus petit au plus grand ;</li><li><code>DESC</code> inverse l’ordre : du plus grand au plus petit ;</li><li><code>LIMIT 3</code> garde les trois premières lignes.</li></ul>
<p>Cette requête donne donc les trois jeux les plus chers.</p>
<h2>Résumer</h2>
<p>Une <b>fonction de calcul</b> transforme beaucoup de lignes en un seul résultat :</p>
<table><tr><th>Fonction</th><th>Résultat</th></tr><tr><td><code>COUNT(*)</code></td><td>le nombre de lignes</td></tr><tr><td><code>SUM(prix)</code></td><td>la somme</td></tr>
<tr><td><code>AVG(prix)</code></td><td>la moyenne</td></tr><tr><td><code>MIN(prix)</code>, <code>MAX(prix)</code></td><td>le plus petit, le plus grand</td></tr></table>
<h2>Résumer par groupe</h2>
<pre>SELECT ville, COUNT(*) FROM clients
GROUP BY ville;</pre>
<div class="analogie"><p>Tu tries des pièces en petits tas, par valeur, puis tu comptes chaque tas. <code>GROUP BY</code> fait les tas, <code>COUNT</code> les compte.</p></div>
<p>Tu obtiens une ligne par ville, avec son nombre de clients.</p>`,
  ateliers: [
    { id: 'classement', type: 'sql', titre: 'Les deux ventes les plus récentes', consigne: '<p>Affiche l’<b>article</b> et la <b>date</b> des <b>2 ventes les plus récentes</b>, la plus récente en premier.</p>',
      indice: 'Écrites ainsi, année d’abord, les dates se trient comme du texte : <code>ORDER BY date DESC</code>, puis <code>LIMIT 2</code>.',
      base: "CREATE TABLE ventes (article TEXT, prix REAL, date TEXT); INSERT INTO ventes VALUES ('Lampe',30,'2026-03-02'),('Chaise',45,'2026-05-20'),('Lampe',28,'2026-04-11'),('Table',120,'2026-01-15');",
      depart: 'SELECT article, date FROM ventes;', solution: 'SELECT article, date FROM ventes ORDER BY date DESC LIMIT 2;', attendu: { resultat: [['Chaise', '2026-05-20'], ['Lampe', '2026-04-11']] } },
    { id: 'groupe', type: 'sql', titre: 'Combien de ventes par article ?', consigne: '<p>Affiche chaque <b>article</b> avec son <b>nombre de ventes</b>, dans l’<b>ordre alphabétique</b> des articles.</p>',
      indice: '<code>SELECT article, COUNT(*) FROM ventes</code>, puis <code>GROUP BY article</code>, puis <code>ORDER BY article</code>.',
      base: "CREATE TABLE ventes (article TEXT, prix REAL, date TEXT); INSERT INTO ventes VALUES ('Lampe',30,'2026-03-02'),('Chaise',45,'2026-05-20'),('Lampe',28,'2026-04-11'),('Table',120,'2026-01-15');",
      depart: 'SELECT article, COUNT(*) FROM ventes;', solution: 'SELECT article, COUNT(*) FROM ventes GROUP BY article ORDER BY article;', attendu: { resultat: [['Chaise', 1], ['Lampe', 2], ['Table', 1]] } }
  ],
  pieges: String.raw`<ul><li><b>Sans <code>ORDER BY</code>, l’ordre n’est pas garanti.</b> S’il te paraît bon aujourd’hui, il peut changer demain.</li>
<li><b>Les dates.</b> Écris-les année, mois, jour (<code>2026-05-20</code>). Avec <code>20/05/2026</code>, le tri en texte serait faux.</li></ul>`,
  questions: [
    { id: 'desc', q: 'Que fait <code>ORDER BY score DESC LIMIT 1</code> ?', choix: ['Donne le plus petit score', 'Donne le meilleur score', 'Compte les scores'], bonne: 1, explication: 'Du plus grand au plus petit, puis on garde une seule ligne.' },
    { id: 'count', q: 'Que renvoie <code>SELECT COUNT(*) FROM clients</code> ?', choix: ['La liste des clients', 'Le nombre de clients', 'Le premier client'], bonne: 1, explication: '<code>COUNT</code> compte les lignes et renvoie un seul nombre.' },
    { id: 'ordre', q: 'Une table renvoie toujours ses lignes dans l’ordre où on les a ajoutées.', vf: false, explication: 'Rien ne le garantit. Si l’ordre compte, demande-le avec <code>ORDER BY</code>.' }
  ],
  retenir: ['<code>ORDER BY</code> trie, <code>DESC</code> inverse, <code>LIMIT</code> coupe.', '<code>COUNT</code>, <code>SUM</code> et <code>AVG</code> résument plusieurs lignes.', '<code>GROUP BY</code> donne un résumé par catégorie.']
});
