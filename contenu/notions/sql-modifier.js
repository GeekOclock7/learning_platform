COURS.registre.notion({
  id: 'sql-modifier', titre: 'Ajouter, modifier, supprimer', synonymes: ['insert', 'update', 'delete', 'create table'],
  theme: 'donnees', niveau: 'débutant', duree: '11 min', avant: ['sql-lire'],
  resume: 'Tu sauras changer le contenu d’une base, et éviter l’erreur qui efface tout.',
  html: String.raw`
<p>Trois commandes modifient les lignes d’une table :</p>
<pre>INSERT INTO taches (texte, fini) VALUES ('Ranger', 0);
UPDATE taches SET fini = 1 WHERE id = 3;
DELETE FROM taches WHERE id = 3;</pre>
<ul><li><code>INSERT</code> <b>ajoute</b> une ligne. Les valeurs suivent l’ordre des colonnes citées ;</li>
<li><code>UPDATE</code> <b>modifie</b> : ici, la tâche 3 devient finie ;</li><li><code>DELETE</code> <b>supprime</b> : ici, la tâche 3.</li></ul>
<div class="analogie"><p>Un cahier d’élèves : <code>INSERT</code> inscrit un nouvel élève, <code>UPDATE</code> corrige une ligne au crayon, <code>DELETE</code> la gomme.</p></div>
<div class="attention"><p>Sans <code>WHERE</code>, <code>UPDATE</code> et <code>DELETE</code> agissent sur <b>toutes</b> les lignes. <code>DELETE FROM taches;</code> vide la table entière, sans demander confirmation.</p></div>
<h2>Ajouter ou mettre à jour</h2>
<p>Parfois, tu ne sais pas si la ligne existe déjà. SQLite propose <code>INSERT OR REPLACE</code> : il ajoute la ligne, ou remplace celle qui a la même clé primaire. Cette idée s’appelle un <b>upsert</b>, mélange de <i>update</i> et <i>insert</i>. Attention : la ligne est remplacée <b>en entier</b>, pas complétée.</p>
<h2>Le bon réflexe</h2>
<p>Écris d’abord un <code>SELECT</code> avec la même condition. S’il montre exactement les lignes voulues, remplace-le par <code>DELETE</code> :</p>
<pre>SELECT * FROM taches WHERE fini = 1;
DELETE FROM taches WHERE fini = 1;</pre>
<h2>Créer une table</h2>
<pre>CREATE TABLE taches (
  id INTEGER PRIMARY KEY,
  texte TEXT NOT NULL,
  fini INTEGER DEFAULT 0
);</pre>
<p>Chaque colonne a un <b>type</b> : <code>INTEGER</code> pour un nombre entier, <code>REAL</code> pour un nombre à virgule, <code>TEXT</code> pour du texte. <code>NOT NULL</code> la rend obligatoire. <code>DEFAULT 0</code> donne la valeur utilisée si on ne précise rien.</p>`,
  ateliers: [
    { id: 'ajouter', type: 'sql', titre: 'Ajouter puis corriger', consigne: '<p>Ajoute la tâche <code>Arroser</code>, non finie (<code>0</code>). Puis marque la tâche <b>1</b> comme finie (<code>1</code>). Écris les deux commandes, chacune terminée par un point-virgule.</p>',
      indice: '<code>INSERT INTO taches (texte, fini) VALUES (\'Arroser\', 0);</code> puis <code>UPDATE taches SET fini = 1 WHERE id = 1;</code>',
      base: "CREATE TABLE taches (id INTEGER PRIMARY KEY, texte TEXT NOT NULL, fini INTEGER DEFAULT 0); INSERT INTO taches VALUES (1,'Ranger',0),(2,'Cuisiner',0);",
      depart: '', solution: "INSERT INTO taches (texte, fini) VALUES ('Arroser', 0);\nUPDATE taches SET fini = 1 WHERE id = 1;",
      attendu: { etat: [{ requete: "SELECT COUNT(*) FROM taches WHERE texte = 'Arroser' AND fini = 0", vaut: [[1]], message: 'Il manque la tâche « Arroser », non finie.' }, { requete: 'SELECT fini FROM taches WHERE id = 1', vaut: [[1]], message: 'La tâche 1 n’est pas encore finie.' }, { requete: 'SELECT fini FROM taches WHERE id = 2', vaut: [[0]], message: 'La tâche 2 a changé aussi : il manque sans doute un WHERE.' }] } },
    { id: 'supprimer', type: 'sql', titre: 'Supprimer sans tout effacer', consigne: '<p>Cette commande viderait toute la table. Corrige-la pour supprimer seulement les messages de <b>Publicité</b>.</p>',
      indice: 'Ajoute une condition sur la colonne <code>auteur</code> : <code>WHERE auteur = \'Publicité\'</code>.',
      base: "CREATE TABLE messages (id INTEGER PRIMARY KEY, auteur TEXT, texte TEXT); INSERT INTO messages VALUES (1,'Léa','À demain'),(2,'Publicité','Gagnez tout'),(3,'Noé','Merci'),(4,'Publicité','Soldes');",
      depart: 'DELETE FROM messages;', solution: "DELETE FROM messages WHERE auteur = 'Publicité';", attendu: { etat: [{ requete: 'SELECT id FROM messages ORDER BY id', vaut: [[1], [3]], message: 'Il doit rester exactement les messages de Léa et de Noé.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Oublier <code>WHERE</code>.</b> C’est l’erreur la plus connue, et souvent la plus coûteuse.</li>
<li><b>Deux fois la même ligne.</b> Pour l’empêcher, une colonne peut être déclarée <code>UNIQUE</code> : la base refuse alors les doublons.</li></ul>`,
  questions: [
    { id: 'tout', q: 'Que fait <code>UPDATE produits SET prix = 5</code> ?', choix: ['Met un seul produit à 5', 'Met tous les produits à 5', 'Rien, il manque un mot'], bonne: 1, explication: 'La commande est correcte, et c’est le problème : sans <code>WHERE</code>, elle touche toutes les lignes.' },
    { id: 'reflexe', q: 'Avant un <code>DELETE</code>, que faut-il faire ?', choix: ['Un <code>SELECT</code> avec la même condition', 'Un deuxième <code>DELETE</code>', 'Fermer la base'], bonne: 0, explication: 'Tu vois ainsi les lignes qui vont disparaître avant de les supprimer.' },
    { id: 'ajout', q: 'Quelle commande ajoute une ligne ?', choix: ['<code>UPDATE</code>', '<code>INSERT</code>', '<code>SELECT</code>'], bonne: 1, explication: '<i>Insert</i> veut dire « insérer ».' }
  ],
  retenir: ['<code>INSERT</code> ajoute, <code>UPDATE</code> modifie, <code>DELETE</code> supprime.', 'Sans <code>WHERE</code>, toutes les lignes sont touchées.', 'Vérifie avec <code>SELECT</code> avant de supprimer.']
});
