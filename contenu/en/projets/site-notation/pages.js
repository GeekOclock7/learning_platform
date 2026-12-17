COURS.registre.chapitre({
  id: 'pages', projet: 'site-notation', titre: 'The pages',
  resume: 'You’ll know why most pages are built on the server.',
  notions: ['framework-web', 'react', 'graphique-svg', 'page-unique'],
  exemples: {
    'framework-web': { section: 'three-kinds-of-files', texte: 'pages, interactive pieces and data.' },
    'react': { section: 'three-kinds-of-files', texte: 'the few pieces that run in the browser.' },
    'graphique-svg': { section: 'a-radar-chart-without-a-library', texte: 'a chart drawn before it is sent.' },
    'page-unique': { section: 'always-up-to-date', texte: 'the other choice: finished pages rather than a screen filled in afterward.' }
  },
  html: String.raw`
<h2>Three kinds of files</h2>
<table><tr><th>Kind</th><th>Examples</th><th>Where it runs</th></tr>
<tr><td>Page</td><td>rankings, a game’s page, an article</td><td>on the server</td></tr>
<tr><td>Interactive piece</td><td>rating grid, theme button</td><td>in the browser too</td></tr>
<tr><td>Data route</td><td>game search, RSS feed</td><td>on the server</td></tr></table>
<p>The site has about fifty pages and routes. Most of them read the database and send back finished HTML. Only the pieces that react to a click send JavaScript to the browser.</p>
<h2>An action that checks everything</h2>
<p>Deleting a comment goes through a server action. Here is the principle, rewritten for the course:</p>
<pre>async function deleteComment(number) {
  const me = await loggedInMember();           // 1. who is asking?
  const comment = read(validNumber(number));   // 2. is the value correct?
  if (!comment || comment.author !== me.id) return; // 3. is it theirs?
  remove(comment);
  refresh(comment.game);                       // 4. update the page
}</pre>
<p>The button only shows on your own comments. That isn’t enough: someone could call the action with another comment’s number. So the third line is the real protection.</p>
<h2>A radar chart without a library</h2>
<p>A game’s page shows its categories on a spiderweb-shaped chart, a <b>radar chart</b>. At first, it came from a library of about 96 KB, loaded by every visitor.</p>
<p>It is now drawn in SVG <b>on the server</b>. The visitor only receives the drawing, and no JavaScript for it.</p>
<p>Another important detail: an N/A category has <b>no axis</b>. An axis at zero would suggest a very bad score. A chart can also mislead without meaning to.</p>
<h2>Always up to date</h2>
<p>Next.js can build a page once, then serve the same one to everyone. It’s fast, but a new review wouldn’t appear right away. So the site asks for these pages to be rebuilt on each visit:</p>
<pre>export const dynamic = "force-dynamic";</pre>
<p>With a small local database, this stays fast. A site with many more visitors might choose differently.</p>`,
  ateliers: [],
  questions: [
    { id: 'verifier', q: 'The “Delete” button is hidden from other members. Why check again on the server?', choix: ['The action can be called without the button', 'The button is slow', 'There’s no need'], bonne: 0, explication: 'Hiding isn’t protecting.' },
    { id: 'radar', q: 'Why draw the radar chart on the server?', choix: ['It’s bigger', 'The visitor downloads less code', 'SVG requires it'], bonne: 1, explication: 'They only receive the drawing.' },
    { id: 'axe', q: 'An N/A category appears at zero on the radar chart.', vf: false, explication: 'It has no axis: zero would be misleading.' }
  ]
});
