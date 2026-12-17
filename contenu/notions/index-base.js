COURS.registre.notion({
  id: 'index-base', titre: 'Les index', synonymes: ['index'],
  theme: 'donnees', niveau: 'intermédiaire', duree: '6 min', avant: ['sql-lire'],
  resume: 'Tu sauras pourquoi une recherche peut être lente, et comment un index l’accélère.',
  html: String.raw`
<p>Pour trouver les clients de Lyon parmi un million, la base doit lire toutes les lignes, une par une. Un <b>index</b> lui évite ce travail.</p>
<div class="analogie"><p>À la fin d’un livre de cuisine, l’index donne « Tomate : pages 12, 47, 90 ». Tu vas directement aux bonnes pages au lieu de feuilleter tout le livre.</p></div>
<pre>CREATE INDEX idx_ville ON clients (ville);</pre>
<p>Cette ligne crée une liste triée des villes, qui mène aux bons clients. La base l’utilise ensuite toute seule : ta requête ne change pas.</p>
<h2>Pourquoi ne pas en mettre partout ?</h2>
<p>Un index prend de la place, et la base doit le mettre à jour à chaque ajout ou modification. On en crée donc pour les colonnes souvent utilisées dans <code>WHERE</code> ou <code>ORDER BY</code>, dans les tables qui ont beaucoup de lignes.</p>`,
  ateliers: [{ id: 'plan', type: 'sql', titre: 'Voir la base choisir l’index', consigne: '<p><code>EXPLAIN QUERY PLAN</code> montre comment la base compte s’y prendre. Exécute d’abord : <code>SCAN</code> veut dire « je lis toute la table ». Ajoute ensuite, <b>en première ligne</b>, la création d’un index nommé <code>idx_ville</code> sur la colonne <code>ville</code>.</p>',
    indice: 'La première ligne doit être : <code>CREATE INDEX idx_ville ON clients (ville);</code>',
    base: "CREATE TABLE clients (nom TEXT, ville TEXT); INSERT INTO clients VALUES ('Léa','Lyon'),('Noé','Nice'),('Zoé','Lyon');",
    depart: "EXPLAIN QUERY PLAN SELECT * FROM clients WHERE ville = 'Lyon';", solution: "CREATE INDEX idx_ville ON clients (ville);\nEXPLAIN QUERY PLAN SELECT * FROM clients WHERE ville = 'Lyon';",
    attendu: { etat: [{ requete: "SELECT COUNT(*) FROM sqlite_master WHERE type = 'index' AND name = 'idx_ville' AND tbl_name = 'clients'", vaut: [[1]], message: 'L’index « idx_ville » n’existe pas encore.' }] }, bravo: 'SEARCH a remplacé SCAN : la base va droit aux bonnes lignes.' }],
  pieges: String.raw`<ul><li><b>Ajouter un index « au cas où ».</b> S’il ne sert pas, il ralentit les écritures pour rien.</li>
<li><b>Accuser l’index trop vite.</b> Sur une petite table, lire toutes les lignes est déjà très rapide.</li></ul>`,
  questions: [
    { id: 'but', q: 'À quoi sert un index ?', choix: ['À retrouver des lignes plus vite', 'À interdire les erreurs', 'À sauvegarder la table'], bonne: 0, explication: 'C’est une liste triée qui mène directement aux bonnes lignes.' },
    { id: 'cout', q: 'Un index n’a que des avantages.', vf: false, explication: 'Il prend de la place et ralentit un peu chaque ajout ou modification.' },
    { id: 'ou', q: 'Sur quelle colonne un index serait-il le plus utile ?', choix: ['Une colonne jamais utilisée dans les recherches', 'Une colonne souvent utilisée dans <code>WHERE</code>', 'N’importe laquelle'], bonne: 1, explication: 'L’index sert quand on cherche ou trie avec cette colonne.' }
  ],
  retenir: ['Un index évite de lire toute la table.', 'La base l’utilise toute seule.', 'On en crée seulement pour les recherches fréquentes.']
});
