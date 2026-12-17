COURS.registre.notion({
  id: 'nodejs', titre: 'Node.js', synonymes: ['node', 'express', 'route'],
  theme: 'programmation', niveau: 'débutant', duree: '8 min', avant: ['client-serveur', 'fonction'],
  resume: 'You’ll know how JavaScript can run a server, and what a route is.',
  html: String.raw`
<p>At first, JavaScript only ran in browsers. <b>Node.js</b> is a program that runs it elsewhere. It also gives it powers that a page doesn’t have: reading files, listening on a <a href="#/notion/port">port</a>, talking to a database.</p>
<p>To start a program, you type in a terminal:</p>
<pre>node server.js</pre>
<div class="analogie"><p>JavaScript is a language. The browser is a country where it’s spoken, Node.js is another. The language is the same, but you don’t do the same things there.</p></div>
<h2>A small server</h2>
<p>Many projects add <b>Express</b>, ready-made code that makes writing a server simpler:</p>
<pre>app.get("/hello", (request, response) =&gt; {
  response.send("Hello!");
});

app.listen(3000);</pre>
<ul><li><code>app.get("/hello", …)</code> declares a <b>route</b>: “when <code>/hello</code> is requested, run this function”;</li><li><code>request</code> holds what the visitor wants, <code>response</code> is used to answer them;</li><li><code>app.listen(3000)</code> opens port 3000 and waits.</li></ul>
<p>Before reaching the route, a request can go through checking functions called <b>middlewares</b>. One of them can check that the visitor is logged in, and turn them away if not.</p>
<h2>A single thread</h2>
<p>Node runs your code one instruction at a time. That’s enough for many visitors, because a server mostly spends its time waiting. But a long calculation makes everyone wait.</p>`,
  ateliers: [{ id: 'routes', type: 'javascript', titre: 'Choose the right response', consigne: '<p>This function imitates a server’s routes: it receives a path and returns a code and a text. Add the route <code>/contact</code>, which returns the code <b>200</b> and the text <b>Write to us</b>.</p>',
    indice: 'Copy the <code>if</code> block for <code>/home</code>, then change the path and the text.',
    depart: 'function respond(path) {\n  if (path === "/home") {\n    return { code: 200, text: "Welcome" };\n  }\n\n  return { code: 404, text: "Not found" };\n}\n\nconsole.log(respond("/contact"));', solution: 'function respond(path) {\n  if (path === "/home") {\n    return { code: 200, text: "Welcome" };\n  }\n  if (path === "/contact") {\n    return { code: 200, text: "Write to us" };\n  }\n\n  return { code: 404, text: "Not found" };\n}\n\nconsole.log(respond("/contact"));',
    attendu: { tests: [{ expression: 'respond("/contact")', vaut: { code: 200, text: 'Write to us' }, message: '/contact should return the code 200 and the text “Write to us”.' }, { expression: 'respond("/nothing").code', vaut: 404, message: 'An unknown path must always return 404.' }] } }],
  pieges: String.raw`<ul><li><b>Changing the code doesn’t change the running program.</b> You usually have to restart the server.</li>
<li><b>Closing the terminal often stops the server.</b> For a real site, you hand it over to a <a href="#/notion/service">service</a>.</li></ul>`,
  questions: [
    { id: 'quoi', q: 'Node.js is…', choix: ['a new language', 'a program that runs JavaScript outside the browser', 'a database'], bonne: 1, explication: 'The language is still JavaScript.' },
    { id: 'route', q: 'What is a route for?', choix: ['To link a requested address to a function', 'To speed up the network', 'To encrypt messages'], bonne: 0, explication: 'It says what to do when a given address is requested.' },
    { id: 'fil', q: 'A 20-second calculation in Node makes every visitor wait.', vf: true, explication: 'Node runs your code one instruction at a time.' }
  ],
  retenir: ['Node.js runs JavaScript outside the browser.', 'A route links an address to a function.', 'A long calculation blocks the whole server.']
});
