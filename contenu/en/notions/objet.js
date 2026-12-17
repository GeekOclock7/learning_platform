COURS.registre.notion({
  id: 'objet', titre: 'Objects', synonymes: ['object', 'property'],
  theme: 'programmation', niveau: 'débutant', duree: '8 min', avant: ['liste', 'json'],
  resume: 'You’ll be able to group the information about a single thing, like the name and price of an item.',
  html: String.raw`
<p>An item has a name, a price and a stock level. Three separate variables would quickly get mixed up. An <b>object</b> groups them together:</p>
<pre>const item = {
  name: "Lamp",
  price: 30,
  stock: 4
};</pre>
<div class="analogie"><p>It’s an ID card: one card, several fields, and each field has a name.</p></div>
<p>Each field is called a <b>property</b>. You read it with a dot:</p>
<pre>item.name           // "Lamp"
item.price = 25;    // changes the price</pre>
<p>You may notice that this looks like <a href="#/notion/json">JSON</a>. That’s normal: JSON is a way of writing these objects as text, to send them or save them.</p>
<h2>A list of objects</h2>
<p>This is the most common shape in an application: a list of records.</p>
<pre>const items = [
  { name: "Lamp", price: 30 },
  { name: "Vase", price: 12 }
];

for (const a of items) {
  console.log(a.name + ": " + a.price);
}</pre>
<h2>The missing field</h2>
<p>Reading a missing property gives <code>undefined</code>. Reading a property <i>of nothing at all</i> causes an error. The <code>?.</code> sign avoids this error: <code>customer?.address</code> gives <code>undefined</code> if <code>customer</code> doesn’t exist.</p>`,
  ateliers: [{ id: 'moins-cher', type: 'javascript', titre: 'Search through records', consigne: '<p>Store in <code>names</code> the list of the <b>names</b> of the items in stock, that is, those whose <code>stock</code> is greater than 0.</p>',
    indice: 'Filter with <code>a.stock &gt; 0</code>, then keep the name with <code>.map(a =&gt; a.name)</code>.',
    depart: 'const items = [\n  { name: "Lamp", stock: 4 },\n  { name: "Vase", stock: 0 },\n  { name: "Rug", stock: 1 }\n];\n\nconst names = items.map(a => a.name);\nconsole.log(names);', solution: 'const items = [\n  { name: "Lamp", stock: 4 },\n  { name: "Vase", stock: 0 },\n  { name: "Rug", stock: 1 }\n];\n\nconst names = items.filter(a => a.stock > 0).map(a => a.name);\nconsole.log(names);',
    attendu: { tests: [{ expression: 'names', vaut: ['Lamp', 'Rug'], message: 'names should contain Lamp and Rug, but not Vase.' }] } }],
  pieges: String.raw`<ul><li><b>A typo in a property name doesn’t cause an error.</b> <code>item.pirce</code> simply gives <code>undefined</code>. It’s a frequent cause of strange results.</li>
<li><b>Colon or equals sign.</b> In an object, you write <code>price: 30</code>, not <code>price = 30</code>.</li></ul>`,
  questions: [
    { id: 'lire', q: 'How do you read the age of <code>const p = { name: "Zoe", age: 9 }</code>?', choix: ['<code>p.age</code>', '<code>age.p</code>', '<code>p(age)</code>'], bonne: 0, explication: 'The name of the object, a dot, then the name of the property.' },
    { id: 'absente', q: 'What does <code>p.height</code> give if that property doesn’t exist?', choix: ['An error', '<code>undefined</code>', '<code>0</code>'], bonne: 1, explication: 'JavaScript answers “not defined”, without stopping.' },
    { id: 'choix', q: 'To keep 50 customers with their name and city, the most practical choice is…', choix: ['100 variables', 'a list of objects', 'one long text'], bonne: 1, explication: 'A list for the count, an object for each person’s information.' }
  ],
  retenir: ['An object groups the information about a single thing.', 'You read a field with a dot: <code>item.price</code>.', 'A list of objects describes several things of the same kind.']
});
