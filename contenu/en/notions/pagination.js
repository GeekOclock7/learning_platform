COURS.registre.notion({
  id: 'pagination', titre: 'Splitting a long list into pages', synonymes: ['pagination', 'next page', 'limit offset', 'rest'],
  theme: 'web', niveau: 'intermédiaire', duree: '7 min', avant: ['api', 'sql-trier'],
  resume: 'You’ll be able to request a long list piece by piece, without missing anything.',
  html: String.raw`
<p>A search finds 10,000 results. Sending them all at once would be slow for the server, the network and the screen. So they are split into <b>pages</b>, of 50 for example.</p>
<h2>With SQL</h2>
<pre>SELECT * FROM listings ORDER BY id LIMIT 50 OFFSET 100;</pre>
<p><code>LIMIT</code> sets the page size, <code>OFFSET</code> the number of rows to skip. So this line gives the third page. Without <code>ORDER BY</code>, the order isn’t guaranteed, and a row could appear twice.</p>
<h2>With an API</h2>
<p>An API organized around clear addresses, like <code>/api/listings</code>, is often called <b>REST</b>. It returns one page and says how to get the next one:</p>
<pre>{ "results": [ … ], "total": 10000, "next": "/api/listings?page=4" }</pre>
<div class="analogie"><p>A thick phone book isn’t read in one go: you turn the pages, and each page says where the next one starts.</p></div>
<h2>Lists that move</h2>
<p>If items arrive while you’re reading, an offset by number can skip or repeat a row. So you note the <b>last item seen</b>, and ask for “those that come after”. It’s more reliable for long lists.</p>`,
  ateliers: [
    { id: 'page', type: 'sql', titre: 'The second page', consigne: '<p>Pages have <b>2</b> rows. Display the <b>title</b> of the books on the <b>second</b> page, sorted by <code>id</code>.</p>', indice: '<code>SELECT title FROM books ORDER BY id LIMIT 2 OFFSET 2;</code>', base: 'CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT); INSERT INTO books VALUES (1,\'The Lighthouse\'),(2,\'The Hill\'),(3,\'Clear Night\'),(4,\'The Garden\'),(5,\'The Storm\');', depart: 'SELECT title FROM books;', solution: 'SELECT title FROM books ORDER BY id LIMIT 2 OFFSET 2;', attendu: { resultat: [['Clear Night'], ['The Garden']] } }
  ],
  pieges: String.raw`<ul><li><b>Forgetting the order.</b> Without a fixed sort, two pages can overlap.</li>
<li><b>Requesting every page at once.</b> You’re back to the original problem, and maybe a service limit.</li></ul>`,
  questions: [
    { id: 'pourquoi', q: 'Why split into pages?', choix: ['To avoid sending everything at once', 'To hide data', 'To go slower'], bonne: 0, explication: 'Each request stays light.' },
    { id: 'offset', q: 'With pages of 20, which <code>OFFSET</code> for page 3?', choix: ['20', '40', '60'], bonne: 1, explication: 'You skip the first two pages: 2 × 20.' },
    { id: 'suivante', q: 'How do you avoid missing items in a list that changes?', choix: ['Reload everything', 'Ask for the items after the last one seen', 'Read at random'], bonne: 1, explication: 'A fixed landmark beats a row number.' }
  ],
  retenir: ['A long list is read page by page.', '<code>LIMIT</code> and <code>OFFSET</code>, always with <code>ORDER BY</code>.', 'For a moving list, start again from the last item seen.']
});
