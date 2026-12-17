COURS.registre.notion({
  id: 'session-cookie', titre: 'Cookies and sessions', synonymes: ['cookie', 'session'],
  theme: 'securite', niveau: 'débutant', duree: '7 min', avant: ['authentification'],
  resume: 'You’ll understand how a site remembers you from one page to the next.',
  html: String.raw`
<p><a href="#/notion/http">HTTP</a> has no memory: to the server, every request is new. Yet you don’t retype your password on every click. That’s thanks to the <b>session</b>.</p>
<ol><li>You log in. The server checks your password.</li><li>It opens a session: a record in your name, kept on its side, with a number that’s impossible to guess.</li><li>It gives that number to your browser in a <b>cookie</b>.</li><li>Your browser sends the cookie back with every request. The server finds your record.</li></ol>
<div class="analogie"><p>At a coat check, you get a ticket with a number. The ticket doesn’t contain your coat: it lets them find it. If someone steals your ticket, they walk away with your coat.</p></div>
<h2>What is a cookie?</h2>
<p>A small piece of text that the browser keeps for a site and sends back to it automatically. Some are used to keep you logged in or to hold a shopping cart. Others are used to track you for advertising: those are the ones the consent banners are aimed at.</p>
<h2>Protecting the cookie</h2>
<table><tr><th>Setting</th><th>Effect</th></tr><tr><td><code>HttpOnly</code></td><td>the page’s JavaScript can’t read it</td></tr><tr><td><code>Secure</code></td><td>it travels only over HTTPS</td></tr><tr><td><code>SameSite</code></td><td>it limits when it’s sent if the request comes from another site</td></tr></table>
<p><b>Logging out</b> destroys the session: the old number leads nowhere. It’s essential on a shared computer.</p>`,
  ateliers: [{ id: 'retrouver', type: 'javascript', titre: 'Find the visitor', consigne: '<p><code>sessions</code> holds the server’s records. Complete <code>whoIsIt</code>: it receives the cookie’s number and returns the name, or <code>"unknown"</code> if that number doesn’t exist.</p>',
    indice: '<code>sessions[id]</code> reads the record for that number. If it doesn’t exist, use the fallback value: <code>return sessions[id] || "unknown";</code>',
    depart: 'const sessions = { "k7f2": "Lea", "p9x4": "Noah" };\n\nfunction whoIsIt(id) {\n  return "unknown";\n}\n\nconsole.log(whoIsIt("p9x4"));\nconsole.log(whoIsIt("fake"));', solution: 'const sessions = { "k7f2": "Lea", "p9x4": "Noah" };\n\nfunction whoIsIt(id) {\n  return sessions[id] || "unknown";\n}\n\nconsole.log(whoIsIt("p9x4"));\nconsole.log(whoIsIt("fake"));',
    attendu: { tests: [{ expression: 'whoIsIt("p9x4")', vaut: 'Noah', message: 'The number p9x4 should lead to Noah.' }, { expression: 'whoIsIt("fake")', vaut: 'unknown', message: 'A missing number should give "unknown".' }] } }],
  pieges: String.raw`<ul><li><b>Writing “role=admin” in a cookie and believing it.</b> The visitor can edit their cookies. The role stays in the server’s record.</li>
<li><b>Closing the tab is not logging out.</b> The session often stays open.</li></ul>`,
  questions: [
    { id: 'contenu', q: 'What does the login cookie usually contain?', choix: ['Your password', 'A number that’s impossible to guess', 'All your data'], bonne: 1, explication: 'It’s used to find your record, which stays on the server.' },
    { id: 'vol', q: 'What can a person who steals your session cookie do?', choix: ['Nothing', 'Impersonate you', 'Read your password'], bonne: 1, explication: 'The server takes them for you, without them knowing your password. Hence the protection settings.' },
    { id: 'deco', q: 'Why log out on a shared computer?', choix: ['To close the session', 'To free up space', 'To go faster'], bonne: 0, explication: 'Otherwise, the next person uses your account.' }
  ],
  retenir: ['A session is a record kept by the server.', 'The cookie holds the number of that record.', 'A session cookie is protected like a key.']
});
