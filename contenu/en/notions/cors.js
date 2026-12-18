COURS.registre.notion({
  id: 'cors', titre: 'CORS: who can call your API?', synonymes: ['cors', 'origin', 'same origin', 'cross-origin'],
  theme: 'securite', niveau: 'avancé', duree: '8 min', avant: ['http', 'demander-donnees', 'session-cookie'],
  resume: 'You’ll know why a browser sometimes refuses a response, and what CORS really protects.',
  html: String.raw`
<p>You’re logged in to your bank in one tab. In another, a malicious page tries to read your accounts with <code>fetch</code>. The browser stops it: a page can’t read another site’s responses. That’s the <b>same-origin</b> rule.</p>
<h2>The origin</h2>
<p>The origin is the protocol, the domain and the port:</p>
<table><tr><th>Address</th><th>Same origin as <code>https://example.com</code>?</th></tr><tr><td><code>https://example.com/games</code></td><td>yes</td></tr><tr><td><code>http://example.com</code></td><td>no, another protocol</td></tr><tr><td><code>https://api.example.com</code></td><td>no, another domain</td></tr></table>
<p>Even on your machine, <code>http://localhost:3000</code> and <code>http://127.0.0.1:3000</code> are two different origins: the names aren’t the same.</p>
<h2>Opening one precise door</h2>
<p>Sometimes you <b>want</b> another site to read your responses. The server announces it with a header:</p>
<pre>Access-Control-Allow-Origin: https://my-other-site.example</pre>
<p>That’s <b>CORS</b>. The header holds only one origin: the server keeps the list of allowed origins, and sends back the request’s origin if it’s on the list. Never <code>*</code> for private data.</p>
<h2>What CORS doesn’t do</h2>
<p>CORS is enforced by the <b>browser</b>. A program, or a terminal with curl, ignores it and reads everything. So CORS never replaces a real check: a required login and permissions checked on the server.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Using <code>*</code> to silence the error.</b> You open your door to every site. Only list the useful origins.</li>
<li><b>Believing CORS protects your API.</b> It protects visitors from a malicious page, not your server.</li></ul>`,
  questions: [
    { id: 'origine', q: 'Do <code>https://example.com</code> and <code>https://api.example.com</code> have the same origin?', choix: ['Yes', 'No, the domain is different', 'Only on Sundays'], bonne: 1, explication: 'A subdomain is another origin.' },
    { id: 'qui', q: 'Who enforces CORS?', choix: ['The browser', 'The bank’s server', 'The terminal'], bonne: 0, explication: 'It’s the one that refuses to give the response to the page.' },
    { id: 'protege', q: 'CORS prevents a program from calling your API.', vf: false, explication: 'A program ignores it. Only the login and permissions protect.' }
  ],
  retenir: ['A page can’t read responses from another origin.', 'CORS lists the origins allowed to read.', 'The real protection stays on the server.']
});
