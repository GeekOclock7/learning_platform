COURS.registre.notion({
  id: 'page-html', titre: 'Writing a page in HTML', synonymes: ['tag', 'attribute'],
  theme: 'page-web', niveau: 'débutant', duree: '10 min', avant: ['langages-web'],
  resume: 'You’ll be able to write a heading, a text, a list and a link, and see your page appear.',
  html: String.raw`
<p>In <a href="#/notion/langages-web">HTML</a>, you wrap each piece of text in a <b>tag</b> that says what it is.</p>
<pre>&lt;h1&gt;My recipe&lt;/h1&gt;
&lt;p&gt;An &lt;strong&gt;easy&lt;/strong&gt; pie.&lt;/p&gt;</pre>
<p>The opening tag <code>&lt;p&gt;</code> starts the paragraph, the closing tag <code>&lt;/p&gt;</code> ends it. Together they form an <b>element</b>.</p>
<div class="analogie"><p>They’re labeled boxes. “Heading”, “paragraph”, “list”: the browser reads the label to know what to do with the content. A box can contain other boxes.</p></div>
<h2>Useful tags</h2>
<table><tr><th>Tag</th><th>Role</th></tr><tr><td><code>h1</code>, <code>h2</code>, <code>h3</code></td><td>headings, from the most important to the least important</td></tr><tr><td><code>p</code></td><td>paragraph</td></tr><tr><td><code>ul</code> and <code>li</code></td><td>list, and each item of the list</td></tr>
<tr><td><code>a</code></td><td>link</td></tr><tr><td><code>img</code></td><td>image</td></tr><tr><td><code>button</code></td><td>button</td></tr></table>
<h2>Attributes</h2>
<p>A tag can carry extra details, called <b>attributes</b>:</p>
<pre>&lt;a href="https://example.com"&gt;Visit the site&lt;/a&gt;
&lt;img src="pie.jpg" alt="An apple pie"&gt;</pre>
<p><code>href</code> gives the destination of the link and <code>src</code> the location of the image. <code>alt</code> describes the image for people who can’t see it. <code>img</code> has no closing tag, because it doesn’t contain any text.</p>`,
  ateliers: [{ id: 'recette', type: 'page', titre: 'Your first page', consigne: '<p>Under the heading, add a <code>ul</code> list with <b>three</b> ingredients, each in an <code>li</code>. Then add a link to <code>https://example.com</code>.</p>',
    indice: 'A list: <code>&lt;ul&gt;&lt;li&gt;Flour&lt;/li&gt;…&lt;/ul&gt;</code>. A link: <code>&lt;a href="https://example.com"&gt;Visit&lt;/a&gt;</code>.',
    depart: '<h1>My pie</h1>\n', solution: '<h1>My pie</h1>\n<ul>\n  <li>Flour</li>\n  <li>Butter</li>\n  <li>Apples</li>\n</ul>\n<a href="https://example.com">See the recipe</a>',
    attendu: { tests: [{ expression: '!!document.querySelector("h1")', vaut: true, message: 'Keep the h1 heading.' }, { expression: 'document.querySelectorAll("ul > li").length', vaut: 3, message: 'You need a ul list with exactly three li.' }, { expression: '[...document.querySelectorAll("a")].some(a => a.getAttribute("href").replace(/\\/$/, "") === "https://example.com" && a.textContent.trim() !== "")', vaut: true, message: 'The link to https://example.com is missing, with some text to click.' }] }, bravo: 'You’ve just written a real web page.' }],
  pieges: String.raw`<ul><li><b>Forgetting the closing tag.</b> The browser guesses what comes next, sometimes wrongly: the whole rest of the page can turn into a heading.</li>
<li><b>Picking a tag for its size.</b> <code>h1</code> means “main heading”, not “big text”. Size is set in CSS.</li></ul>`,
  questions: [
    { id: 'ferme', q: 'How does a paragraph end?', choix: ['<code>&lt;p&gt;</code>', '<code>&lt;/p&gt;</code>', '<code>&lt;p/&gt;</code>'], bonne: 1, explication: 'The closing tag has a slash right after the first sign.' },
    { id: 'lien', q: 'In <code>&lt;a href="…"&gt;</code>, what does <code>href</code> hold?', choix: ['The color of the link', 'The destination of the link', 'The text of the link'], bonne: 1, explication: 'The text to click goes between the two tags.' },
    { id: 'alt', q: 'What is <code>alt</code> for on an image?', choix: ['To describe it for those who can’t see it', 'To enlarge it', 'To protect it'], bonne: 0, explication: 'It’s read by screen readers, and shown if the image doesn’t load.' }
  ],
  retenir: ['A tag says what a piece of the page is.', 'Almost every tag opens and closes.', 'Attributes add details, like the destination of a link.']
});
