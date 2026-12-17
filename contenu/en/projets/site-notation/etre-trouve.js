COURS.registre.chapitre({
  id: 'etre-trouve', projet: 'site-notation', titre: 'Getting found and shared',
  resume: 'You’ll know what the site tells search engines and social networks.',
  notions: ['seo', 'mesure-audience', 'donnees-personnelles', 'injection'],
  exemples: {
    'seo': { section: 'talking-to-search-engines', texte: 'a site map, and pages that stay out of sight.' },
    'mesure-audience': { section: 'counting-without-getting-in-the-way', texte: 'named events, and a page that works without them.' },
    'donnees-personnelles': { section: 'counting-an-article-s-reads', texte: 'a hash kept for one day only, in memory.' },
    'injection': { section: 'stars-in-the-results', texte: 'one character replaced so a tag is never closed.' }
  },
  html: String.raw`
<h2>Talking to search engines</h2>
<ul><li>The <b>site map</b> lists the public pages, the reviews and the published articles;</li>
<li><code>robots.txt</code> asks robots to avoid the rating area, the login and the search;</li>
<li>private pages carry <code>noindex</code>: they must not appear in the results.</li></ul>
<p>Two addresses can show the same comparison: game 3 against game 7, or the reverse. The site always picks the same one, called <b>canonical</b>, with the smaller number first. So the search engine sees only one page.</p>
<h2>Stars in the results</h2>
<p>Each game page contains structured data: “this is a review, of this game, with this rating”. It is written in JSON, inside a <code>&lt;script&gt;</code> tag.</p>
<p>There is a hidden trap. If a title contained <code>&lt;/script&gt;</code>, it would close the tag, and the rest would be read as HTML. So the project replaces every <code>&lt;</code> sign:</p>
<pre>return JSON.stringify(data).replace(/&lt;/g, "\\u003c");</pre>
<p>To JSON, <code>\u003c</code> and <code>&lt;</code> are the same character. To a browser looking for a tag, they aren’t.</p>
<h2>One image per game</h2>
<p>When you share a game page, the preview shows the cover and the rating. The server builds this image for each game. The share buttons also prepare a text that respects the length each network allows.</p>
<h2>Counting without getting in the way</h2>
<p>The site counts a few named actions, like “share” or “sign-up”. If the measurement tool is missing or blocked, nothing happens. A comment in the code sums it up: measuring must never get in the page’s way.</p>
<h2>Counting an article’s reads</h2>
<p>Each article shows how many times it was read. The server counts only once per person per day. It calculates a hash, mixed with a secret chosen at random <b>every day</b>, and keeps it only in memory.</p>
<p>The database receives a total, nothing else. The next day, there is no way to link visits together.</p>`,
  ateliers: [],
  questions: [
    { id: 'etoiles', q: 'What is structured data for?', choix: ['Describing the page to search engines', 'Decorating the page', 'Protecting the page'], bonne: 0, explication: 'It says this is a review, with its rating.' },
    { id: 'prive', q: 'The site keeps the IP address of each person who reads an article.', vf: false, explication: 'It keeps a hash in memory, for one day, and a total in the database.' },
    { id: 'script', q: 'Why replace <code>&lt;</code> in this JSON?', choix: ['To save space', 'So a title can’t close the tag', 'To translate it'], bonne: 1, explication: 'It’s a protection against injection.' }
  ]
});
