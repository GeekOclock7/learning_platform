COURS.registre.notion({
  id: 'json', titre: 'Le format JSON', synonymes: ['json'],
  theme: 'web', niveau: 'débutant', duree: '8 min', avant: ['langages-web'],
  resume: 'Tu sauras lire des informations écrites en JSON et corriger une erreur de ponctuation.',
  html: String.raw`
<p>Les programmes s’échangent sans cesse des informations. Il leur faut une façon commune de les écrire. <b>JSON</b> (on prononce « djé-zone ») est la plus répandue sur le web. C’est du texte, lisible par un humain comme par un programme.</p>
<pre>{
  "titre": "Tarte aux pommes",
  "minutes": 45,
  "facile": true,
  "ingredients": ["pommes", "farine", "beurre"]
}</pre>
<div class="analogie"><p>C’est une fiche à remplir : à gauche le nom de la case, à droite sa réponse.</p></div>
<h2>Les règles</h2>
<ul><li>Les accolades <code>{ }</code> entourent une fiche.</li><li>Chaque ligne associe un nom à une valeur, séparés par <code>:</code>.</li>
<li>Une <b>virgule</b> sépare deux lignes, mais il n’y en a pas après la dernière.</li><li>Les crochets <code>[ ]</code> entourent une liste.</li>
<li>Un texte est entre guillemets doubles. Un nombre n’en a pas. <code>true</code> veut dire « vrai » et <code>false</code> « faux ».</li></ul>
<p>Une fiche peut contenir d’autres fiches, et une liste peut contenir des fiches. C’est ainsi qu’on décrit tout un catalogue.</p>`,
  ateliers: [{
    id: 'reparer', type: 'javascript', titre: 'Réparer une fiche',
    consigne: '<p>Dans le code, <code>const</code> range une valeur sous un nom ; tu le verras en détail dans <a href="#/notion/variable">Les variables</a>.</p><p>Cette fiche JSON contient une erreur de ponctuation. Répare-la pour que le programme affiche <code>Léa</code>. <code>JSON.parse</code> transforme le texte en fiche utilisable.</p>',
    indice: 'Compare avec les règles : que faut-il entre deux lignes d’une fiche ?',
    depart: 'const texte = \'{ "prenom": "Léa" "age": 30 }\';\nconst fiche = JSON.parse(texte);\nconsole.log(fiche.prenom);',
    solution: 'const texte = \'{ "prenom": "Léa", "age": 30 }\';\nconst fiche = JSON.parse(texte);\nconsole.log(fiche.prenom);', attendu: { sortie: 'Léa' }, bravo: 'Il manquait la virgule entre les deux informations.'
  }],
  pieges: String.raw`<ul><li><b>La virgule en trop.</b> Après la dernière ligne, elle rend tout le texte invalide.</li>
<li><b>Nombre ou texte.</b> <code>45</code> est un nombre, <code>"45"</code> est un texte. Un programme ne les traite pas de la même façon.</li>
<li><b>Les guillemets simples</b> <code>'</code> ne sont pas acceptés en JSON.</li></ul>`,
  questions: [
    { id: 'liste', q: 'Que contiennent les crochets <code>[ ]</code> ?', choix: ['Une liste', 'Un commentaire', 'Un nombre'], bonne: 0, explication: 'Les crochets entourent une liste ; les accolades entourent une fiche.' },
    { id: 'valide', q: 'Laquelle est correcte ?', choix: ['<code>{ "age": 30, }</code>', '<code>{ age = 30 }</code>', '<code>{ "age": 30 }</code>'], bonne: 2, explication: 'Le nom est entre guillemets, suivi de deux-points, sans virgule après la dernière valeur.' },
    { id: 'texte', q: 'En JSON, <code>"10"</code> et <code>10</code> sont la même chose.', vf: false, explication: 'Avec des guillemets, c’est un texte. Sans guillemets, c’est un nombre.' }
  ],
  retenir: ['JSON est un texte qui range des informations par nom et valeur.', 'Accolades pour une fiche, crochets pour une liste.', 'Une virgule entre deux lignes, jamais après la dernière.']
});
