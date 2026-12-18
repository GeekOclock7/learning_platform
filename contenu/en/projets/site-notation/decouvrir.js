COURS.registre.chapitre({
  id: 'decouvrir', projet: 'site-notation', titre: 'Ranking, comparing, discovering',
  resume: 'You’ll be able to show the same ratings in several ways without distorting them.',
  notions: ['sql-trier', 'adresse-web', 'seo', 'mediane', 'map-set', 'injection'],
  exemples: {
    'sql-trier': { section: 'several-ways-to-rank', texte: 'four rankings from the same rows.' },
    'adresse-web': { section: 'a-ranking-you-can-share', texte: 'your preferences, written in the link.' },
    'seo': { section: 'a-single-address-per-comparison', texte: 'two games, in any order, one page.' },
    'mediane': { section: 'saying-when-it-s-too-close', texte: 'a tiny gap announced as a tie.' },
    'map-set': { section: 'statistics-and-the-showcase', texte: 'a Map to group the scores, a Set against duplicates.' },
    'injection': { section: 'the-site-search', texte: 'LIKE wildcards escaped, and highlighting without raw HTML.' }
  },
  html: String.raw`
<h2>Several ways to rank</h2>
<ul><li>by final rating;</li>
<li>by heart score;</li>
<li>by players’ rating;</li>
<li>by the <b>gap</b> between reviewers and players, to find the games that divide people.</li></ul>
<p>Other pages show the best games for a single quality, like the soundtrack. The ratings are the same, only the question changes.</p>
<h2>A ranking you can share</h2>
<p>In “Personal” mode, you give each category a weight from 0 to 3. A weight of 0 ignores it, a weight of 3 makes it count triple. The rating becomes a <b>weighted average</b>: you multiply each score by its weight, add them up, then divide by the sum of the weights.</p>
<p>These weights are in the address. Just send the link to share <b>your</b> way of judging, with no account and nothing to save.</p>
<h2>A single address per comparison</h2>
<p>Comparing game 7 and game 3, or 3 and 7, gives the same page. So the site always puts the smaller number first. Search engines don’t see two identical pages.</p>
<h2>Saying when it’s too close</h2>
<p>The comparison counts who wins in each category. Between 7.81 and 7.83, announcing a winner would be silly. Below a gap of 0.05, the site says “tie”.</p>
<h2>Showing what didn’t please, too</h2>
<p>One page lists abandoned games, with the reason given by the reviewer. Another explains the method and the meaning of each score. Saying how you judge, and what you didn’t finish, makes the rest more credible.</p>
<p>A member’s profile is only public if they chose so, and search engines never show it.</p>
<h2>Statistics and the showcase</h2>
<p>The statistics page calculates everything from published reviews. A <code>Map</code> links each genre, console or year to the list of its scores; they’re sorted by number of reviews, then by average. A review without a final score is skipped, so as not to skew the averages. A game with several genres counts in each.</p><p>The home page <b>showcase</b> is a list of at most five chosen games, stored as JSON in the settings table, without duplicates thanks to a <code>Set</code>. A game with no published review anymore drops out on its own.</p>
<h2>The site search</h2>
<p>Search starts from 2 characters, and cuts the input at 100. Everything is compared without accents or capitals, so “reflexion” finds “R&eacute;flexion”. Results whose title matches come first, then by score. The word found is highlighted by splitting the text, never by inserting raw HTML.</p><p>In the catalog, the search runs in SQL with <code>LIKE</code>, <b>escaping</b> its wildcards <code>%</code> and <code>_</code>: otherwise, searching for “100%” would find any title containing “100”. The form is a plain <code>GET</code>: the results address can be copied, and the Back button works.</p>`,
  ateliers: [
    { id: 'exercice-poids', type: 'javascript', titre: 'A weighted average', consigne: '<p>Complete <code>weighted</code>: multiply each score by its weight, add them up, then divide by the sum of the weights. If all the weights are 0, return <code>null</code>.</p>', indice: 'Inside the loop: <code>total = total + scores[name] * weights[name]; sum = sum + weights[name];</code>. At the end: <code>return sum === 0 ? null : total / sum;</code>', depart: 'function weighted(scores, weights) {\n  let total = 0, sum = 0;\n  for (const name of Object.keys(scores)) {\n    // To complete\n  }\n  return total;\n}\n\nconsole.log(weighted({ story: 9, graphics: 5 }, { story: 3, graphics: 1 }));', solution: 'function weighted(scores, weights) {\n  let total = 0, sum = 0;\n  for (const name of Object.keys(scores)) {\n    total = total + scores[name] * weights[name];\n    sum = sum + weights[name];\n  }\n  return sum === 0 ? null : total / sum;\n}\n\nconsole.log(weighted({ story: 9, graphics: 5 }, { story: 3, graphics: 1 }));', attendu: { tests: [{ expression: 'weighted({ story: 9, graphics: 5 }, { story: 3, graphics: 1 })', vaut: 8, message: '(9 × 3 + 5 × 1) / 4 should give 8.' }, { expression: 'weighted({ story: 9, graphics: 5 }, { story: 1, graphics: 1 })', vaut: 7, message: 'With equal weights, you get the plain average: 7.' }, { expression: 'weighted({ story: 9 }, { story: 0 })', vaut: null, message: 'Without any weight, there is no rating.' }] } }
  ],
  questions: [
    { id: 'poids', q: 'What happens with a weight of 0?', choix: ['The category is ignored', 'The game gets zero', 'The page stops'], bonne: 0, explication: 'It counts neither in the total nor in the sum of the weights.' },
    { id: 'ordre', q: 'Why always put the smaller number first in a comparison?', choix: ['It’s prettier', 'To have only one address per comparison', 'To favor old games'], bonne: 1, explication: 'Search engines then see a single page.' },
    { id: 'egalite', q: 'A tiny gap is announced as a tie.', vf: true, explication: 'Naming a winner would be misleading.' },
    { id: 'stats-null', q: 'Why skip reviews without a final score?', choix: ['They’re too recent', 'They would skew the averages', 'They’re private'], bonne: 1, explication: 'A missing score isn’t a zero.' },
    { id: 'stats-genres', q: 'Does an “action” and “adventure” game count in both genres?', choix: ['Yes, once in each', 'No, only the first', 'No, it’s excluded'], bonne: 0, explication: 'Each genre has its list of scores.' },
    { id: 'recherche-like', q: 'What would happen without escaping <code>%</code> in <code>LIKE</code>?', choix: ['The database would crash', 'Nothing', '“100%” would find any title containing “100”'], bonne: 2, explication: '<code>%</code> means “anything”.' },
    { id: 'recherche-get', q: 'Why a <code>GET</code> form?', choix: ['The results address can be shared, and Back works', 'It’s safer for a password', 'It’s mandatory'], bonne: 0, explication: 'The search is in the address.' }
  ]
});
