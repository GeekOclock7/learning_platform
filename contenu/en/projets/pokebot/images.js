COURS.registre.chapitre({
  id: 'images', projet: 'pokebot', titre: 'Comparing two photos',
  resume: 'You’ll learn how a program recognizes the same card in two photos, and why this work is done separately.',
  notions: ['asynchrone', 'tache-de-fond'],
  exemples: {
    asynchrone: { section: 'a-second-cook', texte: 'a heavy calculation handed to another thread so the site doesn’t freeze.' },
    'tache-de-fond': { section: 'resting-too', texte: 'a worker that stops when it has nothing left to do.' }
  },
  html: String.raw`
<p>A title can be wrong or misleading. The photo helps check it. PokéBot compares the listing’s photo with the card’s official image.</p>
<h2>A first idea that fails</h2>
<p>The first version compared colors, area by area. It gave between 56 and 73% similarity to <b>every</b> listing, good or bad. In a real photo, the card is tilted, in a sleeve, lying on a table.</p>
<p>It’s a valuable lesson: a method is judged on real examples, the good ones and the bad ones. A score that doesn’t separate the two is useless.</p>
<h2>Looking for details</h2>
<p>The current method uses <b>OpenCV</b>, an image-processing library:</p>
<ol><li>find recognizable details in each image: a corner, an eye, a symbol;</li><li>match the details that look alike from one image to the other;</li><li>check that they are all <b>shifted in the same way</b>;</li><li>count the ones that follow this rule.</li></ol>
<p>Picture the same card lying straight, then crooked. All its details rotate together. Two different cards sometimes share one detail, but without this consistency.</p>
<h2>A second cook</h2>
<p>This calculation took more than a second on the small machine. Since Node.js has only one thread for your code, the whole site stopped during that time. <code>await</code> changes nothing here: it isn’t waiting, it’s real work.</p>
<p>The solution is a <b>worker</b>, a second thread separate from the first. The site sends it two images, keeps serving visitors, and receives the score later. This course does the same: your JavaScript code runs in a worker, which makes it possible to stop it if it doesn’t finish.</p>
<h2>Resting too</h2>
<p>OpenCV takes up about 100 MB of memory. On a machine that has 1,000, that’s a lot for a tool used now and then. So the worker stops after 3 minutes without work, and restarts when needed.</p>
<h2>“I don’t know” is not “no”</h2>
<p>If the image is unreadable, the result is <code>null</code>, not 0%. Zero would mean “these cards are different” and would get the sale refused. <code>null</code> means “I couldn’t compare.” Mixing up the two would lose good sales.</p>`,
  ateliers: [{ id: 'null', type: 'javascript', titre: 'Tell zero from unknown', consigne: '<p><code>score</code> is a percentage, or <code>null</code> if the comparison is impossible. Return <code>"to check"</code> for <code>null</code>, <code>"rejected"</code> below 30, and <code>"accepted"</code> otherwise.</p>', indice: 'Start with <code>if (score === null)</code>. Careful: in JavaScript, <code>null &lt; 30</code> is true!',
    depart: 'function decision(score) {\n  if (score < 30) { return "rejected"; }\n  return "accepted";\n}\n\nconsole.log(decision(null));\nconsole.log(decision(12));\nconsole.log(decision(80));', solution: 'function decision(score) {\n  if (score === null) { return "to check"; }\n  if (score < 30) { return "rejected"; }\n  return "accepted";\n}\n\nconsole.log(decision(null));\nconsole.log(decision(12));\nconsole.log(decision(80));',
    attendu: { tests: [{ expression: 'decision(null)', vaut: 'to check', message: 'An impossible comparison must not be rejected.' }, { expression: 'decision(0)', vaut: 'rejected', message: '0% is a real score: the sale must be rejected.' }, { expression: 'decision(80)', vaut: 'accepted', message: '80% should be accepted.' }] } }],
  questions: [
    { id: 'couleurs', q: 'Why did the color comparison fail?', choix: ['It gave almost the same score to everything', 'It was too fast', 'The cards are black and white'], bonne: 0, explication: 'A useful score must separate the good cases from the bad ones.' },
    { id: 'worker', q: 'Why use a worker rather than <code>await</code>?', choix: ['The calculation really occupies the processor', 'It’s shorter to write', '<code>await</code> is forbidden'], bonne: 0, explication: '<code>await</code> helps wait for an outside response, not to compute.' },
    { id: 'nul', q: 'What does <code>null</code> mean here?', choix: ['The images are different', 'The comparison couldn’t be done', 'The images are identical'], bonne: 1, explication: 'It’s the absence of an answer, not a negative answer.' }
  ]
});
