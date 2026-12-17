COURS.registre.notion({
  id: 'entetes-securite', titre: 'Giving the browser instructions', synonymes: ['security headers', 'CSP', 'Content-Security-Policy', 'HSTS', 'clickjacking'],
  theme: 'securite', niveau: 'avancé', duree: '9 min', avant: ['injection', 'http'],
  resume: 'You’ll know what security headers are for, and be able to read a list of allowed sources.',
  html: String.raw`
<p>With every response, a server sends <b>headers</b>: small pieces of information the visitor doesn’t see. Some are security instructions. The browser is the one that applies them.</p>
<div class="analogie"><p>A hotel manager leaves a note at the front desk: “no unknown delivery people upstairs”. If someone gets in by mistake, they’ll be stopped further on.</p></div>
<h2>The guest list: CSP</h2>
<p>The <b>Content-Security-Policy</b>, or <b>CSP</b>, says where the page may load each thing from. Everything else is refused.</p>
<pre>Content-Security-Policy: default-src 'self'; img-src 'self' https://images.example.com</pre>
<ul><li><code>default-src 'self'</code>: by default, only this site;</li><li><code>img-src</code>: for images, this site and one more address;</li><li><code>script-src</code> does the same for scripts. If it’s missing, as here, <code>default-src</code> applies.</li></ul>
<p>If an attacker manages to slip in a script from elsewhere, the browser doesn’t load it. So the CSP is a <b>second barrier</b>, behind the escaping of text.</p>
<h2>Other useful instructions</h2>
<table><tr><th>Header</th><th>What it prevents</th></tr><tr><td><code>X-Frame-Options: DENY</code></td><td>another site showing yours in an invisible frame to trap clicks</td></tr><tr><td><code>X-Content-Type-Options: nosniff</code></td><td>the browser guessing a file’s type and running fake text</td></tr><tr><td><code>Strict-Transport-Security</code></td><td>going back to HTTP, without encryption</td></tr><tr><td><code>Referrer-Policy</code></td><td>telling other sites which page you were reading</td></tr><tr><td><code>Permissions-Policy</code></td><td>using the camera or microphone for no reason</td></tr></table>`,
  ateliers: [
    { id: 'liste', type: 'javascript', titre: 'Apply the list', consigne: '<p>Play the role of the browser. <code>isAllowed</code> must say whether a script’s address starts with one of the permitted sources.</p>', indice: '<code>return sources.some(s =&gt; address.startsWith(s));</code> : <code>some</code> answers true if at least one item fits.', depart: 'const sources = ["https://example.com/", "https://images.example.com/"];\n\nfunction isAllowed(address) {\n  return true;\n}\n\nconsole.log(isAllowed("https://example.com/menu.js"));\nconsole.log(isAllowed("https://unknown.example/trap.js"));', solution: 'const sources = ["https://example.com/", "https://images.example.com/"];\n\nfunction isAllowed(address) {\n  return sources.some(s => address.startsWith(s));\n}\n\nconsole.log(isAllowed("https://example.com/menu.js"));\nconsole.log(isAllowed("https://unknown.example/trap.js"));', attendu: { tests: [{ expression: 'isAllowed("https://example.com/menu.js")', vaut: true, message: 'A script from the site should be accepted.' }, { expression: 'isAllowed("https://unknown.example/trap.js")', vaut: false, message: 'A script from an unknown site should be refused.' }, { expression: 'isAllowed("https://example.com.unknown.example/x.js")', vaut: false, message: 'Watch out for addresses that imitate the start of the name.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Allowing everything so that “it works”.</b> A CSP that accepts any source no longer protects anything.</li>
<li><b>Turning on a strict CSP all at once.</b> It may block your own scripts. There is a mode that reports without blocking, so you can try first.</li></ul>`,
  questions: [
    { id: 'qui', q: 'Who applies these instructions?', choix: ['The server', 'The visitor’s browser', 'The disk'], bonne: 1, explication: 'The server sends them, the browser follows them.' },
    { id: 'csp', q: 'With <code>script-src \'self\'</code>, a script from another site is…', choix: ['refused', 'loaded more slowly', 'shown as text'], bonne: 0, explication: '<code>\'self\'</code> means the site itself, and nothing else.' },
    { id: 'suffit', q: 'With a CSP, you no longer need to escape visitors’ text.', vf: false, explication: 'It’s a second barrier. You always keep the first one.' }
  ],
  retenir: ['The server sends instructions, the browser applies them.', 'The CSP lists the allowed sources.', 'It adds to other protections without replacing them.']
});
