COURS.registre.notion({
  id: 'page-unique', titre: 'Une seule page, plusieurs écrans', synonymes: ['application d’une seule page', 'SPA', 'framework', 'chargement paresseux', 'localStorage'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '9 min', avant: ['evenement', 'demander-donnees'],
  resume: 'Tu sauras comment un site change d’écran sans recharger la page, et où il garde tes préférences.',
  html: String.raw`
<p>Sur certains sites, chaque clic charge une nouvelle page. Sur d’autres, tout change sur place, comme dans une application. La page est chargée <b>une seule fois</b>, puis JavaScript en remplace des morceaux. On parle d’<b>application d’une seule page</b>, ou SPA.</p>
<div class="analogie"><p>Au théâtre, on ne change pas de salle entre deux scènes. On change le décor.</p></div>
<h2>Montrer un écran, cacher les autres</h2>
<pre>&lt;section class="ecran actif"&gt;Accueil&lt;/section&gt;
&lt;section class="ecran"&gt;Réglages&lt;/section&gt;

&lt;style&gt;
.ecran { display: none; }
.ecran.actif { display: block; }
&lt;/style&gt;</pre>
<p>Tous les écrans existent. Le CSS montre seulement celui qui porte la classe <code>actif</code>. JavaScript déplace cette classe avec <code>classList.remove</code> et <code>classList.add</code>.</p>
<h2>Ne charger que l’utile</h2>
<p>Demander au départ les données de dix écrans serait lent. On attend donc la <b>première ouverture</b> de chacun. C’est le <b>chargement paresseux</b>.</p>
<h2>Se souvenir d’une préférence</h2>
<p>Le navigateur offre à chaque site une petite mémoire, <b>localStorage</b> :</p>
<pre>localStorage.setItem("theme", "sombre");
const theme = localStorage.getItem("theme");</pre>
<p>Elle reste sur <b>cet</b> appareil et dans <b>ce</b> navigateur. Ton téléphone ne connaît donc pas les choix faits sur ton PC.</p>
<h2>Avec ou sans framework</h2>
<p>Un <b>framework</b>, comme React ou Vue, est une grande boîte à outils qui impose une organisation. Elle aide sur les gros projets, mais demande d’apprendre ses règles et souvent une étape de fabrication. Un petit site s’en passe très bien.</p>`,
  ateliers: [
    { id: 'onglets', type: 'page', titre: 'Changer d’écran', consigne: '<p>Le bouton doit cacher l’accueil et montrer les réglages. Complète la fonction.</p>', indice: '<code>accueil.classList.remove("actif");</code> puis <code>reglages.classList.add("actif");</code>', depart: '<style>\n.ecran { display: none; }\n.ecran.actif { display: block; }\n</style>\n<button id="aller">Réglages</button>\n<section id="accueil" class="ecran actif">Accueil</section>\n<section id="reglages" class="ecran">Réglages du site</section>\n\n<script>\nconst accueil = document.querySelector("#accueil");\nconst reglages = document.querySelector("#reglages");\n\ndocument.querySelector("#aller").addEventListener("click", () => {\n  // À compléter\n});\n</script>', solution: '<style>\n.ecran { display: none; }\n.ecran.actif { display: block; }\n</style>\n<button id="aller">Réglages</button>\n<section id="accueil" class="ecran actif">Accueil</section>\n<section id="reglages" class="ecran">Réglages du site</section>\n\n<script>\nconst accueil = document.querySelector("#accueil");\nconst reglages = document.querySelector("#reglages");\n\ndocument.querySelector("#aller").addEventListener("click", () => {\n  accueil.classList.remove("actif");\n  reglages.classList.add("actif");\n});\n</script>', attendu: { tests: [{ expression: '(() => { document.querySelector("#aller").click(); return getComputedStyle(document.querySelector("#reglages")).display; })()', vaut: 'block', message: 'Après le clic, les réglages devraient être visibles.' }, { expression: 'getComputedStyle(document.querySelector("#accueil")).display', vaut: 'none', message: 'Après le clic, l’accueil devrait être caché.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Garder un secret dans <code>localStorage</code>.</b> Tout script de la page peut le lire.</li>
<li><b>Cacher un écran pour l’interdire.</b> Un écran caché est toujours dans la page. Seul le serveur peut vraiment refuser des données.</li></ul>`,
  questions: [
    { id: 'recharge', q: 'Dans une application d’une seule page, que fait un clic sur un onglet ?', choix: ['Il recharge tout le site', 'Il remplace un morceau de la page', 'Il ouvre une fenêtre'], bonne: 1, explication: 'La page reste la même, son contenu change.' },
    { id: 'paresseux', q: 'Qu’est-ce que le chargement paresseux ?', choix: ['Demander les données seulement quand on en a besoin', 'Charger le site lentement', 'Garder toutes les données au départ'], bonne: 0, explication: 'La première ouverture est un peu plus longue, mais le démarrage est rapide.' },
    { id: 'memoire', q: 'Tu choisis le thème sombre sur ton PC, gardé dans <code>localStorage</code>. Et sur ton téléphone ?', choix: ['Il devient sombre aussi', 'Le site refuse de s’ouvrir', 'Rien ne change'], bonne: 2, explication: 'Cette mémoire est propre à chaque navigateur.' }
  ],
  retenir: ['Une seule page, dont JavaScript change des morceaux.', 'On charge un écran quand il s’ouvre.', '<code>localStorage</code> garde les préférences, jamais les secrets.']
});
