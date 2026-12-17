COURS.registre.notion({
  id: 'envoi-emails', titre: 'Sending emails from a site', synonymes: ['smtp', 'email', 'forgotten password', 'one-time link'],
  theme: 'securite', niveau: 'intermédiaire', duree: '9 min', avant: ['reglages-secrets', 'port', 'hachage'],
  resume: 'You’ll know how a site sends a message, and how to protect a forgotten password link.',
  html: String.raw`
<p>“Confirm your address”, “Here is your link”: many sites send messages on their own. They hand them to a <b>sending server</b>, using a protocol called <b>SMTP</b>.</p>
<div class="analogie"><p>The site writes the letter. The SMTP server is the post office: it picks it up and delivers it.</p></div>
<h2>The settings you need</h2>
<ul><li>the sending server’s address and a port: often 465 or 587;</li><li>a username and a password, kept in the secret settings;</li><li>sometimes an <b>app password</b>: reserved for this program, it can be canceled without touching the account.</li></ul>
<p>During development, the message is shown in the terminal instead of being sent. That way, you don’t write to real people by mistake.</p>
<h2>A link that gives access</h2>
<p>A “forgotten password” link is as good as a key. So it must be:</p>
<ol><li><b>unpredictable</b>, chosen at random and very long;</li><li><b>limited in time</b>, to one hour for example;</li><li><b>usable only once</b>.</li></ol>
<p>In the database, you only keep its <b>hash</b>. If the database is stolen, the links remain unusable. A fast hash, like SHA-256, is enough here: the link is too long to guess, unlike a password.</p>
<h2>Revealing nothing</h2>
<p>Whether the address is known or not, the answer is the same: “If an account exists, a message is on its way.” Otherwise, anyone could find out who is registered.</p>`,
  ateliers: [
    { id: 'reponse', type: 'javascript', titre: 'An answer that gives nothing away', consigne: '<p>The message must only go out if the address is known, but the <b>answer shown</b> must always be the same. Fix <code>request</code>.</p>', indice: 'Move the <code>return</code> out of the <code>if</code>: <code>if (members.includes(address)) { sent.push(address); }</code> then <code>return "If an account exists, a message is on its way.";</code>', depart: 'const members = ["emma@example.com"];\nconst sent = [];\n\nfunction request(address) {\n  if (members.includes(address)) {\n    sent.push(address);\n    return "Message sent!";\n  }\n  return "Unknown address.";\n}\n\nconsole.log(request("emma@example.com"));\nconsole.log(request("unknown@example.com"));', solution: 'const members = ["emma@example.com"];\nconst sent = [];\n\nfunction request(address) {\n  if (members.includes(address)) {\n    sent.push(address);\n  }\n  return "If an account exists, a message is on its way.";\n}\n\nconsole.log(request("emma@example.com"));\nconsole.log(request("unknown@example.com"));', attendu: { tests: [{ expression: 'request("emma@example.com") === request("unknown@example.com")', vaut: true, message: 'The two answers should be identical.' }, { expression: 'sent.includes("unknown@example.com")', vaut: false, message: 'No message should go to an unknown address.' }, { expression: 'sent.includes("emma@example.com")', vaut: true, message: 'The message must still go to a known address.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Sending without a limit.</b> Someone could trigger a thousand messages to the same person. Limit the number per address and per day.</li>
<li><b>Believing a sent message has arrived.</b> It may be refused or marked as spam. Offer to send it again.</li></ul>`,
  questions: [
    { id: 'role', q: 'What does an SMTP server do?', choix: ['It displays pages', 'It delivers the emails that are sent', 'It keeps passwords'], bonne: 1, explication: 'It’s the site’s post office.' },
    { id: 'inconnu', q: 'Someone asks for a new password for an unknown address. What do you answer?', choix: ['The same message as for a known address', '“This address doesn’t exist”', 'Nothing at all'], bonne: 0, explication: 'You don’t reveal who is registered.' },
    { id: 'base', q: 'What do you keep in the database for a one-time link?', choix: ['The full link', 'Nothing', 'Its hash'], bonne: 2, explication: 'A stolen database then gives no usable link.' }
  ],
  retenir: ['The site writes, the SMTP server delivers.', 'An access link: long, limited in time, usable once.', 'The same answer, whether the address is known or not.']
});
