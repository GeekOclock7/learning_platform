COURS.registre.notion({
  id: 'demandes-piegees', titre: 'Beware of tricked requests', synonymes: ['csrf', 'ssrf', 'session fixation', 'account enumeration'],
  theme: 'securite', niveau: 'avancé', duree: '8 min', avant: ['session-cookie', 'http', 'limiter-essais'],
  resume: 'You’ll be able to recognize the traps that turn an honest browser or server against you.',
  html: String.raw`
<p>Some attacks break nothing. They make someone honest act in the attacker’s place.</p>
<h2>Using your browser: CSRF</h2>
<p>You’re logged in to your store. In another tab, a trapped page secretly sends a request to that store. Your browser could attach your cookie, and the store would think it’s you.</p>
<div class="analogie"><p>Someone slips a sheet into the pile of documents you sign without reading. The signature is real, but you never meant it.</p></div>
<p>Two defenses: the cookie’s <code>sameSite</code> setting, which avoids attaching it to requests coming from another site, and a <b>secret code</b> placed in each form, which the trapped page can’t know.</p>
<h2>Using your server: SSRF</h2>
<p>Your server downloads an image from an address the visitor provides. What if that address is <code>http://localhost/admin</code>? The server can reach internal pages the visitor can’t. So you refuse internal addresses, and you don’t follow redirects without checking them.</p>
<h2>Lending you a session number</h2>
<p>The attacker makes you use a session number they already know. You log in, and they are logged in too. The defense: the server gives a <b>new number</b> at every login.</p>
<h2>Learning by watching</h2>
<p>“This account doesn’t exist” reveals which accounts exist. A faster response gives it away too. Hence a rule: same message and same duration in every case, as in <a href="#/notion/limiter-essais">Limiting attempts</a>. The technical details of an error stay in the log.</p>
<h2>The redirect that sends you elsewhere</h2>
<p>After logging in, many sites send you back to the page you came from: <code>/login?back=/account</code>. If the site accepts any address, an attacker sends a link <code>…?back=https://attacker.example</code>: the person logs in on the real site, then lands on theirs without noticing. That’s an <b>open redirect</b>. The defense: only accept a path on the site itself, starting with a single slash <code>/</code>.</p>
<h2>What the request claims</h2>
<p>Everything that arrives in a request is written by whoever sends it, headers included. The <code>Host</code> header says which site the request is for, but anyone can put something else in it. So a link sent by email, like a new-password link, is built with the site address written in its settings, never with <code>Host</code>. Otherwise the link, and the token in it, could end up with an attacker.</p>`,
  ateliers: [
    { id: 'interne', type: 'javascript', titre: 'Refuse an internal address', consigne: '<p>Complete <code>isAcceptable</code>: only <code>https:</code> addresses that don’t target <code>localhost</code> are accepted. <code>new URL</code> splits the address for you.</p>', indice: '<code>return u.protocol === "https:" &amp;&amp; u.hostname !== "localhost";</code>', depart: 'function isAcceptable(address) {\n  const u = new URL(address);\n  return true;\n}\n\nconsole.log(isAcceptable("https://example.com/photo.png"));\nconsole.log(isAcceptable("http://localhost/admin"));', solution: 'function isAcceptable(address) {\n  const u = new URL(address);\n  return u.protocol === "https:" && u.hostname !== "localhost";\n}\n\nconsole.log(isAcceptable("https://example.com/photo.png"));\nconsole.log(isAcceptable("http://localhost/admin"));', attendu: { tests: [{ expression: 'isAcceptable("https://example.com/photo.png")', vaut: true, message: 'A public HTTPS image should be accepted.' }, { expression: 'isAcceptable("https://localhost/admin")', vaut: false, message: 'localhost must be refused, even over HTTPS.' }, { expression: 'isAcceptable("http://example.com/photo.png")', vaut: false, message: 'A plain HTTP address must be refused.' }] }, bravo: 'A real check goes further: it also refuses private network addresses and checks every redirect.' }
  ],
  pieges: String.raw`<ul><li><b>Changing data with a <code>GET</code> request.</b> A simple trapped image can trigger it. <code>GET</code> should only read.</li>
<li><b>Believing a logged-in user meant every request.</b> Their browser may have been used without their knowledge.</li></ul>`,
  questions: [
    { id: 'csrf', q: 'In a CSRF attack, who sends the request?', choix: ['The victim’s browser', 'The attacker’s server', 'Nobody'], bonne: 0, explication: 'It may attach the victim’s cookie.' },
    { id: 'ssrf', q: 'A visitor gives <code>http://localhost/admin</code> as an image address. What should the server do?', choix: ['Download it', 'Cache it', 'Refuse it'], bonne: 2, explication: 'It’s an internal address the visitor shouldn’t reach.' },
    { id: 'erreurs', q: 'Which message do you show after a failed login?', choix: ['“This account doesn’t exist”', '“Incorrect credentials”', '“Password almost right”'], bonne: 1, explication: 'It reveals nothing about whether the account exists.' }
  ],
  retenir: ['An honest browser can be used against its owner.', 'A server refuses internal addresses given by a visitor.', 'Error messages must teach an attacker nothing.']
});
