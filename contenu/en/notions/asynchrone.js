COURS.registre.notion({
  id: 'asynchrone', titre: 'Waiting without blocking', synonymes: ['async', 'await', 'promise'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '9 min', avant: ['fonction'],
  resume: 'You’ll know how a program waits for a slow response without freezing.',
  html: String.raw`
<p>Reading a file or querying another site takes time. If the program did nothing but wait, it would freeze. It can send off the request, do something else, then pick up again when the response arrives: that’s <b>asynchronous</b> work.</p>
<div class="analogie"><p>A cook puts a dish in the oven. They don’t stand there staring at it: they make the salad, and come back when the timer rings.</p></div>
<h2>A promise</h2>
<p>In JavaScript, a slow request immediately returns a <b>promise</b>: “I don’t have the result yet, but you’ll get it”. It’s the ticket you’re given at the counter while your order is being prepared.</p>
<pre>async function showWeather() {
  const weather = await getWeather();
  console.log(weather);
}</pre>
<ul><li><code>await</code> waits until the promise is kept and gives you the result;</li><li><code>async</code>, in front of the function, allows <code>await</code> to be used inside it.</li></ul>
<p>In this site’s exercises, <code>await</code> also works outside a function, to keep things quick.</p>
<p>During this wait, the rest of the program keeps going: the page still reacts to clicks.</p>
<h2>And if it fails?</h2>
<pre>async function showWeather() {
  try {
    console.log(await getWeather());
  } catch (error) {
    console.log("Weather unavailable");
  }
}</pre>
<p><code>try</code> means “give it a go”, <code>catch</code> means “catch the error”. The program can then react instead of stopping.</p>`,
  ateliers: [{ id: 'await', type: 'javascript', titre: 'The forgotten word', consigne: '<p><code>getPrice</code> takes a little while to answer. The program displays a promise instead of the price. Add the missing word so that it displays <code>12</code>. You don’t need to understand the first two lines: they imitate a slow response.</p>',
    indice: 'Put <code>await</code> right in front of <code>getPrice()</code>.',
    depart: '// Imitates a slow response\nconst getPrice = () => new Promise(done => setTimeout(() => done(12), 300));\n\nconst price = getPrice();\nconsole.log(price);', solution: 'const getPrice = () => new Promise(done => setTimeout(() => done(12), 300));\n\nconst price = await getPrice();\nconsole.log(price);', attendu: { sortie: '12' } }],
  pieges: String.raw`<ul><li><b>Forgetting <code>await</code>.</b> You then work with the promise, not with the value.</li>
<li><b>A long calculation still blocks.</b> <code>await</code> helps you wait for something external. A 10-second calculation keeps the program busy for 10 seconds.</li></ul>`,
  questions: [
    { id: 'role', q: 'What does <code>await</code> do?', choix: ['It speeds up the response', 'It waits for the result of a promise', 'It cancels the request'], bonne: 1, explication: 'The response doesn’t arrive any faster, but the rest of the program isn’t frozen.' },
    { id: 'promesse', q: 'A promise is…', choix: ['a result that will arrive later', 'an error', 'a list'], bonne: 0, explication: 'Like the ticket for an order that’s being prepared.' },
    { id: 'catch', q: 'What is <code>catch</code> for?', choix: ['To start over endlessly', 'To react when something fails', 'To hide the code'], bonne: 1, explication: 'Without it, the error can stop the program.' }
  ],
  retenir: ['Asynchronous: send off, keep going, pick up again at the response.', '<code>await</code> waits for the result of a promise.', 'Always plan for the case where the response doesn’t arrive.']
});
