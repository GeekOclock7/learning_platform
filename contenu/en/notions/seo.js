COURS.registre.notion({
  id: 'seo', titre: 'Getting found and shared well', synonymes: ['seo', 'search engine optimization', 'sitemap', 'open graph', 'structured data', 'rss', 'noindex'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '9 min', avant: ['page-html', 'adresse-web', 'json'],
  resume: 'You’ll be able to help a search engine understand a site, and polish the preview of a link.',
  html: String.raw`
<p>A search engine sends robots to read pages, then sorts them. Helping them understand your site is called <b>search engine optimization</b>, or <b>SEO</b>. It doesn’t replace good content: it helps people find it.</p>
<h2>A title and a description per page</h2>
<pre>&lt;title&gt;Desk lamp, 30 dollars&lt;/title&gt;
&lt;meta name="description" content="An adjustable lamp, with photos and reviews."&gt;</pre>
<p>These are often the two texts shown in the results. Each page deserves its own.</p>
<h2>Saying where to go, and where not to</h2>
<ul><li><code>sitemap.xml</code> is the <b>site map</b>: the list of pages to know about;</li><li><code>robots.txt</code> tells robots which parts not to visit;</li><li><code>noindex</code>, inside a page, asks for it not to be shown in the results.</li></ul>
<div class="analogie"><p>A store has a sign, a map of the aisles at the entrance, and a door marked “staff only”.</p></div>
<h2>Describing the content</h2>
<p><b>Structured data</b> tells the engine what the page is about: “this is a review, rated 8 out of 10, of such a book”. It is written inside the page, in a format called <b>JSON-LD</b>. It can make stars appear in the results.</p>
<h2>The shared link</h2>
<p>When you send a link, a title and an image appear. They come from tags called <b>Open Graph</b>, such as <code>og:title</code> and <code>og:image</code>.</p>
<p>Finally, an <b>RSS feed</b> is a file listing the latest posts. Apps read it to tell you about anything new.</p>
<h2>A page’s official address</h2>
<p>The same page can answer at several addresses: with or without a parameter, with or without a trailing slash. To make the search engine keep only one, the page states it:</p>
<pre>&lt;link rel="canonical" href="https://example.com/games/42"&gt;</pre>
<p>That’s the <b>canonical</b> address. For a site in several languages, each version is its own canonical, and <code>hreflang</code> links tie the versions together. The special value <code>x-default</code> names the version to show when no language matches.</p>
<p>The sitemap, <code>sitemap.xml</code>, is written in XML: a lone <code>&amp;</code> is an error there, it’s written <code>&amp;amp;</code>.</p>`,
  ateliers: [
    { id: 'balises', type: 'page', titre: 'Introduce a page', consigne: '<p>This page has no introduction. Give it a <b>title</b> (at least 10 characters) and a <b>description</b> of 160 characters at most.</p>', indice: '<code>&lt;title&gt;Apple pie recipe&lt;/title&gt;</code> and <code>&lt;meta name="description" content="A simple pie, ready in an hour."&gt;</code>', depart: '<title></title>\n<meta name="description" content="">\n<h1>Apple pie</h1>', solution: '<title>Easy apple pie recipe</title>\n<meta name="description" content="A simple pie, ready in an hour, with three ingredients.">\n<h1>Apple pie</h1>', attendu: { tests: [{ expression: 'document.querySelector("title").textContent.trim().length >= 10', vaut: true, message: 'The title should have at least 10 characters.' }, { expression: '(() => { const d = document.querySelector("meta[name=description]").content.trim().length; return d >= 10 && d <= 160; })()', vaut: true, message: 'The description should have between 10 and 160 characters.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Protecting a page with <code>robots.txt</code>.</b> This file is public and only advisory. It even shows where to look. A private page needs a login.</li>
<li><b>Using the same title everywhere.</b> Neither the engine nor the visitor knows which page to choose.</li></ul>`,
  questions: [
    { id: 'plan', q: 'What is <code>sitemap.xml</code> for?', choix: ['Listing the site’s pages', 'Drawing the site', 'Blocking visitors'], bonne: 0, explication: 'It’s a map for search engines.' },
    { id: 'cacher', q: '<code>robots.txt</code> really prevents a stranger from opening a page.', vf: false, explication: 'It’s an instruction. Only a check on the server protects.' },
    { id: 'partage', q: 'Which tags choose the image of a shared link?', choix: ['The <code>h1</code> tags', 'The Open Graph tags', 'The <code>p</code> tags'], bonne: 1, explication: 'For example <code>og:image</code>.' }
  ],
  retenir: ['A title and a description specific to each page.', 'The site map helps, <code>robots.txt</code> doesn’t protect.', 'Open Graph polishes the preview of a shared link.']
});
