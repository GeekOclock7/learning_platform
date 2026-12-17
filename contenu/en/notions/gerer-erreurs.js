COURS.registre.notion({
  id: 'gerer-erreurs', titre: 'Planning for errors', synonymes: ['try', 'catch', 'throw', 'exception', 'fallback'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '9 min', avant: ['fonction', 'objet'],
  resume: 'You’ll be able to keep a predictable error from stopping a whole program.',
  html: String.raw`
<p>A file is missing, a service doesn’t answer, a text can’t be read. These errors will happen. Without care, the first one stops the program. JavaScript lets you say: “try this, and if it breaks, do that”.</p>
<pre>try {
  const record = JSON.parse(text);
  console.log(record.name);
} catch (error) {
  console.log("Unreadable record:", error.message);
}</pre>
<ul><li><code>try</code>: “try” these lines;</li><li><code>catch</code>: “catch” the error and react. If all goes well, this block is skipped;</li><li><code>error.message</code> says what happened.</li></ul>
<div class="analogie"><p>A trapeze artist tries a move. If they fall, the net catches them and the show goes on. The net doesn’t prevent the fall: it keeps the fall from stopping everything.</p></div>
<h2>Signaling an error yourself</h2>
<pre>function divide(a, b) {
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}</pre>
<p>With <code>throw</code>, the function stops and the error travels up to the first <code>catch</code> it meets. If there is none, the program stops.</p>
<h2>What to do in the net?</h2>
<p>Three honest answers: <b>try again</b> later, use a <b>fallback</b>, or <b>warn</b> clearly. Write the details in the log, and show visitors a simple message without technical information.</p>
<h2>“Nothing” is not “zero”</h2>
<p>If a calculation is impossible, return <code>null</code>, not <code>0</code>. Zero is an answer; <code>null</code> says “I don’t know”.</p>`,
  ateliers: [
    { id: 'lire', type: 'javascript', titre: 'A damaged record', consigne: '<p>If the text isn’t valid JSON, <code>readName</code> stops with an error. Make it return <code>null</code> in that case.</p>', indice: 'Wrap the line: <code>try { return JSON.parse(text).name; } catch (error) { return null; }</code>', depart: 'function readName(text) {\n  return JSON.parse(text).name;\n}\n\nconsole.log(readName(\'{"name":"Emma"}\'));\nconsole.log(readName("damaged text"));', solution: 'function readName(text) {\n  try {\n    return JSON.parse(text).name;\n  } catch (error) {\n    console.log("Unreadable record:", error.message);\n    return null;\n  }\n}\n\nconsole.log(readName(\'{"name":"Emma"}\'));\nconsole.log(readName("damaged text"));', attendu: { tests: [{ expression: 'readName(\'{"name":"Noah"}\')', vaut: 'Noah', message: 'A correct record must still give the name.' }, { expression: 'readName("{damaged")', vaut: null, message: 'An unreadable record should give null.' }] } }
  ],
  pieges: String.raw`<ul><li><b>An empty <code>catch</code>.</b> The error vanishes silently, and nobody will ever know why nothing works. At least write a message in the log.</li>
<li><b>Wrapping everything in one <code>try</code>.</b> You no longer know which line failed. Protect only what can really break.</li></ul>`,
  questions: [
    { id: 'sans', q: 'What happens if an error is thrown and nothing catches it?', choix: ['Nothing', 'The program stops', 'It fixes itself'], bonne: 1, explication: 'That’s why you plan for likely errors.' },
    { id: 'taire', q: 'Why avoid an empty <code>catch</code>?', choix: ['It is forbidden', 'The error vanishes without a trace', 'It slows the program down'], bonne: 1, explication: 'A silent failure is the hardest one to find.' },
    { id: 'message', q: 'Which message should visitors see?', choix: ['A simple message, without technical details', 'The full content of the error', 'No message'], bonne: 0, explication: 'The details go in the log. They could help someone with bad intentions.' }
  ],
  retenir: ['<code>try</code> tries, <code>catch</code> catches, <code>throw</code> signals.', 'A caught error must leave a trace.', '<code>null</code> means “I don’t know”, not “zero”.']
});
