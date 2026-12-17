COURS.registre.notion({
  id: 'liste', titre: 'Les listes', synonymes: ['tableau javascript', 'array'],
  theme: 'programmation', niveau: 'débutant', duree: '9 min', avant: ['variable', 'fonction'],
  resume: 'Tu sauras garder plusieurs valeurs sous un seul nom et retrouver celle que tu veux.',
  html: String.raw`
<p>Une variable garde une valeur. Pour en garder beaucoup, on utilise une <b>liste</b>, appelée <i>array</i> (tableau) en anglais. Elle s’écrit entre crochets :</p>
<pre>const fruits = ["pomme", "kiwi", "poire"];</pre>
<div class="analogie"><p>Un immeuble : un seul nom, plusieurs étages. Pour trouver quelqu’un, tu donnes l’étage. Et comme dans un immeuble, <b>on commence à 0</b> : le rez-de-chaussée.</p></div>
<pre>fruits[0]        // "pomme"
fruits[2]        // "poire"
fruits.length    // 3</pre>
<p>Le numéro d’une place s’appelle son <b>indice</b>. <code>length</code> donne la longueur de la liste. Après <code>//</code>, c’est un <b>commentaire</b> : une note pour les humains, que l’ordinateur ignore.</p>
<h2>Les actions courantes</h2>
<table><tr><th>On écrit</th><th>Effet</th></tr><tr><td><code>fruits.push("fraise")</code></td><td>ajoute à la fin</td></tr><tr><td><code>fruits.includes("kiwi")</code></td><td>répond <code>true</code> si la valeur s’y trouve</td></tr>
<tr><td><code>prix.filter(p =&gt; p &lt; 10)</code></td><td>donne une nouvelle liste, avec seulement ce qui respecte la condition</td></tr><tr><td><code>prix.map(p =&gt; p * 2)</code></td><td>donne une nouvelle liste, où chaque valeur est transformée</td></tr><tr><td><code>prix.find(p =&gt; p &lt; 10)</code></td><td>donne seulement la première valeur qui convient, ou <code>undefined</code> s’il n’y en a pas</td></tr></table>
<p><code>filter</code> et <code>map</code> reçoivent une petite <a href="#/notion/fonction">fonction</a>, appliquée à chaque élément. <code>p =&gt; p &lt; 10</code> se lit : « pour chaque prix <code>p</code>, est-il plus petit que 10 ? »</p>
<h2>Réduire une liste à une valeur</h2>
<pre>const notes = [8, 7, 9];
const total = notes.reduce((somme, n) =&gt; somme + n, 0);   // 24
const moyenne = total / notes.length;                      // 8</pre>
<p><code>reduce</code> parcourt la liste en gardant un résultat en cours. Ici, <code>somme</code> part de <code>0</code>, puis chaque note s’y ajoute.</p>`,
  ateliers: [
    { id: 'indice', type: 'javascript', titre: 'Prendre le bon élément', consigne: '<p>Affiche <code>mercredi</code> en allant le chercher dans la liste.</p>', indice: 'On compte à partir de 0 : lundi est 0, mardi 1, mercredi 2.',
      depart: 'const jours = ["lundi", "mardi", "mercredi", "jeudi"];\nconsole.log(jours[3]);', solution: 'const jours = ["lundi", "mardi", "mercredi", "jeudi"];\nconsole.log(jours[2]);', attendu: { sortie: 'mercredi' } },
    { id: 'filtrer', type: 'javascript', titre: 'Garder les petits prix', consigne: '<p>Range dans <code>petits</code> seulement les prix <b>inférieurs à 10</b>.</p>', indice: 'La condition est après la flèche : <code>p =&gt; p &lt; 10</code>.',
      depart: 'const prix = [4, 25, 9, 10, 7];\nconst petits = prix.filter(p => true);\nconsole.log(petits);', solution: 'const prix = [4, 25, 9, 10, 7];\nconst petits = prix.filter(p => p < 10);\nconsole.log(petits);', attendu: { tests: [{ expression: 'petits', vaut: [4, 9, 7], message: 'petits devrait contenir 4, 9 et 7.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Le dernier élément.</b> Une liste de 3 éléments va de 0 à 2. <code>fruits[3]</code> donne <code>undefined</code>, « rien ».</li>
<li><b><code>filter</code> ne change pas la liste d’origine.</b> Il en fabrique une nouvelle, qu’il faut ranger quelque part.</li></ul>`,
  questions: [
    { id: 'premier', q: 'Comment obtenir le premier élément de <code>noms</code> ?', choix: ['<code>noms[1]</code>', '<code>noms[0]</code>', '<code>noms.first</code>'], bonne: 1, explication: 'On compte à partir de 0.' },
    { id: 'taille', q: 'Une liste contient 5 éléments. Quel est l’indice du dernier ?', choix: ['4', '5', '6'], bonne: 0, explication: 'Les indices vont de 0 à 4. Le dernier est toujours la longueur moins 1.' },
    { id: 'map', q: 'Que donne <code>[1, 2, 3].map(n =&gt; n * 10)</code> ?', choix: ['<code>[10, 20, 30]</code>', '<code>60</code>', '<code>[1, 2, 3, 10]</code>'], bonne: 0, explication: '<code>map</code> transforme chaque élément et renvoie une nouvelle liste.' }
  ],
  retenir: ['Une liste garde plusieurs valeurs, entre crochets.', 'On compte à partir de 0.', '<code>filter</code> garde, <code>map</code> transforme.']
});
