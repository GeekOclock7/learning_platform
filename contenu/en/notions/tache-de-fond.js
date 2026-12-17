COURS.registre.notion({
  id: 'tache-de-fond', titre: 'Background tasks', synonymes: ['cron', 'scheduled task', 'setInterval'],
  theme: 'services', niveau: 'débutant', duree: '8 min', avant: ['asynchrone', 'nodejs'],
  resume: 'You’ll be able to make a program work on its own, at regular intervals, without wearing it out.',
  html: String.raw`
<p>Sending a reminder every morning, checking a price every hour: nobody wants to click for that. A <b>background task</b> is work the program does on its own.</p>
<div class="analogie"><p>A night watchman makes his rounds every hour. Nobody asks him each time: he follows his schedule.</p></div>
<h2>At regular intervals</h2>
<pre>setInterval(checkPrice, 60000);</pre>
<p>In Node.js, this line runs <code>checkPrice</code> every 60,000 <b>milliseconds</b>, so every minute. There are 1,000 milliseconds in a second.</p>
<h2>At a fixed time</h2>
<p>For “every day at 5 a.m.”, you usually hand the task to the system instead: a <i>timer</i> or <i>cron</i> on Linux, Task Scheduler on Windows. It runs even if the main program is stopped.</p>
<h2>Three good habits</h2>
<ul><li><b>Small steps.</b> Check one product on each run, rather than a thousand at once.</li><li><b>Never two at the same time.</b> If the previous run isn’t finished, skip your turn. For this you use a <b>lock</b>, like the latch on an occupied restroom door.</li>
<li><b>Leave a trace.</b> Record the time of the last run and any errors. A background task that stops doesn’t warn anyone.</li></ul>
<h2>Reading a cron line</h2>
<p>On Linux, a <b>cron</b> line has five boxes, then the command: minute, hour, day of the month, month, day of the week. A star means “any”.</p>
<pre>30 3 * * *      every day at 3:30 a.m.
*/15 * * * *    every 15 minutes
0 9 * * 1       Mondays at 9 a.m.</pre>
<p>The time is the server’s, which may be set to another time zone than yours.</p>`,
  ateliers: [{ id: 'verrou', type: 'javascript', titre: 'Don’t work twice at the same time', consigne: '<p>Add a condition at the start of <code>run</code>: if <code>busy</code> is true, the function must return <code>"skipping my turn"</code>.</p>',
    indice: 'Right at the start of the function: <code>if (busy) { return "skipping my turn"; }</code>',
    depart: 'let busy = false;\n\nfunction run() {\n  busy = true;\n  return "working";\n}\n\nconst first = run();\nconst second = run();\nconsole.log(first, "/", second);', solution: 'let busy = false;\n\nfunction run() {\n  if (busy) { return "skipping my turn"; }\n  busy = true;\n  return "working";\n}\n\nconst first = run();\nconst second = run();\nconsole.log(first, "/", second);',
    attendu: { tests: [{ expression: 'first', vaut: 'working', message: 'The first run should work.' }, { expression: 'second', vaut: 'skipping my turn', message: 'The second run should wait: the first one isn’t finished.' }] }, bravo: 'In a real program, you would set busy back to false when the work is done.' }],
  pieges: String.raw`<ul><li><b>Forgetting to release the lock after an error.</b> The task then thinks someone is still working, and never starts again.</li>
<li><b>Querying a site too often.</b> You risk getting blocked. Respect its limits and rules.</li></ul>`,
  questions: [
    { id: 'ms', q: 'What does <code>setInterval(act, 5000)</code> do?', choix: ['Runs <code>act</code> 5,000 times', 'Runs <code>act</code> every 5 seconds', 'Waits 5 hours'], bonne: 1, explication: '5,000 milliseconds make 5 seconds.' },
    { id: 'heure', q: 'For a backup every night at 4 a.m., the best fit is…', choix: ['a button', 'a scheduled task from the system', 'an infinite loop'], bonne: 1, explication: 'The system runs it at the set time, without depending on the program.' },
    { id: 'role-verrou', q: 'What is a lock for?', choix: ['To prevent two runs at the same time', 'To hide the task', 'To make it faster'], bonne: 0, explication: 'The second run sees that the spot is taken and skips its turn.' }
  ],
  retenir: ['A background task works without anyone clicking.', 'Small steps, only one at a time.', 'Keep a trace of every run.']
});
