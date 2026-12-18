COURS.registre.chapitre({
  id: 'note', projet: 'site-notation', titre: 'Calculer une note sur 100',
  resume: 'Tu sauras comment des dizaines de petites notes deviennent une seule, sans tricher.',
  notions: ['liste', 'typescript', 'fonction', 'react', 'transaction', 'validation'],
  exemples: {
    'liste': { section: 'de-la-case-a-la-note-finale', texte: 'deux moyennes, l’une après l’autre.' },
    'typescript': { section: 'une-valeur-acceptee-ou-non', texte: 'le vrai contrôle d’une valeur, en une ligne.' },
    'fonction': { section: 'un-seul-calcul-deux-endroits', texte: 'la même fonction dans la page et sur le serveur.' },
    'react': { section: 'un-seul-calcul-deux-endroits', texte: 'une note qui se met à jour pendant qu’on la remplit.' },
    'transaction': { section: 'les-tests-mis-a-jour', texte: 'une photo et une date enregistrées ensemble, ou pas du tout.' },
    'validation': { section: 'les-conditions-du-test', texte: 'une liste fermée et des heures nettoyées avant d’être gardées.' }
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
<li>« Si tu as aimé ce jeu » : le site cherche des profils de notes proches, quand au moins quatre catégories peuvent être comparées.</li></ul>
<h2>Les tests mis à jour</h2>
<p>Un jeu change après sa sortie : correctifs, extensions. Le testeur peut alors annoncer une mise à jour de son test. À la première publication, puis à chaque mise à jour, le site prend une « photo » des notes, avec la raison du changement. Une seule instruction SQL recopie la ligne du test dans l’historique :</p><pre>INSERT INTO review_history (review_id, final_score, heart_score, category_scores, note)
SELECT id, final_score, heart_score, category_scores, ? FROM reviews WHERE id = ?</pre><p>La photo et la nouvelle date de révision sont enregistrées dans une <b>transaction</b> : soit les deux se font, soit aucune. Sur la fiche, un encadré n’apparaît que si le test a été révisé. Il retrouve la note d’avant dans l’<b>avant-dernière</b> photo, la dernière étant la note actuelle, et range l’historique complet dans un bloc repliable <code>&lt;details&gt;</code>, qui marche sans JavaScript.</p>
<h2>Les conditions du test</h2>
<p>Chaque fiche dit comment le jeu a été joué : plateforme, version, heures jouées, et provenance du jeu. La provenance est une liste fermée :</p><pre>export type Acquisition = "achete" | "offert" | "abonnement";
export const isAcquisition = (v: unknown): v is Acquisition =&gt;
  v === "achete" || v === "offert" || v === "abonnement";</pre><p>La <b>garde de type</b> <code>isAcquisition</code>, une fonction qui vérifie qu’une valeur fait bien partie de la liste, refuse toute autre valeur envoyée par le formulaire. Les heures sont nettoyées : la virgule française est acceptée, la valeur est arrondie au quart d’heure avec <code>Math.round(n * 4) / 4</code>, et une valeur absurde devient « non précisé ». Le même fichier sert au formulaire, dans le navigateur, et à la vérification sur le serveur.</p>`,
  ateliers: [
    { id: 'moyenne', type: 'javascript', titre: 'Retirer les N/A', consigne: '<p>Version simplifiée pour le cours. <code>moyenne</code> doit ignorer les <code>"na"</code>, et renvoyer <code>null</code> s’il ne reste aucune note.</p>', indice: '<code>const ok = notes.filter(n =&gt; n !== "na");</code>, puis <code>if (ok.length === 0) { return null; }</code>, puis la somme divisée par <code>ok.length</code>.', depart: 'function moyenne(notes) {\n  return notes.reduce((somme, n) => somme + n, 0) / notes.length;\n}\n\nconsole.log(moyenne([8, "na", 6]));', solution: 'function moyenne(notes) {\n  const ok = notes.filter(n => n !== "na");\n  if (ok.length === 0) { return null; }\n  return ok.reduce((somme, n) => somme + n, 0) / ok.length;\n}\n\nconsole.log(moyenne([8, "na", 6]));', attendu: { tests: [{ expression: 'moyenne([8, "na", 6])', vaut: 7, message: '8 et 6 font une moyenne de 7 : le N/A ne compte pas.' }, { expression: 'moyenne(["na", "na"])', vaut: null, message: 'Sans aucune note, il faut renvoyer null.' }, { expression: 'moyenne([0, 10])', vaut: 5, message: 'Un vrai zéro, lui, compte.' }] } }
  ],
  questions: [
    { id: 'na', q: 'Une question est N/A. Comment compte-t-elle ?', choix: ['Comme un zéro', 'Elle est retirée de la moyenne', 'Comme un 5'], bonne: 1, explication: 'Sinon, un jeu serait puni pour une chose qui ne le concerne pas.' },
    { id: 'demi', q: 'Laquelle de ces notes est refusée ?', choix: ['6,3', '6,5', '0'], bonne: 0, explication: 'Seuls les demi-points sont permis.' },
    { id: 'partage', q: 'Pourquoi le serveur refait-il le calcul ?', choix: ['Parce qu’il ne fait pas confiance à ce qu’il reçoit', 'Parce que le navigateur se trompe toujours', 'Pour changer la note'], bonne: 0, explication: 'Quelqu’un pourrait envoyer une fausse note.' },
    { id: 'maj-premiere', q: 'Pourquoi prendre une photo dès la première publication ?', choix: ['Pour garder la note d’origine à afficher plus tard', 'Pour aller plus vite', 'Pour le référencement'], bonne: 0, explication: 'Sinon, à la première révision, la note d’avant serait perdue.' },
    { id: 'maj-avant', q: 'Où se trouve la note d’avant la dernière révision ?', choix: ['Dans la dernière photo', 'Dans le cache', 'Dans l’avant-dernière photo'], bonne: 2, explication: 'La dernière photo correspond à la note actuelle.' },
    { id: 'maj-transaction', q: 'Pourquoi une transaction pour annoncer une révision ?', choix: ['Pour chiffrer la note', 'Pour ne jamais avoir une date sans photo, ou l’inverse', 'Pour prévenir les abonnés'], bonne: 1, explication: 'Les deux écritures vont ensemble.' },
    { id: 'cond-heures', q: 'Que devient une saisie de « 3,6 » heures ?', choix: ['3,6', '3,5', '4'], bonne: 1, explication: '3,6 × 4 = 14,4, arrondi à 14, divisé par 4.' },
    { id: 'cond-liste', q: 'Pourquoi une liste fermée pour la provenance ?', choix: ['Pour un affichage uniforme, traduisible et impossible à détourner', 'Pour économiser la base', 'Parce que React l’exige'], bonne: 0, explication: 'Un texte libre pourrait contenir n’importe quoi.' }
  ]
});
