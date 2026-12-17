COURS.registre.notion({
  id: 'texte', titre: 'Assembler et nettoyer du texte', synonymes: ['chaîne de caractères', 'string', 'concaténer', 'accent grave', 'normaliser'],
  theme: 'programmation', niveau: 'débutant', duree: '8 min', avant: ['variable'],
  resume: 'Tu sauras glisser une valeur dans une phrase et comparer deux textes écrits différemment.',
  html: String.raw`
<p>En programmation, un texte s’appelle une <b>chaîne de caractères</b>, car ses lettres se suivent comme les maillons d’une chaîne. Il s’écrit entre guillemets.</p>
<h2>Coller des morceaux</h2>
<pre>const prenom = "Léa";
const message = "Bonjour " + prenom + " !";</pre>
<p>Entre deux textes, le signe <code>+</code> ne calcule pas : il <b>colle</b>. On dit aussi <i>concaténer</i>.</p>
<h2>Un texte à trous</h2>
<p>Avec beaucoup de morceaux, les <code>+</code> deviennent illisibles. JavaScript a une autre écriture, entre <b>accents graves</b> :</p>
<pre>const message = &#96;Bonjour $&#123;prenom&#125; !&#96;;</pre>
<p>Chaque <code>$&#123;…&#125;</code> est un trou, rempli par la valeur. Sur un clavier français, l’accent grave s’obtient avec <b>Alt Gr + 7</b>, suivi d’un espace.</p>
<div class="analogie"><p>C’est une lettre type : « Bonjour …, votre colis arrive le … ». Le modèle ne change pas, seuls les trous se remplissent.</p></div>
<h2>Comparer malgré les différences</h2>
<p>Pour un ordinateur, « Électricité », « electricite » et «  ÉLECTRICITÉ » sont trois textes différents. Avant de comparer, on les <b>normalise</b> : on les ramène à la même forme.</p>
<pre>texte.trim()                         // enlève les espaces au bord
     .toLowerCase()                  // tout en minuscules
     .normalize("NFD")               // sépare la lettre et son accent
     .replace(/[&#92;u0300-&#92;u036f]/g, "") // retire les accents</pre>
<p>Tu liras la dernière ligne plus tard, avec les expressions régulières. Retiens l’idée : on simplifie les deux textes, puis on compare.</p>`,
  ateliers: [
    { id: 'message', type: 'javascript', titre: 'Une phrase à trous', consigne: '<p>Complète <code>resumer</code> pour qu’elle renvoie une phrase comme <code>Lampe : 30 euros</code>.</p>', indice: 'Écris <code>return &#96;$&#123;nom&#125; : $&#123;prix&#125; euros&#96;;</code>, ou colle les morceaux avec <code>+</code>.', depart: 'function resumer(nom, prix) {\n  // À compléter\n}\n\nconsole.log(resumer("Lampe", 30));', solution: 'function resumer(nom, prix) {\n  return `${nom} : ${prix} euros`;\n}\n\nconsole.log(resumer("Lampe", 30));', attendu: { tests: [{ expression: 'resumer("Lampe", 30)', vaut: 'Lampe : 30 euros', message: 'Pour « Lampe » et 30, la phrase devrait être « Lampe : 30 euros ».' }, { expression: 'resumer("Chaise", 45)', vaut: 'Chaise : 45 euros', message: 'La phrase doit utiliser les valeurs reçues.' }] } },
    { id: 'comparer', type: 'javascript', titre: 'Le même mot, écrit autrement', consigne: '<p><code>memeMot</code> doit dire si deux textes sont identiques sans tenir compte des majuscules ni des espaces au bord.</p>', indice: 'Simplifie chaque texte : <code>a.trim().toLowerCase() === b.trim().toLowerCase()</code>.', depart: 'const memeMot = (a, b) => a === b;\n\nconsole.log(memeMot(" Table", "table"));', solution: 'const memeMot = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();\n\nconsole.log(memeMot(" Table", "table"));', attendu: { tests: [{ expression: 'memeMot(" Table", "table")', vaut: true, message: '« Table » et « table » devraient être reconnus comme le même mot.' }, { expression: 'memeMot("Table", "Chaise")', vaut: false, message: 'Deux mots différents doivent rester différents.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Mettre <code>$&#123;…&#125;</code> entre guillemets ordinaires.</b> Le trou n’est pas rempli : le texte affiche les signes tels quels.</li>
<li><b>Additionner un texte et un nombre.</b> <code>"2" + 3</code> donne <code>"23"</code>. Transforme d’abord le texte avec <code>Number("2")</code>.</li></ul>`,
  questions: [
    { id: 'plus', q: 'Que donne <code>"2" + "3"</code> ?', choix: ['<code>5</code>', '<code>"23"</code>', 'Une erreur'], bonne: 1, explication: 'Entre deux textes, <code>+</code> colle.' },
    { id: 'trou', q: 'À quoi sert <code>$&#123;prix&#125;</code> dans un texte entre accents graves ?', choix: ['À y mettre la valeur de <code>prix</code>', 'À afficher une monnaie', 'À créer une variable'], bonne: 0, explication: 'C’est un trou, rempli au moment de l’exécution.' },
    { id: 'accent', q: 'Pour un ordinateur, « Café » et « cafe » sont différents.', vf: true, explication: 'La majuscule et l’accent comptent. On normalise avant de comparer.' }
  ],
  retenir: ['<code>+</code> colle des textes ; les accents graves permettent un texte à trous.', 'Normaliser, c’est ramener des textes à la même forme.', 'On normalise les deux textes avant de les comparer.']
});
