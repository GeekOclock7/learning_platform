COURS.registre.notion({
  id: 'delai-depasse', titre: 'Not waiting forever', synonymes: ['timeout', 'delay', 'AbortController', 'abort a request'],
  theme: 'programmation', niveau: 'avancé', duree: '7 min', avant: ['asynchrone', 'gerer-erreurs'],
  resume: 'You’ll be able to set a time limit on a request, so a slow service doesn’t block everything.',
  html: String.raw`
<p>A program requests a page from another site. That site is down and never answers. Without a limit, the program waits… forever. Everything after it is blocked.</p>
<p>The rule: every outgoing request has a <b>maximum delay</b>. Past that delay, you give up and handle the failure.</p>
<h2>With fetch</h2>
<pre>try {
  const response = await fetch(address, { signal: AbortSignal.timeout(5000) });
  // … use the response
} catch (error) {
  console.log("No answer in 5 seconds, moving on.");
}</pre>
<p><code>AbortSignal.timeout(5000)</code> cuts the request after 5,000 milliseconds. <code>fetch</code> then throws an error, caught by <code>catch</code>.</p>
<h2>Cancelling yourself</h2>
<p>An <code>AbortController</code> gives you a stop button: <code>controller.abort()</code> cuts every request that received its <code>signal</code>. Handy when the person leaves the page, or types a new search before the previous one is done.</p>
<h2>Retrying, but not too much</h2>
<p>After a failure, you can retry, waiting a little longer each time: 1 s, then 2 s, then 4 s. And you stop after a few tries, so you don’t pound a service that’s already struggling.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Setting no delay at all.</b> A single blocked service can freeze your whole program.</li>
<li><b>Retrying in a loop, right away.</b> You add load to the failing service, and you may get blocked.</li></ul>`,
  questions: [
    { id: 'pourquoi', q: 'Why set a delay on a request?', choix: ['To go faster', 'So you don’t stay stuck if the service doesn’t answer', 'To save disk space'], bonne: 1, explication: 'Past the delay, you handle the failure and move on.' },
    { id: 'abort', q: 'What does <code>AbortSignal.timeout(5000)</code> do?', choix: ['It cuts the request after 5 seconds', 'It waits 5 seconds before starting', 'It repeats the request 5 times'], bonne: 0, explication: 'The request then throws an error.' },
    { id: 'reessayer', q: 'After a failure, you should retry right away, endlessly.', vf: false, explication: 'You space out the tries, and stop after a few.' }
  ],
  retenir: ['Every outgoing request has a maximum delay.', '<code>AbortSignal.timeout</code> and <code>AbortController</code> cut a request.', 'Retry with spacing, then give up.']
});
