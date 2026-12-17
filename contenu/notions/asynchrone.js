COURS.registre.notion({
  id: 'asynchrone', titre: 'Attendre sans bloquer', synonymes: ['async', 'await', 'promesse'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '9 min', avant: ['fonction'],
  resume: 'Tu sauras comment un programme attend une réponse lente sans se figer.',
  html: String.raw`
<p>Lire un fichier ou interroger un autre site prend du temps. Si le programme ne faisait qu’attendre, il serait figé. Il peut lancer la demande, faire autre chose, puis reprendre quand la réponse arrive : c’est un travail <b>asynchrone</b>.</p>
<div class="analogie"><p>Un cuisinier met un plat au four. Il ne reste pas planté devant : il prépare la salade, et revient quand la minuterie sonne.</p></div>
<h2>Une promesse</h2>
<p>En JavaScript, une demande lente renvoie tout de suite une <b>promesse</b> : « je n’ai pas encore le résultat, mais tu l’auras ». C’est le ticket qu’on te donne au comptoir en attendant ta commande.</p>
<pre>async function afficherMeteo() {
  const meteo = await demanderMeteo();
  console.log(meteo);
}</pre>
<ul><li><code>await</code> attend que la promesse soit tenue et donne le résultat ;</li><li><code>async</code>, devant la fonction, autorise l’usage de <code>await</code> à l’intérieur.</li></ul>
<p>Dans les exercices de ce site, <code>await</code> marche aussi en dehors d’une fonction, pour aller plus vite.</p>
<p>Pendant cette attente, le reste du programme continue : la page réagit toujours aux clics.</p>
<h2>Et si ça rate ?</h2>
<pre>async function afficherMeteo() {
  try {
    console.log(await demanderMeteo());
  } catch (erreur) {
    console.log("Météo indisponible");
  }
}</pre>
<p><code>try</code> veut dire « essaie », <code>catch</code> « attrape l’erreur ». Le programme peut ainsi réagir au lieu de s’arrêter.</p>`,
  ateliers: [{ id: 'await', type: 'javascript', titre: 'Le mot oublié', consigne: '<p><code>demanderPrix</code> met un peu de temps à répondre. Le programme affiche une promesse au lieu du prix. Ajoute le mot qui manque pour afficher <code>12</code>. Tu n’as pas besoin de comprendre les deux premières lignes : elles imitent une réponse lente.</p>',
    indice: 'Place <code>await</code> juste devant <code>demanderPrix()</code>.',
    depart: '// Imite une réponse lente\nconst demanderPrix = () => new Promise(ok => setTimeout(() => ok(12), 300));\n\nconst prix = demanderPrix();\nconsole.log(prix);', solution: 'const demanderPrix = () => new Promise(ok => setTimeout(() => ok(12), 300));\n\nconst prix = await demanderPrix();\nconsole.log(prix);', attendu: { sortie: '12' } }],
  pieges: String.raw`<ul><li><b>Oublier <code>await</code>.</b> On travaille alors avec la promesse, pas avec la valeur.</li>
<li><b>Un long calcul bloque quand même.</b> <code>await</code> aide à attendre quelque chose d’extérieur. Un calcul de 10 secondes occupe le programme pendant 10 secondes.</li></ul>`,
  questions: [
    { id: 'role', q: 'Que fait <code>await</code> ?', choix: ['Il accélère la réponse', 'Il attend le résultat d’une promesse', 'Il annule la demande'], bonne: 1, explication: 'La réponse n’arrive pas plus vite, mais le reste du programme n’est pas figé.' },
    { id: 'promesse', q: 'Une promesse, c’est…', choix: ['un résultat qui arrivera plus tard', 'une erreur', 'une liste'], bonne: 0, explication: 'Comme le ticket d’une commande en préparation.' },
    { id: 'catch', q: 'À quoi sert <code>catch</code> ?', choix: ['À recommencer sans fin', 'À réagir quand quelque chose échoue', 'À cacher le code'], bonne: 1, explication: 'Sans lui, l’erreur peut arrêter le programme.' }
  ],
  retenir: ['Asynchrone : lancer, continuer, reprendre à la réponse.', '<code>await</code> attend le résultat d’une promesse.', 'Prévois toujours le cas où la réponse n’arrive pas.']
});
