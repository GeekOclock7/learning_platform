COURS.registre.notion({
  id: 'condition', titre: 'Les conditions', synonymes: ['if', 'else', 'booléen'],
  theme: 'programmation', niveau: 'débutant', duree: '9 min', avant: ['variable'],
  resume: 'Tu sauras faire choisir un programme : si ceci est vrai, fais cela, sinon fais autre chose.',
  html: String.raw`
<p>Un programme doit souvent choisir : afficher une alerte si un prix est bas, refuser un mauvais mot de passe. Il utilise pour cela une <b>condition</b>.</p>
<div class="analogie"><p>« S’il pleut, je prends un parapluie, sinon je prends mes lunettes de soleil. » Tu vérifies une chose, puis tu choisis une action.</p></div>
<pre>const prix = 8;

if (prix &lt; 10) {
  console.log("Bonne affaire");
} else {
  console.log("Trop cher");
}</pre>
<p><code>if</code> veut dire « si » et <code>else</code> « sinon ». Entre parenthèses se trouve la question : le prix est-il plus petit que 10 ? Les accolades <code>{ }</code> entourent ce qu’il faut faire dans chaque cas. Ici, le programme affiche « Bonne affaire ».</p>
<h2>Comparer</h2>
<table><tr><th>Signe</th><th>Question posée</th></tr><tr><td><code>&lt;</code></td><td>plus petit que ?</td></tr><tr><td><code>&gt;</code></td><td>plus grand que ?</td></tr>
<tr><td><code>&lt;=</code> et <code>&gt;=</code></td><td>plus petit ou égal ? plus grand ou égal ?</td></tr><tr><td><code>===</code></td><td>exactement égal ?</td></tr><tr><td><code>!==</code></td><td>différent ?</td></tr></table>
<p>La réponse est toujours <code>true</code> (vrai) ou <code>false</code> (faux). Une valeur de ce type s’appelle un <b>booléen</b>.</p>
<h2>Plusieurs questions</h2>
<ul><li><code>&amp;&amp;</code> veut dire <b>et</b> : les deux doivent être vraies ;</li><li><code>||</code> veut dire <b>ou</b> : une seule suffit.</li></ul>
<pre>if (age &gt;= 18 &amp;&amp; ticket === true) { … }</pre>
<p>« Si l’âge est d’au moins 18 ans <b>et</b> que la personne a un ticket. »</p>`,
  ateliers: [{
    id: 'majeur', type: 'javascript', titre: 'Contrôler une entrée',
    consigne: '<p>Le programme doit ranger <code>"Entrée autorisée"</code> dans <code>message</code> à partir de 18 ans, <b>18 ans compris</b>. Corrige la condition. Garde l’âge à 18 pour vérifier.</p>',
    indice: '<code>&gt;</code> veut dire « strictement plus grand » : 18 n’est pas plus grand que 18. Cherche dans le tableau le signe qui accepte aussi l’égalité.',
    depart: 'const age = 18;\nlet message = "Entrée refusée";\n\nif (age > 18) {\n  message = "Entrée autorisée";\n}\n\nconsole.log(message);',
    solution: 'const age = 18;\nlet message = "Entrée refusée";\n\nif (age >= 18) {\n  message = "Entrée autorisée";\n}\n\nconsole.log(message);',
    attendu: { tests: [{ expression: 'age', vaut: 18, message: 'Garde l’âge à 18 : c’est la condition qu’il faut corriger.' }, { expression: 'message', vaut: 'Entrée autorisée', message: 'Une personne de 18 ans est encore refusée.' }] }, bravo: 'Les valeurs limites sont une source d’erreurs très courante : pense à les tester.'
  }],
  pieges: String.raw`<ul><li><b>Un seul <code>=</code> au lieu de <code>===</code>.</b> Un seul range une valeur, trois comparent.</li>
<li><b>La valeur limite.</b> « Moins de 10 » et « 10 ou moins » ne donnent pas le même résultat quand le prix est exactement 10.</li></ul>`,
  questions: [
    { id: 'limite', q: 'Si <code>prix</code> vaut 10, que répond <code>prix &lt; 10</code> ?', choix: ['<code>true</code>', '<code>false</code>', '<code>10</code>'], bonne: 1, explication: '10 n’est pas plus petit que 10. Pour accepter l’égalité, on écrit <code>&lt;=</code>.' },
    { id: 'else', q: 'Quand le code placé dans <code>else</code> est-il exécuté ?', choix: ['Toujours', 'Quand la condition est vraie', 'Quand la condition est fausse'], bonne: 2, explication: '<code>else</code> veut dire « sinon ».' },
    { id: 'et', q: '<code>age &gt;= 18 &amp;&amp; ticket === true</code> est vrai si…', choix: ['une seule des deux choses est vraie', 'les deux sont vraies', 'aucune n’est vraie'], bonne: 1, explication: '<code>&amp;&amp;</code> veut dire « et ». Avec <code>||</code>, une seule suffirait.' }
  ],
  retenir: ['<code>if</code> : si ; <code>else</code> : sinon.', '<code>=</code> range une valeur, <code>===</code> compare.', 'Teste toujours la valeur limite.']
});
