COURS.registre.notion({
  id: 'map-set', titre: 'Map and Set: specialized boxes', synonymes: ['Map', 'Set', 'dictionary', 'no duplicates'],
  theme: 'programmation', niveau: 'intermédiaire', duree: '7 min', avant: ['liste', 'objet'],
  resume: 'You’ll be able to remove duplicates and count things with two tools made for it.',
  html: String.raw`
<p>A list keeps everything, in order. An object stores values under names. JavaScript offers two more boxes, each made for a precise use.</p>
<h2>Set: never the same thing twice</h2>
<pre>const seen = new Set();
seen.add("Pikachu"); seen.add("Eevee"); seen.add("Pikachu");
seen.size;            // 2
seen.has("Eevee");    // true
[...new Set([3, 1, 3, 2])]   // [3, 1, 2]: duplicates are gone</pre>
<p>It’s the simplest way to remove duplicates from a list.</p>
<h2>Map: one label, one value</h2>
<pre>const count = new Map();
for (const genre of ["action", "racing", "action"]) {
  count.set(genre, (count.get(genre) ?? 0) + 1);
}
count.get("action");   // 2</pre>
<p>A <b>Map</b> links a key to a value, like an object. But the key can be anything, the order of insertion is kept, and <code>size</code> gives the number of entries. It’s the natural tool to <b>group</b> or <b>count</b>.</p>
<div class="analogie"><p>A Set is a guest list: a name appears only once. A Map is a cloakroom: each ticket matches one coat.</p></div>`,
  ateliers: [
    { id: 'compter', type: 'javascript', titre: 'Count the genres', consigne: '<p>Complete <code>count</code>: it returns a Map giving, for each genre, how many times it appears.</p>', indice: 'In the loop: <code>m.set(g, (m.get(g) ?? 0) + 1);</code>', depart: 'function count(genres) {\n  const m = new Map();\n  for (const g of genres) {\n    // to complete\n  }\n  return m;\n}\n\nconsole.log(count(["action", "racing", "action"]));', solution: 'function count(genres) {\n  const m = new Map();\n  for (const g of genres) {\n    m.set(g, (m.get(g) ?? 0) + 1);\n  }\n  return m;\n}\n\nconsole.log(count(["action", "racing", "action"]));', attendu: { tests: [{ expression: 'count(["action", "racing", "action"]).get("action")', vaut: 2, message: '“action” appears twice.' }, { expression: 'count(["action", "racing", "action"]).size', vaut: 2, message: 'There are two different genres.' }] } }
  ],
  pieges: String.raw`<ul><li><b>Writing <code>map["key"]</code>.</b> It creates an object field, not a Map entry. Use <code>get</code> and <code>set</code>.</li>
<li><b>Sending a Map as JSON as is.</b> <code>JSON.stringify</code> gives <code>{}</code>. Convert it first: <code>Object.fromEntries(map)</code>.</li></ul>`,
  questions: [
    { id: 'doublon', q: 'What is <code>new Set([1, 1, 2]).size</code>?', choix: ['3', '2', '1'], bonne: 1, explication: 'The duplicate 1 is kept only once.' },
    { id: 'map', q: 'Which tool to count how many times each genre comes up?', choix: ['A Map', 'A Set', 'A string'], bonne: 0, explication: 'One key per genre, one number per key.' },
    { id: 'taille', q: 'How do you read a value in a Map?', choix: ['<code>map.value</code>', '<code>map[0]</code>', '<code>map.get(key)</code>'], bonne: 2, explication: 'And <code>set</code> to write.' }
  ],
  retenir: ['A Set keeps each value only once.', 'A Map links a key to a value, with <code>get</code> and <code>set</code>.', 'Map to group or count, Set to remove duplicates.']
});
