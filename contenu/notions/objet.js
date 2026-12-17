COURS.registre.notion({
  id: 'objet', titre: 'Les objets', synonymes: ['objet', 'propriété'],
  theme: 'programmation', niveau: 'débutant', duree: '8 min', avant: ['liste', 'json'],
  resume: 'Tu sauras regrouper les informations d’une même chose, comme le nom et le prix d’un article.',
  html: String.raw`
<p>Un article a un nom, un prix et un stock. Trois variables séparées se mélangeraient vite. Un <b>objet</b> les regroupe :</p>
<pre>const article = {
  nom: "Lampe",
  prix: 30,
  stock: 4
};</pre>
<div class="analogie"><p>C’est une fiche d’identité : une seule fiche, plusieurs cases, et chaque case a un nom.</p></div>
<p>Chaque case s’appelle une <b>propriété</b>. On la lit avec un point :</p>
<pre>article.nom          // "Lampe"
article.prix = 25;   // change le prix</pre>
<p>Tu remarques que cela ressemble à <a href="#/notion/json">JSON</a>. C’est normal : JSON est une façon d’écrire ces objets sous forme de texte, pour les envoyer ou les enregistrer.</p>
<h2>Une liste d’objets</h2>
<p>C’est la forme la plus courante dans une application : une liste de fiches.</p>
<pre>const articles = [
  { nom: "Lampe", prix: 30 },
  { nom: "Vase", prix: 12 }
];

for (const a of articles) {
  console.log(a.nom + " : " + a.prix);
}</pre>
<h2>La case qui manque</h2>
<p>Lire une propriété absente donne <code>undefined</code>. Lire une propriété <i>de rien du tout</i> provoque une erreur. Le signe <code>?.</code> évite cette erreur : <code>client?.adresse</code> donne <code>undefined</code> si <code>client</code> n’existe pas.</p>`,
  ateliers: [{ id: 'moins-cher', type: 'javascript', titre: 'Chercher dans des fiches', consigne: '<p>Range dans <code>noms</code> la liste des <b>noms</b> des articles en stock, c’est-à-dire dont le <code>stock</code> est plus grand que 0.</p>',
    indice: 'Filtre avec <code>a.stock &gt; 0</code>, puis garde le nom avec <code>.map(a =&gt; a.nom)</code>.',
    depart: 'const articles = [\n  { nom: "Lampe", stock: 4 },\n  { nom: "Vase", stock: 0 },\n  { nom: "Tapis", stock: 1 }\n];\n\nconst noms = articles.map(a => a.nom);\nconsole.log(noms);', solution: 'const articles = [\n  { nom: "Lampe", stock: 4 },\n  { nom: "Vase", stock: 0 },\n  { nom: "Tapis", stock: 1 }\n];\n\nconst noms = articles.filter(a => a.stock > 0).map(a => a.nom);\nconsole.log(noms);',
    attendu: { tests: [{ expression: 'noms', vaut: ['Lampe', 'Tapis'], message: 'noms devrait contenir Lampe et Tapis, mais pas Vase.' }] } }],
  pieges: String.raw`<ul><li><b>Une faute dans le nom d’une propriété ne provoque pas d’erreur.</b> <code>article.pirx</code> donne simplement <code>undefined</code>. C’est une cause fréquente de résultats bizarres.</li>
<li><b>Deux points ou égal.</b> Dans un objet, on écrit <code>prix: 30</code>, pas <code>prix = 30</code>.</li></ul>`,
  questions: [
    { id: 'lire', q: 'Comment lire l’âge de <code>const p = { nom: "Zoé", age: 9 }</code> ?', choix: ['<code>p.age</code>', '<code>age.p</code>', '<code>p(age)</code>'], bonne: 0, explication: 'Le nom de l’objet, un point, puis le nom de la propriété.' },
    { id: 'absente', q: 'Que donne <code>p.taille</code> si cette propriété n’existe pas ?', choix: ['Une erreur', '<code>undefined</code>', '<code>0</code>'], bonne: 1, explication: 'JavaScript répond « non défini », sans s’arrêter.' },
    { id: 'choix', q: 'Pour garder 50 clients avec leur nom et leur ville, le plus pratique est…', choix: ['100 variables', 'une liste d’objets', 'un long texte'], bonne: 1, explication: 'Une liste pour le nombre, un objet pour les informations de chacun.' }
  ],
  retenir: ['Un objet regroupe les informations d’une même chose.', 'On lit une case avec un point : <code>article.prix</code>.', 'Une liste d’objets décrit plusieurs choses du même genre.']
});
