COURS.registre.notion({
  id: 'authentification', titre: 'Identity and permissions', synonymes: ['authentication', 'authorization', 'role'],
  theme: 'securite', niveau: 'débutant', duree: '7 min', avant: ['http', 'condition'],
  resume: 'You’ll be able to tell “who are you?” from “are you allowed?”, two questions every site must ask.',
  html: String.raw`
<p>A site that holds private data asks two questions on every request:</p>
<ol><li><b>Who are you?</b> This is <b>authentication</b>. You prove it, for example, with a password.</li><li><b>Are you allowed?</b> This is <b>authorization</b>. It often depends on a role: visitor, member, administrator.</li></ol>
<div class="analogie"><p>In a company, your badge proves who you are. But it doesn’t open every door: the vault stays closed to most employees.</p></div>
<p>HTTP has a code for each refusal: <code>401</code>, “I don’t know who you are, log in,” and <code>403</code>, “I know who you are, but you’re not allowed.”</p>
<h2>The check happens on the server</h2>
<p>Hiding a button from visitors makes the page clearer, but it protects nothing. Anyone can send the request straight to the server, without going through the button. So it’s the <b>server</b> that must check, on every request.</p>
<h2>A second proof</h2>
<p>A password can be stolen. <b>Two-factor authentication</b> asks for a second proof, such as a code shown on your phone. Turn it on for your important accounts, starting with your email.</p>
<h2>Several barriers, few rights</h2>
<p>Two principles come up everywhere. <b>Defense in depth</b>: you check at the site’s entrance <b>and</b> in every action, because one barrier can be forgotten. <b>Least privilege</b>: everyone gets only the rights they need. A stolen account then does less damage.</p>`,
  ateliers: [{ id: 'garde', type: 'javascript', titre: 'Write a gatekeeper', consigne: '<p>The page is reserved for administrators. <code>visitor</code> is <code>null</code> if the person isn’t logged in. Return <code>401</code> if they aren’t logged in, <code>403</code> if their <code>role</code> isn’t <code>"admin"</code>, and <code>200</code> otherwise.</p>',
    indice: 'Ask the questions in order: <code>if (visitor === null) { return 401; }</code>, then <code>if (visitor.role !== "admin") { return 403; }</code>.',
    depart: 'function check(visitor) {\n  return 200;\n}\n\nconsole.log(check(null));\nconsole.log(check({ name: "Lea", role: "member" }));\nconsole.log(check({ name: "Noah", role: "admin" }));', solution: 'function check(visitor) {\n  if (visitor === null) { return 401; }\n  if (visitor.role !== "admin") { return 403; }\n  return 200;\n}\n\nconsole.log(check(null));\nconsole.log(check({ name: "Lea", role: "member" }));\nconsole.log(check({ name: "Noah", role: "admin" }));',
    attendu: { tests: [{ expression: 'check(null)', vaut: 401, message: 'Someone who isn’t logged in should get 401.' }, { expression: 'check({ role: "member" })', vaut: 403, message: 'A regular member should get 403.' }, { expression: 'check({ role: "admin" })', vaut: 200, message: 'An administrator should get through.' }] } }],
  pieges: String.raw`<ul><li><b>Checking only at the entrance.</b> Every sensitive address needs its own check, not just the login page.</li>
<li><b>Believing what the browser says.</b> If the request says “I’m an admin,” the server must verify it itself.</li></ul>`,
  questions: [
    { id: 'diff', q: 'You’re logged in, but a page answers 403. Why?', choix: ['Your password is wrong', 'You’re not allowed to see it', 'The page doesn’t exist'], bonne: 1, explication: 'The site knows who you are, but your role isn’t enough.' },
    { id: 'bouton', q: 'Hiding the “Delete” button is enough to protect deletion.', vf: false, explication: 'The request can be sent without the button. The server must check.' },
    { id: 'double', q: 'Two-factor authentication matters most if…', choix: ['your password is stolen', 'your screen is small', 'the site is slow'], bonne: 0, explication: 'The thief would also need the second proof.' }
  ],
  retenir: ['Authenticate: who are you? Authorize: are you allowed?', '401: not logged in; 403: not allowed.', 'Real protection is always on the server.']
});
