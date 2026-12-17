COURS.registre.notion({
  id: 'page-html', titre: 'Écrire une page en HTML', synonymes: ['balise', 'attribut'],
  theme: 'page-web', niveau: 'débutant', duree: '10 min', avant: ['langages-web'],
  resume: 'Tu sauras écrire un titre, un texte, une liste et un lien, et voir ta page s’afficher.',
  html: String.raw`
<p>En <a href="#/notion/langages-web">HTML</a>, on entoure chaque morceau de texte d’une <b>balise</b> qui dit ce qu’il est.</p>
<pre>&lt;h1&gt;Ma recette&lt;/h1&gt;
&lt;p&gt;Une tarte &lt;strong&gt;facile&lt;/strong&gt;.&lt;/p&gt;</pre>
<p>La balise d’ouverture <code>&lt;p&gt;</code> commence le paragraphe, celle de fermeture <code>&lt;/p&gt;</code> le termine. L’ensemble forme un <b>élément</b>.</p>
<div class="analogie"><p>Ce sont des boîtes étiquetées. « Titre », « paragraphe », « liste » : le navigateur lit l’étiquette pour savoir quoi faire du contenu. Une boîte peut en contenir d’autres.</p></div>
<h2>Les balises utiles</h2>
<table><tr><th>Balise</th><th>Rôle</th></tr><tr><td><code>h1</code>, <code>h2</code>, <code>h3</code></td><td>titres, du plus important au moins important</td></tr><tr><td><code>p</code></td><td>paragraphe</td></tr><tr><td><code>ul</code> et <code>li</code></td><td>liste, et chaque élément de la liste</td></tr>
<tr><td><code>a</code></td><td>lien</td></tr><tr><td><code>img</code></td><td>image</td></tr><tr><td><code>button</code></td><td>bouton</td></tr></table>
<h2>Les attributs</h2>
<p>Une balise peut porter des précisions, appelées <b>attributs</b> :</p>
<pre>&lt;a href="https://exemple.fr"&gt;Voir le site&lt;/a&gt;
&lt;img src="tarte.jpg" alt="Une tarte aux pommes"&gt;</pre>
<p><code>href</code> donne la destination du lien et <code>src</code> l’emplacement de l’image. <code>alt</code> décrit l’image pour les personnes qui ne la voient pas. <code>img</code> n’a pas de balise de fermeture, car elle ne contient pas de texte.</p>`,
  ateliers: [{ id: 'recette', type: 'page', titre: 'Ta première page', consigne: '<p>Ajoute sous le titre une liste <code>ul</code> avec <b>trois</b> ingrédients, chacun dans un <code>li</code>. Puis ajoute un lien vers <code>https://exemple.fr</code>.</p>',
    indice: 'Une liste : <code>&lt;ul&gt;&lt;li&gt;Farine&lt;/li&gt;…&lt;/ul&gt;</code>. Un lien : <code>&lt;a href="https://exemple.fr"&gt;Voir&lt;/a&gt;</code>.',
    depart: '<h1>Ma tarte</h1>\n', solution: '<h1>Ma tarte</h1>\n<ul>\n  <li>Farine</li>\n  <li>Beurre</li>\n  <li>Pommes</li>\n</ul>\n<a href="https://exemple.fr">Voir la recette</a>',
    attendu: { tests: [{ expression: '!!document.querySelector("h1")', vaut: true, message: 'Garde le titre h1.' }, { expression: 'document.querySelectorAll("ul > li").length', vaut: 3, message: 'Il faut une liste ul avec exactement trois li.' }, { expression: '[...document.querySelectorAll("a")].some(a => a.getAttribute("href").replace(/\\/$/, "") === "https://exemple.fr" && a.textContent.trim() !== "")', vaut: true, message: 'Il manque le lien vers https://exemple.fr, avec un texte à cliquer.' }] }, bravo: 'Tu viens d’écrire une vraie page web.' }],
  pieges: String.raw`<ul><li><b>Oublier la balise de fermeture.</b> Le navigateur devine la suite, parfois mal : tout le reste de la page peut devenir un titre.</li>
<li><b>Choisir une balise pour sa taille.</b> <code>h1</code> veut dire « titre principal », pas « gros texte ». La taille se règle en CSS.</li></ul>`,
  questions: [
    { id: 'ferme', q: 'Comment se termine un paragraphe ?', choix: ['<code>&lt;p&gt;</code>', '<code>&lt;/p&gt;</code>', '<code>&lt;p/&gt;</code>'], bonne: 1, explication: 'La balise de fermeture a une barre juste après le premier signe.' },
    { id: 'lien', q: 'Dans <code>&lt;a href="…"&gt;</code>, que contient <code>href</code> ?', choix: ['La couleur du lien', 'La destination du lien', 'Le texte du lien'], bonne: 1, explication: 'Le texte à cliquer est entre les deux balises.' },
    { id: 'alt', q: 'À quoi sert <code>alt</code> sur une image ?', choix: ['À la décrire pour ceux qui ne la voient pas', 'À l’agrandir', 'À la protéger'], bonne: 0, explication: 'Il est lu par les lecteurs d’écran, et affiché si l’image ne se charge pas.' }
  ],
  retenir: ['Une balise dit ce qu’est un morceau de page.', 'Presque toutes les balises s’ouvrent et se ferment.', 'Les attributs ajoutent des précisions, comme la destination d’un lien.']
});
