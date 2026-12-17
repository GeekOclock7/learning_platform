COURS.registre.notion({
  id: 'mise-en-forme-css', titre: 'Mettre en forme avec CSS', synonymes: ['sélecteur', 'classe css'],
  theme: 'page-web', niveau: 'débutant', duree: '10 min', avant: ['page-html'],
  resume: 'Tu sauras changer les couleurs, les tailles et les espaces d’une page.',
  html: String.raw`
<p>Une règle CSS dit <b>quoi</b> changer et <b>comment</b> :</p>
<pre>button {
  background: green;
  color: white;
}</pre>
<p><code>button</code> est le <b>sélecteur</b> : il désigne tous les boutons. Entre les accolades, chaque ligne règle une <b>propriété</b> : ici, le fond en vert et le texte en blanc.</p>
<div class="analogie"><p>« Les tables, en nappe blanche. Les chaises, avec un coussin rouge. » Tu donnes une consigne par type d’objet, pas une par objet.</p></div>
<h2>Viser certains éléments</h2>
<pre>&lt;p class="alerte"&gt;Attention&lt;/p&gt;

.alerte { color: red; }</pre>
<p>Une <b>classe</b> est une étiquette que tu choisis. En CSS, un point la désigne. Tu peux la mettre sur autant d’éléments que tu veux.</p>
<h2>L’espace autour</h2>
<p>Chaque élément est une boîte. <code>padding</code> est l’espace <b>à l’intérieur</b>, entre le contenu et le bord. <code>margin</code> est l’espace <b>à l’extérieur</b>, entre la boîte et ses voisines. On les compte souvent en <b>pixels</b> (<code>px</code>), de petits points de l’écran.</p>
<h2>Où l’écrire ?</h2>
<p>Le CSS se place dans un fichier à part, ou dans la page entre <code>&lt;style&gt;</code> et <code>&lt;/style&gt;</code>. La notion <a href="#/notion/css-adaptable">S’adapter à l’écran et au thème</a> montre comment le régler pour un téléphone.</p>
<h2>Des classes toutes prêtes</h2>
<p>Un outil comme <b>Tailwind</b> fournit des centaines de petites classes : <code>text-sm</code> pour un texte petit, <code>rounded</code> pour des coins arrondis. On compose l’apparence directement dans le HTML. C’est rapide, mais il faut apprendre leurs noms, et connaître le CSS reste utile pour comprendre ce qu’elles font.</p>`,
  ateliers: [{ id: 'alerte', type: 'page', titre: 'Habiller un message', consigne: '<p>Donne au message de classe <code>alerte</code> un texte <b>rouge</b> (<code>red</code>) et <b>20px</b> d’espace intérieur. L’autre paragraphe ne doit pas changer.</p>',
    indice: 'Ajoute une règle qui commence par un point : <code>.alerte { color: red; padding: 20px; }</code>',
    depart: '<style>\n  p { color: black; }\n</style>\n\n<p class="alerte">Plus que 2 places !</p>\n<p>Le concert commence à 20 h.</p>', solution: '<style>\n  p { color: black; }\n  .alerte { color: red; padding: 20px; }\n</style>\n\n<p class="alerte">Plus que 2 places !</p>\n<p>Le concert commence à 20 h.</p>',
    attendu: { tests: [{ expression: 'getComputedStyle(document.querySelector(".alerte")).color', vaut: 'rgb(255, 0, 0)', message: 'Le message n’est pas encore rouge.' }, { expression: 'getComputedStyle(document.querySelector(".alerte")).paddingTop', vaut: '20px', message: 'L’espace intérieur (padding) n’est pas encore de 20px.' }, { expression: 'getComputedStyle(document.querySelectorAll("p")[1]).color', vaut: 'rgb(0, 0, 0)', message: 'Le deuxième paragraphe doit rester noir.' }] } }],
  pieges: String.raw`<ul><li><b>Oublier le point.</b> <code>alerte { … }</code> cherche une balise nommée « alerte », qui n’existe pas. Aucune erreur ne s’affiche.</li>
<li><b>La couleur seule ne suffit pas.</b> Certaines personnes distinguent mal le rouge et le vert. Ajoute toujours un mot ou un signe.</li></ul>`,
  questions: [
    { id: 'classe', q: 'Comment viser les éléments de classe <code>prix</code> ?', choix: ['<code>prix { }</code>', '<code>.prix { }</code>', '<code>&lt;prix&gt;</code>'], bonne: 1, explication: 'Le point désigne une classe.' },
    { id: 'espace', q: 'Tu veux écarter deux boîtes l’une de l’autre. Tu règles…', choix: ['<code>margin</code>', '<code>padding</code>', '<code>color</code>'], bonne: 0, explication: '<code>margin</code> est l’espace extérieur, <code>padding</code> l’espace intérieur.' },
    { id: 'partage', q: 'Plusieurs éléments peuvent porter la même classe.', vf: true, explication: 'C’est son intérêt : une seule règle les change tous.' }
  ],
  retenir: ['Un sélecteur choisit les éléments, les propriétés règlent leur apparence.', 'Un point désigne une classe.', '<code>padding</code> : dedans ; <code>margin</code> : dehors.']
});
