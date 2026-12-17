COURS.registre.notion({
  id: 'adresse-web', titre: 'Reading a web address', synonymes: ['url', 'link', 'anchor', 'query string'],
  theme: 'web', niveau: 'débutant', duree: '7 min', avant: ['client-serveur', 'nom-de-domaine', 'langages-web'],
  resume: 'You’ll be able to say what each part of an address is for.',
  html: String.raw`
<p>A web address is also called a <b>URL</b>. It points to one precise page among billions. Take this one:</p>
<pre>https://example.com/books/3?sort=price&amp;page=2#reviews</pre>
<table><tr><th>Part</th><th>Name</th><th>Role</th></tr><tr><td><code>https</code></td><td>protocol</td><td>how to talk to the server</td></tr><tr><td><code>example.com</code></td><td>domain</td><td>the site’s name</td></tr><tr><td><code>/books/3</code></td><td>path</td><td>the page you want on that site</td></tr><tr><td><code>?sort=price&amp;page=2</code></td><td>parameters</td><td>settings, separated by <code>&amp;</code></td></tr><tr><td><code>#reviews</code></td><td>anchor</td><td>a place in the page</td></tr></table>
<div class="analogie"><p>It’s like a mailing address: the country, the city, the street, the number. Each part is a little more precise.</p></div>
<h2>Settings you can share</h2>
<p>Parameters are part of the link. If you send <code>?sort=price</code> to a friend, they see the same list in the same order. The anchor stays in the browser: the server never receives it.</p>
<h2>Special characters</h2>
<p>A space or an accent can’t be written as is. It gets <b>encoded</b>: <code>&eacute;</code> becomes <code>%C3%A9</code>. JavaScript handles this with <code>encodeURIComponent</code>.</p>`,
  ateliers: [
    { id: 'decouper', type: 'javascript', titre: 'Split an address', consigne: '<p><code>new URL</code> splits an address for you. Replace the <code>return</code> line of <code>readSort</code> to return the value of the <code>sort</code> parameter.</p>', indice: '<code>return u.searchParams.get("sort");</code>', depart: 'function readSort(address) {\n  const u = new URL(address);\n  return u.pathname;\n}\n\nconsole.log(readSort("https://example.com/books?sort=price&page=2"));', solution: 'function readSort(address) {\n  const u = new URL(address);\n  return u.searchParams.get("sort");\n}\n\nconsole.log(readSort("https://example.com/books?sort=price&page=2"));', attendu: { tests: [{ expression: 'readSort("https://example.com/books?sort=price&page=2")', vaut: 'price', message: 'The “sort” parameter is “price”.' }, { expression: 'readSort("https://example.com/books?page=2&sort=title#top")', vaut: 'title', message: 'The order of the parameters must not matter.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Putting a secret in an address.</b> It stays in the browser’s history and in the servers’ logs.</li>
<li><b>Trusting the name you see.</b> In <code>example.com.unknown.example</code>, the real domain is at the end, right before the first <code>/</code>.</li></ul>`,
  questions: [
    { id: 'chemin', q: 'In <code>https://example.com/contact?topic=help</code>, what is the path?', choix: ['<code>example.com</code>', '<code>/contact</code>', '<code>topic=help</code>'], bonne: 1, explication: 'It comes after the domain and stops at the <code>?</code>.' },
    { id: 'ancre', q: 'The anchor, after <code>#</code>, is sent to the server.', vf: false, explication: 'Only the browser uses it, to go to the right place.' },
    { id: 'secret', q: 'Why shouldn’t you put a password in an address?', choix: ['It would stay in the history and the logs', 'It would be too long', 'Digits are forbidden'], bonne: 0, explication: 'An address is easily copied and shared.' }
  ],
  retenir: ['Protocol, domain, path, parameters, anchor.', 'Parameters are settings shared along with the link.', 'Never a secret in an address.']
});
