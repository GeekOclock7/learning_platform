COURS.registre.notion({
  id: 'portee', titre: 'Where a variable lives: scope', synonymes: ['scope', 'local variable', 'global variable'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '7 min', avant: ['variable', 'fonction'],
  resume: 'You’ll know why a variable “disappears” outside its braces, and how to make use of it.',
  html: String.raw`
<p>A variable doesn’t exist everywhere. It lives in the <b>block</b> where it’s declared, between the nearest braces <code>{ }</code>. That’s its <b>scope</b>.</p>
<pre>function greet() {
  const message = "Hello";
  console.log(message);   // works
}
greet();
console.log(message);     // error: message doesn’t exist here</pre>
<div class="analogie"><p>A variable is like an object left in a room. From that room, you see it. From the hallway, you don’t. But from the room, you also see what’s in the hallway.</p></div>
<h2>From the inside out</h2>
<p>A block sees the variables of the blocks around it, never the reverse:</p>
<pre>const rate = 0.2;               // visible everywhere in the file
function priceWithTax(price) {
  const tax = price * rate;     // rate is visible here
  return price + tax;
}
// tax isn’t visible here</pre>
<h2>Why it’s a good thing</h2>
<p>Two functions can each have an <code>i</code> or <code>total</code> variable without getting in each other’s way. A variable declared outside any block, called <b>global</b>, is visible everywhere: any part of the program can change it by mistake. So you keep them rare.</p>
<h2>let, const, and the old var</h2>
<p><code>let</code> and <code>const</code> follow the braces. The old word <code>var</code> ignores <code>if</code> and <code>for</code> blocks: you’ll see it in old code, but it’s no longer used.</p>`,
  ateliers: [
    { id: 'reparer', type: 'javascript', titre: 'A variable locked in too tight', consigne: '<p><code>grade</code> must return “passed” if the score is at least 10, otherwise “try again”. The variable is declared in the wrong place: fix it.</p>', indice: 'Declare <code>let text = "try again";</code> before the <code>if</code>, then change it inside.', depart: 'function grade(score) {\n  if (score >= 10) {\n    let text = "passed";\n  }\n  return text;\n}\n\nconsole.log(grade(12));', solution: 'function grade(score) {\n  let text = "try again";\n  if (score >= 10) {\n    text = "passed";\n  }\n  return text;\n}\n\nconsole.log(grade(12));', attendu: { tests: [{ expression: 'grade(12)', vaut: 'passed', message: '12 is at least 10.' }, { expression: 'grade(8)', vaut: 'try again', message: '8 is below 10.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Declaring a variable in an <code>if</code> and using it afterwards.</b> It no longer exists after the closing brace. Declare it before the <code>if</code>.</li>
<li><b>Making everything global.</b> The program becomes hard to follow: anyone can change them.</li></ul>`,
  questions: [
    { id: 'bloc', q: 'Where does a variable declared with <code>const</code> inside a function live?', choix: ['Everywhere in the file', 'Only in that function', 'In the browser'], bonne: 1, explication: 'It disappears at the end of the block.' },
    { id: 'globale', q: 'What is a global variable?', choix: ['A very large variable', 'A variable in capitals', 'A variable declared outside any block, visible everywhere'], bonne: 2, explication: 'Handy, but risky.' },
    { id: 'let', q: 'Which word ignores the braces of an <code>if</code>?', choix: ['<code>var</code>', '<code>let</code>', '<code>const</code>'], bonne: 0, explication: 'That’s why it’s no longer used.' }
  ],
  retenir: ['A variable lives between the braces where it’s declared.', 'A block sees what surrounds it, never the reverse.', 'Use <code>let</code> and <code>const</code>, and few globals.']
});
