COURS.registre.notion({
  id: 'sql-lire', titre: 'Lire des données avec SQL', synonymes: ['sql', 'select', 'where'],
  theme: 'donnees', niveau: 'débutant', duree: '10 min', avant: ['base-de-donnees', 'condition'],
  resume: 'Tu sauras demander à une base exactement les informations dont tu as besoin.',
  html: String.raw`
<p><b>SQL</b> est un langage fait pour interroger une base. Une demande s’appelle une <b>requête</b>. Elle se lit presque comme une phrase :</p>
<pre>SELECT titre, pages
FROM livres
WHERE pages &lt; 200;</pre>
<ul><li><code>SELECT</code> : montre ces colonnes ;</li><li><code>FROM</code> : de cette table ;</li><li><code>WHERE</code> : seulement les lignes où cette condition est vraie.</li></ul>
<p>Donc : « montre le titre et le nombre de pages des livres de moins de 200 pages ».</p>
<div class="analogie"><p>Au marché : « Donne-moi <i>le nom et le prix</i> (SELECT) <i>des fruits</i> (FROM) <i>à moins de 3 euros</i> (WHERE). »</p></div>
<h2>Les conditions</h2>
<table><tr><th>On écrit</th><th>On obtient</th></tr>
<tr><td><code>prix &lt;= 10</code></td><td>10 ou moins</td></tr><tr><td><code>auteur = 'Zola'</code></td><td>exactement Zola</td></tr>
<tr><td><code>titre LIKE '%Prince%'</code></td><td>les titres qui contiennent « Prince » ; <code>%</code> remplace n’importe quel texte</td></tr><tr><td><code>date IS NULL</code></td><td>les lignes où la date est vide</td></tr></table>
<p>On combine avec <code>AND</code> (et) et <code>OR</code> (ou). Un texte se met entre <b>apostrophes</b>. En SQL, un seul signe <code>=</code> sert à comparer.</p>
<p><code>SELECT *</code> veut dire « toutes les colonnes ». C’est pratique pour découvrir une table.</p>`,
  ateliers: [
    { id: 'colonnes', type: 'sql', titre: 'Choisir et filtrer', consigne: '<p>Affiche le <b>nom</b> et le <b>prix</b> des jeux qui coûtent <b>20 euros ou moins</b>.</p>',
      indice: 'Commence par <code>SELECT nom, prix FROM jeux</code>, puis ajoute <code>WHERE</code> et ta condition.',
      base: "CREATE TABLE jeux (id INTEGER PRIMARY KEY, nom TEXT, prix REAL, joueurs INTEGER); INSERT INTO jeux VALUES (1,'Échecs',20,2),(2,'Les loups',12.5,18),(3,'Châteaux',35,4),(4,'Dames',9,2);",
      depart: 'SELECT * FROM jeux;', solution: 'SELECT nom, prix FROM jeux WHERE prix <= 20;', attendu: { resultat: [['Échecs', 20], ['Les loups', 12.5], ['Dames', 9]] } },
    { id: 'deux', type: 'sql', titre: 'Deux conditions à la fois', consigne: '<p>Affiche seulement le <b>nom</b> des jeux à <b>2 joueurs</b> qui coûtent <b>moins de 15 euros</b>.</p>',
      indice: 'Relie les deux conditions avec <code>AND</code> : <code>WHERE joueurs = 2 AND …</code>',
      base: "CREATE TABLE jeux (id INTEGER PRIMARY KEY, nom TEXT, prix REAL, joueurs INTEGER); INSERT INTO jeux VALUES (1,'Échecs',20,2),(2,'Les loups',12.5,18),(3,'Châteaux',35,4),(4,'Dames',9,2);",
      depart: 'SELECT nom FROM jeux WHERE joueurs = 2;', solution: 'SELECT nom FROM jeux WHERE joueurs = 2 AND prix < 15;', attendu: { resultat: [['Dames']] } }
  ],
  pieges: String.raw`<ul><li><b>Oublier les apostrophes.</b> <code>auteur = Zola</code> fait chercher une colonne nommée Zola.</li>
<li><b><code>= NULL</code> ne trouve jamais rien.</b> Pour une case vide, on écrit <code>IS NULL</code>.</li></ul>`,
  questions: [
    { id: 'where', q: 'Quel mot sert à choisir les lignes ?', choix: ['<code>SELECT</code>', '<code>FROM</code>', '<code>WHERE</code>'], bonne: 2, explication: '<code>SELECT</code> choisit les colonnes, <code>WHERE</code> choisit les lignes.' },
    { id: 'lire', q: 'Que fait <code>SELECT nom FROM clients WHERE ville = \'Lyon\'</code> ?', choix: ['Affiche le nom des clients de Lyon', 'Déplace les clients à Lyon', 'Affiche toutes les villes'], bonne: 0, explication: 'Une requête <code>SELECT</code> lit seulement : elle ne modifie rien.' },
    { id: 'vide', q: 'Comment trouver les clients sans numéro de téléphone ?', choix: ['<code>WHERE telephone = 0</code>', '<code>WHERE telephone IS NULL</code>', '<code>WHERE telephone = NULL</code>'], bonne: 1, explication: '<code>NULL</code> veut dire « inconnu » : il ne se compare pas avec <code>=</code>.' }
  ],
  retenir: ['<code>SELECT</code> les colonnes, <code>FROM</code> la table, <code>WHERE</code> les lignes.', 'Un texte se met entre apostrophes.', 'Lire ne modifie jamais la base.']
});
