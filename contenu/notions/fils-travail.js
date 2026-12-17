COURS.registre.notion({
  id: 'fils-travail', titre: 'Faire un long calcul sans tout figer', synonymes: ['thread', 'fil d’exécution', 'worker', 'parallèle'],
  theme: 'programmation', niveau: 'avancé', duree: '9 min', avant: ['asynchrone', 'nodejs', 'materiel'],
  resume: 'Tu sauras distinguer une attente d’un calcul, et dire quand un deuxième fil est utile.',
  html: String.raw`
<p>JavaScript exécute ton code sur un seul <b>fil</b>, <i>thread</i> en anglais : une instruction à la fois. Pour <b>attendre</b> une réponse, ce n’est pas un problème : il fait autre chose pendant ce temps. Pour un <b>long calcul</b>, si : personne d’autre n’avance.</p>
<div class="analogie"><p>Un cuisinier seul peut lancer une cuisson et préparer une salade en attendant. Mais s’il doit éplucher cent kilos de pommes de terre, plus rien d’autre ne sort de la cuisine. Il faut un deuxième cuisinier.</p></div>
<table><tr><th>Travail</th><th>Exemple</th><th>Solution</th></tr><tr><td>Attendre</td><td>une réponse du réseau, un fichier</td><td><code>await</code></td></tr><tr><td>Calculer longtemps</td><td>comparer des images, traiter une vidéo</td><td>un deuxième fil</td></tr></table>
<h2>Un worker</h2>
<p>Ce deuxième fil s’appelle un <b>worker</b>, « travailleur ». Il a sa propre mémoire et ne voit pas tes variables. Les deux se parlent par <b>messages</b> :</p>
<pre>const worker = new Worker("calcul.js");
worker.postMessage([12, 45, 7]);
worker.onmessage = (e) =&gt; console.log("Résultat :", e.data);</pre>
<p>C’est l’écriture du navigateur. Dans Node.js, elle change un peu : le worker vient du module <code>worker_threads</code>, et on écrit <code>worker.on("message", …)</code>. L’idée est la même.</p>
<p>Le programme principal envoie le travail, continue à répondre, et reçoit le résultat plus tard.</p>
<h2>Les limites à prévoir</h2>
<ul><li>Chaque fil prend de la mémoire : en créer cent ralentit tout ;</li><li>un calcul peut ne jamais finir : on fixe un <b>délai maximal</b>, puis on arrête le worker ;</li><li>si les demandes arrivent trop vite, on les met en file.</li></ul>
<p>Dans ces cours, ton code JavaScript tourne dans un worker. C’est pour cela qu’une boucle sans fin ne bloque pas la page.</p>`,
  ateliers: [
    { id: 'morceaux', type: 'javascript', titre: 'Découper le travail', consigne: '<p>Avant de confier un travail à plusieurs fils, il faut le partager. Complète <code>partager</code> pour couper la liste en deux moitiés.</p>', indice: '<code>liste.slice(0, milieu)</code> donne le début, <code>liste.slice(milieu)</code> donne la fin.', depart: 'function partager(liste) {\n  const milieu = Math.ceil(liste.length / 2);\n  return [liste, []];\n}\n\nconsole.log(partager([1, 2, 3, 4]));', solution: 'function partager(liste) {\n  const milieu = Math.ceil(liste.length / 2);\n  return [liste.slice(0, milieu), liste.slice(milieu)];\n}\n\nconsole.log(partager([1, 2, 3, 4]));', attendu: { tests: [{ expression: 'JSON.stringify(partager([1, 2, 3, 4]))', vaut: '[[1,2],[3,4]]', message: 'La liste 1, 2, 3, 4 devrait donner 1, 2 et 3, 4.' }, { expression: 'JSON.stringify(partager([5, 6, 7]))', vaut: '[[5,6],[7]]', message: 'Avec 3 éléments, la première moitié en a 2.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Croire que <code>await</code> accélère un calcul.</b> Il permet d’attendre un autre, pas de calculer plus vite.</li>
<li><b>Lire un fichier avec une fonction « Sync ».</b> Elle attend sans rien faire d’autre : tout le programme est figé.</li></ul>`,
  questions: [
    { id: 'attente', q: 'Quel travail bloque vraiment un programme JavaScript ?', choix: ['Attendre une réponse avec <code>await</code>', 'Faire un calcul de dix secondes', 'Afficher un message'], bonne: 1, explication: 'Pendant le calcul, le seul fil est occupé.' },
    { id: 'await', q: 'Ajouter <code>await</code> devant un long calcul suffit à ne plus bloquer.', vf: false, explication: 'Le calcul reste sur le même fil. Il faut le confier à un autre.' },
    { id: 'messages', q: 'Comment un worker rend-il son résultat ?', choix: ['En envoyant un message', 'En changeant tes variables', 'En rechargeant la page'], bonne: 0, explication: 'Il a sa propre mémoire : les deux fils s’échangent des messages.' }
  ],
  retenir: ['Un seul fil : une seule chose à la fois.', '<code>await</code> pour attendre, un worker pour calculer.', 'Les deux fils se parlent par messages.']
});
