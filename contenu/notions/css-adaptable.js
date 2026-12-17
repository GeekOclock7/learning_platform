COURS.registre.notion({
  id: 'css-adaptable', titre: 'S’adapter à l’écran et au thème', synonymes: ['responsive', 'media query', 'variable css', 'thème sombre'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '8 min', avant: ['mise-en-forme-css'],
  resume: 'Tu sauras changer toutes les couleurs d’un coup et adapter une page au téléphone.',
  html: String.raw`
<p>Ta page doit être lisible sur un grand écran comme sur un téléphone, le jour comme la nuit. Le CSS a deux outils pour cela.</p>
<h2>Donner un nom aux couleurs</h2>
<pre>html { --fond: #ffffff; --texte: #18181b; }
html.sombre { --fond: #0b0b0d; --texte: #e4e4e7; }

body { background: var(--fond); color: var(--texte); }</pre>
<p>Un nom qui commence par <code>--</code> est une <b>variable CSS</b>. <code>var(--fond)</code> prend sa valeur. Si la balise <code>html</code> reçoit la classe <code>sombre</code>, les valeurs changent, et toute la page suit. Sans variables, il faudrait corriger chaque couleur, partout.</p>
<p><code>#18181b</code> est une couleur : deux signes pour le rouge, deux pour le vert, deux pour le bleu, de <code>00</code> (rien) à <code>ff</code> (maximum).</p>
<h2>Une règle pour les petits écrans</h2>
<p>Un téléphone fait d’abord semblant d’avoir un grand écran, pour les vieux sites. Dis-lui d’utiliser sa vraie largeur, avec cette ligne au début de la page, entre <code>&lt;head&gt;</code> et <code>&lt;/head&gt;</code> :</p>
<pre>&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</pre>
<p>Tu peux ensuite écrire une règle réservée aux écrans étroits :</p>
<pre>.menu { display: flex; }

@media (max-width: 600px) {
  .menu { display: block; }
}</pre>
<p><code>@media</code> ouvre une <b>media query</b> : les règles entre accolades ne s’appliquent que si l’écran fait au plus 600 pixels de large. <code>display: flex</code> met les éléments côte à côte ; sur un téléphone, ils passent ici l’un sous l’autre.</p>
<div class="analogie"><p>C’est un meuble à rallonge : déplié dans le salon, replié dans un studio. Le meuble est le même.</p></div>
<p>Un site qui s’adapte ainsi est dit <b>responsive</b>.</p>`,
  ateliers: [
    { id: 'sombre', type: 'page', titre: 'Un thème sombre', consigne: '<p>Les couleurs du mode sombre manquent. Dans <code>html.sombre</code>, donne <code>#000000</code> à <code>--fond</code> et <code>#ffffff</code> à <code>--texte</code>. Le bouton fait le reste.</p>', indice: '<code>html.sombre { --fond: #000000; --texte: #ffffff; }</code>', depart: '<style>\nhtml { --fond: #ffffff; --texte: #000000; }\nhtml.sombre { }\nbody { background: var(--fond); color: var(--texte); }\n</style>\n<button id="theme">Changer de thème</button>\n<p>Un texte lisible jour et nuit.</p>\n\n<script>\ndocument.querySelector("#theme").addEventListener("click", () => {\n  document.documentElement.classList.toggle("sombre");\n});\n</script>', solution: '<style>\nhtml { --fond: #ffffff; --texte: #000000; }\nhtml.sombre { --fond: #000000; --texte: #ffffff; }\nbody { background: var(--fond); color: var(--texte); }\n</style>\n<button id="theme">Changer de thème</button>\n<p>Un texte lisible jour et nuit.</p>\n\n<script>\ndocument.querySelector("#theme").addEventListener("click", () => {\n  document.documentElement.classList.toggle("sombre");\n});\n</script>', attendu: { tests: [{ expression: '(() => { document.documentElement.className = "sombre"; return getComputedStyle(document.body).backgroundColor; })()', vaut: 'rgb(0, 0, 0)', message: 'En mode sombre, le fond devrait être noir.' }, { expression: '(() => { document.documentElement.className = "sombre"; return getComputedStyle(document.body).color; })()', vaut: 'rgb(255, 255, 255)', message: 'En mode sombre, le texte devrait être blanc.' }, { expression: '(() => { document.documentElement.className = ""; return getComputedStyle(document.body).backgroundColor; })()', vaut: 'rgb(255, 255, 255)', message: 'En mode clair, le fond doit rester blanc.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Fixer une largeur en pixels.</b> <code>width: 900px</code> déborde d’un téléphone. Préfère <code>max-width: 900px</code>.</li>
<li><b>Oublier la ligne <code>viewport</code>.</b> La règle marche quand tu réduis la fenêtre du PC, mais pas sur un vrai téléphone.</li>
<li><b>Un texte trop pâle.</b> Vérifie que le texte reste lisible dans les deux thèmes.</li></ul>`,
  questions: [
    { id: 'variable', q: 'Quel est l’avantage d’une variable CSS ?', choix: ['Changer une valeur à un seul endroit', 'Accélérer le site', 'Cacher une couleur'], bonne: 0, explication: 'Tous les éléments qui l’utilisent suivent.' },
    { id: 'media', q: 'Que fait <code>@media (max-width: 600px)</code> ?', choix: ['Il réduit l’écran à 600 pixels', 'Il applique des règles seulement aux écrans étroits', 'Il interdit les téléphones'], bonne: 1, explication: 'Au-delà de 600 pixels, ces règles sont ignorées.' },
    { id: 'theme', q: 'Comment un site passe-t-il au thème sombre avec des variables ?', choix: ['En changeant une classe sur la page', 'En chargeant un autre site', 'En inversant l’écran'], bonne: 0, explication: 'La classe donne d’autres valeurs aux mêmes noms.' }
  ],
  retenir: ['Une variable CSS donne un nom à une valeur.', 'Une media query applique des règles selon la largeur.', 'Changer de thème, c’est changer les valeurs, pas les règles.']
});
