COURS.registre.notion({
  id: 'autres-langages', titre: 'Other languages', synonymes: ['programming language', 'Python', 'PHP', 'Java', 'C', 'Rust', 'Go'],
  theme: 'programmation', niveau: 'débutant', duree: '8 min', avant: ['programme', 'variable', 'fonction'],
  resume: 'You’ll know what the most common languages are used for, and what stays true from one language to another.',
  html: String.raw`
<p>These courses use JavaScript, because it runs in the browser and on a server. But there are hundreds of languages. Good news: the ideas are almost always the same.</p>
<h2>The same function, three languages</h2>
<pre>// JavaScript
function doubleIt(n) { return n * 2; }

# Python
def doubleIt(n):
    return n * 2

// Java
int doubleIt(int n) { return n * 2; }</pre>
<p>Variables, conditions, loops, functions, lists: everything you’ve learned is there. What changes is the way it’s written. Python replaces braces with line indentation. Java asks you to write the type of each value, like TypeScript, the version of JavaScript that states types.</p>
<h2>Who does what</h2>
<table><tr><th>Language</th><th>Often used for</th></tr><tr><td>JavaScript, TypeScript</td><td>websites, on the browser side and the server side</td></tr><tr><td>Python</td><td>data analysis, artificial intelligence, small scripts</td></tr><tr><td>PHP</td><td>many existing sites, like those built with WordPress</td></tr><tr><td>Java, Kotlin</td><td>large business applications, Android apps</td></tr><tr><td>C#</td><td>Windows software, many video games (Unity)</td></tr><tr><td>Swift</td><td>iPhone and Mac apps</td></tr><tr><td>C, C++, Rust</td><td>what must be very fast: systems, game engines, browsers</td></tr><tr><td>Go</td><td>servers and command-line tools</td></tr><tr><td>SQL</td><td>querying a database</td></tr></table>
<h2>Compiled or interpreted</h2>
<p>Some languages, like C or Rust, are <b>compiled</b>: a tool first translates the whole program into instructions for the processor. It’s very fast to run. Others, like Python, are run as they go by another program, the <b>interpreter</b>: you try things faster, but they often run more slowly.</p>
<p>There’s no best language: you choose according to the project, and what the team already knows. Learning a second language is much easier than the first.</p>`,
  ateliers: [],
  pieges: String.raw`<ul><li><b>Believing you have to relearn everything.</b> The ideas stay. You mostly learn a new way of writing.</li>
<li><b>Looking for “the best language”.</b> It depends on the project: a website, a mobile app, data analysis.</li></ul>`,
  questions: [
    { id: 'idees', q: 'What stays true from one language to another?', choix: ['The color of the code', 'The exact words', 'The ideas: variables, conditions, loops, functions'], bonne: 2, explication: 'Only the writing changes.' },
    { id: 'python', q: 'Which language is widely used for data analysis?', choix: ['Python', 'CSS', 'HTML'], bonne: 0, explication: 'It has many libraries for that.' },
    { id: 'choisir', q: 'What does a compiled language do?', choix: ['It runs in the browser', 'It’s first translated into instructions for the processor', 'It has no variables'], bonne: 1, explication: 'That’s why it’s fast.' }
  ],
  retenir: ['Programming ideas are the same everywhere.', 'Each language has its favorite fields.', 'The second language is learned much faster than the first.']
});
