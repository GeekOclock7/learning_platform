COURS.registre.notion({
  id: 'jeton-acces', titre: 'Access tokens', synonymes: ['token', 'oauth', 'bearer'],
  theme: 'services', niveau: 'intermédiaire', duree: '7 min', avant: ['api', 'reglages-secrets'],
  resume: 'You’ll understand why a service hands out a temporary pass instead of asking for the password again.',
  html: String.raw`
<p>Sending your password with every request would be risky: the more it travels, the more likely it is to be stolen. Many services replace it with a <b>token</b>.</p>
<div class="analogie"><p>At a hotel, you show your ID once. You get a key card for your room. If you lose it, it gets deactivated, and it stops working at the end of your stay. Your ID card stays in your pocket.</p></div>
<h2>In two steps</h2>
<ol><li>The program shows the service its ID and its secret. It receives a token, valid for two hours, for example.</li><li>It then attaches that token to every request:</li></ol>
<pre>Authorization: Bearer the-token-you-received</pre>
<p><i>Bearer</i> means “holder”: <b>whoever holds the token has access</b>. So it must be protected like a password.</p>
<p>The most common method for handing out these tokens is called <b>OAuth</b>. It is what hides behind “Sign in with…”: you authorize a site without giving it your password.</p>
<h2>Reuse, then renew</h2>
<p>The program keeps the token and reuses it. A little before it expires, it asks for a new one.</p>`,
  ateliers: [{ id: 'expiration', type: 'javascript', titre: 'Is this token still valid?', consigne: '<p>Time is counted in seconds. Complete <code>valid</code>: it must answer <code>true</code> only if there are <b>more than 60 seconds</b> left before <code>end</code>.</p>',
    indice: 'The time left is <code>end - now</code>. Return the comparison: <code>return end - now &gt; 60;</code>',
    depart: 'function valid(end, now) {\n  return true;\n}\n\nconsole.log(valid(1000, 100));\nconsole.log(valid(1000, 980));', solution: 'function valid(end, now) {\n  return end - now > 60;\n}\n\nconsole.log(valid(1000, 100));\nconsole.log(valid(1000, 980));',
    attendu: { tests: [{ expression: 'valid(1000, 100)', vaut: true, message: '900 seconds are left: the token is valid.' }, { expression: 'valid(1000, 980)', vaut: false, message: 'Only 20 seconds are left: better to ask for a new one.' }, { expression: 'valid(1000, 1200)', vaut: false, message: 'The token has already expired.' }] }, bravo: 'This margin keeps it from expiring in the middle of a request.' }],
  pieges: String.raw`<ul><li><b>Pasting a token in a message or a screenshot.</b> Anyone who sees it can use it.</li>
<li><b>Asking for a token on every call.</b> It’s slow, and some services refuse it.</li></ul>`,
  questions: [
    { id: 'pourquoi', q: 'Why does a token expire?', choix: ['To limit the damage if it’s stolen', 'To make you pay', 'Because it wears out'], bonne: 0, explication: 'A stolen token is useless after a few hours.' },
    { id: 'porteur', q: '“Bearer” means that…', choix: ['only the owner can use it', 'anyone who has the token has access', 'the token is free'], bonne: 1, explication: 'That’s why it must be protected like a password.' },
    { id: 'usage', q: 'What does a good program do with its token?', choix: ['It asks for a new one on every call', 'It reuses it until it’s almost expired', 'It displays it on the page'], bonne: 1, explication: 'It’s faster and more respectful of the service.' }
  ],
  retenir: ['A token is a temporary pass.', 'Whoever holds it has access.', 'You reuse it, then renew it before it ends.']
});
