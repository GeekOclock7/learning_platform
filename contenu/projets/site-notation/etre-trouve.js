COURS.registre.chapitre({
  id: 'etre-trouve', projet: 'site-notation', titre: 'Être trouvé et partagé',
  resume: 'Tu sauras ce que le site dit aux moteurs de recherche et aux réseaux sociaux.',
  notions: ['seo', 'mesure-audience', 'donnees-personnelles', 'injection'],
  exemples: {
    'seo': { section: 'parler-aux-moteurs', texte: 'un plan du site, et des pages qui restent à l’écart.' },
    'mesure-audience': { section: 'compter-sans-gener', texte: 'des événements nommés, et une page qui marche sans eux.' },
    'donnees-personnelles': { section: 'compter-les-lectures-d-un-article', texte: 'une empreinte gardée un seul jour, en mémoire.' },
    'injection': { section: 'des-etoiles-dans-les-resultats', texte: 'un signe remplacé pour ne jamais fermer une balise.' }
  },
  html: String.raw`
<h2>Parler aux moteurs</h2>
<ul><li>Le <b>plan du site</b> liste les pages publiques, les tests et les articles publiés ;</li>
<li><code>robots.txt</code> demande d’éviter l’espace de notation, la connexion et la recherche ;</li>
<li>les pages privées portent <code>noindex</code> : elles ne doivent pas apparaître dans les résultats.</li></ul>
<p>Deux adresses peuvent montrer la même comparaison : le jeu 3 face au jeu 7, ou l’inverse. Le site choisit toujours la même, dite <b>canonique</b>, avec le plus petit numéro d’abord. Le moteur ne voit donc qu’une page.</p>
<h2>Des étoiles dans les résultats</h2>
<p>Chaque fiche contient des données structurées : « ceci est un avis, sur ce jeu, avec cette note ». Elles sont écrites en JSON, dans une balise <code>&lt;script&gt;</code>.</p>
<p>Un piège s’y cache. Si un titre contenait <code>&lt;/script&gt;</code>, il fermerait la balise, et la suite serait lue comme du HTML. Le projet remplace donc chaque signe <code>&lt;</code> :</p>
<pre>return JSON.stringify(data).replace(/&lt;/g, "\\u003c");</pre>
<p>Pour JSON, <code>\u003c</code> et <code>&lt;</code> sont le même caractère. Pour le navigateur qui cherche une balise, non.</p>
<h2>Une image par jeu</h2>
<p>Quand tu partages une fiche, l’aperçu montre la jaquette et la note. Cette image est fabriquée par le serveur pour chaque jeu. Les boutons de partage préparent aussi un texte, qui respecte la longueur permise par chaque réseau.</p>
<h2>Compter sans gêner</h2>
<p>Le site compte quelques actions nommées, comme « partage » ou « inscription ». Si l’outil de mesure est absent ou bloqué, il ne se passe rien. Un commentaire du code le résume : « la mesure d’audience ne doit jamais gêner la page ».</p>
<h2>Compter les lectures d’un article</h2>
<p>Chaque article affiche son nombre de lectures. Le serveur ne compte qu’une fois par personne et par jour. Il calcule une empreinte, mélangée à un secret tiré au hasard <b>chaque jour</b>, et la garde seulement en mémoire.</p>
<p>La base reçoit un total, rien d’autre. Le lendemain, il est impossible de relier les visites entre elles.</p>`,
  ateliers: [],
  questions: [
    { id: 'etoiles', q: 'À quoi servent les données structurées ?', choix: ['À décrire la page aux moteurs', 'À décorer la page', 'À protéger la page'], bonne: 0, explication: 'Elles disent qu’il s’agit d’un avis, avec sa note.' },
    { id: 'prive', q: 'Le site garde l’adresse IP de chaque lecteur d’un article.', vf: false, explication: 'Il garde une empreinte en mémoire, un seul jour, et un total en base.' },
    { id: 'script', q: 'Pourquoi remplacer <code>&lt;</code> dans ce JSON ?', choix: ['Pour gagner de la place', 'Pour qu’un titre ne puisse pas fermer la balise', 'Pour le traduire'], bonne: 1, explication: 'C’est une protection contre l’injection.' }
  ]
});
