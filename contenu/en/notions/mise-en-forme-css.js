COURS.registre.notion({
  id: 'mise-en-forme-css', titre: 'Styling with CSS', synonymes: ['selector', 'css class'],
  theme: 'page-web', niveau: 'débutant', duree: '10 min', avant: ['page-html'],
  resume: 'You’ll be able to change the colors, sizes and spacing of a page.',
  html: String.raw`
<p>A CSS rule says <b>what</b> to change and <b>how</b>:</p>
<pre>button {
  background: green;
  color: white;
}</pre>
<p><code>button</code> is the <b>selector</b>: it targets all the buttons. Between the curly braces, each line sets a <b>property</b>: here, a green background and white text.</p>
<div class="analogie"><p>“Tables get a white tablecloth. Chairs get a red cushion.” You give one instruction per type of object, not one per object.</p></div>
<h2>Targeting certain elements</h2>
<pre>&lt;p class="alert"&gt;Careful&lt;/p&gt;

.alert { color: red; }</pre>
<p>A <b>class</b> is a label that you choose. In CSS, a dot targets it. You can put it on as many elements as you like.</p>
<h2>The space around</h2>
<p>Every element is a box. <code>padding</code> is the space <b>inside</b>, between the content and the edge. <code>margin</code> is the space <b>outside</b>, between the box and its neighbors. They’re often counted in <b>pixels</b> (<code>px</code>), tiny dots of the screen.</p>
<h2>Where do you write it?</h2>
<p>CSS goes in a separate file, or in the page between <code>&lt;style&gt;</code> and <code>&lt;/style&gt;</code>. The concept <a href="#/notion/css-adaptable">Adapting to the screen and the theme</a> shows how to adjust it for a phone.</p>
<h2>Ready-made classes</h2>
<p>A tool like <b>Tailwind</b> provides hundreds of small classes: <code>text-sm</code> for small text, <code>rounded</code> for rounded corners. You build the look right in the HTML. It’s fast, but you have to learn their names, and knowing CSS still helps you understand what they do.</p>`,
  ateliers: [{ id: 'alerte', type: 'page', titre: 'Dress up a message', consigne: '<p>Give the message with the class <code>alert</code> <b>red</b> text (<code>red</code>) and <b>20px</b> of inner space. The other paragraph must not change.</p>',
    indice: 'Add a rule that starts with a dot: <code>.alert { color: red; padding: 20px; }</code>',
    depart: '<style>\n  p { color: black; }\n</style>\n\n<p class="alert">Only 2 seats left!</p>\n<p>The concert starts at 8 pm.</p>', solution: '<style>\n  p { color: black; }\n  .alert { color: red; padding: 20px; }\n</style>\n\n<p class="alert">Only 2 seats left!</p>\n<p>The concert starts at 8 pm.</p>',
    attendu: { tests: [{ expression: 'getComputedStyle(document.querySelector(".alert")).color', vaut: 'rgb(255, 0, 0)', message: 'The message isn’t red yet.' }, { expression: 'getComputedStyle(document.querySelector(".alert")).paddingTop', vaut: '20px', message: 'The inner space (padding) isn’t 20px yet.' }, { expression: 'getComputedStyle(document.querySelectorAll("p")[1]).color', vaut: 'rgb(0, 0, 0)', message: 'The second paragraph must stay black.' }] } }],
  pieges: String.raw`<ul><li><b>Forgetting the dot.</b> <code>alert { … }</code> looks for a tag named “alert”, which doesn’t exist. No error is shown.</li>
<li><b>Color alone isn’t enough.</b> Some people have trouble telling red from green. Always add a word or a sign.</li></ul>`,
  questions: [
    { id: 'classe', q: 'How do you target the elements with the class <code>price</code>?', choix: ['<code>price { }</code>', '<code>.price { }</code>', '<code>&lt;price&gt;</code>'], bonne: 1, explication: 'The dot targets a class.' },
    { id: 'espace', q: 'You want to push two boxes away from each other. You set…', choix: ['<code>margin</code>', '<code>padding</code>', '<code>color</code>'], bonne: 0, explication: '<code>margin</code> is the outer space, <code>padding</code> the inner space.' },
    { id: 'partage', q: 'Several elements can have the same class.', vf: true, explication: 'That’s the whole point: a single rule changes them all.' }
  ],
  retenir: ['A selector chooses the elements, properties set how they look.', 'A dot targets a class.', '<code>padding</code>: inside; <code>margin</code>: outside.']
});
