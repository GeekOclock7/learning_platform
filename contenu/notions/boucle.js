COURS.registre.notion({
  id: 'boucle', titre: 'Les boucles', synonymes: ['for', 'while', 'répétition'],
  theme: 'programmation', niveau: 'débutant', duree: '9 min', avant: ['liste', 'condition'],
  resume: 'Tu sauras faire répéter une action à l’ordinateur sans la réécrire.',
  html: String.raw`
<p>Afficher mille prix ne demande pas mille lignes de code. Une <b>boucle</b> répète les mêmes instructions.</p>
<pre>const fruits = ["pomme", "kiwi", "poire"];

for (const fruit of fruits) {
  console.log(fruit);
}</pre>
<p>Cela se lit : « pour chaque <code>fruit</code> de la liste <code>fruits</code>, affiche-le ». Le bloc entre accolades est exécuté trois fois, avec une valeur différente à chaque tour.</p>
<div class="analogie"><p>« Pour chaque assiette de la pile : laver, rincer, essuyer. » Tu donnes la consigne une seule fois, quel que soit le nombre d’assiettes.</p></div>
<h2>Calculer un total</h2>
<pre>let total = 0;
for (const prix of [4, 6, 5]) {
  total = total + prix;
}</pre>
<p>La boîte <code>total</code> commence à 0, puis vaut 4, 10 et enfin 15. On la crée <b>avant</b> la boucle, sinon elle repartirait de zéro à chaque tour.</p>
<h2>Tant que…</h2>
<pre>let essais = 3;
while (essais &gt; 0) {
  essais = essais - 1;
}</pre>
<p><code>while</code> veut dire « tant que » : la boucle continue aussi longtemps que la condition est vraie. Tu verras aussi <code>for (let i = 0; i &lt; 10; i++)</code>, qui compte de 0 à 9 : <code>i++</code> ajoute 1 à <code>i</code>.</p>`,
  ateliers: [
    { id: 'total', type: 'javascript', titre: 'Additionner une liste', consigne: '<p>Complète la boucle pour que <code>total</code> contienne la somme de tous les prix.</p>', indice: 'Dans la boucle, ajoute le prix au total : <code>total = total + p;</code>',
      depart: 'const prix = [12, 8, 5];\nlet total = 0;\n\nfor (const p of prix) {\n  // Ajoute p au total\n}\n\nconsole.log(total);', solution: 'const prix = [12, 8, 5];\nlet total = 0;\n\nfor (const p of prix) {\n  total = total + p;\n}\n\nconsole.log(total);', attendu: { tests: [{ expression: 'total', vaut: 25, message: 'Le total devrait être 25.' }] } },
    { id: 'infinie', type: 'javascript', titre: 'Réparer une boucle sans fin', consigne: '<p>Cette boucle ne s’arrête jamais. Exécute-la pour voir : le cours l’arrête au bout de 3 secondes. Répare-la pour afficher <code>3</code>, <code>2</code>, puis <code>1</code>.</p>', indice: 'La valeur de <code>n</code> ne change jamais, donc la condition reste vraie. Ajoute <code>n = n - 1;</code> dans la boucle.',
      depart: 'let n = 3;\nwhile (n > 0) {\n  console.log(n);\n}', solution: 'let n = 3;\nwhile (n > 0) {\n  console.log(n);\n  n = n - 1;\n}', sansFin: true, attendu: { sortie: '3\n2\n1' } }
  ],
  pieges: String.raw`<ul><li><b>La boucle infinie.</b> Si la condition reste toujours vraie, le programme ne s’arrête pas. Vérifie que quelque chose change à chaque tour.</li>
<li><b>Un tour de trop.</b> <code>i &lt; 3</code> fait 3 tours (0, 1, 2). <code>i &lt;= 3</code> en fait 4.</li></ul>`,
  questions: [
    { id: 'tours', q: 'Combien de fois s’exécute <code>for (const x of [5, 5, 5, 5])</code> ?', choix: ['4', '5', '20'], bonne: 0, explication: 'Une fois par élément, et il y en a quatre.' },
    { id: 'avant', q: 'Pourquoi créer <code>total</code> avant la boucle ?', choix: ['Parce que c’est plus joli', 'Sinon il repartirait de zéro à chaque tour', 'Pour que la boucle aille plus vite'], bonne: 1, explication: 'Tout ce qui est dans les accolades est refait à chaque tour.' },
    { id: 'fin', q: 'Quand s’arrête une boucle <code>while</code> ?', choix: ['Après 10 tours', 'Quand sa condition devient fausse', 'Jamais'], bonne: 1, explication: '<i>While</i> veut dire « tant que ».' }
  ],
  retenir: ['Une boucle répète des instructions.', '<code>for … of</code> passe sur chaque élément d’une liste.', 'Vérifie toujours qu’elle finit par s’arrêter.']
});
