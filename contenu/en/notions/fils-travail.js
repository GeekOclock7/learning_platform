COURS.registre.notion({
  id: 'fils-travail', titre: 'Running a long calculation without freezing everything', synonymes: ['thread', 'worker', 'parallel', 'execution thread'],
  theme: 'programmation', niveau: 'avancé', duree: '9 min', avant: ['asynchrone', 'nodejs', 'materiel'],
  resume: 'You’ll be able to tell waiting from calculating, and say when a second thread helps.',
  html: String.raw`
<p>JavaScript runs your code on a single <b>thread</b>: one instruction at a time. To <b>wait</b> for a response, that’s fine: it does something else in the meantime. For a <b>long calculation</b>, it’s a problem: nothing else moves forward.</p>
<div class="analogie"><p>A cook working alone can start something in the oven and make a salad while waiting. But if they have to peel two hundred pounds of potatoes, nothing else leaves the kitchen. You need a second cook.</p></div>
<table><tr><th>Work</th><th>Example</th><th>Solution</th></tr><tr><td>Waiting</td><td>a network response, a file</td><td><code>await</code></td></tr><tr><td>Calculating for a long time</td><td>comparing images, processing a video</td><td>a second thread</td></tr></table>
<h2>A worker</h2>
<p>This second thread is called a <b>worker</b>. It has its own memory and can’t see your variables. The two talk through <b>messages</b>:</p>
<pre>const worker = new Worker("compute.js");
worker.postMessage([12, 45, 7]);
worker.onmessage = (e) =&gt; console.log("Result:", e.data);</pre>
<p>This is how you write it in the browser. In Node.js, it changes slightly: the worker comes from the <code>worker_threads</code> module, and you write <code>worker.on("message", …)</code>. The idea is the same.</p>
<p>The main program sends the work, keeps responding, and receives the result later.</p>
<h2>Limits to plan for</h2>
<ul><li>Each thread takes memory: creating a hundred slows everything down;</li><li>a calculation may never end: you set a <b>maximum time</b>, then stop the worker;</li><li>if requests arrive too fast, you put them in a queue.</li></ul>
<p>In these courses, your JavaScript code runs in a worker. That’s why an endless loop doesn’t freeze the page.</p>`,
  ateliers: [
    { id: 'morceaux', type: 'javascript', titre: 'Split the work', consigne: '<p>Before handing work to several threads, you have to divide it. Complete <code>split</code> to cut the list into two halves.</p>', indice: '<code>list.slice(0, middle)</code> gives the start, <code>list.slice(middle)</code> gives the end.', depart: 'function split(list) {\n  const middle = Math.ceil(list.length / 2);\n  return [list, []];\n}\n\nconsole.log(split([1, 2, 3, 4]));', solution: 'function split(list) {\n  const middle = Math.ceil(list.length / 2);\n  return [list.slice(0, middle), list.slice(middle)];\n}\n\nconsole.log(split([1, 2, 3, 4]));', attendu: { tests: [{ expression: 'JSON.stringify(split([1, 2, 3, 4]))', vaut: '[[1,2],[3,4]]', message: 'The list 1, 2, 3, 4 should give 1, 2 and 3, 4.' }, { expression: 'JSON.stringify(split([5, 6, 7]))', vaut: '[[5,6],[7]]', message: 'With 3 items, the first half has 2.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Believing <code>await</code> speeds up a calculation.</b> It lets you wait for someone else, not calculate faster.</li>
<li><b>Reading a file with a “Sync” function.</b> It waits without doing anything else: the whole program is frozen.</li></ul>`,
  questions: [
    { id: 'attente', q: 'Which work really blocks a JavaScript program?', choix: ['Waiting for a response with <code>await</code>', 'Doing a ten-second calculation', 'Showing a message'], bonne: 1, explication: 'During the calculation, the only thread is busy.' },
    { id: 'await', q: 'Adding <code>await</code> in front of a long calculation is enough to stop blocking.', vf: false, explication: 'The calculation stays on the same thread. You have to hand it to another one.' },
    { id: 'messages', q: 'How does a worker give back its result?', choix: ['By sending a message', 'By changing your variables', 'By reloading the page'], bonne: 0, explication: 'It has its own memory: the two threads exchange messages.' }
  ],
  retenir: ['One thread: one thing at a time.', '<code>await</code> for waiting, a worker for calculating.', 'The two threads talk through messages.']
});
