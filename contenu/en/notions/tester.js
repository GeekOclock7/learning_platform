COURS.registre.notion({
  id: 'tester', titre: 'Testing your code', synonymes: ['test', 'automated test', 'pure function', 'edge case'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '8 min', avant: ['fonction', 'condition'],
  resume: 'You’ll be able to check a function with small trials you can run again.',
  html: String.raw`
<p>You fix one line, and something breaks elsewhere. To know right away, you write <b>tests</b>: small programs that run a function and compare the result with the expected one.</p>
<pre>function discount(price) {
  return price &gt;= 100 ? price * 0.9 : price;
}

if (discount(200) !== 180) throw new Error("discount(200) is wrong");
if (discount(50) !== 50) throw new Error("discount(50) is wrong");</pre>
<div class="analogie"><p>Before takeoff, a pilot always goes through the same checklist. They don’t say “it worked yesterday”.</p></div>
<h2>What should you test?</h2>
<ul><li>An <b>ordinary</b> case;</li><li>the <b>edge cases</b>: zero, an empty list, the exact threshold (here 100);</li><li>an <b>old mistake</b>, so it doesn’t come back. This is called a <b>regression test</b>.</li></ul>
<h2>Functions that are easy to test</h2>
<p>A <b>pure</b> function always gives the same result for the same values, and touches neither the network nor files. You can test it in one line. Hence a good tip: keep <b>calculations</b> separate from the rest.</p>
<h2>Three levels of checking</h2>
<table><tr><th>Check</th><th>What it proves</th></tr><tr><td><code>node --check file.js</code></td><td>the text is written correctly, not that the result is right</td></tr><tr><td>A test</td><td>the function gives the right result in these cases</td></tr><tr><td>A trial on the real site</td><td>the whole thing really works</td></tr></table>`,
  ateliers: [
    { id: 'limite', type: 'javascript', titre: 'Find the mistake at the edge', consigne: '<p>Admission is free <b>from age 65 up</b>. One test fails: find which one, then fix the function.</p>', indice: 'At exactly 65, <code>&gt;</code> answers false. Use <code>&gt;=</code>.', depart: 'const isFree = (age) => age > 65;\n\nconsole.log("Age 30:", isFree(30) === false);\nconsole.log("Age 80:", isFree(80) === true);\nconsole.log("Age 65:", isFree(65) === true);', solution: 'const isFree = (age) => age >= 65;\n\nconsole.log("Age 30:", isFree(30) === false);\nconsole.log("Age 80:", isFree(80) === true);\nconsole.log("Age 65:", isFree(65) === true);', attendu: { tests: [{ expression: 'isFree(65)', vaut: true, message: 'At 65, admission should be free.' }, { expression: 'isFree(64)', vaut: false, message: 'At 64, you pay.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Testing only what works.</b> Mistakes hide at the edges: empty, zero, very large.</li>
<li><b>Believing a passing test proves everything.</b> It only proves the cases it tries.</li></ul>`,
  questions: [
    { id: 'preuve', q: 'Which case is most useful for “discount from 100 up”?', choix: ['Only 500', 'Exactly 100', 'None'], bonne: 1, explication: 'Mistakes are often right on the edge: <code>&gt;</code> or <code>&gt;=</code>?' },
    { id: 'pure', q: 'What is a pure function?', choix: ['A function that always gives the same result for the same values', 'A function without parameters', 'A very short function'], bonne: 0, explication: 'It doesn’t depend on the network, the time or the database.' },
    { id: 'syntaxe', q: '<code>node --check</code> proves the program gives the right results.', vf: false, explication: 'It only checks that the code is written correctly.' }
  ],
  retenir: ['A test compares a result with what you expect.', 'Above all, test the edges and old mistakes.', 'Keep calculations separate: they’re easy to test.']
});
