COURS.registre.notion({
  id: 'modules', titre: 'Splitting code into several files', synonymes: ['module', 'require', 'import', 'export', 'module.exports'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '8 min', avant: ['fonction', 'objet', 'nodejs'],
  resume: 'You’ll know how one code file uses the functions of another.',
  html: String.raw`
<p>A ten-line program fits in one file. A ten-thousand-line program becomes impossible to navigate. You split it into <b>modules</b>: one file per role.</p>
<div class="analogie"><p>In a workshop, each toolbox has a label. You grab the “electrical” box when you need it, without dumping the whole workshop on the table.</p></div>
<h2>In Node.js</h2>
<p>The file <code>math.js</code> says what it shares:</p>
<pre>const RATE = 1.2;
function withTax(price) { return price * RATE; }

module.exports = { withTax };</pre>
<p>The file <code>shop.js</code> loads it and uses it:</p>
<pre>const { withTax } = require('./math');
console.log(withTax(10));</pre>
<ul><li><code>module.exports</code> is the storefront: what others are allowed to use;</li><li><code>RATE</code> isn’t there: it stays <b>private</b>, invisible elsewhere;</li><li><code>require</code> loads a file of the project (<code>./math</code>) or an installed library (<code>express</code>).</li></ul>
<p>You’ll also see a newer way to write it: <code>export</code> and <code>import</code>. The idea is the same.</p>
<h2>In a web page</h2>
<p>A page can load several files with several <code>&lt;script&gt;</code> tags. Without modules, they all share the same names, and <b>order matters</b>: the file that provides the tools must come first.</p>`,
  ateliers: [
    { id: 'vitrine', type: 'javascript', titre: 'Choosing the storefront', consigne: '<p>Here, a function plays the role of a file: what it returns is its storefront. Share <code>withTax</code>, but keep <code>RATE</code> private.</p>', indice: 'Replace the empty object: <code>return { withTax };</code>', depart: 'function mathFile() {\n  const RATE = 1.2;\n  function withTax(price) { return price * RATE; }\n  return {};\n}\n\nconst math = mathFile();\nconsole.log(Object.keys(math));', solution: 'function mathFile() {\n  const RATE = 1.2;\n  function withTax(price) { return price * RATE; }\n  return { withTax };\n}\n\nconst math = mathFile();\nconsole.log(Object.keys(math));', attendu: { tests: [{ expression: 'typeof math.withTax === "function" && math.withTax(10)', vaut: 12, message: 'math.withTax(10) should give 12.' }, { expression: '"RATE" in math', vaut: false, message: 'RATE must stay private.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Splitting too much.</b> Fifty files of three lines are as hard to read as one huge file. One file answers one question.</li>
<li><b>Forgetting <code>./</code>.</b> <code>require("math")</code> looks for an installed library. <code>require("./math")</code> looks for your file.</li></ul>`,
  questions: [
    { id: 'pourquoi', q: 'Why split a large program?', choix: ['To find and change each part more easily', 'To make it calculate faster', 'Because files are limited to 100 lines'], bonne: 0, explication: 'It helps humans, not the computer.' },
    { id: 'prive', q: 'A function missing from <code>module.exports</code> is…', choix: ['deleted', 'usable only in its own file', 'usable everywhere'], bonne: 1, explication: 'It’s private. You can change it without bothering the other files.' },
    { id: 'ordre', q: 'In a page without modules, which script loads first?', choix: ['The one with the tools the others use', 'The longest one', 'It doesn’t matter'], bonne: 0, explication: 'The others need its functions as soon as they load.' }
  ],
  retenir: ['A module is a file with one clear role.', 'It chooses what it shares; the rest is private.', '<code>require</code> or <code>import</code> loads another file.']
});
