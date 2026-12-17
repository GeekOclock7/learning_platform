COURS.registre.notion({
  id: 'evolution-base', titre: 'Faire évoluer une base', synonymes: ['migration de base', 'alter table', 'schéma de base', 'ajouter une colonne'],
  theme: 'donnees', niveau: 'intermédiaire', duree: '8 min', avant: ['sql-modifier'],
  resume: 'Tu sauras ajouter une colonne à une table pleine sans perdre ses données.',
  html: String.raw`
<p>Ton programme grandit. Il te faut une information de plus, mais la table contient déjà dix mille lignes. Pas question de la recréer : on la <b>modifie</b>.</p>
<pre>ALTER TABLE clients ADD COLUMN telephone TEXT;
ALTER TABLE clients ADD COLUMN actif INTEGER DEFAULT 1;</pre>
<ul><li><code>ALTER TABLE</code> : « modifie la table » ;</li><li><code>ADD COLUMN</code> : « ajoute une colonne », avec son type ;</li><li><code>DEFAULT 1</code> : la valeur donnée aux lignes qui existent déjà. Sans elle, la case contient <code>NULL</code>, « rien ».</li></ul>
<div class="analogie"><p>Tu ajoutes une colonne à un carnet d’adresses déjà rempli. Les pages restent, il y a juste une case vide à côté de chaque nom.</p></div>
<h2>Une migration</h2>
<p>La description des tables et des colonnes s’appelle le <b>schéma</b>. Le faire passer d’une version à la suivante est une <b>migration</b>. Un programme peut la faire seul, au démarrage :</p>
<ol><li>il regarde si la colonne existe ;</li><li>si elle manque, il l’ajoute ;</li><li>sinon, il continue.</li></ol>
<p>Une vieille base se met ainsi à jour toute seule, quelle que soit sa version.</p>
<h2>Avancer sans casser</h2>
<p><b>Ajouter</b> est sans danger. <b>Supprimer</b> ou <b>renommer</b> ne l’est pas : un ancien programme cherchera encore l’ancien nom. On ajoute donc d’abord, on adapte le programme, et on retire l’ancien plus tard.</p>`,
  ateliers: [
    { id: 'colonne', type: 'sql', titre: 'Une colonne de plus', consigne: '<p>Ajoute à <code>livres</code> une colonne <code>lu</code>, de type <code>INTEGER</code>, qui vaut <code>0</code> par défaut. Marque ensuite le livre <b>2</b> comme lu (<code>1</code>).</p>', indice: '<code>ALTER TABLE livres ADD COLUMN lu INTEGER DEFAULT 0;</code> puis <code>UPDATE livres SET lu = 1 WHERE id = 2;</code>', base: 'CREATE TABLE livres (id INTEGER PRIMARY KEY, titre TEXT); INSERT INTO livres VALUES (1,\'Le Jardin\'),(2,\'La Tempête\'),(3,\'Le Phare\');', depart: '', solution: 'ALTER TABLE livres ADD COLUMN lu INTEGER DEFAULT 0;\nUPDATE livres SET lu = 1 WHERE id = 2;', attendu: { etat: [{ requete: 'SELECT titre FROM livres ORDER BY id', vaut: [['Le Jardin'], ['La Tempête'], ['Le Phare']], message: 'Les trois livres doivent toujours être là.' }, { requete: 'SELECT lu FROM livres ORDER BY id', vaut: [[0], [1], [0]], message: 'La colonne « lu » devrait valoir 0, 1, 0.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Faire une migration sans sauvegarde.</b> Une commande fausse sur une vraie base ne s’annule pas toujours.</li>
<li><b>Ajouter deux fois la même colonne.</b> La base refuse, avec l’erreur <i>duplicate column name</i>. Vérifie d’abord qu’elle manque.</li></ul>`,
  questions: [
    { id: 'perte', q: 'Que deviennent les lignes existantes quand on ajoute une colonne ?', choix: ['Elles sont effacées', 'Elles restent, avec une case en plus', 'Elles sont triées'], bonne: 1, explication: 'La case contient la valeur par défaut, ou <code>NULL</code>.' },
    { id: 'defaut', q: 'À quoi sert <code>DEFAULT 1</code> ?', choix: ['À remplir la case quand on ne précise rien', 'À limiter la table à une ligne', 'À trier'], bonne: 0, explication: 'Les lignes existantes reçoivent aussi cette valeur.' },
    { id: 'ordre', q: 'Supprimer une colonne est plus risqué que d’en ajouter une.', vf: true, explication: 'Ses données disparaissent, et un programme peut encore la chercher.' }
  ],
  retenir: ['<code>ALTER TABLE … ADD COLUMN</code> ajoute une colonne sans perte.', 'Une migration fait passer une base d’une version à la suivante.', 'Sauvegarde d’abord, ajoute ensuite, supprime en dernier.']
});
