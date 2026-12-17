COURS.registre.chapitre({
  id: 'tests', projet: 'site-notation', titre: 'Les tests automatiques',
  resume: 'Tu sauras pourquoi 176 petits contrôles passent avant chaque mise en ligne.',
  notions: ['tester', 'bibliotheque', 'deploiement'],
  exemples: {
    'tester': { section: 'un-exemple-reel', texte: 'la règle des N/A, vérifiée en six lignes.' },
    'bibliotheque': { section: 'rien-a-installer', texte: 'un lanceur de tests déjà fourni.' },
    'deploiement': { section: 'un-feu-rouge', texte: 'un échec, et rien n’est envoyé.' }
  },
  html: String.raw`
<h2>Des règles isolées</h2>
<p>Tester un site entier est lent. Tester une règle est immédiat. Le projet range donc ses règles dans des fichiers à part, sans base de données ni réseau : on leur donne des valeurs, elles rendent une réponse.</p>
<p>Chaque fichier de règles a son fichier de tests à côté : le calcul de la note, les commentaires, les adresses, le partage, les langues…</p>
<h2>Un exemple réel</h2>
<pre>test("un sous-critère en N/A sort de la moyenne, il ne compte pas comme 0", () =&gt; {
  const scores = fill(EXEMPLE);
  scores["son.doublage"] = "na";
  const r = computeReview({ scores, activeModules: [], naCategories: [] });
  assert.equal(r.categories.son.score, 8);
  assert.equal(r.final, 77);
});</pre><ul><li>le titre du test est une phrase : s’il échoue, on sait tout de suite quelle règle est cassée ;</li>
<li><code>fill(EXEMPLE)</code> remplit une grille avec un jeu d’exemple ;</li>
<li><code>assert.equal</code> compare le résultat et la valeur attendue.</li></ul>
<p>L’exemple chiffré vient de la grille elle-même. Si quelqu’un change le calcul par erreur, la note ne vaudra plus 77.</p>
<h2>Rien à installer</h2>
<p>Le projet utilise le lanceur de tests fourni avec Node.js. Les versions récentes lisent même les fichiers TypeScript directement. Une seule commande lance tout : <code>npm test</code>. Le dernier bilan noté dans le projet est de 176 tests réussis sur 176.</p>
<h2>Un feu rouge</h2>
<p>Le script de mise en ligne commence par les tests. Au premier échec, il s’arrête, et rien ne part. Le test ne sert donc pas à « vérifier si on y pense » : il est <b>sur le chemin</b>, on ne peut pas l’oublier.</p>
<p>Un test qui réussit ne prouve pas tout. La vérification du vrai site, après la mise en ligne, reste nécessaire.</p>`,
  ateliers: [],
  questions: [
    { id: 'sans', q: 'Pourquoi ranger les règles dans des fichiers sans base ni réseau ?', choix: ['Pour les tester vite et facilement', 'Pour les cacher', 'Pour les traduire'], bonne: 0, explication: 'On leur donne des valeurs, elles rendent une réponse.' },
    { id: 'bloque', q: 'Un test en échec empêche la mise en ligne.', vf: true, explication: 'Le script s’arrête avant d’envoyer quoi que ce soit.' },
    { id: 'na', q: 'Quel est l’intérêt d’un titre de test en forme de phrase ?', choix: ['Il est plus court', 'En cas d’échec, on sait quelle règle est cassée', 'Node.js l’exige'], bonne: 1, explication: 'Le message dit directement ce qui ne va plus.' }
  ]
});
