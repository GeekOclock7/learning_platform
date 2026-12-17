COURS.registre.notion({
  id: 'typescript', titre: 'TypeScript: declaring the shape of data', synonymes: ['typescript', 'typing', 'type', 'annotation'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '9 min', avant: ['fonction', 'objet', 'tester'],
  resume: 'You’ll be able to read types and understand which mistakes they prevent.',
  html: String.raw`
<p>JavaScript lets you add a text and a number, or forget a field. The error shows up later, sometimes on a visitor’s screen. <b>TypeScript</b> is JavaScript with <b>types</b> added: you declare the shape of the data in advance.</p>
<pre>type Book = { title: string; pages: number | null };

function describe(book: Book): string {
  return book.title + ", " + (book.pages ?? "?") + " pages";
}</pre>
<ul><li><code>title: string</code>: the title is text;</li><li><code>number | null</code>: a number <b>or</b> nothing;</li><li><code>: string</code> after the parentheses: the function returns text;</li><li><code>book.pages ?? "?"</code>: the number of pages, or “?” if there is none.</li></ul>
<div class="analogie"><p>An electrical outlet has a precise shape. You can’t plug just anything into it, and you see that before turning anything on.</p></div>
<h2>When do errors show up?</h2>
<p>A <b>checker</b> reads the code before it runs. If you write <code>describe({ title: 12 })</code>, it underlines the mistake in your editor. The code is then turned into ordinary JavaScript, because browsers don’t understand TypeScript.</p>
<h2>Limiting possible values</h2>
<pre>type Status = "draft" | "published";</pre>
<p>A variable of type <code>Status</code> can only be one of these two texts. A typo like <code>"publishd"</code> is refused right away.</p>`,
  ateliers: [
    { id: 'verifier', type: 'javascript', titre: 'Play the checker', consigne: '<p>This exercise is in JavaScript: the page doesn’t include TypeScript. Write by hand what the type <code>{ title: string; pages: number | null }</code> says. <code>isBook</code> must answer true only if the object has that shape.</p>', indice: '<code>typeof x.title === "string"</code>, and <code>pages</code> is a number or <code>null</code>: <code>(typeof x.pages === "number" || x.pages === null)</code>', depart: 'function isBook(x) {\n  return true;\n}\n\nconsole.log(isBook({ title: "The Lighthouse", pages: 120 }));\nconsole.log(isBook({ title: 12, pages: 120 }));', solution: 'function isBook(x) {\n  return typeof x.title === "string" && (typeof x.pages === "number" || x.pages === null);\n}\n\nconsole.log(isBook({ title: "The Lighthouse", pages: 120 }));\nconsole.log(isBook({ title: 12, pages: 120 }));', attendu: { tests: [{ expression: 'isBook({ title: "The Lighthouse", pages: null })', vaut: true, message: 'A book whose page count is unknown is accepted.' }, { expression: 'isBook({ title: 12, pages: 120 })', vaut: false, message: 'The title must be text.' }, { expression: 'isBook({ title: "The Lighthouse", pages: "120" })', vaut: false, message: '"120" in quotes is text, not a number.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Thinking you’re protected from visitors.</b> Types disappear once the program is running. Whatever comes from a form must still be checked.</li>
<li><b>Writing <code>any</code> everywhere.</b> That word means “anything”: it turns the checking off.</li></ul>`,
  questions: [
    { id: 'navigateur', q: 'Browsers run TypeScript directly.', vf: false, explication: 'It is first turned into JavaScript.' },
    { id: 'ou', q: 'What does <code>number | null</code> mean?', choix: ['A very small number', 'A number or nothing', 'Two numbers'], bonne: 1, explication: 'The bar reads as “or”.' },
    { id: 'dehors', q: 'A visitor sends text instead of a number. Are types enough?', choix: ['No, you have to check while the program runs', 'Yes, always', 'Yes, if the code is short'], bonne: 0, explication: 'They help the developer, not the running server.' }
  ],
  retenir: ['A type declares the shape of a piece of data.', 'Mistakes show up before the program runs.', 'Types don’t check what a visitor sends.']
});
