COURS.registre.chapitre({
  id: 'securite', projet: 'pokebot', titre: 'Accounts and security',
  resume: 'You’ll learn which protections add up to keep a personal site private.',
  notions: ['authentification', 'hachage', 'session-cookie', 'injection', 'limiter-essais'],
  exemples: {
    authentification: { section: 'two-guards', texte: 'the two real checks placed in front of the routes.' },
    hachage: { section: 'the-password-is-nowhere', texte: 'the database holds only a hash, calculated with bcrypt.' },
    'session-cookie': { section: 'staying-logged-in', texte: 'the cookie settings, explained one by one.' },
    injection: { section: 'distrusting-listing-titles', texte: 'titles written by strangers, displayed safely.' },
    'limiter-essais': { section: 'slowing-down-the-curious', texte: 'messages and limits that don’t help an attacker.' }
  },
  html: String.raw`
<p>PokéBot is visible from the Internet, but its data is private. No protection is perfect: the project <b>adds up several</b>. If one gives way, another remains.</p>
<h2>The password is nowhere</h2>
<p>The accounts table has a <code>password_hash</code> column. It contains a hash, calculated with <code>bcrypt</code>:</p>
<pre>const hash = await bcrypt.hash(motDePasse, 10);</pre>
<p>(<code>motDePasse</code> is the French word for “password.”) The number <code>10</code> sets how slow the calculation is meant to be. At login, <code>bcrypt.compare</code> checks what you typed, without ever recovering the password.</p>
<h2>Staying logged in</h2>
<pre>cookie: { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true, sameSite: 'lax', secure: 'auto' }</pre>
<ul><li><code>maxAge</code>: 30 days, written in milliseconds;</li><li><code>httpOnly</code>: no script on the page can read the cookie;</li><li><code>sameSite</code>: it doesn’t accompany most requests coming from another site;</li><li><code>secure</code>: over HTTPS, it only travels encrypted.</li></ul>
<p>At every login, the session number is changed. An old number, known to someone else, is therefore useless.</p>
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
<h2>Slowing down the curious</h2>
<ul><li>The number of login attempts is limited, by address and by account.</li><li>The message is always “Incorrect credentials,” whether or not the account exists.</li><li>The server takes the same time to answer in both cases. Otherwise, a faster answer would give away that the account doesn’t exist.</li><li>The details of an error go into the log, not onto the visitor’s screen.</li></ul>
<h2>Closing what isn’t needed</h2>
<p>The site has a single user: sign-ups are therefore closed. The safest feature is the one you don’t open.</p>`,
  ateliers: [{ id: 'message', type: 'javascript', titre: 'A message that reveals nothing', consigne: '<p>This function says too much. Change it so that it returns <code>"Incorrect credentials"</code> in <b>every</b> failure case, and <code>"Welcome"</code> if all is well.</p>', indice: 'Just replace the two error messages with the same text.',
    depart: 'const accounts = { "lea": "hash-ok" };\n\nfunction logIn(name, hash) {\n  if (!accounts[name]) { return "This account does not exist"; }\n  if (accounts[name] !== hash) { return "Incorrect password"; }\n  return "Welcome";\n}\n\nconsole.log(logIn("unknown", "x"));\nconsole.log(logIn("lea", "x"));', solution: 'const accounts = { "lea": "hash-ok" };\n\nfunction logIn(name, hash) {\n  if (!accounts[name]) { return "Incorrect credentials"; }\n  if (accounts[name] !== hash) { return "Incorrect credentials"; }\n  return "Welcome";\n}\n\nconsole.log(logIn("unknown", "x"));\nconsole.log(logIn("lea", "x"));',
    attendu: { tests: [{ expression: 'logIn("unknown", "x")', vaut: 'Incorrect credentials', message: 'An unknown account must not be pointed out.' }, { expression: 'logIn("lea", "x")', vaut: 'Incorrect credentials', message: 'A wrong password must give the same message.' }, { expression: 'logIn("lea", "hash-ok")', vaut: 'Welcome', message: 'A correct login must still work.' }] } }],
  questions: [
    { id: 'couches', q: 'Why several protections instead of one very good one?', choix: ['To complicate the code', 'If one gives way, the others remain', 'Because it’s trendy'], bonne: 1, explication: 'This is called defense in depth.' },
    { id: 'role', q: 'Where does PokéBot read the person’s role?', choix: ['In the session, on the server', 'In the page address', 'In a button'], bonne: 0, explication: 'Whatever comes from the browser can be changed by the visitor.' },
    { id: 'temps', q: 'Why answer in the same time, whether or not the account exists?', choix: ['To save energy', 'So the duration reveals nothing', 'To test the network'], bonne: 1, explication: 'Even a small difference in time can give away information.' }
  ]
});
