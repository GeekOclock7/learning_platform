COURS.registre.notion({
  id: 'surveillance', titre: 'Keeping an eye on a program', synonymes: ['monitoring', 'watchdog', 'alert', 'heartbeat'],
  theme: 'exploitation', niveau: 'intermédiaire', duree: '8 min', avant: ['service', 'tache-de-fond'],
  resume: 'You’ll be able to make a failure report itself, even when nothing shows up.',
  html: String.raw`
<p>The worst failure isn’t the noisy one. It’s the one nobody notices: a backup that hasn’t run for a month. So a program that runs on its own must give news of itself.</p>
<h2>The sign of life</h2>
<p>Every two minutes, for example, it writes “alive” in its log. If these lines stop at 3:12 a.m., you know when the failure began.</p>
<h2>The date of the last success</h2>
<p>Note when each task last <b>succeeded</b>. An error is visible. A task that no longer starts writes no error; only its last date, older and older, gives it away.</p>
<h2>The watchdog</h2>
<p>A <b>watchdog</b> waits for a sign of life. If it stops getting one, it acts: it restarts the program, or even the machine.</p>
<div class="analogie"><p>A hiker calls their family every evening. If they don’t call, the family alerts the rescuers. It doesn’t wait for a message saying “I’m lost”.</p></div>
<h2>Warning without wearing people out</h2>
<ul><li>An alert should call for <b>action</b>. Otherwise, it’s just information;</li><li>don’t repeat the same one every minute: once an hour, or once a day, is enough;</li><li>watch the <b>results</b> too: “zero items found” can hide a failure.</li></ul>
<h2>Really checking</h2>
<p>“The service is running” doesn’t mean “the site works”. A good check acts like a visitor: it opens the page and verifies what it receives.</p>
<h2>Looking from outside</h2>
<p>If the server turns off, it can’t warn anyone. So <b>another</b> machine opens the page regularly, like a visitor:</p>
<ol><li>an isolated failure happens: wait for a second one in a row before alerting;</li><li>check your own connection first: the failure may be on that side;</li><li>when the site is back, a message gives the <b>duration</b> of the outage.</li></ol>`,
  ateliers: [
    { id: 'retard', type: 'javascript', titre: 'Spot the silence', consigne: '<p><code>findLate</code> receives tasks and the current hour. It must return the <b>names</b> of those whose last success is <b>more than 48 hours</b> old.</p>', indice: '<code>tasks.filter(t =&gt; now - t.success &gt; 48).map(t =&gt; t.name)</code>', depart: 'const tasks = [\n  { name: "backup", success: 20 },\n  { name: "cleanup", success: 95 }\n];\n\nfunction findLate(tasks, now) {\n  return [];\n}\n\nconsole.log(findLate(tasks, 100));', solution: 'const tasks = [\n  { name: "backup", success: 20 },\n  { name: "cleanup", success: 95 }\n];\n\nfunction findLate(tasks, now) {\n  return tasks.filter(t => now - t.success > 48).map(t => t.name);\n}\n\nconsole.log(findLate(tasks, 100));', attendu: { tests: [{ expression: 'findLate(tasks, 100).join()', vaut: 'backup', message: 'At hour 100, only the backup is late.' }, { expression: 'findLate(tasks, 60).length', vaut: 0, message: 'At hour 60, no task is late.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Too many alerts.</b> People stop reading them, and the real one goes unnoticed.</li>
<li><b>An alert sent by the failing machine.</b> If it’s off, it warns nobody. A check from elsewhere completes its own.</li></ul>`,
  questions: [
    { id: 'silence', q: 'A task no longer starts at all. How do you notice?', choix: ['Its last success gets older and older', 'It writes an error', 'The screen turns red'], bonne: 0, explication: 'What doesn’t run can’t write anything.' },
    { id: 'chien', q: 'What does a watchdog do?', choix: ['It blocks viruses', 'It acts when it stops receiving a sign of life', 'It backs up the database'], bonne: 1, explication: 'It often restarts what is stuck.' },
    { id: 'alerte', q: 'Which alert is useful?', choix: ['“All is well”, every minute', 'The same error 500 times', '“No backup for 48 hours”'], bonne: 2, explication: 'It’s rare, clear, and calls for action.' }
  ],
  retenir: ['Silence can be a failure.', 'Watch the date of the last success, not only errors.', 'A good alert is rare and calls for action.']
});
