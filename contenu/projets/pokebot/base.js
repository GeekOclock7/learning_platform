COURS.registre.chapitre({
  id: 'base', projet: 'pokebot', titre: 'La base de données',
  resume: 'Tu sauras où PokéBot garde ses ventes, et comment il les retrouve parmi des centaines de milliers de lignes.',
  notions: ['base-de-donnees', 'sql-lire', 'sql-modifier', 'transaction', 'index-base'],
  exemples: {
    'base-de-donnees': { section: 'un-seul-fichier', texte: 'toute la mémoire du site tient dans un fichier SQLite.' },
    'sql-lire': { section: 'lire-les-ventes-recentes', texte: 'la vraie requête qui charge les ventes des 200 derniers jours.' },
    'sql-modifier': { section: 'empecher-les-doublons', texte: 'la table des ventes refuse d’enregistrer deux fois le même lien.' },
    transaction: { section: 'tout-ou-rien', texte: '20 000 prix réécrits sans risque de rester à moitié.' },
    'index-base': { section: 'retrouver-vite', texte: 'un index qui ne contient que les annonces utiles.' }
  },
  html: String.raw`
<h2>Un seul fichier</h2>
<p>PokéBot utilise SQLite. Toute sa mémoire est dans le fichier <code>prices.db</code>, d’environ 200 Mo. Pour un site personnel sur une petite machine, c’est idéal : aucun programme de plus à faire tourner.</p>
<p>Ses tables principales :</p>
<table><tr><th>Table</th><th>Contenu</th></tr><tr><td><code>sold_items</code></td><td>les ventes : prix, date, titre, état</td></tr><tr><td><code>tracked_listings</code></td><td>les annonces suivies, pour savoir si elles se vendent</td></tr><tr><td><code>card_cotes</code></td><td>les cotes déjà calculées, une ligne par carte</td></tr><tr><td><code>stock_items</code></td><td>les cartes à revendre</td></tr></table>
<h2>Lire les ventes récentes</h2>
<p>Voici une requête du projet, raccourcie :</p>
<pre>SELECT card_name, card_number, title, price, sold_date
FROM sold_items
WHERE created_at &gt; datetime('now', '-200 days')
  AND (excluded IS NULL OR excluded = 0)</pre>
<p>Elle demande les ventes enregistrées depuis moins de 200 jours, sauf celles qui ont été écartées à la main. Une vente écartée n’est pas supprimée : la colonne <code>excluded</code> passe à 1. On peut donc changer d’avis.</p>
<h2>Empêcher les doublons</h2>
<p>La même vente peut être trouvée deux fois. La table l’interdit :</p>
<pre>CREATE TABLE IF NOT EXISTS sold_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  card_name TEXT NOT NULL,
  price REAL NOT NULL,
  …
  UNIQUE(link)
)</pre>
<p><code>UNIQUE(link)</code> refuse deux lignes avec le même lien. Pour ajouter une vente, le code utilise <code>INSERT OR IGNORE</code> : si elle est déjà là, rien ne se passe, sans erreur. <code>IF NOT EXISTS</code> crée la table seulement au premier démarrage.</p>
<h2>Tout ou rien</h2>
<p>Chaque nuit, PokéBot recalcule la cote d’environ 20 000 cartes. Il les écrit par groupes, dans des transactions. Si la machine s’arrête au milieu d’un groupe, aucune de ses cartes n’est à moitié modifiée. C’est aussi beaucoup plus rapide : le disque travaille une fois par groupe, au lieu d’une fois par carte.</p>
<h2>Retrouver vite</h2>
<p>La table des annonces a des centaines de milliers de lignes. Trouver la prochaine annonce Vinted à vérifier obligeait à toutes les lire. Un index a réglé le problème :</p>
<pre>CREATE INDEX IF NOT EXISTS idx_tl_vinted_check
  ON tracked_listings (checked_at)
  WHERE source = 'vinted' AND status = 'active'</pre>
<p>Le <code>WHERE</code> en fait un index <b>partiel</b> : il contient seulement les annonces Vinted encore en ligne, donc il reste petit.</p>
<h2>Lire pendant qu’on écrit</h2>
<p>Les tâches de fond écrivent sans arrêt, mais le site doit rester lisible. SQLite a pour cela un mode nommé <b>WAL</b> : les nouveautés vont d’abord dans un fichier voisin, puis sont reversées dans la base. On peut alors lire et écrire en même temps. La contrepartie : copier seulement <code>prices.db</code> donne une copie incomplète. Le chapitre <a href="#/projet/pokebot/sauvegardes">Les sauvegardes</a> montre la bonne méthode.</p>`,
  ateliers: [{ id: 'ventes', type: 'sql', titre: 'Chercher comme PokéBot', consigne: '<p>Affiche le <b>titre</b> et le <b>prix</b> des ventes de <code>Pikachu</code> qui ne sont pas écartées (<code>excluded</code> vaut 0), de la <b>plus récente</b> à la plus ancienne. Les données sont inventées.</p>',
    indice: 'Deux conditions reliées par <code>AND</code>, puis <code>ORDER BY sold_date DESC</code>.',
    base: "CREATE TABLE sold_items (id INTEGER PRIMARY KEY, card_name TEXT, title TEXT, price REAL, sold_date TEXT, excluded INTEGER DEFAULT 0); INSERT INTO sold_items VALUES (1,'Pikachu','Pikachu 25 FR',12,'2026-11-02',0),(2,'Pikachu','Lot de 10 cartes',40,'2026-11-20',1),(3,'Dracaufeu','Dracaufeu 4/102',245,'2026-11-21',0),(4,'Pikachu','Pikachu neuf',14,'2026-12-01',0);",
    depart: "SELECT * FROM sold_items WHERE card_name = 'Pikachu';", solution: "SELECT title, price FROM sold_items\nWHERE card_name = 'Pikachu' AND excluded = 0\nORDER BY sold_date DESC;", attendu: { resultat: [['Pikachu neuf', 14], ['Pikachu 25 FR', 12]] } }],
  questions: [
    { id: 'ecarter', q: 'Pourquoi marquer une vente <code>excluded = 1</code> au lieu de la supprimer ?', choix: ['Pour pouvoir la remettre', 'Pour gagner de la place', 'SQLite ne sait pas supprimer'], bonne: 0, explication: 'La décision reste réversible, et on garde une trace.' },
    { id: 'lien', q: 'Que fait <code>INSERT OR IGNORE</code> si le lien existe déjà ?', choix: ['Il remplace la vente', 'Rien', 'Il arrête le site'], bonne: 1, explication: 'La ligne est ignorée, sans erreur.' },
    { id: 'partiel', q: 'Quel est l’avantage d’un index partiel ?', choix: ['Il est plus petit, car il ne contient que les lignes utiles', 'Il corrige les erreurs', 'Il remplace la table'], bonne: 0, explication: 'Les annonces terminées n’y sont pas : on ne les cherche jamais ici.' }
  ]
});
