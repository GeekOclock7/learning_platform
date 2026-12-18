COURS.registre.chapitre({
  id: 'interface', projet: 'pokebot', titre: 'L’interface du site',
  resume: 'Tu sauras ce qui se passe entre un clic sur un onglet et l’affichage de ton stock.',
  notions: ['page-html', 'mise-en-forme-css', 'evenement', 'demander-donnees', 'asynchrone', 'modules', 'page-unique', 'css-adaptable', 'cache', 'compression', 'csv'],
  exemples: {
    'page-html': { section: 'une-seule-page', texte: 'tout le site tient dans un seul fichier HTML.' },
    'mise-en-forme-css': { section: 'deux-themes-un-seul-style', texte: 'changer une classe suffit pour passer en thème sombre.' },
    evenement: { section: 'changer-d-onglet', texte: 'le code qui cache un onglet et montre l’autre.' },
    'demander-donnees': { section: 'remplir-l-onglet', texte: 'la vraie demande qui charge « Mon stock ».' },
    asynchrone: { section: 'remplir-l-onglet', texte: 'la page affiche « Chargement… » en attendant le serveur.' },
    'modules': { section: 'des-fichiers-dans-le-bon-ordre', texte: 'un fichier par onglet, et l’ordre qui compte.' },
    'page-unique': { section: 'se-souvenir-de-la-section', texte: 'le site rouvre la dernière section visitée.' },
    'css-adaptable': { section: 'sur-un-telephone', texte: 'une rangée d’onglets qui devient une liste déroulante.' },
    'cache': { section: 'voir-l-ancienne-version', texte: 'une empreinte dans l’adresse pour forcer le bon fichier.' },
    'compression': { section: 'des-fichiers-plus-legers', texte: 'des pages quatre fois plus légères.' },
    'csv': { section: 'les-onglets-de-la-collection', texte: 'le stock s’exporte en un fichier qu’un tableur ouvre.' }
  },
  html: String.raw`
<h2>Une seule page</h2>
<p>PokéBot n’a qu’une page, <code>index.html</code>. Elle contient l’en-tête, les boutons et une grande zone vide. JavaScript remplit cette zone selon ce que tu choisis. On appelle cela une <b>application d’une seule page</b> : rien n’est rechargé quand tu changes d’onglet.</p>
<p>Le JavaScript est découpé en un fichier par onglet : <code>stock.js</code>, <code>goals.js</code>, <code>vinted.js</code>… Un fichier commun, <code>common.js</code>, contient les outils partagés.</p>
<h2>Des fichiers dans le bon ordre</h2>
<pre>&lt;script src="js/common.js?v=45"&gt;&lt;/script&gt;
&lt;script src="js/search.js?v=34"&gt;&lt;/script&gt;
…
&lt;script src="js/nav.js?v=8"&gt;&lt;/script&gt;</pre><p>Ces fichiers partagent tous les mêmes noms. <code>common.js</code> vient en premier, car les autres se servent de ses outils. <code>nav.js</code> vient en dernier, car il complète des fonctions déjà créées.</p><p>Le projet n’utilise aucun framework. Les fichiers sont envoyés tels quels, sans étape de fabrication. En échange, il faut de la rigueur : deux fonctions ne doivent jamais porter le même nom.</p>
<h2>Changer d’onglet</h2>
<pre>function switchTab(id, btn) {
  document.querySelectorAll('.tab-pane').forEach(p =&gt; p.classList.remove('active'));
  document.getElementById('tab-' + id)?.classList.add('active');
  …
}</pre>
<ul><li><code>querySelectorAll('.tab-pane')</code> trouve tous les panneaux, et <code>forEach</code> agit sur chacun : la classe <code>active</code> est retirée partout ;</li><li>la ligne suivante la pose sur le panneau choisi ;</li><li>le CSS montre seulement celui qui porte cette classe.</li></ul>
<p>Les données d’un onglet sont demandées à sa première ouverture, pas au démarrage. C’est le <b>chargement paresseux</b> : on ne travaille que si c’est utile.</p>
<h2>Se souvenir de la section</h2>
<p>La section ouverte est écrite sur la balise <code>body</code>, et le CSS montre seulement ses onglets :</p><pre>document.body.dataset.sec = sec;   // donne &lt;body data-sec="veille"&gt;
localStorage.setItem('pb-section', sec);</pre><p>À la visite suivante, le site rouvre la même section. Le nom interne d’une section ne change jamais, même si le bouton affiche un autre texte : sinon, les préférences déjà gardées seraient perdues.</p>
<h2>Remplir l’onglet</h2>
<pre>async function loadStockTab() {
  const el = document.getElementById('stockContent');
  el.innerHTML = '&lt;div class="no-res"&gt;Chargement…&lt;/div&gt;';
  const d = await fetch('/api/stock', { credentials: 'include' })
    .then(r =&gt; r.json()).catch(() =&gt; ({}));
  if (!d.success) { el.innerHTML = '…Impossible de charger le stock…'; return; }
  …
}</pre>
<ol><li>La page affiche d’abord « Chargement… ».</li><li>Elle demande <code>/api/stock</code>. <code>credentials: 'include'</code> joint le cookie qui prouve que tu es connecté.</li><li><code>catch</code> évite que la page se bloque si le serveur ne répond pas.</li><li>Si la réponse n’annonce pas une réussite, un message l’explique.</li></ol>
<h2>Afficher le texte d’un inconnu</h2>
<p>Les titres d’annonces sont écrits par des vendeurs. Avant de les afficher, le site remplace les signes spéciaux du HTML grâce à une fonction nommée <code>escHtml</code>. Le chapitre <a href="#/projet/pokebot/securite">Comptes et sécurité</a> explique pourquoi.</p>
<h2>Deux thèmes, un seul style</h2>
<p>Les couleurs ont des noms, rangés dans des variables CSS :</p>
<pre>html.light { --bg: #F6F6F7; --t1: #18181B; }
html.dark  { --bg: #0B0B0D; --t1: #E4E4E7; }</pre>
<p>Le reste du style utilise seulement ces noms. Pour changer de thème, le site remplace la classe <code>light</code> par <code>dark</code> : toutes les couleurs suivent. Ton choix est gardé dans le navigateur, dans une petite mémoire nommée <code>localStorage</code>. C’est pour cela que ton téléphone peut avoir un autre thème que ton PC.</p>
<h2>Sur un téléphone</h2>
<p>Un deuxième fichier de style s’applique aux écrans étroits :</p><pre>@media (max-width: 600px) { … }</pre><p>La longue rangée d’onglets y est remplacée par une <b>liste déroulante</b>, fabriquée par JavaScript à partir des mêmes boutons. Ajouter un onglet suffit donc pour les deux affichages.</p><p>Un petit fichier, le <b>manifeste</b>, donne au site un nom et une icône : on peut l’ajouter à l’écran d’accueil du téléphone, comme une application. Il ne marche pas hors ligne, et c’est voulu : un vieux prix serait trompeur.</p>
<h2>Voir l’ancienne version</h2>
<p>Le navigateur garde des copies des fichiers pour aller plus vite : c’est le <a href="#/glossaire/cache">cache</a>. Après une mise à jour, il risquait de montrer l’ancien code. PokéBot ajoute donc à chaque adresse une empreinte du contenu, comme <code>common.js?v=3fa9…</code>. Si le fichier change, son adresse change aussi, et le navigateur doit le télécharger.</p>
<h2>Des fichiers plus légers</h2>
<p>Le serveur envoie les fichiers compressés en gzip, environ quatre fois plus légers, et garde la version compressée en mémoire. La police d’écriture est servie par le site lui-même : le navigateur n’a rien à demander ailleurs.</p>
<h2>Trouver le code d’un onglet</h2>
<p>Chaque onglet a son fichier : <code>stock.js</code> pour le stock, <code>goals.js</code> pour les objectifs, <code>sante.js</code> pour la santé des tâches. Cherche le nom de l’onglet dans <code>index.html</code>, puis ouvre le fichier du même nom. Un commentaire, en haut, rappelle son rôle.</p>
<h2>Les onglets de la collection</h2>
<ul><li><b>Mon stock</b> : une ligne par carte possédée, avec son état, sa quantité, son prix d’achat et son statut (en collection, en vente, vendue). La valeur vient des cotes calculées d’avance. Une carte sans cote est comptée <b>à part</b>, jamais mêlée au total : on ne mélange pas une valeur mesurée et une valeur devinée. Le stock s’exporte en CSV.</li><li><b>Calculateur de lot</b> : tu colles une liste comme « 2x Noctali 10/90 reverse ». Le serveur retrouve chaque carte et sa cote, puis affiche la valeur du lot, une offre conseillée, les frais et la marge. Une fois le lot acheté, il passe dans Mon stock, avec un prix réparti selon la cote de chaque carte.</li><li><b>Outils Vinted</b> : il lit une de tes fiches Vinted pour t’éviter de la retaper, et te rappelle quand relancer une annonce. Il ne fait aucune action sur Vinted.</li><li><b>Sous la cote</b>, dans la Veille : les annonces eBay déjà suivies qui sont nettement sous une cote fiable. Aucune nouvelle demande à eBay : il réutilise ce qui est déjà en base.</li></ul>`,
  ateliers: [{ id: 'theme', type: 'page', titre: 'Un thème sombre en une ligne', consigne: '<p>Au clic, la page doit passer en sombre. Les couleurs sont prêtes : il suffit d’ajouter la classe <code>dark</code> à <code>document.body</code>.</p>', indice: 'La commande est <code>document.body.classList.add("dark");</code>',
    depart: '<style>\n  body { --fond: white; --texte: black; }\n  body.dark { --fond: black; --texte: white; }\n  body { background: var(--fond); color: var(--texte); }\n</style>\n<p>Ma collection</p>\n<button id="theme">Thème sombre</button>\n<script>\ndocument.querySelector("#theme").addEventListener("click", () => {\n  // À compléter\n});\n</script>', solution: '<style>\n  body { --fond: white; --texte: black; }\n  body.dark { --fond: black; --texte: white; }\n  body { background: var(--fond); color: var(--texte); }\n</style>\n<p>Ma collection</p>\n<button id="theme">Thème sombre</button>\n<script>\ndocument.querySelector("#theme").addEventListener("click", () => {\n  document.body.classList.add("dark");\n});\n</script>',
    attendu: { tests: [{ expression: 'getComputedStyle(document.body).backgroundColor', vaut: 'rgb(255, 255, 255)', message: 'Au départ, le fond doit être blanc.' }, { expression: '(() => { document.querySelector("#theme").click(); return getComputedStyle(document.body).backgroundColor; })()', vaut: 'rgb(0, 0, 0)', message: 'Après le clic, le fond devrait être noir.' }] } }],
  questions: [
    { id: 'paresseux', q: 'Pourquoi charger un onglet seulement quand on l’ouvre ?', choix: ['Pour que le site démarre plus vite', 'Pour cacher les données', 'C’est obligatoire'], bonne: 0, explication: 'Inutile de demander des données que tu ne regarderas peut-être pas.' },
    { id: 'empreinte', q: 'À quoi sert <code>?v=…</code> dans <code>common.js?v=3fa9</code> ?', choix: ['À compter les visites', 'À forcer le navigateur à prendre la nouvelle version', 'À protéger le fichier'], bonne: 1, explication: 'Une nouvelle adresse n’est pas dans le cache.' },
    { id: 'appareil', q: 'Le thème choisi sur ton PC s’applique aussi à ton téléphone.', vf: false, explication: 'Il est gardé dans le navigateur de chaque appareil, pas sur le serveur.' },
    { id: 'ordre', q: 'Pourquoi <code>common.js</code> est-il chargé en premier ?', choix: ['Il est le plus court', 'Les autres fichiers utilisent ses outils', 'Par ordre alphabétique'], bonne: 1, explication: 'Sans lui, leurs appels échoueraient.' },
    { id: 'etroit', q: 'Pourquoi le site ne montre-t-il rien hors ligne ?', choix: ['Pour ne pas afficher des prix dépassés', 'Par oubli', 'Parce que c’est interdit'], bonne: 0, explication: 'Un prix ancien présenté comme actuel serait trompeur.' },
    { id: 'stock-total', q: 'Pourquoi une carte sans cote n’entre-t-elle pas dans le total du stock ?', choix: ['Elle ne vaut rien', 'Pour ne pas mêler une valeur mesurée et une valeur devinée', 'Le tableur la refuse'], bonne: 1, explication: 'Elle est comptée à part.' },
    { id: 'outils-vinted', q: 'L’onglet Outils Vinted modifie tes annonces Vinted.', vf: false, explication: 'Il lit seulement la fiche, sans rien faire sur Vinted.' }
  ]
});
