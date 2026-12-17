COURS.registre.chapitre({
  id: 'images', projet: 'pokebot', titre: 'Comparing two photos',
  resume: 'You’ll learn how a program recognizes the same card in two photos, and why this work is done separately.',
  notions: ['asynchrone', 'tache-de-fond', 'comparer-images', 'fils-travail', 'demandes-piegees', 'gerer-erreurs'],
  exemples: {
    asynchrone: { section: 'a-second-cook', texte: 'a heavy calculation handed to another thread so the site doesn’t freeze.' },
    'tache-de-fond': { section: 'resting-too', texte: 'a worker that stops when it has nothing left to do.' },
    'comparer-images': { section: 'looking-for-details', texte: 'recognizing a card lying crooked on a table.' },
    'fils-travail': { section: 'messages-between-the-two-threads', texte: 'a request’s path between the site and its worker.' },
    'demandes-piegees': { section: 'an-address-that-can-lie', texte: 'an image that could lead to an internal page.' },
    'gerer-erreurs': { section: 'i-don-t-know-is-not-no', texte: 'why an unreadable photo gives null, and not 0%.' }
  },
  html: String.raw`
<p>A title can be wrong or misleading. The photo helps check it. PokéBot compares the listing’s photo with the card’s official image.</p>
<h2>A first idea that fails</h2>
<p>The first version compared colors, area by area. It gave between 56 and 73% similarity to <b>every</b> listing, good or bad. In a real photo, the card is tilted, in a sleeve, lying on a table.</p>
<p>It’s a valuable lesson: a method is judged on real examples, the good ones and the bad ones. A score that doesn’t separate the two is useless.</p>
<h2>Two other attempts</h2>
<p>Artificial intelligence programs able to describe a photo were also tried. They recognized “a Pokémon card” well, but confused two different artworks. An older, lighter method worked better. The most modern tool isn’t always the best fit.</p>
<h2>Looking for details</h2>
<p>The current method uses <b>OpenCV</b>, an image-processing library:</p>
<ol><li>find recognizable details in each image: a corner, an eye, a symbol;</li><li>match the details that look alike from one image to the other;</li><li>check that they are all <b>shifted in the same way</b>;</li><li>count the ones that follow this rule.</li></ol>
<p>Picture the same card lying straight, then crooked. All its details rotate together. Two different cards sometimes share one detail, but without this consistency.</p>
<h2>The comparison settings</h2>
<pre>const MAX_SIDE = 600;          // working size, in pixels
const ORB_FEATURES = 1500;     // maximum number of details
const LOWE_RATIO = 0.75;
const FULL_SCORE_INLIERS = 30; // 30 matching details = 100%</pre><ul><li>The image is shrunk and turned to gray by the <code>sharp</code> library: the calculation is much faster;</li><li><code>LOWE_RATIO</code> rules out ambiguous matches: a detail is kept only if its best match is clearly better than the second;</li><li>details in the right arrangement are called <b>inliers</b>, the ones that “stay in line”.</li></ul>
<h2>Two measurements, the best one wins</h2>
<p>The program compares the artwork alone, then the whole card. The frame and the text look alike on all the cards in a set: so it requires twice as many details for the whole card. The final score is the better of the two.</p>
<h2>Choosing the limits</h2>
<table><tr><th>Score</th><th>Use</th></tr><tr><td>below 30%</td><td>the sale may be set aside</td></tr><tr><td>50% and up</td><td>the alert says “same artwork”</td></tr><tr><td>60% and up</td><td>required when the title gives no number and the name is ambiguous</td></tr></table><p>The lower limit is lenient on purpose. A good card behind a shiny case can drop to 45%. It’s better to let a doubt through than to lose real sales.</p><p>The method has its weaknesses: gold cards, blurry photos, several cards together. So the photo remains one clue among others, with the title, the number, the language and the price.</p>
<h2>A second cook</h2>
<p>This calculation took more than a second on the small machine. Since Node.js has only one thread for your code, the whole site stopped during that time. <code>await</code> changes nothing here: it isn’t waiting, it’s real work.</p>
<p>The solution is a <b>worker</b>, a second thread separate from the first. The site sends it two images, keeps serving visitors, and receives the score later. This course does the same: your JavaScript code runs in a worker, which makes it possible to stop it if it doesn’t finish.</p>
<h2>Messages between the two threads</h2>
<pre>Main thread                        Worker
  puts the request in a queue
  { id, reference, photo } ─────►  downloads, compares
  ◄───────────── { id, score }
  gives the answer</pre><p>The same file plays both roles: it first checks which thread it is in. Only one comparison runs at a time. After 60 seconds without an answer, the worker is stopped, then created again. After five failures, the calculation goes back to the main thread: slower, but it works.</p>
<h2>Resting too</h2>
<p>OpenCV takes up about 100 MB of memory. On a machine that has 1,000, that’s a lot for a tool used now and then. So the worker stops after 3 minutes without work, and restarts when needed.</p>
<h2>“I don’t know” is not “no”</h2>
<p>If the image is unreadable, the result is <code>null</code>, not 0%. Zero would mean “these cards are different” and would get the sale refused. <code>null</code> means “I couldn’t compare.” Mixing up the two would lose good sales.</p>
<h2>An address that can lie</h2>
<p>The image is downloaded from an address taken from a listing. That address could <b>redirect</b> to an internal page of the machine. So the server refuses to follow redirects, with <code>maxRedirects: 0</code>.</p>`,
  ateliers: [{ id: 'null', type: 'javascript', titre: 'Tell zero from unknown', consigne: '<p><code>score</code> is a percentage, or <code>null</code> if the comparison is impossible. Return <code>"to check"</code> for <code>null</code>, <code>"rejected"</code> below 30, and <code>"accepted"</code> otherwise.</p>', indice: 'Start with <code>if (score === null)</code>. Careful: in JavaScript, <code>null &lt; 30</code> is true!',
    depart: 'function decision(score) {\n  if (score < 30) { return "rejected"; }\n  return "accepted";\n}\n\nconsole.log(decision(null));\nconsole.log(decision(12));\nconsole.log(decision(80));', solution: 'function decision(score) {\n  if (score === null) { return "to check"; }\n  if (score < 30) { return "rejected"; }\n  return "accepted";\n}\n\nconsole.log(decision(null));\nconsole.log(decision(12));\nconsole.log(decision(80));',
    attendu: { tests: [{ expression: 'decision(null)', vaut: 'to check', message: 'An impossible comparison must not be rejected.' }, { expression: 'decision(0)', vaut: 'rejected', message: '0% is a real score: the sale must be rejected.' }, { expression: 'decision(80)', vaut: 'accepted', message: '80% should be accepted.' }] } }],
  questions: [
    { id: 'couleurs', q: 'Why did the color comparison fail?', choix: ['It gave almost the same score to everything', 'It was too fast', 'The cards are black and white'], bonne: 0, explication: 'A useful score must separate the good cases from the bad ones.' },
    { id: 'worker', q: 'Why use a worker rather than <code>await</code>?', choix: ['The calculation really occupies the processor', 'It’s shorter to write', '<code>await</code> is forbidden'], bonne: 0, explication: '<code>await</code> helps wait for an outside response, not to compute.' },
    { id: 'nul', q: 'What does <code>null</code> mean here?', choix: ['The images are different', 'The comparison couldn’t be done', 'The images are identical'], bonne: 1, explication: 'It’s the absence of an answer, not a negative answer.' },
    { id: 'seuil', q: 'Why is the lower limit only 30%?', choix: ['Because the calculation is wrong', 'To avoid losing real sales with poor photos', 'To go faster'], bonne: 1, explication: 'Glare and cases lower the score of a good card.' },
    { id: 'redirection', q: 'Why refuse redirects?', choix: ['They could lead to an internal address', 'They are slow', 'They damage the image'], bonne: 0, explication: 'The server can reach pages a stranger must not.' }
  ]
});
