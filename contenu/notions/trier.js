COURS.registre.notion({
  id: 'trier', titre: 'Trier une liste', synonymes: ['tri', 'sort', 'comparer', 'localeCompare', 'ordre'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '7 min', avant: ['liste', 'fonction'],
  resume: 'Tu sauras trier des nombres, des textes avec accents et des objets, sans les pièges de <code>sort</code>.',
  html: String.raw`
<p><code>sort</code> range une liste. Mais sans consigne, il compare tout comme du texte :</p>
<pre>[10, 9, 1].sort()   // [1, 10, 9] : « 10 » vient avant « 9 » dans l’alphabet</pre>
<h2>Donner la règle</h2>
<p>On lui passe une fonction qui compare deux éléments <code>a</code> et <code>b</code>. Elle renvoie un nombre <b>négatif</b> si <code>a</code> va avant, <b>positif</b> si <code>b</code> va avant, <b>zéro</b> s’ils sont à égalité.</p>
<pre>[10, 9, 1].sort((a, b) =&gt; a - b)   // [1, 9, 10], du plus petit au plus grand
[10, 9, 1].sort((a, b) =&gt; b - a)   // [10, 9, 1], du plus grand au plus petit</pre>
<h2>Des objets, et des égalités</h2>
<pre>jeux.sort((a, b) =&gt; b.note - a.note || a.titre.localeCompare(b.titre));</pre>
<p>On trie par note, puis, à note égale, par titre. Le <code>||</code> passe au second critère quand le premier donne 0.</p>
<h2>Les accents</h2>
<p><code>localeCompare</code> compare des textes comme un dictionnaire : « éclair » se range près de « eau », et non après « z ».</p>
<p>Attention : <code>sort</code> <b>modifie</b> la liste d’origine. Pour garder l’original, trie une copie : <code>[...liste].sort(…)</code>.</p>`,
  ateliers: [
    { id: 'classement', type: 'javascript', titre: 'Le classement', consigne: '<p>Complète <code>classer</code> : du meilleur score au moins bon, et à égalité par nom dans l’ordre alphabétique. Ne modifie pas la liste reçue.</p>', indice: '<code>return [...joueurs].sort((a, b) =&gt; b.score - a.score || a.nom.localeCompare(b.nom));</code>', depart: 'function classer(joueurs) {\n  return joueurs.sort();\n}\n\nconsole.log(classer([{ nom: "Zoé", score: 5 }, { nom: "Ali", score: 9 }, { nom: "Éva", score: 5 }]));', solution: 'function classer(joueurs) {\n  return [...joueurs].sort((a, b) => b.score - a.score || a.nom.localeCompare(b.nom));\n}\n\nconsole.log(classer([{ nom: "Zoé", score: 5 }, { nom: "Ali", score: 9 }, { nom: "Éva", score: 5 }]));', attendu: { tests: [{ expression: 'classer([{ nom: "Zoé", score: 5 }, { nom: "Ali", score: 9 }, { nom: "Éva", score: 5 }]).map(j => j.nom)', vaut: ['Ali', 'Éva', 'Zoé'], message: 'On attend Ali, puis Éva et Zoé à égalité, rangées par nom.' }, { expression: '(() => { const l = [{ nom: "b", score: 1 }, { nom: "a", score: 2 }]; classer(l); return l[0].nom; })()', vaut: 'b', message: 'La liste reçue ne doit pas changer.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Trier des nombres sans fonction.</b> Ils sont comparés comme du texte : 100 avant 20.</li>
<li><b>Oublier que <code>sort</code> change la liste.</b> Une autre partie du programme qui l’utilisait la voit soudain dans un autre ordre.</li></ul>`,
  questions: [
    { id: 'nombres', q: 'Que donne <code>[3, 20, 100].sort()</code> ?', choix: ['[3, 20, 100]', '[100, 20, 3]', '[20, 100, 3]'], bonne: 1, explication: 'Comparés comme du texte, « 1 » vient avant « 2 », puis « 3 ».' },
    { id: 'signe', q: 'La fonction de comparaison renvoie un nombre négatif. Que se passe-t-il ?', choix: ['<code>a</code> est placé avant <code>b</code>', '<code>b</code> est placé avant <code>a</code>', 'Rien ne bouge'], bonne: 0, explication: 'Négatif : a d’abord.' },
    { id: 'accents', q: 'Pourquoi <code>localeCompare</code> pour des titres ?', choix: ['C’est plus rapide', 'Il range les accents comme un dictionnaire', 'Il met tout en majuscules'], bonne: 1, explication: 'Sinon « É » passe après « Z ».' }
  ],
  retenir: ['Pour des nombres : <code>sort((a, b) =&gt; a - b)</code>.', 'Plusieurs critères s’enchaînent avec <code>||</code>.', '<code>sort</code> modifie la liste : trie une copie si besoin.']
});
