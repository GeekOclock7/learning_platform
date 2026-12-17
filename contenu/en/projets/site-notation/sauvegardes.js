COURS.registre.chapitre({
  id: 'sauvegardes', projet: 'site-notation', titre: 'Backing up and monitoring',
  resume: 'You’ll be able to keep three safe copies and hear about an outage within minutes.',
  notions: ['sauvegarde', 'surveillance', 'tache-de-fond', 'ecritures-simultanees'],
  exemples: {
    'sauvegarde': { section: 'three-copies-two-places', texte: 'the 3-2-1 rule, applied for real.' },
    'surveillance': { section: 'a-watchman-at-home', texte: 'a small machine that opens the site regularly.' },
    'tache-de-fond': { section: 'three-copies-two-places', texte: 'one copy at night, another in the evening.' },
    'ecritures-simultanees': { section: 'a-verified-copy-or-nothing', texte: 'a file kept only if the database answers ok.' }
  },
  html: String.raw`
<h2>Three copies, two places</h2>
<ol><li>Every night, the server copies its database and keeps the last 30 days.</li>
<li>Every evening, the administrator’s computer fetches a fresh copy. If it was off, it catches up at the next startup.</li>
<li>A third copy can go to another disk.</li></ol>
<p>A fourth one is made right before each update. If the server disappeared, the site could be reborn elsewhere, one day behind at most.</p>
<h2>A verified copy, or nothing</h2>
<p>Here is the idea of the nightly script:</p>
<pre>sqlite3 "$DB" ".backup '$OUT.tmp'"
[ "$(sqlite3 "$OUT.tmp" 'pragma integrity_check')" = ok ] &amp;&amp; mv "$OUT.tmp" "$OUT"</pre>
<p>The copy first gets a temporary name. SQLite checks it. If the answer is <code>ok</code>, and only then, it gets its real name. <code>&amp;&amp;</code> means “and if that worked, then”.</p>
<p>So a failed copy can’t be mistaken for a good one. The temporary name trick is useful wherever a half-written file would be dangerous.</p>
<h2>A watchman at home</h2>
<p>A small computer at the administrator’s home regularly opens the home page. It isn’t on the server: it sees the site like a visitor.</p>
<ul><li>An isolated failure doesn’t count. If it is confirmed, a message goes out to the administrator.</li>
<li>The message gives a lead, depending on the code received: server unreachable, or site stopped.</li>
<li>If the outage lasts, a reminder comes from time to time, not at every check.</li>
<li>When the site is back, a message gives the duration of the outage.</li></ul>
<p>Before blaming the site, the watchman checks <b>its own</b> connection. If it’s down, it counts nothing.</p>`,
  ateliers: [
    { id: 'alerter', type: 'javascript', titre: 'The watchman', consigne: '<p>An example rule, chosen for the course. You receive a series of codes. Complete the loop: write <code>"ALERT"</code> at the <b>2nd</b> failure in a row, and <code>"BACK"</code> when the site responds again, only once each.</p>', indice: 'When the site responds: <code>if (down) { messages.push("BACK"); } failures = 0; down = false;</code>. Otherwise: <code>failures++; if (failures === 2) { messages.push("ALERT"); down = true; }</code>', depart: 'function watch(codes) {\n  let failures = 0, down = false;\n  const messages = [];\n  for (const code of codes) {\n    if (code === 200) {\n      // The site responds\n    } else {\n      // The site does not respond\n    }\n  }\n  return messages;\n}\n\nconsole.log(watch([200, 503, 200, 503, 503, 503, 200]));', solution: 'function watch(codes) {\n  let failures = 0, down = false;\n  const messages = [];\n  for (const code of codes) {\n    if (code === 200) {\n      if (down) { messages.push("BACK"); }\n      failures = 0;\n      down = false;\n    } else {\n      failures++;\n      if (failures === 2) { messages.push("ALERT"); down = true; }\n    }\n  }\n  return messages;\n}\n\nconsole.log(watch([200, 503, 200, 503, 503, 503, 200]));', attendu: { tests: [{ expression: 'watch([200, 503, 200, 503, 503, 503, 200]).join()', vaut: 'ALERT,BACK', message: 'One alert is expected, then one return.' }, { expression: 'watch([200, 503, 200]).length', vaut: 0, message: 'An isolated failure must not send anything.' }, { expression: 'watch([503, 503, 503, 503]).join()', vaut: 'ALERT', message: 'During a long outage, a single alert.' }] } }
  ],
  questions: [
    { id: 'verifiee', q: 'Why give the copy a temporary name first?', choix: ['To keep only verified copies', 'To save space', 'To hide it'], bonne: 0, explication: 'It gets its real name only if the check succeeds.' },
    { id: 'ailleurs', q: 'Why fetch a copy on another computer?', choix: ['The server is too slow', 'If the server disappears, its copies disappear too', 'To read it faster'], bonne: 1, explication: 'A backup must live somewhere other than the original.' },
    { id: 'isole', q: 'The watchman sends an alert at the first failure.', vf: false, explication: 'It waits for confirmation, to avoid false alarms.' }
  ]
});
