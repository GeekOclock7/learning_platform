COURS.registre.chapitre({
  id: 'securite', projet: 'pokebot', titre: 'Accounts and security',
  resume: 'You’ll learn which protections add up to keep a personal site private.',
  notions: ['authentification', 'hachage', 'session-cookie', 'injection', 'limiter-essais', 'entetes-securite', 'demandes-piegees'],
  exemples: {
    authentification: { section: 'two-guards', texte: 'the two real checks placed in front of the routes.' },
    hachage: { section: 'the-password-is-nowhere', texte: 'the database holds only a hash, calculated with bcrypt.' },
    'session-cookie': { section: 'staying-logged-in', texte: 'the cookie settings, explained one by one.' },
    injection: { section: 'distrusting-listing-titles', texte: 'titles written by strangers, displayed safely.' },
    'limiter-essais': { section: 'slowing-down-the-curious', texte: 'messages and limits that don’t help an attacker.' },
    'entetes-securite': { section: 'instructions-for-the-browser', texte: 'the real headers PokéBot sends.' },
    'demandes-piegees': { section: 'staying-logged-in', texte: 'a cookie that doesn’t follow requests from another site.' }
  },
  html: String.raw`
<p>PokéBot is visible from the Internet, but its data is private. No protection is perfect: the project <b>adds up several</b>. If one gives way, another remains.</p>
<h2>The password is nowhere</h2>
<p>The accounts table has a <code>password_hash</code> column. It contains a hash, calculated with <code>bcrypt</code>:</p>
<pre>const hash = await bcrypt.hash(motDePasse, 10);</pre>
<p>(<code>motDePasse</code> is the French word for “password.”) The number <code>10</code> sets how slow the calculation is meant to be. At login, <code>bcrypt.compare</code> checks what you typed, without ever recovering the password.</p>
<h2>The first account</h2>
<p>At the very first startup, if no administrator exists, PokéBot creates one with the name and password read from <code>.env</code>. After that, only the database counts: editing <code>.env</code> doesn’t change the password already stored.</p>
<h2>Staying logged in</h2>
<pre>cookie: { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true, sameSite: 'lax', secure: 'auto' }</pre>
<ul><li><code>maxAge</code>: 30 days, written in milliseconds;</li><li><code>httpOnly</code>: no script on the page can read the cookie;</li><li><code>sameSite</code>: it doesn’t accompany most requests coming from another site;</li><li><code>secure</code>: over HTTPS, it only travels encrypted.</li></ul>
<p>At every login, the session number is changed. An old number, known to someone else, is therefore useless.</p>
<h2>A session that goes easy on the disk</h2>
<p>Reading the session from disk on every click was slow. So the server keeps recent sessions in memory for a few minutes, and only writes their new end date once an hour. For you, nothing changes: the login still lasts 30 days.</p>
<h2>Two guards</h2>
<pre>function requireAdmin(req, res, next) {
  if (!req.session?.userId || req.session.role !== 'admin')
    return res.status(403).json({ error: 'Acc&egrave;s refus&eacute;' });
  next();
}</pre>
<p>“If the person isn’t logged in, <i>or</i> isn’t an administrator, refuse. Otherwise, let them through.” <code>next()</code> hands control to the next step. The message <code>Acc&egrave;s refus&eacute;</code> is French for “Access denied.” A second guard, <code>requireAuth</code>, only asks that the person be logged in.</p>
<p>You’ll notice that <code>requireAdmin</code> answers <code>403</code> even to someone who isn’t logged in, when <code>401</code> would be more precise. The request is still refused: it’s a small shortcut in the project, not a hole.</p>
<p>The role is read from the session, on the server, never from what the browser sends.</p>
<h2>Distrusting listing titles</h2>
<p>An unknown seller can write anything in a title. Two protections complement each other:</p>
<ul><li>special characters are replaced before display;</li><li>an instruction sent to the browser, the <b>CSP</b>, lists where scripts are allowed to come from. A script added from another site would be refused.</li></ul>
<p>For the database, every value goes through <code>?</code> placeholders:</p>
<pre>await dbRun('DELETE FROM analyses WHERE id=?', [parseInt(req.params.id)]);</pre>
<h2>Instructions for the browser</h2>
<p>Every response carries several security headers:</p><pre>res.setHeader('X-Frame-Options', 'DENY');
res.setHeader('X-Content-Type-Options', 'nosniff');
res.setHeader('Referrer-Policy', 'same-origin');</pre><ul><li>no other site can show PokéBot in a frame;</li><li>the browser doesn’t guess a file’s type;</li><li>eBay or Vinted don’t know which page you are leaving.</li></ul><p>The CSP completes the set. For example, it allows calls to the site itself and to the TCGdex catalog, and no others: <code>connect-src 'self' https://api.tcgdex.net</code>.</p>
<h2>Slowing down the curious</h2>
<ul><li>The number of login attempts is limited, by address and by account.</li><li>The message is always “Incorrect credentials,” whether or not the account exists.</li><li>The server takes the same time to answer in both cases. Otherwise, a faster answer would give away that the account doesn’t exist.</li><li>The details of an error go into the log, not onto the visitor’s screen.</li></ul>
<h2>An error that reveals nothing</h2>
<p>A message like “table users not found” helps the developer… and the attacker. So a function, <code>publicError</code>, sorts the errors. The visitor reads “Internal error”. The details go in the log.</p><p>Another rule: the password or the name typed during a failed login is never written in the log. People sometimes use the wrong box, and a password would end up there.</p>
<h2>Closing what isn’t needed</h2>
<p>The site has a single user: sign-ups are therefore closed. The safest feature is the one you don’t open.</p>
<h2>Where are the secrets?</h2>
<table><tr><th>Secret</th><th>Its place</th></tr><tr><td>session secret, bot token, eBay keys</td><td>the machine’s <code>.env</code> file</td></tr><tr><td>eBay session</td><td>a separate file, ignored by Git</td></tr><tr><td>password hashes</td><td>the database, ignored by Git</td></tr><tr><td>tunnel token</td><td>the tunnel’s configuration</td></tr></table><p>If a secret is published, even for a minute, you have to <b>change</b> it with the service. Erasing it isn’t enough: someone may have copied it.</p>`,
  ateliers: [{ id: 'message', type: 'javascript', titre: 'A message that reveals nothing', consigne: '<p>This function says too much. Change it so that it returns <code>"Incorrect credentials"</code> in <b>every</b> failure case, and <code>"Welcome"</code> if all is well.</p>', indice: 'Just replace the two error messages with the same text.',
    depart: 'const accounts = { "lea": "hash-ok" };\n\nfunction logIn(name, hash) {\n  if (!accounts[name]) { return "This account does not exist"; }\n  if (accounts[name] !== hash) { return "Incorrect password"; }\n  return "Welcome";\n}\n\nconsole.log(logIn("unknown", "x"));\nconsole.log(logIn("lea", "x"));', solution: 'const accounts = { "lea": "hash-ok" };\n\nfunction logIn(name, hash) {\n  if (!accounts[name]) { return "Incorrect credentials"; }\n  if (accounts[name] !== hash) { return "Incorrect credentials"; }\n  return "Welcome";\n}\n\nconsole.log(logIn("unknown", "x"));\nconsole.log(logIn("lea", "x"));',
    attendu: { tests: [{ expression: 'logIn("unknown", "x")', vaut: 'Incorrect credentials', message: 'An unknown account must not be pointed out.' }, { expression: 'logIn("lea", "x")', vaut: 'Incorrect credentials', message: 'A wrong password must give the same message.' }, { expression: 'logIn("lea", "hash-ok")', vaut: 'Welcome', message: 'A correct login must still work.' }] } }],
  questions: [
    { id: 'couches', q: 'Why several protections instead of one very good one?', choix: ['To complicate the code', 'If one gives way, the others remain', 'Because it’s trendy'], bonne: 1, explication: 'This is called defense in depth.' },
    { id: 'role', q: 'Where does PokéBot read the person’s role?', choix: ['In the session, on the server', 'In the page address', 'In a button'], bonne: 0, explication: 'Whatever comes from the browser can be changed by the visitor.' },
    { id: 'temps', q: 'Why answer in the same time, whether or not the account exists?', choix: ['To save energy', 'So the duration reveals nothing', 'To test the network'], bonne: 1, explication: 'Even a small difference in time can give away information.' },
    { id: 'entete', q: 'What is <code>X-Frame-Options: DENY</code> for?', choix: ['Encrypting the page', 'Keeping another site from showing PokéBot in a frame', 'Speeding up the site'], bonne: 1, explication: 'An invisible frame can be used to trap clicks.' },
    { id: 'erreur', q: 'Why not write down the name typed during a failed login?', choix: ['A password may have been typed in the wrong box', 'The log is too small', 'It takes too long'], bonne: 0, explication: 'The log must not contain any secret, even by accident.' }
  ]
});
