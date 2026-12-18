COURS.registre.chapitre({
  id: 'base', projet: 'pokebot', titre: 'La base de données',
  resume: 'Tu sauras où PokéBot garde ses ventes, et comment il les retrouve parmi des centaines de milliers de lignes.',
  notions: ['base-de-donnees', 'sql-lire', 'sql-modifier', 'transaction', 'index-base', 'evolution-base', 'ecritures-simultanees', 'lire-code', 'gerer-erreurs'],
  exemples: {
    'base-de-donnees': { section: 'un-seul-fichier', texte: 'toute la mémoire du site tient dans un fichier SQLite.' },
    'sql-lire': { section: 'lire-les-ventes-recentes', texte: 'la vraie requête qui charge les ventes des 200 derniers jours.' },
    'sql-modifier': { section: 'empecher-les-doublons', texte: 'la table des ventes refuse d’enregistrer deux fois le même lien.' },
    transaction: { section: 'tout-ou-rien', texte: '20 000 prix réécrits sans risque de rester à moitié.' },
    'index-base': { section: 'retrouver-vite', texte: 'un index qui ne contient que les annonces utiles.' },
    'evolution-base': { section: 'une-table-qui-grandit-avec-le-projet', texte: 'une colonne ajoutée au démarrage, sans perdre une seule vente.' },
    'ecritures-simultanees': { section: 'une-deuxieme-ligne-pour-les-gros-travaux', texte: 'une deuxième connexion pour que le site reste rapide.' },
    'lire-code': { section: 'parler-a-la-base-avec-trois-outils', texte: 'un outil d’une ligne, traduit en une phrase.' },
    'gerer-erreurs': { section: 'chacune-son-tour', texte: 'une transaction annulée dès qu’une étape échoue.' }
  },
  html: String.raw`
<h2>Un seul fichier</h2>
<p>PokéBot utilise SQLite. Toute sa mémoire est dans le fichier <code>prices.db</code>, d’environ 200 Mo. Pour un site personnel sur une petite machine, c’est idéal : aucun programme de plus à faire tourner.</p>
<p>Ses tables principales :</p>
<table><tr><th>Table</th><th>Contenu</th></tr><tr><td><code>sold_items</code></td><td>les ventes : prix, date, titre, état</td></tr><tr><td><code>tracked_listings</code></td><td>les annonces suivies, pour savoir si elles se vendent</td></tr><tr><td><code>card_cotes</code></td><td>les cotes déjà calculées, une ligne par carte</td></tr><tr><td><code>stock_items</code></td><td>les cartes à revendre</td></tr></table>
<h2>Les autres tables</h2>
<table><tr><th>Table</th><th>Contenu</th></tr><tr><td><code>auto_series_sets</code>, <code>auto_series_cards</code></td><td>le catalogue des séries et des cartes</td></tr><tr><td><code>analyses</code></td><td>les recherches lancées à la main</td></tr><tr><td><code>goals</code>, <code>goal_cards</code>, <code>goal_snapshots</code></td><td>les objectifs de collection et leur progression</td></tr><tr><td><code>vinted_watches</code>, <code>vinted_alerts</code></td><td>les alertes et les annonces trouvées</td></tr><tr><td><code>restock_watches</code></td><td>les retours en stock surveillés</td></tr><tr><td><code>set_report_history</code></td><td>les rapports de la semaine</td></tr><tr><td><code>users</code></td><td>les comptes</td></tr></table><p>Une deuxième base, <code>sessions.db</code>, garde seulement les connexions ouvertes.</p>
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
<h2>Une table qui grandit avec le projet</h2>
<p>Le projet a eu besoin de nouvelles colonnes au fil des mois. Il les ajoute au démarrage :</p><pre>db.run('ALTER TABLE sold_items ADD COLUMN variant TEXT', () =&gt; {});</pre><p>Si la colonne existe déjà, la base répond par une erreur. Elle est ignorée exprès par la fonction vide <code>() =&gt; {}</code> : c’est le seul cas attendu ici. Une vieille base se met ainsi à jour toute seule. Chaque ajout porte sa date en commentaire, ce qui raconte l’histoire du projet.</p>
<h2>Parler à la base avec trois outils</h2>
<p>La bibliothèque <code>sqlite3</code> fonctionne avec des fonctions de rappel. Le projet les enveloppe dans des promesses, pour pouvoir écrire <code>await</code> :</p><pre>const dbAll = (sql, p = []) =&gt; new Promise((res, rej) =&gt;
  db.all(sql, p, (e, r) =&gt; e ? rej(e) : res(r)));</pre><p>« S’il y a une erreur, rejette la promesse ; sinon, donne le résultat. »</p><table><tr><th>Outil</th><th>Renvoie</th></tr><tr><td><code>dbAll</code></td><td>toutes les lignes trouvées</td></tr><tr><td><code>dbGet</code></td><td>la première seulement</td></tr><tr><td><code>dbRun</code></td><td>le résultat d’une écriture : numéro créé, lignes touchées</td></tr></table>
<h2>Tout ou rien</h2>
<p>Chaque nuit, PokéBot recalcule la cote d’environ 20 000 cartes. Il les écrit par groupes, dans des transactions. Si la machine s’arrête au milieu d’un groupe, aucune de ses cartes n’est à moitié modifiée. C’est aussi beaucoup plus rapide : le disque travaille une fois par groupe, au lieu d’une fois par carte.</p>
<h2>Chacune son tour</h2>
<p>Deux transactions ne peuvent pas s’ouvrir ensemble sur la même connexion. Une fonction les range donc dans une file : chacune attend la fin de la précédente. Si une étape échoue, la fonction annule tout, puis signale l’erreur :</p><pre>await dbRun('BEGIN');
try { const r = await fn(); await dbRun('COMMIT'); return r; }
catch (e) { await dbRun('ROLLBACK').catch(() =&gt; {}); throw e; }</pre>
<h2>Retrouver vite</h2>
<p>La table des annonces a des centaines de milliers de lignes. Trouver la prochaine annonce Vinted à vérifier obligeait à toutes les lire. Un index a réglé le problème :</p>
<pre>CREATE INDEX IF NOT EXISTS idx_tl_vinted_check
  ON tracked_listings (checked_at)
  WHERE source = 'vinted' AND status = 'active'</pre>
<p>Le <code>WHERE</code> en fait un index <b>partiel</b> : il contient seulement les annonces Vinted encore en ligne, donc il reste petit.</p>
<h2>Lire pendant qu’on écrit</h2>
<p>Les tâches de fond écrivent sans arrêt, mais le site doit rester lisible. SQLite a pour cela un mode nommé <b>WAL</b> : les nouveautés vont d’abord dans un fichier voisin, puis sont reversées dans la base. On peut alors lire et écrire en même temps. La contrepartie : copier seulement <code>prices.db</code> donne une copie incomplète. Le chapitre <a href="#/projet/pokebot/sauvegardes">Les sauvegardes</a> montre la bonne méthode.</p>
<h2>Une deuxième ligne pour les gros travaux</h2>
<p>Une <b>connexion</b> traite une demande à la fois. Quand une tâche parcourait des centaines de milliers d’annonces, les pages du site attendaient derrière, parfois une minute. Ces longues lectures passent maintenant par une <b>deuxième connexion</b>, en lecture seule. Grâce au WAL, elle ne gêne pas la première.</p><p>Quelques réglages complètent l’ensemble :</p><table><tr><th>Réglage</th><th>Effet</th></tr><tr><td><code>busy_timeout = 5000</code></td><td>si la base est occupée, patienter 5 secondes avant d’abandonner</td></tr><tr><td><code>cache_size = -8000</code></td><td>garder environ 8 Mo de données en mémoire</td></tr><tr><td><code>journal_size_limit</code></td><td>empêcher le fichier voisin de trop grossir</td></tr></table>
<h2>Calculer d’avance</h2>
<p>Calculer une cote demande de relire toutes les ventes d’une carte. Le faire pour 20 000 cartes à chaque visite serait trop long. Le serveur le fait donc une fois par jour, 30 minutes après son démarrage puis toutes les 24 heures, et range le résultat dans <code>card_cotes</code>. Le jour, toutes les 30 secondes, il recalcule seulement les cartes qui ont une nouvelle vente.</p><p><code>INSERT OR REPLACE</code> remplace la ligne si la carte existe déjà. Le prix est le même : seul le <b>moment</b> du calcul change.</p>
<h2>Le ménage de la nuit</h2>
<ol><li>Effacer les annonces terminées depuis plus de 30 jours. Jamais les ventes.</li><li>Réécrire la base sans ses trous avec <code>VACUUM</code>, mais seulement si cela libère assez de place, et s’il en reste assez pour la copie.</li><li>Prévenir sur Discord si le disque est presque plein.</li></ol>
<h2>Vérifier sa santé</h2>
<p>Un petit script ouvre une base et lance <code>PRAGMA quick_check</code>. Si la réponse est <code>ok</code>, il affiche le nombre de ventes, d’annonces et la date de la dernière vente. On le lance après une restauration ou un déménagement : une base intacte, mais vide, se voit alors tout de suite.</p>`,
  ateliers: [{ id: 'ventes', type: 'sql', titre: 'Chercher comme PokéBot', consigne: '<p>Affiche le <b>titre</b> et le <b>prix</b> des ventes de <code>Pikachu</code> qui ne sont pas écartées (<code>excluded</code> vaut 0), de la <b>plus récente</b> à la plus ancienne. Les données sont inventées.</p>',
    indice: 'Deux conditions reliées par <code>AND</code>, puis <code>ORDER BY sold_date DESC</code>.',
    base: "CREATE TABLE sold_items (id INTEGER PRIMARY KEY, card_name TEXT, title TEXT, price REAL, sold_date TEXT, excluded INTEGER DEFAULT 0); INSERT INTO sold_items VALUES (1,'Pikachu','Pikachu 25 FR',12,'2026-11-02',0),(2,'Pikachu','Lot de 10 cartes',40,'2026-11-20',1),(3,'Dracaufeu','Dracaufeu 4/102',245,'2026-11-21',0),(4,'Pikachu','Pikachu neuf',14,'2026-12-01',0);",
    depart: "SELECT * FROM sold_items WHERE card_name = 'Pikachu';", solution: "SELECT title, price FROM sold_items\nWHERE card_name = 'Pikachu' AND excluded = 0\nORDER BY sold_date DESC;", attendu: { resultat: [['Pikachu neuf', 14], ['Pikachu 25 FR', 12]] } }],
  questions: [
    { id: 'ecarter', q: 'Pourquoi marquer une vente <code>excluded = 1</code> au lieu de la supprimer ?', choix: ['Pour pouvoir la remettre', 'Pour gagner de la place', 'SQLite ne sait pas supprimer'], bonne: 0, explication: 'La décision reste réversible, et on garde une trace.' },
    { id: 'lien', q: 'Que fait <code>INSERT OR IGNORE</code> si le lien existe déjà ?', choix: ['Il remplace la vente', 'Rien', 'Il arrête le site'], bonne: 1, explication: 'La ligne est ignorée, sans erreur.' },
    { id: 'partiel', q: 'Quel est l’avantage d’un index partiel ?', choix: ['Il est plus petit, car il ne contient que les lignes utiles', 'Il corrige les erreurs', 'Il remplace la table'], bonne: 0, explication: 'Les annonces terminées n’y sont pas : on ne les cherche jamais ici.' },
    { id: 'migration', q: 'Pourquoi PokéBot ignore-t-il l’erreur d’<code>ALTER TABLE</code> ?', choix: ['Parce que les erreurs sont sans importance', 'Parce qu’elle veut dire que la colonne existe déjà', 'Parce qu’elle est trop longue'], bonne: 1, explication: 'C’est le cas normal, à chaque démarrage après le premier.' },
    { id: 'avance', q: 'Que change le calcul fait d’avance ?', choix: ['Le moment du calcul, pas le prix', 'Le prix', 'Le nombre de ventes'], bonne: 0, explication: 'Le site lit un résultat déjà prêt.' }
  ]
});
