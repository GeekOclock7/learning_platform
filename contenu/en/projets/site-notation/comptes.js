COURS.registre.chapitre({
  id: 'comptes', projet: 'site-notation', titre: 'Accounts',
  resume: 'You’ll know what happens between signing up and logging out.',
  notions: ['hachage', 'session-cookie', 'jeton-signe', 'envoi-emails', 'file-attente', 'donnees-personnelles'],
  exemples: {
    'hachage': { section: 'keeping-a-hash', texte: 'a slow method, and one salt per account.' },
    'session-cookie': { section: 'a-cookie-that-says-nothing', texte: 'a logout that makes the cookie useless.' },
    'jeton-signe': { section: 'a-cookie-that-says-nothing', texte: 'a signed cookie, with an end date.' },
    'envoi-emails': { section: 'confirming-an-address', texte: 'a link that works for a while, stored as a hash.' },
    'file-attente': { section: 'too-many-logins-at-once', texte: 'heavy calculations done one by one.' },
    'donnees-personnelles': { section: 'the-my-account-page', texte: 'the right to correct and erase your data, for real.' }
  },
  html: String.raw`
<div class="note"><p>This chapter explains the principles. The excerpts are rewritten for the course, and the exact settings are not given.</p></div>
<h2>Keeping a hash</h2>
<p>The password is never stored. The site keeps a hash calculated with <b>scrypt</b>, a method that is slow and memory-hungry on purpose. Each account has its own salt.</p>
<p>When the username doesn’t exist, the site does a calculation anyway, for nothing. Why? Otherwise, the answer would come faster and reveal that the account doesn’t exist.</p>
<h2>A cookie that says nothing</h2>
<p>The cookie contains a <b>signed</b> token with an end date and a random value that identifies the session. Neither the name, nor the password, nor the role is in it. The server then looks for the session in its database:</p>
<pre>const ticket = checkSignature(cookie);        // modified? expired?
const session = ticket &amp;&amp; findSession(ticket);// still open?
if (!session) return null;                    // otherwise: not logged in</pre>
<p>Both checks are useful. The signature rules out a fake without reading the database. The database makes it possible to <b>close</b> a session: after a logout, even a copy of the cookie is useless.</p>
<p>Changing your password closes the other sessions. If someone had gotten in, they are thrown out.</p>
<h2>Confirming an address</h2>
<p>A new account must click a link received by email. It works for a limited time. The forgotten password link lasts even less, and only works once.</p>
<p>The database only holds the hash of these links. On the developer’s computer, messages are shown in the terminal instead of being sent: no risk of writing to someone by mistake.</p>
<h2>Too many logins at once</h2>
<p>A slow method protects, but it has a cost. A burst of logins could fill up the server’s memory. So the site does these calculations <b>one by one</b>, in a queue. Each person waits a fraction of a second, and the server holds up.</p>
<pre>let queue = Promise.resolve();
function oneAtATime(task) {
  const turn = queue.then(task, task);  // after the previous one, even failed
  queue = turn.catch(() =&gt; {});         // an error doesn’t block the rest
  return turn;
}</pre>
<h2>The “My account” page</h2>
<p>It groups the email address, the password, the settings, logging out and deleting the account. It isn’t indexed by search engines.</p><ul><li><b>Changing your address</b> happens in two steps: the new address receives a confirmation link and only replaces the old one after the click. The old address is notified.</li><li><b>Changing your password</b> asks for the old one again.</li><li><b>Deleting the account</b> asks for an explicit confirmation, and the page says what goes: lists, scores, votes, reactions, comments and notifications, erased right away. The site’s backups are erased after 30 days.</li></ul><p>The rules (who may do what) are separate functions, tested without a server.</p>`,
  ateliers: [],
  questions: [
    { id: 'cookie', q: 'What does the login cookie contain?', choix: ['The password', 'A signed token, with an end date', 'The list of games'], bonne: 1, explication: 'Everything else is kept on the server.' },
    { id: 'factice', q: 'Why do a calculation for an account that doesn’t exist?', choix: ['So the answer takes the same time', 'To create the account', 'By mistake'], bonne: 0, explication: 'A faster answer would reveal that the account is unknown.' },
    { id: 'memoire', q: 'Slow calculations are done one by one to protect the memory.', vf: true, explication: 'Otherwise, a burst of logins could overload the server.' },
    { id: 'compte-deux-temps', q: 'Why must the new address be confirmed?', choix: ['To check the person owns it', 'To slow attackers down', 'Out of politeness'], bonne: 0, explication: 'A typo doesn’t lose the account.' },
    { id: 'compte-ancienne', q: 'Why notify the old address?', choix: ['To delete it', 'If someone else made the change, the owner is alerted', 'To send the newsletter'], bonne: 1, explication: 'A stolen session gets spotted this way.' },
    { id: 'compte-sauvegardes', q: 'Does deleted data stay anywhere?', choix: ['No, nowhere', 'Yes, forever', 'In the backups, erased after 30 days'], bonne: 2, explication: 'As the page announces.' }
  ]
});
