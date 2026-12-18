COURS.registre.notion({
  id: 'cout-algorithme', titre: 'Pourquoi certains programmes deviennent lents', synonymes: ['complexité', 'coût d’un algorithme', 'boucle imbriquée', 'grand O'],
  theme: 'programmation', niveau: 'avancé', duree: '8 min', avant: ['boucle', 'dichotomie', 'map-set'],
  resume: 'Tu sauras repérer un code qui ralentit beaucoup quand les données grossissent, et le remplacer.',
  html: String.raw`
<p>Un programme rapide sur 10 éléments peut devenir très lent sur 20 000. Ce qui compte n’est pas la vitesse sur un petit essai, mais la façon dont le travail <b>grandit</b> avec les données.</p>
<h2>Trois façons de grandir</h2>
<table><tr><th>Code typique</th><th>Pour 1 000 éléments</th><th>Pour 1 000 000</th></tr><tr><td>chercher dans un <code>Set</code>, lire une case</td><td>1 opération</td><td>1 opération</td></tr><tr><td>une boucle sur la liste</td><td>1 000</td><td>1 000 000</td></tr><tr><td>une boucle dans une boucle</td><td>1 000 000</td><td>1 000 000 000 000</td></tr></table>
<p>Les informaticiens notent cela O(1), O(n) et O(n²). La dichotomie est entre les deux premières : O(log n), environ 20 étapes pour un million.</p>
<h2>Le piège de la boucle cachée</h2>
<pre>for (const vente of ventes) {
  if (dejaVues.includes(vente.id)) continue;   // includes parcourt toute la liste
  dejaVues.push(vente.id);
}</pre>
<p>Une seule boucle visible… mais <code>includes</code> en cache une deuxième. Avec 20 000 ventes, cela fait des centaines de millions de comparaisons. En remplaçant la liste par un <code>Set</code>, chaque recherche est immédiate :</p>
<pre>const dejaVues = new Set();
for (const vente of ventes) {
  if (dejaVues.has(vente.id)) continue;
  dejaVues.add(vente.id);
}</pre>
<div class="analogie"><p>Pour savoir si un invité est déjà arrivé, tu peux relire toute la liste à chaque fois, ou ouvrir directement la page de son nom dans un carnet où chaque nom a sa page. Avec dix invités, peu importe. Avec dix mille, tout change.</p></div>
<p>Le bon réflexe reste de <b>mesurer</b> : on n’optimise que ce qui est vraiment lent.</p>`,
  ateliers: [
    { id: 'doublons', type: 'javascript', titre: 'Retirer les doublons vite', consigne: '<p><code>sansDoublons</code> marche, mais <code>includes</code> cache une deuxième boucle. Réécris-la avec un <code>Set</code>, en gardant l’ordre d’apparition.</p>', indice: '<code>return [...new Set(liste)];</code> garde l’ordre et retire les doublons.', depart: 'function sansDoublons(liste) {\n  const vus = [];\n  for (const x of liste) {\n    if (!vus.includes(x)) vus.push(x);\n  }\n  return vus;\n}\n\nconsole.log(sansDoublons([3, 1, 3, 2, 1]));', solution: 'function sansDoublons(liste) {\n  return [...new Set(liste)];\n}\n\nconsole.log(sansDoublons([3, 1, 3, 2, 1]));', attendu: { tests: [{ expression: 'sansDoublons([3, 1, 3, 2, 1])', vaut: [3, 1, 2], message: 'On garde 3, 1, 2, dans l’ordre d’apparition.' }, { expression: 'sansDoublons.toString().includes("includes")', vaut: false, message: 'N’utilise plus <code>includes</code> : c’est lui qui cache la boucle.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Ne tester qu’avec trois éléments.</b> Une boucle dans une boucle semble rapide jusqu’au jour où les données grossissent.</li>
<li><b>Oublier les boucles cachées.</b> <code>includes</code>, <code>indexOf</code> ou <code>find</code> dans une boucle font une boucle dans une boucle.</li></ul>`,
  questions: [
    { id: 'double', q: 'Une boucle dans une boucle sur 1 000 éléments fait environ…', choix: ['1 000 opérations', '2 000 opérations', '1 000 000 d’opérations'], bonne: 2, explication: '1 000 fois 1 000.' },
    { id: 'set', q: 'Comment vérifier vite si une valeur a déjà été vue ?', choix: ['Avec un <code>Set</code>', 'Avec <code>includes</code> sur une liste', 'En triant à chaque fois'], bonne: 0, explication: 'La recherche dans un Set ne dépend pas de sa taille.' },
    { id: 'mesurer', q: 'Il faut tout optimiser avant même de mesurer.', vf: false, explication: 'On mesure d’abord, puis on corrige ce qui est vraiment lent.' }
  ],
  retenir: ['Ce qui compte, c’est comment le travail grandit avec les données.', 'Une boucle dans une boucle grandit très vite.', 'Un <code>Set</code> ou une <code>Map</code> évitent souvent la boucle cachée.']
});
