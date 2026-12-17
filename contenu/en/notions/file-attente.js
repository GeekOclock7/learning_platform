COURS.registre.notion({
  id: 'file-attente', titre: 'Queues and the right pace', synonymes: ['queue', 'waiting line', 'priority', 'circuit breaker', 'pace'],
  theme: 'services', niveau: 'intermédiaire', duree: '9 min', avant: ['tache-de-fond', 'api'],
  resume: 'You’ll be able to handle many requests without overloading a machine or a service.',
  html: String.raw`
<p>A hundred photos arrive at once. Processing them all together would freeze the machine. So you put them in a <b>queue</b>: first come, first served, one at a time.</p>
<div class="analogie"><p>At the bakery, ten customers walk in together. Nobody shouts their order: everyone waits their turn, and everyone gets served.</p></div>
<pre>const queue = [];
queue.push("photo 1");        // goes to the end
queue.push("photo 2");
const next = queue.shift();   // takes the first one</pre>
<h2>Urgent things first</h2>
<p>Sometimes arrival order isn’t enough. You then give a <b>priority</b>: requests from a person who is waiting go before the nightly cleanup. In a tie, the oldest goes first. That way, none is forgotten.</p>
<h2>Spreading a budget</h2>
<p>A service allows you 1,000 requests a day. Spending them all in one hour leaves you blind until tomorrow. Instead, divide the time left by the requests left:</p>
<pre>const pause = secondsLeft / requestsLeft;</pre>
<p>With 10,000 seconds and 500 requests left, that’s one request every 20 seconds.</p>
<h2>When the service refuses</h2>
<ul><li><b>Wait longer and longer</b> between tries: 1 minute, then 2, then 4;</li><li>after several failures, <b>stop trying</b> for a while. This is called a <b>circuit breaker</b>, like the one that cuts the electricity;</li><li>warn someone if it lasts.</li></ul>`,
  ateliers: [
    { id: 'ordre', type: 'javascript', titre: 'Serve in order', consigne: '<p>Complete <code>processAll</code>: while the queue isn’t empty, take the <b>first</b> item and add it to <code>done</code>.</p>', indice: 'Inside the loop: <code>done.push(queue.shift());</code>', depart: 'function processAll(queue) {\n  const done = [];\n  for (let i = queue.length; i > 0; i--) {\n    // To complete\n  }\n  return done;\n}\n\nconsole.log(processAll(["Emma", "Noah", "Zoe"]));', solution: 'function processAll(queue) {\n  const done = [];\n  for (let i = queue.length; i > 0; i--) {\n    done.push(queue.shift());\n  }\n  return done;\n}\n\nconsole.log(processAll(["Emma", "Noah", "Zoe"]));', attendu: { tests: [{ expression: 'processAll(["a", "b", "c"]).join()', vaut: 'a,b,c', message: 'Items should come out in their order of arrival.' }, { expression: '(() => { const q = ["a", "b"]; processAll(q); return q.length; })()', vaut: 0, message: 'At the end, the queue should be empty.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Trying again without a pause.</b> You make the service’s failure worse, and it may block you.</li>
<li><b>Letting the queue grow without limit.</b> If requests arrive faster than they leave, memory eventually fills up.</li></ul>`,
  questions: [
    { id: 'role', q: 'In a simple queue, which one is handled first?', choix: ['The first to arrive', 'The last to arrive', 'The shortest'], bonne: 0, explication: 'Like at a store checkout.' },
    { id: 'rythme', q: 'You have 600 seconds and 60 requests left. How long between two requests?', choix: ['1 second', '10 seconds', '60 seconds'], bonne: 1, explication: '600 divided by 60.' },
    { id: 'refus', q: 'A service has been refusing your requests for ten minutes. What do you do?', choix: ['Send twice as many requests', 'Change your name', 'Space out the tries, then pause'], bonne: 2, explication: 'Insisting makes things worse.' }
  ],
  retenir: ['A queue handles requests one by one, in order.', 'Time left divided by requests left gives the right pace.', 'When refused, space out your tries.']
});
