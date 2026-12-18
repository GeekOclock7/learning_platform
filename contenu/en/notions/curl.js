COURS.registre.notion({
  id: 'curl', titre: 'Speaking HTTP from the terminal', synonymes: ['curl', 'command-line request', 'wget'],
  theme: 'web', niveau: 'intermédiaire', duree: '7 min', avant: ['http', 'lire-commande'],
  resume: 'You’ll be able to send a request to a site without a browser, and read its response.',
  html: String.raw`
<p>A browser sends HTTP requests and displays the response nicely. <b>curl</b> does the same thing in the terminal, and shows the raw response. It’s the ideal tool for checking a server.</p>
<pre>curl http://localhost:3000</pre>
<p>This line requests the home page of the site running on your machine, and shows what it answers.</p>
<h2>Useful options</h2>
<table><tr><th>Option</th><th>Effect</th></tr><tr><td><code>-i</code></td><td>also shows the response’s code and headers</td></tr><tr><td><code>-s</code></td><td>silent: no progress bar</td></tr><tr><td><code>-o file</code></td><td>saves the response in a file</td></tr><tr><td><code>-L</code></td><td>follows redirects</td></tr><tr><td><code>-X POST -d '…'</code></td><td>sends data</td></tr></table>
<h2>Just the code</h2>
<pre>curl -s -o /dev/null -w '%{http_code}' https://example.com/</pre>
<p><code>/dev/null</code> is a trash can: the content is thrown away. <code>-w</code> only shows the code, for example <code>200</code>. A monitoring script needs nothing else.</p>`,
  ateliers: [
    { id: 'verifier', type: 'terminal', systeme: 'linux', titre: 'Does the site respond?', consigne: '<p>A site runs on this machine, on port 3000. Ask it for its home page with curl.</p>', indice: '<code>curl http://localhost:3000</code>', machine: { services: { site: { etat: 'active', port: 3000, reponse: 'Welcome to the site', journal: ['Service started'] } } }, solution: ['curl http://localhost:3000'], attendu: [{ affiche: 'Welcome to the site' }], bravo: 'It’s the first check to make when a site seems down.' }
  ],
  pieges: String.raw`<ul><li><b>Pasting <code>curl … | bash</code> without thinking.</b> This line downloads a script and runs it at once, without you reading it. Download it first, read it, then run it.</li>
<li><b>Putting a secret on the command line.</b> It stays in the terminal’s history.</li></ul>`,
  questions: [
    { id: 'quoi', q: 'What does <code>curl http://localhost:3000</code> do?', choix: ['It requests the page and shows the response', 'It installs a site', 'It stops the server'], bonne: 0, explication: 'It’s a browser without a window.' },
    { id: 'code', q: 'Which option shows the response code and headers?', choix: ['<code>-o</code>', '<code>-i</code>', '<code>-L</code>'], bonne: 1, explication: 'Handy to spot a <code>404</code> or a <code>302</code>.' },
    { id: 'tube', q: 'Why be wary of <code>curl address | bash</code>?', choix: ['It’s slow', 'The file is too big', 'The script runs without you having read it'], bonne: 2, explication: 'Always read before running.' }
  ],
  retenir: ['curl sends an HTTP request from the terminal.', '<code>-i</code> shows the code and headers.', 'Read a script before running it.']
});
