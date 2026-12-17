COURS.registre.chapitre({
  id: 'note', projet: 'site-notation', titre: 'Calculer une note sur 100',
  resume: 'Tu sauras comment des dizaines de petites notes deviennent une seule, sans tricher.',
  notions: ['liste', 'typescript', 'fonction', 'react'],
  exemples: {
    'liste': { section: 'de-la-case-a-la-note-finale', texte: 'deux moyennes, l’une après l’autre.' },
    'typescript': { section: 'une-valeur-acceptee-ou-non', texte: 'le vrai contrôle d’une valeur, en une ligne.' },
    'fonction': { section: 'un-seul-calcul-deux-endroits', texte: 'la même fonction dans la page et sur le serveur.' },
    'react': { section: 'un-seul-calcul-deux-endroits', texte: 'une note qui se met à jour pendant qu’on la remplit.' }
  },
  html: String.raw`
<h2>Une grille fixe</h2>
<p>Donner « 8 sur 10 » à un jeu ne dit pas pourquoi. Le site utilise donc une <b>grille</b>, la même pour tous : gameplay, direction artistique, graphismes, son, histoire, contenu, technique, ergonomie.</p>
<p>Chacune de ces huit catégories contient plusieurs questions, notées de 0 à 10 par demi-points. Une question peut être <b>N/A</b>, « non applicable » : un jeu sans dialogue n’a pas de doublage à noter.</p>
<p>Des <b>modules</b> ajoutent des questions quand le jeu s’y prête, comme le jeu en ligne. Une dernière catégorie, le ressenti global, donne un « coup de cœur » affiché à part.</p>
<p>La grille est écrite dans le code, avec un numéro de version. Elle change rarement, et on sait ainsi avec quelle version un jeu a été noté.</p>
<h2>Une valeur acceptée ou non</h2>
<p>Voici la vraie règle du projet :</p>
<pre>export function isValidValue(v: unknown): v is ScoreValue {
  return v === "na" || (typeof v === "number" &amp;&amp; v &gt;= 0 &amp;&amp; v &lt;= 10 &amp;&amp; Number.isInteger(v * 2));
}</pre>
<p><code>unknown</code> veut dire « je ne sais pas encore ce que c’est ». <code>v is ScoreValue</code> dit à TypeScript : « si la réponse est vraie, <code>v</code> est une note valable ». La fin est une astuce pour les demi-points : 7,5 fois 2 donne 15, un nombre entier, donc accepté. 7,3 fois 2 donne 14,6 : refusé.</p>
<h2>De la case à la note finale</h2>
<ol><li>La note d’une catégorie est la moyenne de ses questions. Les N/A sont <b>retirés</b>, pas comptés comme zéro.</li>
<li>La note finale est la moyenne des catégories notées, ramenée sur 100.</li></ol><pre>const final = scored.length &gt; 0
  ? Math.round((10 / scored.length) * scored.reduce((a, b) =&gt; a + b, 0))
  : null;</pre>
<p><code>scored</code> est la liste des notes de catégorie. Si elle est vide, le résultat est <code>null</code> : on ne sait pas. Zéro voudrait dire « très mauvais ».</p>
<p>Les couleurs suivent un barème simple : vert à partir de 75, jaune de 50 à 74, rouge en dessous.</p>
<h2>Un seul calcul, deux endroits</h2>
<p>Pendant que le testeur remplit la grille, la note change sous ses yeux. Ce calcul se fait dans le navigateur. À l’enregistrement, le serveur <b>refait</b> le calcul, car il ne fait pas confiance à ce qu’il reçoit.</p>
<pre>const result = useMemo(
  () =&gt; computeReview({ scores, activeModules: modules, naCategories: naCats }),
  [scores, modules, naCats],
);</pre>
<p><code>useMemo</code> garde le résultat, et ne recalcule que si l’une des valeurs entre crochets change. Les deux côtés appellent la même fonction, <code>computeReview</code> : l’aperçu et la note enregistrée ne peuvent pas être différents.</p>
<h2>Ce qu’on tire de la grille</h2>
<ul><li>Les <b>points forts</b> et les points faibles : les questions les mieux et les moins bien notées.</li>
<li>Un classement <b>à ta façon</b> : tu donnes un poids de 0 à 3 à chaque catégorie. Ces poids sont dans l’adresse, donc tu peux partager ton classement.</li>
<li>« Si tu as aimé ce jeu » : le site cherche des profils de notes proches, quand au moins quatre catégories peuvent être comparées.</li></ul>`,
  ateliers: [
    { id: 'moyenne', type: 'javascript', titre: 'Retirer les N/A', consigne: '<p>Version simplifiée pour le cours. <code>moyenne</code> doit ignorer les <code>"na"</code>, et renvoyer <code>null</code> s’il ne reste aucune note.</p>', indice: '<code>const ok = notes.filter(n =&gt; n !== "na");</code>, puis <code>if (ok.length === 0) { return null; }</code>, puis la somme divisée par <code>ok.length</code>.', depart: 'function moyenne(notes) {\n  return notes.reduce((somme, n) => somme + n, 0) / notes.length;\n}\n\nconsole.log(moyenne([8, "na", 6]));', solution: 'function moyenne(notes) {\n  const ok = notes.filter(n => n !== "na");\n  if (ok.length === 0) { return null; }\n  return ok.reduce((somme, n) => somme + n, 0) / ok.length;\n}\n\nconsole.log(moyenne([8, "na", 6]));', attendu: { tests: [{ expression: 'moyenne([8, "na", 6])', vaut: 7, message: '8 et 6 font une moyenne de 7 : le N/A ne compte pas.' }, { expression: 'moyenne(["na", "na"])', vaut: null, message: 'Sans aucune note, il faut renvoyer null.' }, { expression: 'moyenne([0, 10])', vaut: 5, message: 'Un vrai zéro, lui, compte.' }] } }
  ],
  questions: [
    { id: 'na', q: 'Une question est N/A. Comment compte-t-elle ?', choix: ['Comme un zéro', 'Elle est retirée de la moyenne', 'Comme un 5'], bonne: 1, explication: 'Sinon, un jeu serait puni pour une chose qui ne le concerne pas.' },
    { id: 'demi', q: 'Laquelle de ces notes est refusée ?', choix: ['6,3', '6,5', '0'], bonne: 0, explication: 'Seuls les demi-points sont permis.' },
    { id: 'partage', q: 'Pourquoi le serveur refait-il le calcul ?', choix: ['Parce qu’il ne fait pas confiance à ce qu’il reçoit', 'Parce que le navigateur se trompe toujours', 'Pour changer la note'], bonne: 0, explication: 'Quelqu’un pourrait envoyer une fausse note.' }
  ]
});
