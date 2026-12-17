COURS.registre.notion({
  id: 'react', titre: 'React : construire avec des composants', synonymes: ['react', 'composant', 'jsx', 'props', 'état', 'hook'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '10 min', avant: ['evenement', 'page-unique', 'modules'],
  resume: 'Tu sauras lire un composant React et comprendre quand l’écran se redessine.',
  html: String.raw`
<p>Une page est faite de morceaux qui se répètent : des cartes, des boutons, des menus. Les recopier vingt fois est long, et les mettre à jour à la main est risqué. <b>React</b> est une bibliothèque qui permet de les écrire une seule fois.</p>
<h2>Un composant</h2>
<pre>function Carte({ titre, prix }) {
  return &lt;article&gt;&lt;h2&gt;{titre}&lt;/h2&gt;&lt;p&gt;{prix} euros&lt;/p&gt;&lt;/article&gt;;
}

&lt;Carte titre="Lampe" prix={30} /&gt;
&lt;Carte titre="Chaise" prix={45} /&gt;</pre>
<p>Un <b>composant</b> est une fonction qui renvoie un morceau de page. Ce mélange de JavaScript et de balises s’appelle <b>JSX</b>. Les valeurs reçues, <code>titre</code> et <code>prix</code>, sont les <b>props</b>.</p>
<div class="analogie"><p>Un moule à gâteau : tu le fabriques une fois, puis tu changes le parfum à chaque fournée.</p></div>
<h2>Un état qui change</h2>
<pre>function Compteur() {
  const [total, setTotal] = useState(0);
  return &lt;button onClick={() =&gt; setTotal(total + 1)}&gt;Clics : {total}&lt;/button&gt;;
}</pre>
<p><code>useState</code> crée un <b>état</b> : une valeur que le composant garde en mémoire, et la fonction pour la changer. Quand tu appelles <code>setTotal</code>, React <b>redessine</b> le composant. Tu ne cherches plus l’élément à modifier : tu décris l’écran pour un état donné, et React s’occupe du reste.</p>
<p>Les fonctions qui commencent par <code>use</code> s’appellent des <b>hooks</b>.</p>
<h2>Le texte reste du texte</h2>
<p>Une valeur affichée entre accolades est échappée. Si un visiteur écrit une balise, elle s’affiche telle quelle, sans s’exécuter.</p>
<h2>Deux autres hooks</h2>
<p><code>useEffect</code> lance une action <b>après</b> l’affichage, comme démarrer un minuteur. <code>useMemo</code> garde le résultat d’un calcul et ne le refait que si ses valeurs changent. La plupart des composants n’ont besoin ni de l’un ni de l’autre.</p>`,
  ateliers: [
    { id: 'redessiner', type: 'page', titre: 'L’idée de React, sans React', consigne: '<p>Cette page ne contient pas React, mais l’idée tient en quelques lignes : <code>dessiner</code> fabrique l’écran à partir de l’<b>état</b>. Au clic, ajoute 1 à <code>etat.total</code>, puis redessine.</p>', indice: '<code>etat.total = etat.total + 1;</code> puis <code>dessiner();</code>', depart: '<button id="plus">Ajouter</button>\n<p id="ecran"></p>\n\n<script>\nconst etat = { total: 0 };\n\nfunction dessiner() {\n  document.querySelector("#ecran").textContent = "Clics : " + etat.total;\n}\n\ndocument.querySelector("#plus").addEventListener("click", () => {\n  // À compléter\n});\n\ndessiner();\n</script>', solution: '<button id="plus">Ajouter</button>\n<p id="ecran"></p>\n\n<script>\nconst etat = { total: 0 };\n\nfunction dessiner() {\n  document.querySelector("#ecran").textContent = "Clics : " + etat.total;\n}\n\ndocument.querySelector("#plus").addEventListener("click", () => {\n  etat.total = etat.total + 1;\n  dessiner();\n});\n\ndessiner();\n</script>', attendu: { tests: [{ expression: 'document.querySelector("#ecran").textContent', vaut: 'Clics : 0', message: 'Au départ, l’écran doit afficher 0.' }, { expression: '(() => { document.querySelector("#plus").click(); document.querySelector("#plus").click(); return document.querySelector("#ecran").textContent; })()', vaut: 'Clics : 2', message: 'Après deux clics, l’écran devrait afficher 2.' }] }, bravo: 'React fait la même chose : il redessine pour toi chaque fois que l’état change.' }
  ],
  pieges: String.raw`<ul><li><b>Changer l’état directement.</b> <code>total = total + 1</code> ne prévient pas React : rien ne bouge à l’écran. Passe par <code>setTotal</code>.</li>
<li><b>Prendre React pour une page de trois lignes.</b> Il demande une étape de fabrication. Un petit site s’en passe très bien.</li></ul>`,
  questions: [
    { id: 'composant', q: 'Qu’est-ce qu’un composant React ?', choix: ['Un fichier CSS', 'Une fonction qui renvoie un morceau de page', 'Une base de données'], bonne: 1, explication: 'On l’utilise autant de fois qu’on veut, avec des valeurs différentes.' },
    { id: 'etat', q: 'Que se passe-t-il quand l’état change ?', choix: ['React redessine le composant', 'La page entière est rechargée', 'Rien'], bonne: 0, explication: 'L’écran suit toujours l’état.' },
    { id: 'texte', q: 'Une balise écrite par un visiteur et affichée avec <code>{texte}</code> ne s’exécute pas.', vf: true, explication: 'React l’affiche comme du simple texte.' }
  ],
  retenir: ['Un composant est une fonction qui renvoie un morceau de page.', 'Les props arrivent de l’extérieur, l’état change à l’intérieur.', 'On change l’état, React redessine.']
});
