COURS.registre.notion({
  id: 'types-conversions', titre: 'Les types et leurs pièges', synonymes: ['conversion', 'typeof', '== et ===', 'Number'],
  theme: 'programmation', niveau: 'débutant', duree: '8 min', avant: ['variable', 'condition'],
  resume: 'Tu sauras pourquoi <code>"5" + 1</code> donne <code>"51"</code>, et comment éviter ces surprises.',
  html: String.raw`
<p>Chaque valeur a un <b>type</b> : un nombre (<code>5</code>), un texte (<code>"5"</code>), un vrai ou faux (<code>true</code>), une absence (<code>null</code>, <code>undefined</code>). <code>typeof</code> le dit :</p>
<pre>typeof 5        // "number"
typeof "5"      // "string"
typeof true     // "boolean"</pre>
<h2>Quand JavaScript devine</h2>
<p>Si on mélange deux types, JavaScript convertit l’un des deux, parfois de façon surprenante :</p>
<table><tr><th>Écriture</th><th>Résultat</th><th>Pourquoi</th></tr><tr><td><code>"5" + 1</code></td><td><code>"51"</code></td><td>avec un texte, <code>+</code> colle</td></tr><tr><td><code>"5" - 1</code></td><td><code>4</code></td><td><code>-</code> ne sert qu’aux nombres</td></tr><tr><td><code>"5" * "2"</code></td><td><code>10</code></td><td>même chose</td></tr></table>
<p>Ce piège arrive souvent avec un formulaire : ce qu’on y tape est toujours du <b>texte</b>, même un chiffre.</p>
<h2>Convertir soi-même</h2>
<pre>Number("12")      // 12
Number("12 ans")  // NaN : « pas un nombre »
String(12)        // "12"</pre>
<p>Mieux vaut convertir explicitement que laisser JavaScript deviner. <code>NaN</code> signale que la conversion a raté : <code>Number.isNaN(x)</code> permet de le vérifier.</p>
<h2>Comparer : == ou === ?</h2>
<p><code>==</code> convertit avant de comparer : <code>"5" == 5</code> donne <code>true</code>. <code>===</code> compare aussi le type : <code>"5" === 5</code> donne <code>false</code>. Utilise toujours <code>===</code> : il ne réserve aucune surprise.</p>`,
  ateliers: [
    { id: 'total', type: 'javascript', titre: 'Additionner deux saisies', consigne: '<p>Les deux quantités viennent d’un formulaire : ce sont des textes. Corrige <code>total</code> pour qu’elle renvoie leur somme en <b>nombre</b>.</p>', indice: '<code>return Number(a) + Number(b);</code>', depart: 'function total(a, b) {\n  return a + b;\n}\n\nconsole.log(total("2", "3"));', solution: 'function total(a, b) {\n  return Number(a) + Number(b);\n}\n\nconsole.log(total("2", "3"));', attendu: { tests: [{ expression: 'total("2", "3")', vaut: 5, message: '2 + 3 doit donner le nombre 5, pas "23".' }, { expression: 'total("10", "0.5")', vaut: 10.5, message: 'Les nombres à virgule doivent marcher aussi.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Additionner des saisies de formulaire.</b> <code>"2" + "3"</code> donne <code>"23"</code>. Convertis d’abord avec <code>Number</code>.</li>
<li><b>Utiliser <code>==</code>.</b> Il convertit en cachette. <code>===</code> est plus sûr.</li></ul>`,
  questions: [
    { id: 'plus', q: 'Que donne <code>"5" + 1</code> ?', choix: ['6', 'Une erreur', '"51"'], bonne: 2, explication: 'Avec un texte, <code>+</code> colle les deux.' },
    { id: 'egal', q: 'Que donne <code>"5" === 5</code> ?', choix: ['true', 'false', 'NaN'], bonne: 1, explication: 'Le type est différent : texte contre nombre.' },
    { id: 'number', q: 'Que renvoie <code>Number("abc")</code> ?', choix: ['NaN', '0', '"abc"'], bonne: 0, explication: '<code>NaN</code> veut dire « pas un nombre ».' }
  ],
  retenir: ['Chaque valeur a un type : nombre, texte, booléen…', 'Ce qu’on tape dans un formulaire est du texte : convertis-le.', 'Compare avec <code>===</code>.']
});
