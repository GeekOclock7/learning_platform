COURS.registre.chapitre({
  id: 'vue-ensemble', projet: 'pokebot', titre: 'Vue d’ensemble',
  resume: 'Tu sauras nommer les pièces de PokéBot et suivre une carte de l’annonce jusqu’à l’alerte.',
  notions: ['client-serveur', 'port', 'http', 'langages-web', 'json', 'api', 'variable', 'condition', 'fonction'],
  // Ce que montre ce chapitre pour chaque notion, et le passage où le trouver (titre h2, en minuscules et sans accents).
  exemples: {
    'client-serveur': { section: 'les-pieces-du-projet', texte: 'un seul serveur parle au navigateur, à eBay et à Discord.' },
    'langages-web': { section: 'les-pieces-du-projet', texte: 'le front et le serveur se partagent le travail.' },
    port: { section: 'le-serveur-choisit-son-port', texte: 'le site choisit son port avec une seule ligne de code.' },
    variable: { section: 'le-serveur-choisit-son-port', texte: 'une vraie ligne du projet, expliquée morceau par morceau.' },
    http: { section: 'quand-tu-ouvres-ton-stock', texte: 'ce que le navigateur demande pour afficher une liste de cartes.' },
    json: { section: 'quand-tu-ouvres-ton-stock', texte: 'une carte Pokémon décrite en JSON.' },
    api: { section: 'd-ou-viennent-les-informations', texte: 'les annonces et le catalogue viennent d’autres services.' },
    condition: { section: 'decider-si-un-prix-est-interessant', texte: 'une règle décide si un prix est une bonne affaire.' },
    fonction: { section: 'decider-si-un-prix-est-interessant', texte: 'écris toi-même la fonction qui juge une annonce.' }
  },
  html: String.raw`
<h2>Le problème de départ</h2>
<p>Le projet aide à revendre des cartes Pokémon sur le marché français. Les sites de prix existants mélangent souvent les langues, les états et les versions. PokéBot construit donc <b>son propre historique de ventes</b>, pour répondre à trois questions :</p><ul><li>combien vaut une carte ?</li><li>où sont les bonnes affaires ?</li><li>que possèdes-tu, et que te reste-t-il à trouver ?</li></ul>
<h2>Les pièces du projet</h2>
<pre>eBay, Vinted, TCGdex
        │  annonces, ventes, catalogue
        ▼
   Serveur PokéBot  ◄──►  base de données
        │        │
        ▼        ▼
 Navigateur    Discord</pre>
<table><tr><th>Pièce</th><th>Son rôle</th></tr>
<tr><td>Le <a href="#/notion/client-serveur">serveur</a></td><td>Le centre de tout. Il répond au site, va chercher les annonces et envoie les alertes.</td></tr>
<tr><td>Le calcul de la cote</td><td>Une partie du programme qui transforme une liste de ventes en un prix estimé.</td></tr>
<tr><td>La <a href="#/notion/base-de-donnees">base de données</a></td><td>Elle garde les annonces, les ventes et les cotes, même quand le programme s’arrête.</td></tr>
<tr><td>Le <a href="#/notion/langages-web">front</a></td><td>Les pages HTML, CSS et JavaScript affichées dans le navigateur.</td></tr>
<tr><td>Discord</td><td>L’endroit où arrivent les alertes.</td></tr></table>
<p>Le serveur fonctionne avec <a href="#/notion/nodejs">Node.js</a>. Son fichier principal s’appelle <code>server.js</code>. Presque tout est réuni dans un seul programme, car un seul <a href="#/notion/programme">processus</a> consomme moins de mémoire que plusieurs. L’inconvénient : ce fichier est très long.</p>
<h2>Le serveur choisit son port</h2>
<p>Voici une vraie ligne du projet :</p>
<pre>const PORT = process.env.PORT || 3333;</pre>
<ul><li><code>const PORT =</code> crée une <a href="#/notion/variable">variable</a> nommée <code>PORT</code> ;</li>
<li><code>process.env.PORT</code> lit un réglage propre à la machine ;</li>
<li><code>|| 3333</code> veut dire « ou, s’il n’y en a pas, 3333 ».</li></ul>
<p>Sans réglage, le site s’ouvre donc sur <code>http://localhost:3333</code>. Le <a href="#/notion/port">port</a> peut changer d’une machine à l’autre sans toucher au code.</p>
<h2>Quand tu ouvres ton stock</h2>
<p>Le stock est la liste des cartes que tu possèdes pour les revendre. Pour l’afficher, le navigateur envoie cette demande au serveur :</p>
<pre>GET /api/stock</pre>
<p>C’est une demande <a href="#/notion/http">HTTP</a> : <code>GET</code> veut dire « obtenir », et <code>/api/stock</code> indique quoi. Si tout va bien, le serveur répond avec le code <code>200</code> et les cartes au format <a href="#/notion/json">JSON</a>. Voici à quoi ressemble une carte. Les valeurs sont inventées pour le cours :</p>
<pre>{
  "card_name": "Dracaufeu",
  "card_number": "4/102",
  "price": 245,
  "currency": "€"
}</pre>
<p>Les noms des cases sont en anglais, comme souvent en programmation : nom de la carte, numéro, prix et monnaie. Le JavaScript de la page lit ces informations et construit la liste que tu vois. Si tu n’es pas connecté, le serveur refuse et n’envoie aucune carte.</p>
<h2>D’où viennent les informations</h2>
<ul><li><b>eBay</b> propose une <a href="#/notion/api">API</a> officielle. PokéBot l’interroge avec une clé et un nombre limité de demandes par jour ;</li>
<li><b>TCGdex</b> est un catalogue libre de cartes, lui aussi accessible par une API ;</li>
<li><b>Vinted</b> est consulté par ses pages web.</li></ul>
<p>Le projet s’est donné une règle : respecter les protections des sites et étaler les demandes dans la journée, au lieu de tout demander d’un coup.</p>
<h2>Une carte, du début à la fin</h2>
<ol><li>Le serveur demande à eBay les annonces d’une série de cartes.</li><li>Il range celles qu’il trouve dans la base de données.</li>
<li>Plus tard, il vérifie ces annonces. Si l’une a disparu, la carte a probablement été vendue : il enregistre la vente.</li>
<li>Le calcul de cote prend les ventes récentes, écarte les prix anormaux et garde la valeur du milieu, la <a href="#/notion/mediane">médiane</a>.</li>
<li>Une nouvelle annonce Vinted arrive. Son prix est comparé à la cote.</li><li>Si elle correspond à une alerte, un message part sur Discord.</li></ol>
<p>Ces étapes se font toutes seules, sans que personne clique. On les appelle des <a href="#/notion/tache-de-fond">tâches de fond</a>.</p>
<h2>Décider si un prix est intéressant</h2>
<p>PokéBot compare le prix demandé à la cote. Sous 85 % de la cote, l’annonce est signalée comme une bonne affaire. Au-dessus de 115 %, elle est trop chère. Entre les deux, le prix est normal. C’est une <a href="#/notion/condition">condition</a>, que tu vas écrire toi-même.</p>
<h2>Les écrans du site</h2>
<table><tr><th>Section</th><th>On y trouve</th></tr><tr><td>Accueil</td><td>les objectifs, les ventes récentes, l’état général</td></tr><tr><td>Cartes</td><td>l’analyse d’une carte, les cotes, le catalogue, les hausses et les baisses, le calcul du prix d’un lot</td></tr><tr><td>Veille</td><td>les cartes suivies, les ventes détectées, les annonces sous la cote, les cotes à vérifier, les alertes, les retours en stock dans les boutiques</td></tr><tr><td>Mes cartes</td><td>les objectifs de collection, le stock, les outils pour vendre sur Vinted</td></tr><tr><td>Réglages</td><td>la santé des tâches, le serveur, les comptes, Discord</td></tr></table>
<h2>Les fichiers du projet</h2>
<table><tr><th>Fichier ou dossier</th><th>Rôle</th></tr><tr><td><code>server.js</code></td><td>le serveur : adresses du site, tâches de fond, bot</td></tr><tr><td><code>cote.js</code></td><td>le calcul du prix</td></tr><tr><td><code>image-match.js</code></td><td>la comparaison de photos</td></tr><tr><td><code>cardmarket.js</code></td><td>des prix affichés pour comparer</td></tr><tr><td><code>rapports-series.js</code></td><td>le rapport de la semaine, série par série</td></tr><tr><td><code>public/</code></td><td>les pages vues dans le navigateur</td></tr><tr><td><code>deploy/</code></td><td>les scripts pour installer, mettre à jour, sauvegarder et déménager</td></tr><tr><td><code>package.json</code></td><td>la carte d’identité du projet et ses bibliothèques</td></tr></table><p>Les <b>données</b> et les <b>secrets</b> n’en font pas partie. La base, les réglages et les mots de passe restent sur la machine du site. Le code peut donc être public sans rien dévoiler.</p>
<h2>Les règles que le projet s’est données</h2>
<ul><li>Aucun contournement des protections d’un site : pas de faux visiteur, pas d’adresse cachée.</li><li>Une machine ménagée : une seule demande à eBay à la fois, et un travail étalé sur la journée.</li><li>Une seule machine à la fois fait tourner PokéBot.</li><li>Une cote aux règles fixes : ventes réelles, cartes françaises, bon état, médiane.</li></ul><p>Ces règles sont écrites dans le projet. Quand un choix difficile se présente, elles tranchent.</p>`,
  ateliers: [{
    id: 'verdict', type: 'javascript', titre: 'Écrire le verdict d’une annonce',
    consigne: '<p>Cette <a href="#/notion/fonction">fonction</a> est une version simplifiée, écrite pour le cours. Complète-la pour qu’elle renvoie <code>"bonne affaire"</code> quand le prix est inférieur à 85 % de la cote, et <code>"normal"</code> sinon. 85 % de la cote s’écrit <code>cote * 0.85</code> (<code>*</code> est la multiplication).</p>',
    indice: 'Il manque une condition avant le dernier <code>return</code> : <code>if (prix &lt; cote * 0.85) { return "bonne affaire"; }</code>',
    depart: 'function verdict(prix, cote) {\n  // Écris ta condition ici\n  return "normal";\n}\n\nconsole.log(verdict(50, 100));\nconsole.log(verdict(95, 100));',
    solution: 'function verdict(prix, cote) {\n  if (prix < cote * 0.85) {\n    return "bonne affaire";\n  }\n  return "normal";\n}\n\nconsole.log(verdict(50, 100));\nconsole.log(verdict(95, 100));',
    attendu: { tests: [{ expression: 'verdict(50, 100)', vaut: 'bonne affaire', message: 'Une carte cotée 100 et vendue 50 devrait être une bonne affaire.' }, { expression: 'verdict(95, 100)', vaut: 'normal', message: 'Une carte cotée 100 et vendue 95 devrait avoir un prix normal.' }, { expression: 'verdict(85, 100)', vaut: 'normal', message: 'À exactement 85 %, le prix n’est pas inférieur à la limite : il est normal.' }] }
  }],
  questions: [
    { id: 'centre', q: 'Quelle pièce parle à la fois au navigateur, à eBay et à Discord ?', choix: ['Le serveur', 'La base de données', 'Le front'], bonne: 0, explication: 'Tout passe par lui. Le navigateur ne contacte pas eBay directement.' },
    { id: 'cle', q: 'Où doit rester la clé de l’API eBay ?', choix: ['Dans le JavaScript du front', 'Côté serveur', 'Dans la page HTML'], bonne: 1, explication: 'Tout ce qui est dans le front est envoyé au visiteur, qui pourrait la lire.' },
    { id: 'port', q: 'Que vaut <code>PORT</code> si la machine n’a aucun réglage ?', choix: ['0', '3333', 'Rien du tout'], bonne: 1, explication: '<code>|| 3333</code> donne la valeur à utiliser quand le réglage manque.' },
    { id: 'disparue', q: 'Pourquoi PokéBot revient-il voir d’anciennes annonces ?', choix: ['Pour les supprimer du site d’origine', 'Pour repérer celles qui ont disparu, sans doute vendues', 'Pour changer leur prix'], bonne: 1, explication: 'Une annonce disparue est un indice de vente. Ces ventes servent ensuite à calculer la cote.' },
    { id: 'donnees', q: 'Pourquoi le code de PokéBot peut-il être public ?', choix: ['Parce qu’il est très long', 'Parce que personne ne le lit', 'Parce que les données et les secrets n’y sont pas'], bonne: 2, explication: 'Ils restent sur la machine du site.' }
  ]
});
