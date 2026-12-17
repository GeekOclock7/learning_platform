COURS.registre.notion({
  id: 'relier-tables', titre: 'Relier plusieurs tables', synonymes: ['join', 'jointure', 'clé étrangère', 'group by', 'contrainte', 'relation'],
  theme: 'donnees', niveau: 'intermédiaire', duree: '10 min', avant: ['sql-trier', 'sql-modifier'],
  resume: 'Tu sauras réunir les informations de deux tables et empêcher des données incohérentes.',
  html: String.raw`
<p>Une boutique note ses commandes. Si chaque ligne répète le nom et l’adresse du client, un déménagement oblige à corriger partout. On range donc les clients dans une table et les commandes dans une autre. Chaque commande garde seulement le <b>numéro</b> du client.</p>
<pre>CREATE TABLE clients (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);
CREATE TABLE commandes (
  id INTEGER PRIMARY KEY,
  client_id INTEGER REFERENCES clients(id),
  montant INTEGER CHECK (montant &gt;= 0)
);</pre>
<p><code>client_id</code> est une <b>clé étrangère</b> : elle contient la clé primaire d’une autre table.</p>
<div class="analogie"><p>Sur une fiche de prêt, la bibliothèque écrit ton numéro de carte. Ton adresse est dans un autre fichier, une seule fois.</p></div>
<h2>Réunir deux tables</h2>
<pre>SELECT clients.nom, commandes.montant
FROM commandes
JOIN clients ON clients.id = commandes.client_id;</pre>
<p><code>JOIN</code> rapproche les lignes, et <code>ON</code> dit comment elles se correspondent. Une commande sans client connu n’apparaît pas.</p>
<h2>Un résultat par groupe</h2>
<p><code>GROUP BY</code> réunit les lignes semblables avant de calculer :</p>
<pre>SELECT clients.nom, SUM(commandes.montant)
FROM commandes JOIN clients ON clients.id = commandes.client_id
GROUP BY clients.id;</pre>
<h2>Refuser les données impossibles</h2>
<p>Une <b>contrainte</b> est une règle que la base fait respecter. <code>CHECK (montant &gt;= 0)</code> refuse un montant négatif. <code>ON DELETE CASCADE</code>, ajouté à une clé étrangère, supprime aussi les lignes liées : effacer un client efface ses commandes.</p>
<p>SQLite ne vérifie les clés étrangères que si on le demande à chaque connexion, avec <code>PRAGMA foreign_keys = ON</code>.</p>`,
  ateliers: [
    { id: 'reunir', type: 'sql', titre: 'Les livres et leurs auteurs', consigne: '<p>Affiche le <b>titre</b> de chaque livre et le <b>nom</b> de son auteur, rangés par titre.</p>', indice: '<code>SELECT livres.titre, auteurs.nom FROM livres JOIN auteurs ON auteurs.id = livres.auteur_id ORDER BY livres.titre;</code>', base: 'CREATE TABLE auteurs (id INTEGER PRIMARY KEY, nom TEXT); CREATE TABLE livres (id INTEGER PRIMARY KEY, titre TEXT, auteur_id INTEGER REFERENCES auteurs(id)); INSERT INTO auteurs VALUES (1,\'Léa\'),(2,\'Noé\'); INSERT INTO livres VALUES (1,\'Le Phare\',2),(2,\'La Colline\',1),(3,\'Nuit claire\',2);', depart: 'SELECT titre FROM livres;', solution: 'SELECT livres.titre, auteurs.nom\nFROM livres\nJOIN auteurs ON auteurs.id = livres.auteur_id\nORDER BY livres.titre;', attendu: { resultat: [['La Colline', 'Léa'], ['Le Phare', 'Noé'], ['Nuit claire', 'Noé']] } },
    { id: 'grouper', type: 'sql', titre: 'Combien de livres chacun ?', consigne: '<p>Affiche le <b>nom</b> de chaque auteur et son <b>nombre de livres</b>, rangés par nom.</p>', indice: '<code>COUNT(*)</code> compte les lignes du groupe, et <code>GROUP BY auteurs.id</code> fait un groupe par auteur.', base: 'CREATE TABLE auteurs (id INTEGER PRIMARY KEY, nom TEXT); CREATE TABLE livres (id INTEGER PRIMARY KEY, titre TEXT, auteur_id INTEGER REFERENCES auteurs(id)); INSERT INTO auteurs VALUES (1,\'Léa\'),(2,\'Noé\'); INSERT INTO livres VALUES (1,\'Le Phare\',2),(2,\'La Colline\',1),(3,\'Nuit claire\',2);', depart: 'SELECT auteurs.nom\nFROM livres JOIN auteurs ON auteurs.id = livres.auteur_id;', solution: 'SELECT auteurs.nom, COUNT(*)\nFROM livres JOIN auteurs ON auteurs.id = livres.auteur_id\nGROUP BY auteurs.id\nORDER BY auteurs.nom;', attendu: { resultat: [['Léa', 1], ['Noé', 2]] } }
  ],
  pieges: String.raw`<ul><li><b>Oublier <code>ON</code>.</b> Chaque ligne est associée à toutes les autres : 100 clients et 100 commandes donnent 10 000 lignes.</li>
<li><b>Utiliser <code>CASCADE</code> sans réfléchir.</b> Une seule suppression peut en entraîner des milliers.</li></ul>`,
  questions: [
    { id: 'pourquoi', q: 'Pourquoi garder les clients dans une table à part ?', choix: ['Pour avoir plus de fichiers', 'Pour corriger une adresse à un seul endroit', 'Parce que SQL l’exige'], bonne: 1, explication: 'Chaque information n’est écrite qu’une fois.' },
    { id: 'join', q: 'Que fait <code>JOIN … ON</code> ?', choix: ['Il rapproche les lignes qui se correspondent', 'Il supprime les doublons', 'Il trie les lignes'], bonne: 0, explication: '<code>ON</code> donne la règle de correspondance.' },
    { id: 'cascade', q: 'Avec <code>ON DELETE CASCADE</code>, que se passe-t-il si tu supprimes un client ?', choix: ['Rien', 'La base s’arrête', 'Ses commandes sont supprimées aussi'], bonne: 2, explication: 'Les lignes liées suivent la ligne principale.' }
  ],
  retenir: ['Une clé étrangère pointe vers une ligne d’une autre table.', '<code>JOIN</code> réunit, <code>GROUP BY</code> calcule par groupe.', 'Une contrainte fait refuser les données impossibles.']
});
