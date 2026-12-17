COURS.registre.notion({
  id: 'demander-donnees', titre: 'A page that asks for data', synonymes: ['fetch'],
  theme: 'page-web', niveau: 'intermédiaire', duree: '9 min', avant: ['evenement', 'api', 'asynchrone'],
  resume: 'You’ll know how a page updates itself with information from the server, without being reloaded.',
  html: String.raw`
<p>When new messages appear without you reloading the page, JavaScript has asked the server for data. It uses <code>fetch</code> for that, meaning “go and get”.</p>
<pre>async function load() {
  const response = await fetch("/api/messages");
  const messages = await response.json();
  …
}</pre>
<ol><li><code>fetch</code> sends an <a href="#/notion/http">HTTP</a> request to that address;</li><li><code>await</code> waits for the response, without blocking the page;</li><li><code>response.json()</code> turns the <a href="#/notion/json">JSON</a> text into a usable list or object.</li></ol>
<div class="analogie"><p>At a restaurant, you don’t change tables to get bread. You ask for some, and it’s brought to you while you keep eating.</p></div>
<h2>Always check</h2>
<p>The server can answer with an error. <code>response.ok</code> is <code>true</code> if the code starts with 2:</p>
<pre>if (!response.ok) {
  show("Unable to load the messages.");
}</pre>
<p>The <code>!</code> sign means “not”: “if the response is <i>not</i> good”.</p>
<h2>Sending</h2>
<p>Still inside an <code>async</code> function:</p>
<pre>await fetch("/api/messages", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ text: "Hello" })
});</pre>
<p><code>method</code> chooses the action, <code>body</code> holds what you’re sending. <code>JSON.stringify</code> does the opposite of <code>json()</code>: it turns an object into text. <code>headers</code> holds <b>headers</b>, extra details about the request; here, “I’m sending you JSON”.</p>`,
  ateliers: [{ id: 'reponse', type: 'javascript', titre: 'Handle a response', consigne: '<p>These lessons have no server: <code>fetch</code> is replaced here by an imitation. Fix the function so that it returns <code>"Error"</code> when the response isn’t good. Otherwise, it returns the number of messages.</p>',
    indice: 'Before reading the JSON, add: <code>if (!response.ok) { return "Error"; }</code>',
    depart: '// Imitation of the server: one address works, the other doesn\'t\nconst fetch = async (address) => address === "/api/messages"\n  ? { ok: true, json: async () => ["Hi", "How are you?"] }\n  : { ok: false, json: async () => [] };\n\nasync function count(address) {\n  const response = await fetch(address);\n  const messages = await response.json();\n  return messages.length;\n}\n\nconst good = await count("/api/messages");\nconst bad = await count("/api/nothing");\nconsole.log(good, bad);', solution: 'const fetch = async (address) => address === "/api/messages"\n  ? { ok: true, json: async () => ["Hi", "How are you?"] }\n  : { ok: false, json: async () => [] };\n\nasync function count(address) {\n  const response = await fetch(address);\n  if (!response.ok) {\n    return "Error";\n  }\n  const messages = await response.json();\n  return messages.length;\n}\n\nconst good = await count("/api/messages");\nconst bad = await count("/api/nothing");\nconsole.log(good, bad);',
    attendu: { tests: [{ expression: 'good', vaut: 2, message: 'The address that works should give 2 messages.' }, { expression: 'bad', vaut: 'Error', message: 'The address that doesn’t work should give "Error".' }] } }],
  pieges: String.raw`<ul><li><b><code>fetch</code> doesn’t treat 404 as a failure.</b> The server did answer, so as far as it’s concerned everything is fine. It’s up to you to check <code>response.ok</code>.</li>
<li><b>Forgetting <code>await</code>.</b> You get the promise of a response, not the response.</li></ul>`,
  questions: [
    { id: 'role', q: 'What is <code>fetch</code> for in a page?', choix: ['To reload the page', 'To ask the server for data', 'To draw a button'], bonne: 1, explication: 'The page can then change only what’s new.' },
    { id: 'erreur', q: 'The server answers 404. What is <code>response.ok</code>?', choix: ['<code>true</code>', '<code>false</code>', '<code>404</code>'], bonne: 1, explication: '<code>ok</code> is true only for codes that start with 2.' },
    { id: 'post', q: 'To send a new message, you usually use the method…', choix: ['<code>GET</code>', '<code>POST</code>', '<code>DELETE</code>'], bonne: 1, explication: '<code>GET</code> is for reading. <code>POST</code> is for sending.' }
  ],
  retenir: ['<code>fetch</code> asks for data without reloading the page.', '<code>await</code> waits for the response, <code>json()</code> makes it usable.', 'Always check <code>response.ok</code>.']
});
