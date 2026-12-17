COURS.registre.notion({
  id: 'arret-propre', titre: 'Stopping and restarting cleanly', synonymes: ['SIGTERM', 'exit code', 'supervisor', 'child process', 'graceful shutdown'],
  theme: 'exploitation', niveau: 'avancé', duree: '9 min', avant: ['service', 'transaction'],
  resume: 'You’ll know how a program closes without damaging anything, and how another one restarts it.',
  html: String.raw`
<p>Unplugging a computer in the middle of a write can damage a file. It’s the same for a program. It needs a few seconds to finish what it’s doing.</p>
<h2>Ask first, then insist</h2>
<p>Linux warns a program with a <b>signal</b>, a short message from the system:</p>
<ul><li><b>SIGTERM</b>: “please stop”. The program can finish its work;</li><li><b>SIGINT</b>: the same request, sent by <code>Ctrl + C</code>;</li><li><b>SIGKILL</b>: immediate stop, without asking. The system uses it if the program takes too long.</li></ul>
<pre>process.on("SIGTERM", async () =&gt; {
  await finishTasks();
  await closeDatabase();
  process.exit(0);
});</pre>
<div class="analogie"><p>A store closes at 7 p.m. It stops letting customers in, serves those already there, counts the register, then turns off the lights.</p></div>
<h2>The exit code</h2>
<p>When it stops, a program leaves a number. <b>0</b> means “all is well”. Any other number signals a problem, or a special request.</p>
<h2>The one who watches</h2>
<p>A <b>supervisor</b> starts another program, its <b>child</b>, and restarts it if it goes down. On Linux, systemd plays this role. The exit code tells it what to do:</p>
<table><tr><th>Code</th><th>Decision</th></tr><tr><td>0</td><td>intended stop: restart nothing</td></tr><tr><td>other</td><td>problem: restart, after a few seconds</td></tr></table>
<p>This short pause keeps a broken program from restarting a hundred times a minute.</p>`,
  ateliers: [
    { id: 'relancer', type: 'javascript', titre: 'Decide whether to restart', consigne: '<p>You are the supervisor. <code>decide</code> must return <code>"leave"</code> if the code is 0, whatever the number of failures, and <code>"restart"</code> otherwise. But after <b>5 failures</b> or more, return <code>"warn"</code>.</p>', indice: 'Start with code 0, then test <code>failures &gt;= 5</code>, and end with <code>return "restart";</code>', depart: 'function decide(code, failures) {\n  return "restart";\n}\n\nconsole.log(decide(0, 0), decide(1, 2), decide(1, 5));', solution: 'function decide(code, failures) {\n  if (code === 0) { return "leave"; }\n  if (failures >= 5) { return "warn"; }\n  return "restart";\n}\n\nconsole.log(decide(0, 0), decide(1, 2), decide(1, 5));', attendu: { tests: [{ expression: 'decide(0, 0)', vaut: 'leave', message: 'Code 0 is an intended stop.' }, { expression: 'decide(1, 2)', vaut: 'restart', message: 'After an error, restart.' }, { expression: 'decide(1, 5)', vaut: 'warn', message: 'After 5 failures, warn someone.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Closing the database before the tasks.</b> The ones still running fail. Stop the tasks first, then the database they need.</li>
<li><b>Waiting without a limit.</b> A stuck task would prevent the stop. You set a maximum time.</li></ul>`,
  questions: [
    { id: 'zero', q: 'What does exit code 0 mean?', choix: ['All is well', 'An error', 'Restart me'], bonne: 0, explication: 'It’s the convention everywhere, on Linux and on Windows.' },
    { id: 'signal', q: 'Which signal gives the program time to finish?', choix: ['SIGKILL', 'SIGTERM', 'None'], bonne: 1, explication: 'SIGKILL stops it at once, without warning.' },
    { id: 'ordre', q: 'In which order do you close things?', choix: ['Finish the tasks, then close the database', 'Close the database, then finish the tasks', 'It doesn’t matter'], bonne: 0, explication: 'The tasks still need the database.' }
  ],
  retenir: ['Ask first, use force only as a last resort.', 'Exit code 0 means “all is well”.', 'A supervisor restarts a failed program, after a pause.']
});
