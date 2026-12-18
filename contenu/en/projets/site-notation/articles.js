COURS.registre.chapitre({
  id: 'articles', projet: 'site-notation', titre: 'Articles',
  resume: 'You’ll be able to allow bold text and links without opening the door to code.',
  notions: ['injection', 'expression-reguliere', 'texte', 'authentification', 'evenement'],
  exemples: {
    'injection': { section: 'a-small-markup-of-its-own', texte: 'text with formatting that never accepts HTML.' },
    'expression-reguliere': { section: 'a-small-markup-of-its-own', texte: 'two stars recognized as bold.' },
    'texte': { section: 'linking-an-article-to-a-game', texte: 'a title stripped of its accents.' },
    'authentification': { section: 'from-draft-to-publication', texte: 'who can read an article that isn’t published yet.' },
    'evenement': { section: 'counting-a-real-read', texte: 'listening to visibilitychange to pause a timer.' }
  },
  html: String.raw`
<h2>A small markup of its own</h2>
<p>Reviewers want bold text, headings and links. Accepting HTML would be simple… and dangerous: a script could slip in. So the site has its own small markup:</p>
<pre>## A heading
An **important** word and a [link](https://example.com)</pre>
<p>A program splits the text into pieces, recognizes these signs, and React builds the elements. HTML typed by someone is <b>never</b> inserted into the page: it is displayed as text.</p>
<p>Links go through an allowlist: only <code>http</code> and <code>https</code>, or one of the site’s pages. From three headings up, the article gets a table of contents.</p>
<h2>From draft to publication</h2>
<ol><li>The author writes a draft that only they and the administrator see.</li>
<li>If they are “trusted”, they publish it.</li>
<li>Otherwise, they send their text for review.</li>
<li>The administrator publishes it, or refuses it and explains why.</li></ol>
<p>A refusal without a reason is useless: the author wouldn’t know what to fix.</p>
<h2>Linking an article to a game</h2>
<p>An article can mention a game. The site also notices by itself if the game’s title is in the article’s title. But “Pokémon!” and “pokemon” refer to the same game. So the real code simplifies both texts:</p>
<pre>s.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, " ")</pre><ul><li>separate letters from their accents, then remove the accents;</li>
<li>put everything in lowercase;</li>
<li>replace everything else with a space.</li></ul>
<p>The site then looks for the game’s title <b>inside</b> the article’s title.</p>
<h2>Correcting without damaging</h2>
<p>Spelling mistakes are corrected in batches. A file lists each correction, a person rereads it, then a script applies them. It follows three careful rules:</p>
<ul><li>a text is only replaced if it appears <b>exactly once</b>; otherwise, it is skipped and reported;</li>
<li>everything happens in a transaction: all, or nothing;</li>
<li>the batch is noted as done, so it is never applied twice.</li></ul>
<h2>Counting a real read</h2>
<p>A read is only counted if the page has been <b>visible</b> for a little while. A timer starts when the tab is in the foreground, stops if it goes to the background, and the signal is sent only once. Here’s the structure, with the filtering details removed:</p><pre>useEffect(() =&gt; {
  let timer, sent = false;
  const arm = () =&gt; {
    clearTimeout(timer);
    if (sent || document.visibilityState !== "visible") return;
    timer = setTimeout(() =&gt; {
      sent = true;
      fetch("/api/articles/" + id + "/vue", { method: "POST", keepalive: true }).catch(() =&gt; {});
    }, DELAY);
  };
  arm();
  document.addEventListener("visibilitychange", arm);
  return () =&gt; { clearTimeout(timer); document.removeEventListener("visibilitychange", arm); };
}, [id]);</pre><p><code>keepalive</code> lets the request go even if the page closes. The component displays nothing, uses no cookie or storage, and the server does extra filtering.</p>`,
  ateliers: [
    { id: 'exercice-gras', type: 'javascript', titre: 'Escape first, format next', consigne: '<p>Simplified version for the course, which builds text. <code>format</code> must first replace <code>&lt;</code> with <code>&amp;lt;</code>, then change <code>**word**</code> into <code>&lt;b&gt;word&lt;/b&gt;</code>.</p>', indice: 'Add the first replacement before the other: <code>text.replace(/&lt;/g, "&amp;lt;").replace(/\\*\\*(.+?)\\*\\*/g, "&lt;b&gt;$1&lt;/b&gt;")</code>', depart: 'function format(text) {\n  return text.replace(/\\*\\*(.+?)\\*\\*/g, "<b>$1</b>");\n}\n\nconsole.log(format("An **important** word"));\nconsole.log(format("<script>trap()</script>"));', solution: 'function format(text) {\n  return text.replace(/</g, "&lt;").replace(/\\*\\*(.+?)\\*\\*/g, "<b>$1</b>");\n}\n\nconsole.log(format("An **important** word"));\nconsole.log(format("<script>trap()</script>"));', attendu: { tests: [{ expression: 'format("An **important** word")', vaut: 'An <b>important</b> word', message: 'The word between stars should be bold.' }, { expression: 'format("<script>").includes("<script>")', vaut: false, message: 'A tag written by someone must never stay as is.' }] }, bravo: 'The order matters: the other way around, your own <b> tags would be escaped too.' }
  ],
  questions: [
    { id: 'gras', q: 'Why not accept HTML in articles?', choix: ['A script could hide in it', 'HTML is too slow', 'Reviewers don’t know it'], bonne: 0, explication: 'The site only recognizes a few simple signs.' },
    { id: 'brouillon', q: 'Who sees a draft?', choix: ['Everyone', 'Its author and the administrator', 'Registered readers'], bonne: 1, explication: 'It only becomes public once published.' },
    { id: 'accents', q: 'Removing accents helps compare two titles.', vf: true, explication: '“Pokémon” and “pokemon” become identical.' },
    { id: 'lecture-visible', q: 'Why listen to <code>visibilitychange</code>?', choix: ['To pause the timer when the tab is hidden', 'To change the color', 'To load images'], bonne: 0, explication: 'A background tab isn’t being read.' },
    { id: 'lecture-keepalive', q: 'What is <code>keepalive: true</code> for?', choix: ['Keeping the session', 'Letting the request go even if the page closes', 'Retrying the request'], bonne: 1, explication: 'The signal isn’t lost.' }
  ]
});
