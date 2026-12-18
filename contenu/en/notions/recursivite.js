COURS.registre.notion({
  id: 'recursivite', titre: 'A function that calls itself', synonymes: ['recursion', 'recursive function', 'base case'],
  theme: 'programmation', niveau: 'avancé', duree: '8 min', avant: ['fonction', 'liste'],
  resume: 'You’ll be able to write a recursive function, and know why it must always be able to stop.',
  html: String.raw`
<p>Some problems contain a smaller version of themselves. A folder contains files and… other folders, which contain files and other folders. To go through them, a function can <b>call itself</b>: that’s <b>recursion</b>.</p>
<div class="analogie"><p>Russian dolls: to count the dolls, you open the first one, and start again with the one inside. You stop when the doll doesn’t open anymore.</p></div>
<h2>Two ingredients</h2>
<pre>function countdown(n) {
  if (n === 0) {            // 1. the base case: stop
    console.log("Go!");
    return;
  }
  console.log(n);
  countdown(n - 1);         // 2. the call on a smaller problem
}
countdown(3);   // 3, 2, 1, Go!</pre>
<ol><li>The <b>base case</b>: the situation where you answer without calling yourself.</li><li>The <b>recursive call</b>, on a smaller problem, which gets closer to the base case.</li></ol>
<h2>Going through a tree of folders</h2>
<pre>function size(folder) {
  let total = 0;
  for (const item of folder.content) {
    total += item.content ? size(item) : item.bytes;
  }
  return total;
}</pre>
<p>A file gives its size; a subfolder asks for its size… from the same function. Here, the base case is the file: its size is read directly, without a new call.</p>
<h2>Without a base case</h2>
<p>The function calls itself endlessly. Each call waits for the next and takes a little memory, until an error, “Maximum call stack size exceeded” in Chrome and Node.js: the <b>call stack</b>, the list of waiting calls, is full.</p>`,
  ateliers: [
    { id: 'somme', type: 'javascript', titre: 'Adding up to n', consigne: '<p>Write <code>sum(n)</code>, which returns 1 + 2 + … + n, <b>recursively</b>: the sum up to n is n plus the sum up to n − 1. The sum up to 0 is 0.</p>', indice: '<code>if (n === 0) return 0; return n + sum(n - 1);</code>', depart: 'function sum(n) {\n  // to complete\n}\n\nconsole.log(sum(4));', solution: 'function sum(n) {\n  if (n === 0) return 0;\n  return n + sum(n - 1);\n}\n\nconsole.log(sum(4));', attendu: { tests: [{ expression: 'sum(4)', vaut: 10, message: '1 + 2 + 3 + 4 = 10.' }, { expression: 'sum(0)', vaut: 0, message: 'The base case: the sum up to 0 is 0.' }, { expression: 'sum(100)', vaut: 5050, message: 'Up to 100, you get 5050.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Forgetting the base case.</b> The function runs until it fills the call stack.</li>
<li><b>A call that doesn’t get closer to the base case.</b> <code>f(n)</code> calling <code>f(n)</code> never ends.</li></ul>`,
  questions: [
    { id: 'arret', q: 'What is the base case for?', choix: ['Stopping the calls', 'Speeding up the function', 'Displaying the result'], bonne: 0, explication: 'Without it, the function never stops.' },
    { id: 'dossiers', q: 'For which problem is recursion natural?', choix: ['Adding two numbers', 'Going through folders inside folders', 'Displaying a heading'], bonne: 1, explication: 'The problem contains a smaller version of itself.' },
    { id: 'pile', q: 'What does “Maximum call stack size exceeded” mean?', choix: ['The disk is full', 'The network is down', 'The call stack is full, often for lack of a base case'], bonne: 2, explication: 'Too many calls are waiting on each other.' }
  ],
  retenir: ['A recursive function calls itself.', 'It always has a base case that stops it.', 'Each call must get closer to the base case.']
});
