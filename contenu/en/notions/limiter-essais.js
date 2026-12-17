COURS.registre.notion({
  id: 'limiter-essais', titre: 'Limiting attempts', synonymes: ['brute force', 'rate limit'],
  theme: 'securite', niveau: 'débutant', duree: '6 min', avant: ['authentification'],
  resume: 'You’ll understand how a site slows down people who try thousands of passwords.',
  html: String.raw`
<p>A program can try thousands of passwords per minute. This is a <b>brute force</b> attack. A site slows it down by counting attempts.</p>
<div class="analogie"><p>Your bank card is blocked after three wrong codes. The thief can’t try all 10,000 possibilities.</p></div>
<h2>Counting over a period</h2>
<p>The rule has two parts: a <b>number</b> and a <b>duration</b>. For example, 6 attempts per 20 minutes. Beyond that, the server answers <code>429</code>, “too many requests,” without even checking the password.</p>
<p>You can count by IP address, by account name, or both. Counting only by address isn’t enough: an attacker can use many of them.</p>
<h2>Reveal nothing</h2>
<p>The message “incorrect password” confirms that the account exists. “Incorrect credentials” says nothing more. The less a message tells, the better.</p>
<h2>Your part</h2>
<p>Choose a <b>long</b> password that is <b>different for every site</b>. A password manager remembers them for you. That way, a leak on one site doesn’t give access to the others.</p>
<h2>A sliding window</h2>
<p>How do you count “6 attempts per 20 minutes”? You keep the time of each attempt. At each new request, you throw away the times that are too old, then count the ones left. That’s a <b>sliding window</b>.</p>
<p>You count the attempt <b>before</b> checking the password. Otherwise, a hundred requests sent at the same instant would all get through. The <code>Retry-After</code> header can tell visitors how many seconds to wait.</p>
<p>Beware of limits that are too low: in a school, many people share the same address.</p>`,
  ateliers: [{ id: 'compteur', type: 'javascript', titre: 'Block after 3 failures', consigne: '<p>Complete <code>attempt</code>: if <code>failures</code> is already 3 or more, it returns <code>"blocked"</code>, <b>even with the right password</b>.</p>',
    indice: 'The check must come first: <code>if (failures &gt;= 3) { return "blocked"; }</code>',
    depart: 'let failures = 0;\n\nfunction attempt(password) {\n  if (password === "right") { return "in"; }\n  failures = failures + 1;\n  return "denied";\n}\n\nconst r = [attempt("a"), attempt("b"), attempt("c"), attempt("right")];\nconsole.log(r);', solution: 'let failures = 0;\n\nfunction attempt(password) {\n  if (failures >= 3) { return "blocked"; }\n  if (password === "right") { return "in"; }\n  failures = failures + 1;\n  return "denied";\n}\n\nconst r = [attempt("a"), attempt("b"), attempt("c"), attempt("right")];\nconsole.log(r);',
    attendu: { tests: [{ expression: 'r', vaut: ['denied', 'denied', 'denied', 'blocked'], message: 'After three denials, the fourth attempt should be blocked.' }] } }],
  pieges: String.raw`<ul><li><b>Blocking forever.</b> Someone could lock your account on purpose. A temporary block is enough.</li>
<li><b>Forgetting the other doors.</b> “Forgot password” must be limited too.</li></ul>`,
  questions: [
    { id: 'brute', q: 'A brute force attack consists of…', choix: ['smashing the server with a hammer', 'trying a huge number of passwords', 'stealing a phone'], bonne: 1, explication: 'It relies on speed. Limiting attempts makes it useless.' },
    { id: 'message', q: 'Which message tells an attacker the least?', choix: ['“This account doesn’t exist”', '“Incorrect password”', '“Incorrect credentials”'], bonne: 2, explication: 'It doesn’t say whether the account exists.' },
    { id: 'unique', q: 'Why use a different password for each site?', choix: ['To exercise your memory', 'So that a leak doesn’t open all your accounts', 'It’s mandatory'], bonne: 1, explication: 'Thieves try stolen passwords on many other sites.' }
  ],
  retenir: ['You limit the number of attempts over a period.', 'An error message must reveal nothing.', 'A long, unique password for each site.']
});
