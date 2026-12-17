COURS.registre.chapitre({
  id: 'cote', projet: 'pokebot', titre: 'Le calcul de la cote',
  resume: 'Tu sauras comment une liste de ventes en désordre devient un prix fiable.',
  notions: ['mediane', 'expression-reguliere', 'liste', 'boucle', 'objet'],
  exemples: {
    mediane: { section: 'la-valeur-du-milieu', texte: 'la vraie fonction qui calcule le prix d’une carte.' },
    'expression-reguliere': { section: 'ecarter-ce-qui-ne-compte-pas', texte: 'un motif repère les lots et les fausses cartes dans les titres.' },
    liste: { section: 'la-valeur-du-milieu', texte: 'une liste de prix triée, dont on prend le milieu.' },
    boucle: { section: 'choisir-la-bonne-periode', texte: 'essayer 3 jours, puis 7, puis 14, jusqu’à avoir assez de ventes.' },
    objet: { section: 'le-resultat', texte: 'un prix, une période et un nombre de ventes réunis dans une fiche.' }
  },
  html: String.raw`
<p>La <b>cote</b> répond à une question : combien vaut aujourd’hui cette carte, dans sa version française ? PokéBot part des ventes qu’il a lui-même enregistrées. Tout le calcul est dans un fichier, <code>cote.js</code>, qui ne va jamais sur Internet : on lui donne des ventes, il rend des chiffres. C’est ce qui le rend facile à vérifier.</p>
<h2>Écarter ce qui ne compte pas</h2>
<p>Un « lot de 10 cartes » à 40 euros ne dit rien du prix d’une seule carte. Des expressions régulières repèrent ces titres. En voici une version raccourcie :</p>
<pre>/\b(lots?|bundle|x\s?[2-9]|[2-9]\s?(cartes|cards))\b/i</pre>
<p>Les parenthèses regroupent les possibilités séparées par <code>|</code>, et <code>\s?</code> veut dire « peut-être un espace ». Elle trouve « lot », « lots », « x3 » ou « 5 cartes ». Une autre écarte les fausses cartes : <code>proxy</code>, <code>replica</code>, <code>custom</code>.</p>
<h2>Comparer ce qui est comparable</h2>
<p>La même carte existe en plusieurs versions et dans plusieurs états. Une version brillante, une carte abîmée et une carte normale n’ont pas le même prix. PokéBot range chaque vente dans un groupe, et calcule un prix par groupe. Les cartes <b>gradées</b>, notées par un organisme et scellées dans une coque, sont toujours à part.</p>
<h2>La valeur du milieu</h2>
<p>Voici la vraie fonction du projet :</p>
<pre>function median(prices) {
  if (!prices.length) return null;
  const s = [...prices].sort((x, y) =&gt; x - y), mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}</pre>
<ul><li>sans aucun prix, elle renvoie <code>null</code>, « rien » ;</li><li><code>[...prices]</code> copie la liste, pour ne pas modifier l’originale, puis <code>sort</code> la trie du plus petit au plus grand ;</li><li><code>mid</code> est la position du milieu ; <code>Math.floor</code> arrondit vers le bas ;</li>
<li><code>s.length % 2</code> est le reste de la division par 2 : il vaut 1 si le nombre de prix est impair. On prend alors le prix du milieu ; sinon, la moyenne des deux du milieu. L’écriture <code>question ? a : b</code> est un « si, sinon » sur une seule ligne.</li></ul>
<p>Avant ce calcul, les prix très éloignés des autres sont retirés, à partir de 5 ventes. Une carte vendue 300 euros par erreur ne change donc rien.</p>
<h2>Choisir la bonne période</h2>
<p>Une carte qui vient de sortir change de prix chaque semaine. Une carte rare se vend deux fois par mois. Regarder toujours les 30 derniers jours ne conviendrait ni à l’une ni à l’autre.</p>
<p>PokéBot essaie donc 3 jours, puis 7, 14, 30 et 90. Il s’arrête à la première période qui contient assez de ventes : 8 pour la période de 3 jours, 5 pour les autres.</p>
<h2>Le résultat</h2>
<p>Le calcul ne renvoie pas seulement un prix. Il renvoie une fiche :</p>
<pre>{ days: 7, count: 4, removed: 1, median: 11.5, reliable: false }</pre>
<p>Sur 7 jours, il reste 4 ventes après en avoir retiré une. La médiane est de 11,50 euros, mais <code>reliable: false</code> prévient que la cote est peu fiable : il faut au moins 5 ventes retenues. Dire ce qu’on ne sait pas est aussi important que donner un chiffre.</p>`,
  ateliers: [{ id: 'periode', type: 'javascript', titre: 'Trouver la période', consigne: '<p><code>ventesDepuis</code> donne le nombre de ventes pour chaque durée. Complète la boucle pour renvoyer la <b>première</b> durée qui a <b>au moins 5 ventes</b>. (Version simplifiée, écrite pour le cours.)</p>',
    indice: 'Dans la boucle : <code>if (ventesDepuis[jours] &gt;= 5) { return jours; }</code>. <code>return</code> arrête aussi la boucle.',
    depart: 'function choisirPeriode(ventesDepuis) {\n  for (const jours of [3, 7, 14, 30, 90]) {\n    // À compléter\n  }\n  return 90;\n}\n\nconsole.log(choisirPeriode({ 3: 1, 7: 2, 14: 6, 30: 9, 90: 20 }));', solution: 'function choisirPeriode(ventesDepuis) {\n  for (const jours of [3, 7, 14, 30, 90]) {\n    if (ventesDepuis[jours] >= 5) { return jours; }\n  }\n  return 90;\n}\n\nconsole.log(choisirPeriode({ 3: 1, 7: 2, 14: 6, 30: 9, 90: 20 }));',
    attendu: { tests: [{ expression: 'choisirPeriode({ 3: 1, 7: 2, 14: 6, 30: 9, 90: 20 })', vaut: 14, message: '14 jours est la première période avec au moins 5 ventes.' }, { expression: 'choisirPeriode({ 3: 5, 7: 8, 14: 9, 30: 9, 90: 9 })', vaut: 3, message: 'Avec 5 ventes en 3 jours, la réponse devrait être 3.' }, { expression: 'choisirPeriode({ 3: 0, 7: 0, 14: 0, 30: 1, 90: 2 })', vaut: 90, message: 'S’il n’y a jamais assez de ventes, on garde 90 jours.' }] } }],
  questions: [
    { id: 'mediane', q: 'Pourquoi PokéBot préfère-t-il la médiane à la moyenne ?', choix: ['Elle est plus rapide à taper', 'Un prix extrême ne la fausse presque pas', 'Elle est toujours plus basse'], bonne: 1, explication: 'Une erreur de prix ou une vente exceptionnelle ne déplace pas le milieu.' },
    { id: 'courte', q: 'Pourquoi commencer par une période courte ?', choix: ['Pour avoir le prix le plus récent', 'Pour avoir plus de ventes', 'Pour économiser la mémoire'], bonne: 0, explication: 'On l’allonge seulement s’il n’y a pas assez de ventes.' },
    { id: 'fiable', q: 'Que veut dire <code>reliable: false</code> ?', choix: ['Le calcul a planté', 'Il y a trop peu de ventes pour s’y fier', 'La carte est fausse'], bonne: 1, explication: 'Le prix est affiché, avec une mise en garde.' }
  ]
});
