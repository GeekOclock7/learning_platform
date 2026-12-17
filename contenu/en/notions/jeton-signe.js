COURS.registre.notion({
  id: 'jeton-signe', titre: 'Signing a piece of information', synonymes: ['hmac', 'signature', 'signed token', 'signed link'],
  theme: 'securite', niveau: 'avancé', duree: '9 min', avant: ['hachage', 'session-cookie', 'reglages-secrets'],
  resume: 'You’ll be able to hand information to a visitor and detect whether they changed it.',
  html: String.raw`
<p>A site sends an unsubscribe link: <code>/unsubscribe?account=42</code>. What happens if someone types 43? They unsubscribe another member. You need a way to recognize a link the site really created.</p>
<h2>A stamp nobody can imitate</h2>
<p>The server keeps a <b>secret key</b>. It mixes the message and the key to calculate a <b>signature</b>, then sends both:</p>
<pre>42.k7Qe9xVb…
│  └ signature
└ message</pre>
<p>When the link comes back, the server redoes the calculation. If someone changed 42 to 43, the signature no longer matches: the link is refused. The most common method is called <b>HMAC</b>.</p>
<div class="analogie"><p>Letters used to be closed with a wax seal. Everyone could see the seal, but only its owner had the stamp.</p></div>
<h2>Signing isn’t hiding</h2>
<p>The message stays readable. A signature guarantees the <b>origin</b> and that nothing was changed, not secrecy.</p>
<h2>An end date</h2>
<p>You often add a deadline to the message. It is signed too, so nobody can push it back. To cancel all the links already sent at once, you change the key.</p>
<h2>A link that works only once</h2>
<p>A signature can’t tell whether the link was already used. So for a password change, the server also keeps a hash of the link in its database, and erases it after use.</p>`,
  ateliers: [
    { id: 'falsifie', type: 'javascript', titre: 'Spot a modified link', consigne: '<p>Here, <code>sign</code> is a tiny function <b>for practice</b>, far too weak for a real site. Complete <code>verify</code>: it recalculates the message’s signature and compares it with the one received.</p>', indice: 'The token is split in two: <code>return sign(message) === signature;</code>', depart: '// Practice signature, never use it for real\nconst KEY = "a-secret";\nfunction sign(message) {\n  let h = 7;\n  for (const c of KEY + message) { h = (h * 31 + c.charCodeAt(0)) % 1000003; }\n  return String(h);\n}\n\nfunction verify(token) {\n  const [message, signature] = token.split(".");\n  return true;\n}\n\nconst link = "42." + sign("42");\nconsole.log(verify(link));\nconsole.log(verify(link.replace("42.", "43.")));', solution: 'const KEY = "a-secret";\nfunction sign(message) {\n  let h = 7;\n  for (const c of KEY + message) { h = (h * 31 + c.charCodeAt(0)) % 1000003; }\n  return String(h);\n}\n\nfunction verify(token) {\n  const [message, signature] = token.split(".");\n  return sign(message) === signature;\n}\n\nconst link = "42." + sign("42");\nconsole.log(verify(link));\nconsole.log(verify(link.replace("42.", "43.")));', attendu: { tests: [{ expression: 'verify("42." + sign("42"))', vaut: true, message: 'An intact token should be accepted.' }, { expression: 'verify("43." + sign("42"))', vaut: false, message: 'A modified message should be refused.' }, { expression: 'verify("42")', vaut: false, message: 'A token without a signature should be refused.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Writing the key in the code.</b> Anyone who knows it can make fake signatures. It belongs in the secret settings.</li>
<li><b>Inventing your own method.</b> Use the HMAC function provided by Node.js, and the comparison made for it.</li></ul>`,
  questions: [
    { id: 'lire', q: 'A signature prevents people from reading the message.', vf: false, explication: 'It only prevents changing it without being noticed.' },
    { id: 'change', q: 'A visitor changes a digit in a signed link. What happens?', choix: ['The link works for another account', 'The signature no longer matches, the link is refused', 'The key changes'], bonne: 1, explication: 'They can’t recalculate the signature without the key.' },
    { id: 'cle', q: 'What happens if you change the secret key?', choix: ['All the old links become invalid', 'Nothing', 'The links become secret'], bonne: 0, explication: 'Their signatures were made with the old key.' }
  ],
  retenir: ['A signature proves the origin and that nothing was changed.', 'The message stays readable.', 'The key stays on the server, and an end date gets signed too.']
});
