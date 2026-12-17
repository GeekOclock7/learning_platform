COURS.registre.notion({
  id: 'http', titre: 'HTTP and HTTPS', synonymes: ['http', 'https', 'request', 'status code'],
  theme: 'web', niveau: 'débutant', duree: '10 min', avant: ['client-serveur', 'port'],
  resume: 'You’ll know what a browser and a server say to each other, and what a 404 or 500 error means.',
  html: String.raw`
<p>To understand each other, the client and the server follow the same rules. A set of rules like this is called a <b>protocol</b>. The one for the web is called <b>HTTP</b>.</p>
<div class="analogie"><p>To order a pizza by phone, you say what you want, then at what address, and they answer “OK” or “we’re out of that”. Everyone follows roughly the same order, so everyone understands each other.</p></div>
<h2>The request</h2>
<pre>GET /recipes/pie</pre>
<p>It starts with a <b>method</b>, that is, the action you want, then the location of what you’re asking for.</p>
<table><tr><th>Method</th><th>Action</th></tr><tr><td><code>GET</code></td><td>get something, without changing anything</td></tr>
<tr><td><code>POST</code></td><td>send information, for example a form</td></tr><tr><td><code>PUT</code></td><td>replace or update</td></tr><tr><td><code>DELETE</code></td><td>delete</td></tr></table>
<h2>The response</h2>
<p>The server sends back a <b>status code</b>, a number that sums up what happened, and often some content. <b>The first digit is enough to understand</b>:</p>
<table><tr><th>Code</th><th>Meaning</th><th>Examples</th></tr>
<tr><td>2…</td><td>everything is fine</td><td><code>200</code>: here’s the page</td></tr>
<tr><td>3…</td><td>go look elsewhere, or use your copy</td><td><code>301</code>: the page has moved</td></tr>
<tr><td>4…</td><td>there’s a problem with the request</td><td><code>403</code>: forbidden; <code>404</code>: not found</td></tr>
<tr><td>5…</td><td>the server has a problem</td><td><code>500</code>: error in the program</td></tr></table>
<h2>The S in HTTPS</h2>
<p>With plain HTTP, messages travel in the clear: someone along the way could read them. <b>HTTPS</b> <b>encrypts</b> them, that is, makes them unreadable to everyone except you and the server. It’s like going from a postcard to a sealed envelope.</p>
<h2>Other useful codes</h2>
<ul><li><code>302</code> or <code>307</code>: the page is elsewhere <b>for now</b>; <code>301</code> or <code>308</code>, forever;</li><li><code>401</code>: “I don’t know who you are”; <code>403</code>: “I know, but you’re not allowed”;</li><li><code>429</code>: too many requests in a short time;</li><li><code>503</code>: the service is stopped or overloaded for the moment.</li></ul>`,
  ateliers: [{
    id: 'journal', type: 'terminal', systeme: 'linux', titre: 'Find the broken page',
    consigne: '<p>Some visitors see a server error. In <code>visits.txt</code>, display only the lines with the code <code>500</code>.</p>',
    indice: 'Search for the number in the file: <code>grep 500 visits.txt</code>.',
    fichiers: { 'visits.txt': 'GET /home 200\nGET /photos 200\nPOST /contact 500\nGET /old-page 404\nPOST /contact 500\n' },
    solution: ['grep 500 visits.txt'], attendu: [{ affiche: 'POST /contact 500\nPOST /contact 500' }], bravo: 'The problem comes from the contact form, on the server side.'
  }],
  pieges: String.raw`<ul><li><b>The padlock doesn’t mean “honest site”.</b> It shows that the conversation is encrypted. A scam can use HTTPS too.</li>
<li><b>404 doesn’t mean the site is down.</b> The server did answer: it’s that particular page that doesn’t exist.</li></ul>`,
  questions: [
    { id: 'code404', q: 'What does <code>404</code> mean?', choix: ['The server is off', 'What you asked for can’t be found', 'You aren’t connected to the Internet'], bonne: 1, explication: 'The server answered, but it finds nothing at this address. If it were off, no code would arrive.' },
    { id: 'code500', q: 'A code that starts with 5 points to a problem…', choix: ['in your request', 'in your browser', 'on the server side'], bonne: 2, explication: '4…: there’s a problem with the request. 5…: the server failed to do its job.' },
    { id: 'get', q: 'Which method is used to read a page?', choix: ['<code>GET</code>', '<code>DELETE</code>', '<code>POST</code>'], bonne: 0, explication: '<i>Get</i> means “obtain”. This method must not change anything.' },
    { id: 'cadenas', q: 'A site that uses HTTPS is always trustworthy.', vf: false, explication: 'HTTPS protects the messages on their way. It says nothing about the site’s honesty.' }
  ],
  retenir: ['HTTP is the set of rules that the browser and the server use.', '2: all is well; 4: problem in the request; 5: problem on the server.', 'HTTPS stops others from reading the conversation.']
});
